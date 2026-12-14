"use client";
import {useState, useRef, type FormEvent} from "react";
import {checkSlot} from "./availability";
import {site} from "../data/site";
import {minimumStudioHours, studioPrice, studioRate, validStudioHours} from "../data/studio";
import {adjacentMonth, googleStamp, monthDays, studioStart, studioZone} from "./dates";
import s from "./calendar.module.css";

const monthName = new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric",timeZone:"UTC"});
const display = new Intl.DateTimeFormat("fr-FR",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:studioZone});
const dateLabel = new Intl.DateTimeFormat("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});

export default function Calendar({today}: {today:string}) {
  const [day,setDay]=useState("");
  const [month,setMonth]=useState(today.slice(0,7));
  const [time,setTime]=useState("");
  const [hours,setHours]=useState(String(minimumStudioHours));
  const [error,setError]=useState("");
  const [draft,setDraft]=useState<{calendar:string;email:string;body:string}>();
  const generation=useRef(0);
  const [checking,setChecking]=useState(false);
  const [notice,setNotice]=useState("");
  const {offset,length}=monthDays(month);
  const duration=Number(hours);
  const price=validStudioHours(duration) ? studioPrice(duration) : "";
  const start=studioStart(day,time);
  const end=start && new Date(start.getTime()+duration*3600000);
  const validEnd=end && Number.isFinite(end.getTime());
  function clear(){generation.current++;setChecking(false);setNotice("");setDraft(undefined);setError("");}
  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!day) {setError("Choisissez le jour souhaité dans le calendrier.");return;}
    if (!start) {setError("Cette heure est ambiguë ou inexistante au changement d’heure. Choisissez un autre horaire.");return;}
    if (start.getTime() <= performance.timeOrigin + event.timeStamp) {setError("Choisissez un créneau dans le futur.");return;}
    if (!price || !validEnd) {setError("Vérifiez la durée de votre session.");return;}
    const fields=new FormData(event.currentTarget);
    const title="Demande studio · " + fields.get("artist") + " · " + fields.get("service");
    const body=[title,display.format(start)+" → "+display.format(end)+" (heure de Paris)",
      hours.replace(".",",")+" h × "+studioRate+" €/h · "+price,
      "Gréoux-les-Bains · sur confirmation de Tom", "Réponse : "+fields.get("email"), String(fields.get("note") || "")].filter(Boolean).join("\n");
    const calendar=new URLSearchParams({action:"TEMPLATE",text:title,dates:googleStamp(start)+"/"+googleStamp(end),ctz:studioZone,
      add:site.email,location:"Gréoux-les-Bains, France",details:body});
    const request=++generation.current;
    setChecking(true);
    const status=await checkSlot(day,time,duration).catch(()=>"unavailable");
    if (generation.current!==request) return;
    setChecking(false);
    if (status==="busy") {setDraft(undefined);setError("Ce créneau est occupé. Choisissez un autre horaire.");return;}
    setNotice(status==="free" ? "Créneau libre à la vérification. La réservation sera confirmée par Tom." :
      status==="unavailable" ? "Agenda momentanément indisponible. Tom vérifiera votre demande." : "Tom vérifiera votre créneau à réception.");
    setDraft({calendar:"https://calendar.google.com/calendar/render?"+calendar,email:"mailto:"+site.email+"?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(body),body});
  }
  return <form id="calendrier" className={s.planner} onSubmit={handleSubmit} onChange={clear}>
    <section className={s.card}><h2>REC — choisir un jour</h2>
      <p>Réservation horaire en studio. Première mise à plat si les 20 dernières minutes sont disponibles. Pour un mix ou un master à distance, choisissez la prestation dédiée.</p>
      <div className={s.month}><button type="button" aria-label="Mois précédent" disabled={month<=today.slice(0,7)} onClick={()=>setMonth(adjacentMonth(month,-1))}>←</button>
        <strong aria-live="polite">{monthName.format(new Date(month+"-01T12:00:00Z"))}</strong>
        <button type="button" aria-label="Mois suivant" onClick={()=>setMonth(adjacentMonth(month,1))}>→</button></div>
      <div className={s.grid}>{["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map(d=><small key={d}>{d}</small>)}
        {Array.from({length:offset},(_,i)=><span key={"empty"+i}/>)}
        {Array.from({length},(_,i)=>{
          const iso=month+"-"+String(i+1).padStart(2,"0");
          return <button type="button" key={iso} disabled={iso<today} aria-pressed={day===iso}
            aria-label={dateLabel.format(new Date(iso+"T12:00:00Z"))} onClick={()=>{setDay(iso);clear();}}>{i+1}</button>;
        })}
      </div>
      <div className={s.pair}><label>Début · heure de Paris<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label>
        <label>Durée en heures<input type="number" min={minimumStudioHours} step="1" value={hours} onChange={e=>setHours(e.target.value)} required/></label></div>
      <div className={s.total} aria-live="polite"><strong>{price || "Durée en heures entières"}</strong>
        <span>{start && validEnd ? display.format(start)+" → "+display.format(end) : day ? dateLabel.format(new Date(day+"T12:00:00Z")) : "40 €/h · 2 h minimum"}</span></div>
    </section>
    <section className={s.details}><h2>Votre enregistrement</h2>
      <label>Nom ou nom d’artiste<input name="artist" autoComplete="name" required maxLength={100}/></label>
      <label>Email de réponse<input name="email" type="email" autoComplete="email" required maxLength={180}/></label>
      <label>Type de session<select name="service"><option>Prise de voix</option><option>Production musicale</option><option>Autre projet studio</option></select></label>
      <label>Un mot sur le projet (facultatif)<textarea name="note" rows={2} maxLength={600}/></label>
      <button disabled={checking} className="button button--ink">{checking ? "Vérification en cours…" : "Relire ma demande"}</button>
      {error && <p role="alert">{error}</p>}
      {draft && <div className={s.review} aria-live="polite"><h3>Transmettre à Tom</h3><p>{notice}</p><p className={s.summary}>{draft.body}</p>
        <a className="button button--ink" href={draft.calendar} target="_blank" rel="noreferrer">Ouvrir l’invitation Google Agenda ↗</a>
        <p>Dans Google Agenda, enregistrez puis envoyez l’invitation au studio. Tom vous confirme la session ou propose un autre horaire.</p>
        <a href={draft.email}>Envoyer la demande par email</a>
      </div>}
    </section>
  </form>;
}
