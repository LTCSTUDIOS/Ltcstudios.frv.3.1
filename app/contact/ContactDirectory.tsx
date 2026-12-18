"use client";
import {useLanguage} from "../i18n/Language";
import {useState} from "react";
import Link from "next/link";
import {PageHero,PlatformList} from "../components/Elements";
import {site,platformLinks} from "../data/site";
const copy={
 fr:{eyebrow:"Contact professionnel",title:"Commençons par comprendre le projet.",intro:"Choisissez votre démarche. Préparez votre demande après avoir découvert les étapes.",prepare:"Préparer maintenant",follow:"Suivre la maison",direct:"Adresse directe",lang:"Langue de la page",artist:"Choisir un artiste",choose:"Sélectionner",steps:"Le processus",request:"La demande reste à confirmer par LTC.",reasons:[
 ["Projet musical","Présenter un titre, un EP ou une collaboration.","Présentez votre intention et votre projet. Indiquez vos besoins, votre échéance et les liens utiles. LTC étudie la proposition et vous répond."],
 ["Production musicale","Licence, adaptation ou composition sur mesure.","Explorez le catalogue WOLFIBEAT. Précisez l'instrumentale ou votre brief, puis discutez des droits et du tarif avant validation."],
 ["Studio & mixage","Prise de son, mixage, mastering.","Choisissez la prestation et indiquez votre lieu, vos disponibilités et votre projet. LTC confirme le créneau et les conditions avant la session."],
 ["Inviter un artiste","Concert, featuring, interview ou live filmé.","Sélectionnez un artiste. Présentez le format, la date, le lieu et votre budget. La proposition est étudiée avec l'artiste avant confirmation."],
 ["Partenariat","Catalogue, média, lieu ou collaboration.","Présentez votre structure, votre proposition, les objectifs communs et les conditions envisagées. Un échange permet de définir la suite."]
 ]},
 en:{eyebrow:"Professional enquiries",title:"Tell us about your project.",intro:"Choose an enquiry and discover the process before preparing your request.",prepare:"Prepare now",follow:"Follow the house",direct:"Direct email",lang:"Page language",artist:"Choose an artist",choose:"Select",steps:"The process",request:"LTC must confirm your request.",reasons:[
 ["Music project","Pitch a track, EP or collaboration.","Describe your idea, needs, timeline and relevant links. LTC reviews your proposal and responds."],
 ["Music production","Licensing, adaptation or custom production.","Explore the WOLFIBEAT catalogue. Identify a beat or describe your brief, then agree on rights and pricing."],
 ["Studio & mixing","Recording, mixing and mastering.","Choose the service, location and availability. LTC confirms the session and terms."],
 ["Invite an artist","Concert, feature, interview or filmed session.","Select an artist. Describe the format, date, location and budget. The artist reviews the proposal before confirmation."],
 ["Partnership","Catalogue, media, venue or collaboration.","Introduce your organisation, proposal, shared goals and proposed terms. We discuss the next steps together."]
 ]},
 es:{eyebrow:"Contacto profesional",title:"Cuéntanos tu proyecto.",intro:"Elige el motivo de contacto y descubre el proceso antes de preparar tu solicitud.",prepare:"Preparar ahora",follow:"Sigue a la casa",direct:"Correo directo",lang:"Idioma de la página",artist:"Elegir artista",choose:"Seleccionar",steps:"El proceso",request:"LTC debe confirmar tu solicitud.",reasons:[
 ["Proyecto musical","Presentar un tema, EP o colaboración.","Describe tu idea, necesidades, plazos y enlaces relevantes. LTC estudia la propuesta y responde."],
 ["Producción musical","Licencias, adaptaciones o composiciones a medida.","Explora el catálogo WOLFIBEAT. Elige una instrumental o describe tu proyecto y acuerda los derechos y el precio."],
 ["Estudio y mezcla","Grabación, mezcla y masterización.","Elige el servicio, lugar y disponibilidad. LTC confirma la sesión y las condiciones."],
 ["Invitar a un artista","Concierto, colaboración, entrevista o sesión filmada.","Selecciona un artista. Indica el formato, fecha, lugar y presupuesto. El artista estudia la propuesta antes de confirmarla."],
 ["Colaboración","Catálogo, medio, espacio o colaboración.","Presenta tu organización, propuesta, objetivos comunes y condiciones previstas. Hablaremos sobre los siguientes pasos."]
 ]}
} as const;
const artists=[{id:"seaklone",name:"SeaKlone"},{id:"skylen",name:"SKYLEN."},{id:"both",name:"SeaKlone × SKYLEN."}];
export default function ContactDirectory(){
 const {locale,choose:setLocale}=useLanguage();
 const [artist,setArtist]=useState("");
 const t=copy[locale];
 const links=[`mailto:${site.email}?subject=${encodeURIComponent("Projet musical — LTC Studios")}`,"/beatmakers/wolfibeat#brief","/ingenieurs-son/tom-a-la-prod#brief",artist?"/booking?artiste="+artist+"#scene":"",`mailto:${site.email}?subject=${encodeURIComponent("Partenariat — LTC Studios")}`];
 return <div lang={locale}>
 <PageHero index="06" eyebrow={t.eyebrow} title={t.title} introduction={t.intro}/>
 <section className="content-section" style={{paddingBlock:"1rem"}}><div role="group" aria-label={t.lang} style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}>{(["fr","en","es"] as const).map(l=><button type="button" className="clip-inline" key={l} lang={l} aria-pressed={locale===l} onClick={()=>setLocale(l)}>{({fr:"Français",en:"English",es:"Español"})[l]}{locale===l?" ✓":""}</button>)}</div></section>
 <section className="contact-directory content-section">{t.reasons.map(([title,desc,process],i)=><details key={i} style={{borderBottom:"1px solid currentColor",padding:"1rem 0"}}><summary style={{cursor:"pointer",minHeight:44}}><small>{String(i+1).padStart(2,"0")} · </small><strong>{title}</strong><p>{desc}</p></summary><div style={{padding:"1rem 0",maxWidth:"60ch"}}><h3>{t.steps}</h3><p>{process}</p>{i===3&&<label style={{display:"grid",gap:".5rem",marginBlock:"1rem"}}>{t.artist}<select value={artist} onChange={e=>setArtist(e.target.value)}><option value="">{t.choose}</option>{artists.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>}<p>{t.request}</p>{links[i]?(links[i].startsWith("/")?<Link className="button button--ink" href={links[i]}>{t.prepare} ↗</Link>:<a className="button button--ink" href={links[i]}>{t.prepare} ↗</a>):<button type="button" className="button button--ink" disabled>{t.prepare}</button>}</div></details>)}</section>
 <section className="direct-contact content-section content-section--ink"><div><p className="eyebrow eyebrow--light">{t.direct}</p><a href={"mailto:"+site.email}>{site.email}</a></div><div><p className="footer-label">{t.follow}</p><PlatformList links={[...platformLinks.ltc,{label:"Email",href:"mailto:"+site.email}]} label={t.follow}/></div></section>
 </div>;
}
