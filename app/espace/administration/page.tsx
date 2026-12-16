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
 const counts=[["Catalogue radio",radioTracks.length],["Éditions en préparation",editionCampaigns.filter(c=>c.status==="preparation").length],["Disciplines Academy",schools.length]];
 return <><section className={s.cover}><div><p>LTC STUDIOS / FOUNDER CONTROL</p><h1>Control room.</h1><p>Vue de pilotage du site et de ses univers. Accès personnel du fondateur.</p><Link className="button button--paper" href="/espace">Mon espace →</Link></div><aside><h2>Inventaire actuel</h2>{counts.map(([label,count])=><p key={label}>{label} · <strong>{count}</strong></p>)}{launchEnabled() && <p><a href="/espace/administration/launch-interest">Exporter le registre de lancement (CSV)</a></p>}<p>Lecture seule · Données issues du catalogue du site. Aucun chiffre de vente estimé.</p></aside></section><section className="content-section"><div className="brand-grid">{[["SeaKlone","/artistes/seaklone"],["WOLFIBEAT","/beatmakers/wolfibeat"],["TaLP","/ingenieurs-son/tom-a-la-prod"],["SKYLEN.","/artistes/skylen"],["LTC Academy","/academy"],["LTC Club","/club"],["Éditions","/merch"],["Radio","/radio"]].map(([label,href])=><Link className="brand-card" key={href} href={href}><h2>{label}</h2><p>Ouvrir l’univers →</p></Link>)}</div></section><section className={s.journal}><h2>Catalogue radio</h2>{radioTracks.map(t=><article key={t.id}><h3>{t.title}</h3><div><p>{t.artist}</p><p>{t.universes.join(" · ")}</p><p>Sortie : {t.releaseStatus??"non vérifiée"}</p><p>{(t.credits??[]).map(c=>c.role+": "+c.name).join(" · ")||"Crédits non renseignés"}</p></div></article>)}</section></>;
}
