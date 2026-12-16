import ProgramDraft from "./ProgramDraft";
import {available} from "../access";
import {resources} from "../../data/academy";
import {config} from "../../academy/pdf-test/server";
import {register} from "../../data/rotation";
import Link from "next/link";
import {notFound} from "next/navigation";
import {currentMember} from "../access";
import {isFounder} from "../member-model";
import {launchEnabled} from "../../launch/store";
import {radioTracks} from "../../data/media";
import {editionCampaigns} from "../../data/edition-campaigns";
import {schools} from "../../components/AcademySchool";
import s from "../../components/carnet.module.css";
export const dynamic="force-dynamic";
export const metadata={title:"LTC / Founder control",robots:{index:false,follow:false}};
export default async function Founder(){
 const member=await currentMember();
 if(!isFounder(member))notFound();
 const calendar=Boolean(process.env.LTC_GOOGLE_STUDIO_CALENDAR_ID && process.env.LTC_GOOGLE_SERVICE_EMAIL && process.env.LTC_GOOGLE_PRIVATE_KEY);
 const counts=[["Catalogue radio",radioTracks.length],["Éditions en préparation",editionCampaigns.filter(c=>c.status==="preparation").length],["Disciplines Academy",schools.length]];
 return <><section className={s.cover}><div><p>LTC STUDIOS / FOUNDER CONTROL</p><h1>Control room.</h1><p>Vue de pilotage du site et de ses univers. Accès personnel du fondateur.</p><Link className="button button--paper" href="/espace">Mon espace →</Link></div><aside><h2>Inventaire actuel</h2>{counts.map(([label,count])=><p key={label}>{label} · <strong>{count}</strong></p>)}{launchEnabled() && <p><a href="/espace/administration/launch-interest">Exporter le registre de lancement (CSV)</a></p>}<p>Lecture seule · Données issues du catalogue du site. Aucun chiffre de vente estimé.</p></aside></section><section className="content-section"><div className="brand-grid">{[["SeaKlone","/artistes/seaklone"],["WOLFIBEAT","/beatmakers/wolfibeat"],["TaLP","/ingenieurs-son/tom-a-la-prod"],["SKYLEN.","/artistes/skylen"],["LTC Academy","/academy"],["LTC Club","/club"],["Éditions","/merch"],["Radio","/radio"]].map(([label,href])=><Link className="brand-card" key={href} href={href}><h2>{label}</h2><p>Ouvrir l’univers →</p></Link>)}</div></section><section className={s.journal}>
   <h2>Services et publications</h2>
   <article><h3>Configuration</h3><div>
     <p>Accès membre · {available()?"Configuré":"Indisponible"}</p>
     <p>Registre des alertes · {launchEnabled()?"Activé":"Désactivé"}</p>
     <p><Link href="/reserver">Réservations ↗</Link> · Agenda {calendar?"configuré":"non configuré"}</p>
     <p>PDF en test · {config()?"Configuré":"Désactivé"}</p>
     <small>Configuration uniquement. Aucun appel externe ni vérification de disponibilité.</small>
   </div></article>
   <article><h3>Academy</h3><div>{resources.map(item=><p key={item.id}>{item.title} · v{item.version} · {item.access==="free"?<a href={item.file} target="_blank" rel="noopener noreferrer">Publié ↗</a>:"Démo privée hors production"}</p>)}</div></article>
   <article><h3>Décisions radio</h3><div>{Object.entries(register).filter(([,v])=>v.status!=="PUBLIC").map(([id,v])=><p key={id}>{id} · {v.status}</p>)}</div></article>
 </section>
 <ProgramDraft timestamp={new Date().getTime()}/>
 <section className={s.journal}><h2>Catalogue radio</h2>{radioTracks.map(t=><article key={t.id}><h3>{t.title}</h3><div><p>{t.artist}</p><p>{t.universes.join(" · ")}</p><p>Sortie : {t.releaseStatus??"non vérifiée"}</p><p>{(t.credits??[]).map(c=>c.role+": "+c.name).join(" · ")||"Crédits non renseignés"}</p></div></article>)}</section></>;
}
