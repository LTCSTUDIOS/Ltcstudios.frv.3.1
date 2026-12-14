import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/Elements";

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
