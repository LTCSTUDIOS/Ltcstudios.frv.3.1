import LaunchInterest from "../components/LaunchInterest";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/Elements";
import {editionCampaigns,campaignProgress} from "../data/edition-campaigns";

export const metadata: Metadata = {
  title:"Merch",
  description:"Les futures collections de LTC Studios et des artistes. Objets, éditions musicales et vêtements.",
  alternates:{canonical:"/merch"},
};
const collections = [
  {id:"ltc",name:"LTC Studios",text:"Objets et éditions de la maison.",href:"/ltc-studios"},
  {id:"seaklone",name:"SeaKlone",text:"Collections autour des œuvres et des projets.",href:"/artistes/seaklone"},
  {id:"skylen",name:"Skylen",text:"Objets et créations visuelles à imaginer avec l’artiste.",href:"/artistes/skylen"},
  {id:"wolfibeat",name:"WOLFIBEAT",text:"Éditions instrumentales, drum kits, packs de samples et guides PDF.",href:"/beatmakers/wolfibeat"},
];
export default function MerchPage(){
  return <>
    <PageHero index="SHOP" eyebrow="LTC Studios · Collections" title="Merch." introduction="Des objets qui prolongent les œuvres. Les collections sont en préparation : aucune commande n’est ouverte actuellement."/>
    <section className="content-section" aria-labelledby="edition-title">
      <p className="eyebrow">LTC / PHYSICAL EDITIONS</p><h2 id="edition-title">Construire les prochaines éditions ensemble.</h2>
      <p>Les futures campagnes afficheront les quantités confirmées et leur progression vers un objectif de fabrication. Les réservations gratuites et les commandes payées seront comptabilisées séparément. Aucune commande ouverte actuellement.</p>
      <div className="brand-grid">{editionCampaigns.map(c=>{const progress=campaignProgress(c.target,c.confirmedUnits);return <article key={c.id} id={c.id} className="brand-card merch-collection" data-edition={c.universe}>
       <div><p className="eyebrow">Édition / En préparation</p><h3>{c.title}</h3><p>{c.description}</p></div>
       {progress!==null?<div><p>{c.confirmedUnits} / {c.target} éditions · {progress} %</p><progress aria-label={"Progression "+c.title} max={100} value={progress} style={{width:"100%",accentColor:"currentColor"}}/></div>:<div><div aria-hidden="true" style={{height:8,borderRadius:4,border:"1px solid currentColor",opacity:.45}}/><p>{c.target ? "Objectif du lot : "+c.target+" exemplaires. Commandes non ouvertes." : "Objectif et compteur non activés."}</p></div>}
       <small>{c.id==="seaklone-residents-cd"?"Numérotation continue · Envoi par lots de 15 après ouverture des commandes.":c.universe==="seaklone"?"Expéditions groupées envisagées autour du 15 et de la fin du mois.":"Fabrication après validation du seuil, des conditions et du fournisseur."}</small>
       <LaunchInterest topicId={c.id} topic={c.title}/>
      </article>})}</div>
    </section>
    <section className="content-section" aria-labelledby="digital-editions"><p className="eyebrow">LTC / DIGITAL EDITIONS</p><h2 id="digital-editions">Les œuvres en édition numérique.</h2><p>Éditions audio, livrets et contenus complémentaires en préparation. Aucun téléchargement payant ni commande ouverte.</p><LaunchInterest topicId="ltc-digital-editions" topic="Éditions musicales numériques LTC Studios"/><Link className="text-link" href="/academy">Guides et ressources Academy →</Link></section>
    <section className="content-section" aria-label="Collections en préparation">
      <div className="brand-grid">
        {collections.map(item=><article className="brand-card merch-collection" id={item.id} key={item.id}>
          <div><p className="eyebrow">En préparation</p><h2>{item.name}</h2><p>{item.text}</p></div>
          <Link className="text-link" href={item.href}>Découvrir l’univers →</Link>
        </article>)}
      </div>
    </section>
  </>;
}
