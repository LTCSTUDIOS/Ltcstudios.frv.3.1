import Link from "next/link";
import Image from "next/image";
import { creativeUniverses } from "../data/site";
import s from "./directory.module.css";

export const metadata = { title: "Artistes & créatifs", alternates: { canonical: "/ecosysteme" } };

const resources = [
  {name:"LTC Studios", href:"/ltc-studios", caption:"Découvrir la maison indépendante"},
  {name:"LTC Residencies", href:"/residences", caption:"Proposer un lieu ou rejoindre une résidence"},
  {name:"LTC Academy", href:"/academy", caption:"Préparer ses pistes et ses sessions"},
  {name:"Sessions studio", href:"/reserver", caption:"Réserver avec Tom à la Prod"},
  {name:"Scène & booking", href:"/booking", caption:"Proposer une date à SeaKlone ou Skylen"},
  {name:"Mon espace", href:"/espace", caption:"Retrouver mon projet"},
];

export default function Ecosystem() {
  return <div className={s.directory} data-ltc-star-map>
    <header className={s.hero}><div><p>LTC Studios · Univers 01</p><h1>Artistes &amp;<br/>créatifs.</h1></div>
      <Image src="/images/archive-artifact.webp" width={1200} height={1200} alt="" priority/></header>
    <section className="creative-directory" aria-labelledby="creative-directory-title">
      <h2 id="creative-directory-title">Atlas des univers.</h2>
      <nav className={s.atlas} aria-label="Univers des artistes et créatifs">{creativeUniverses.map(e =>
        <Link key={e.href} href={e.href}><span className={s.reference} aria-hidden="true">LTC / {e.index}</span><div><h3>{e.name}</h3><span>{e.role}</span></div><span className={s.destination}>{e.cta} <span aria-hidden="true">↗</span></span></Link>)}</nav>
    </section>
    <section className="creative-directory" aria-labelledby="creative-resources-title">
      <h2 id="creative-resources-title">La maison et ses ressources.</h2>
      <nav className={s.grid} aria-label="Ressources LTC">{resources.map(e =>
        <Link key={e.href} href={e.href}><h2>{e.name}</h2><span>{e.caption} →</span></Link>)}</nav>
    </section>
    <section className={s.future}><h2>Projets à l’étude</h2><p>LTC Social Club · LTC Studio Design · LTC Habitat</p></section>
  </div>;
}
