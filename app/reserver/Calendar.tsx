"use client";
import {useLanguage} from "../i18n/Language";
import {useState, useRef, type FormEvent} from "react";
import {checkSlot} from "./availability";
import {site} from "../data/site";
import {minimumStudioHours, studioPrice, studioRate, validStudioHours} from "../data/studio";
import {intakePaused, studioBreak, adjacentMonth, googleStamp, monthDays, dayOpen, locations, residency, minimumHoursAt, sessionStart, startTimes, type LocationId, studioZone} from "./dates";
import s from "./calendar.module.css";

const displayFor = (locale: string) => new Intl.DateTimeFormat(locale,{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:studioZone});

export function Reopening(){
  const {locale}=useLanguage();
  const date=new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:studioZone})
    .format(new Date(studioBreak.reopen+"T12:00:00Z"));
  const prefix={fr:"Réouverture prévue le",en:"Scheduled to reopen on",es:"Reapertura prevista para el"};
  return <span lang={locale}>{prefix[locale]} {date}</span>;
}

export default function Calendar({today,now}: {today:string;now:number}) {
  const {locale,t}=useLanguage();
  const paused=intakePaused(today);
  const display = displayFor(locale);
  const monthName = new Intl.DateTimeFormat(locale,{month:"long",year:"numeric",timeZone:"UTC"});
  const dateLabel = new Intl.DateTimeFormat(locale,{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  const [location,setLocation]=useState<LocationId>("hq");
  const [day,setDay]=useState("");
  const [month,setMonth]=useState(today.slice(0,7));
  const [time,setTime]=useState("");
  const [hours,setHours]=useState(String(minimumStudioHours));
  const [error,setError]=useState("");
  const [draft,setDraft]=useState<{calendar:string;email:string;body:string;gmail:string;reference:string}>();
  const generation=useRef(0);
  const [checking,setChecking]=useState(false);
  const [copied,setCopied]=useState("");
  const [notice,setNotice]=useState("");
  const {offset,length}=monthDays(month);
  const duration=Number(hours);
  const minimum=minimumHoursAt(location,day);
  const price=validStudioHours(duration) && duration>=minimum ? location==="hq" ? studioPrice(duration) : "Sur devis" : "";
  const start=sessionStart(location,day,time,duration);
  const end=start && new Date(start.getTime()+duration*3600000);
  const validEnd=end && Number.isFinite(end.getTime());
  function clear(){setCopied("");generation.current++;setChecking(false);setNotice("");setDraft(undefined);setError("");}
  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (paused) return;
    if (!day) {setError("Choisissez le jour souhaité dans le calendrier.");return;}
    if (!start) {setError("Horaire indisponible pour ce lieu ou cette durée. Choisissez un autre horaire.");return;}
    if (start.getTime() <= performance.timeOrigin + event.timeStamp) {setError("Choisissez un créneau dans le futur.");return;}
    if (!price || !validEnd) {setError("Vérifiez la durée de votre session.");return;}
    const fields=new FormData(event.currentTarget);
    const proposed=String(fields.get("proposedPlace")??"").trim();
    const place=locations[location]+(proposed?" · "+proposed:"");
    if((location==="other"||location==="home")&&!proposed){setError("Indiquez au minimum votre ville et votre pays.");return;}
    const reference="REC-"+crypto.randomUUID().slice(0,8).toUpperCase();
    const title="["+reference+"] Demande studio · " + fields.get("artist") + " · " + fields.get("service");
    const body=[title,display.format(start)+" → "+display.format(end)+" (heure de Paris)",
      hours+" h · "+price,
      place+" · sur confirmation de Tom",location!=="hq"?"Déplacement sur devis selon la destination, la durée, la logistique et les disponibilités. Horaires de référence : Paris ; heure locale à convenir avec Tom.":"", "Réponse : "+fields.get("email"), String(fields.get("note") || "")].filter(Boolean).join("\n");
    const gmail="https://mail.google.com/mail/?"+new URLSearchParams({view:"cm",fs:"1",to:site.email,su:title,body});
    const calendar=new URLSearchParams({action:"TEMPLATE",text:title,dates:googleStamp(start)+"/"+googleStamp(end),ctz:studioZone,
      add:site.email,location:place,details:body});
    const request=++generation.current;
    setChecking(true);
    const status=await checkSlot(day,time,duration,location).catch(()=>"unavailable");
    if (generation.current!==request) return;
    setChecking(false);
    if(status==="invalid"){setError("Créneau invalide ou passé. Choisissez un autre horaire.");return;}
    if (status==="busy") {setDraft(undefined);setError("Ce créneau est occupé. Choisissez un autre horaire.");return;}
    setNotice(status==="free" ? "Créneau libre à la vérification. La réservation sera confirmée par Tom." :
      status==="unavailable" ? "Agenda momentanément indisponible. Tom vérifiera votre demande." : "Tom vérifiera votre créneau à réception.");
    setDraft({reference,gmail,calendar:"https://calendar.google.com/calendar/render?"+calendar,email:"mailto:"+site.email+"?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(body),body});
  }
  return <form id="calendrier" className={s.planner} onSubmit={handleSubmit} onChange={clear}>
    <section className={s.card}><h2 lang={locale}>{paused?<Reopening/>:t("REC — choisir un jour")}</h2>
      {paused?<p lang={locale} role="status">{{
        fr:"Les nouvelles demandes de créneaux studio sont en pause. Les engagements existants restent inchangés.",
        en:"New studio slot requests are paused. Existing arrangements remain unchanged.",
        es:"Las nuevas solicitudes de sesiones de estudio están en pausa. Los compromisos existentes se mantienen."
      }[locale]}</p>:<>
      <p lang={locale}>{t("Réservation horaire en studio. Première mise à plat si les 20 dernières minutes sont disponibles. Pour un mix ou un master à distance, choisissez la prestation dédiée.")}</p>
      <>
        <label lang={locale}>{t("Lieu de la session")}<select value={location} onChange={e=>{setLocation(e.target.value as LocationId);setDay("");setTime("");setMonth(today.slice(0,7));setHours(String(e.target.value==="hq"?minimumStudioHours:4))}}>
          {Object.entries(locations).map(([id,label])=><option key={id} value={id}>{label}{id==="hq"?"":" · "+t("sur devis")}</option>)}
        </select></label>
        {today<=residency.last&&<p>Du 14 au 18 décembre 2026 inclus, sessions à Madrid sur devis. Reprise au QG le 19 décembre.</p>}
        {location!=="hq"&&<><p>Studio mobile en France et à l’international : domicile, studio, résidence ou lieu de votre choix. 4 h minimum hors résidence confirmée. Devis personnalisé selon la distance, le transport, le matériel et les disponibilités.</p><label>{location==="other"||location==="home"?"Ville, pays et type de lieu":"Lieu proposé (studio, résidence, domicile…)" }<input name="proposedPlace" required={location==="other"||location==="home"} placeholder={location==="other"||location==="home"?"Ex. Sydney, Australie — domicile":"Ex. studio partenaire, quartier…"} maxLength={180}/></label><small>Pas besoin de communiquer votre adresse privée exacte à cette étape. Les horaires sont exprimés en heure de Paris ; l’heure locale sera confirmée avec Tom.</small></>}
      </>
      </>}
      <div lang={locale} className={s.month}><button type="button" aria-label={t("Mois précédent")} disabled={month<=today.slice(0,7)} onClick={()=>{setMonth(adjacentMonth(month,-1))}}>←</button>
        <strong aria-live="polite">{monthName.format(new Date(month+"-01T12:00:00Z"))}</strong>
        <button type="button" aria-label={t("Mois suivant")} onClick={()=>{setMonth(adjacentMonth(month,1))}}>→</button></div>
      <div lang={locale} className={s.grid}>{({fr:["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],en:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],es:["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"]}[locale]).map(d=><small key={d}>{d}</small>)}
        {Array.from({length:offset},(_,i)=><span key={"empty"+i}/>)}
        {Array.from({length},(_,i)=>{
          const iso=month+"-"+String(i+1).padStart(2,"0");
          return <button type="button" key={iso} disabled={paused||iso<today||!dayOpen(location,iso)} aria-pressed={day===iso}
            aria-label={dateLabel.format(new Date(iso+"T12:00:00Z"))} onClick={()=>{if(day!==iso){setDay(iso);setTime("");clear();}}}>{i+1}</button>;
        })}
      </div>
      {month===studioBreak.blockedFrom.slice(0,7)&&<p lang={locale}>{{
        fr:"Aucun créneau studio en mai.",en:"No studio slots in May.",es:"No hay sesiones de estudio en mayo."
      }[locale]}</p>}
      {!paused&&<>
      <div lang={locale} role="status" className={s.selection}>
        {day ? <>
          <strong>{t("Date souhaitée · à confirmer")}</strong>
          <span>{dateLabel.format(new Date(day+"T12:00:00Z"))}{time && " · "+time}</span>
          {month !== day.slice(0,7) && <button type="button" onClick={()=>setMonth(day.slice(0,7))}>
            {t("Revoir le jour choisi")}
          </button>}
        </> : t("Choisissez un jour pour indiquer une heure.")}
      </div>
      <div className={s.pair}><label lang={locale}>{t("Début · heure de Paris")}
        <select required disabled={!day} value={time} onChange={e=>setTime(e.target.value)}>
          <option value="">{t("Choisir")}</option>
          {startTimes.map(t=>{
            const slot=sessionStart(location,day,t,duration);
            return <option key={t} disabled={!slot||slot.getTime()<=now} value={t}>{t}</option>
          })}
        </select></label>
        <label lang={locale}>{t("Durée en heures")}<input type="number" min={minimum} step="1" value={hours} onChange={e=>{setHours(e.target.value);if(!sessionStart(location,day,time,Number(e.target.value)))setTime("")}} required/></label></div>
      <div className={s.total} aria-live="polite"><strong>{price || "Durée en heures entières"}</strong>
        <span>{start && validEnd ? display.format(start)+" → "+display.format(end) : day ? dateLabel.format(new Date(day+"T12:00:00Z")) : location==="hq"?studioRate+" €/h · "+minimumStudioHours+" h minimum":locations[location]+" · sur devis"}</span></div>
    </>}
    </section>
    {!paused&&<section className={s.details}><h2>Votre enregistrement</h2>
      <label>Nom ou nom d’artiste<input name="artist" autoComplete="name" required maxLength={100}/></label>
      <label>Email de réponse<input name="email" type="email" autoComplete="email" required maxLength={180}/></label>
      <label>Type de session<select name="service"><option>Prise de voix</option><option>Production musicale</option><option>Autre projet studio</option></select></label>
      <label>Un mot sur le projet (facultatif)<textarea name="note" rows={2} maxLength={600}/></label>
      <button disabled={checking} className="button button--ink">{checking ? "Vérification en cours…" : "Relire ma demande"}</button>
      {error && <p role="alert">{error}</p>}
      {draft && <div className={s.review} aria-live="polite"><h3>Demande à envoyer · {draft.reference}</h3><p>Ce créneau reste à confirmer. Choisissez un seul moyen d’envoi.</p><p>{notice}</p><p className={s.summary}>{draft.body}</p>
        <p><a className="button button--ink" href={draft.gmail} target="_blank" rel="noreferrer">Préparer dans Gmail ↗</a></p>
        <p><a href={draft.email}>Ouvrir ma messagerie</a> · Destinataire : {site.email}</p>
        <p>Cliquez sur « Envoyer » dans votre messagerie. Retrouvez la référence {draft.reference} dans vos messages envoyés. Si le brouillon est incomplet, copiez le résumé.</p>
        {location==="hq"&&<details><summary>Autre option · Google Agenda</summary><p>Enregistrez puis envoyez l’invitation au studio. Un événement dans votre agenda ne garantit pas la disponibilité de Tom.</p><a href={draft.calendar} target="_blank" rel="noreferrer">Ouvrir l’invitation Google Agenda ↗</a></details>}
        <p><button className="button button--ink" type="button" onClick={async()=>{
          try{await navigator.clipboard.writeText(draft.body);setCopied("Demande copiée.")}
          catch{setCopied("Sélectionnez le résumé ci-dessus pour le copier.")}
        }}>Copier la demande</button> {copied}</p>
        <p>Le site prépare votre demande sans l’envoyer. Attendez la confirmation explicite de Tom avant de vous déplacer.</p>
      </div>}
    </section>}
  </form>;
}
