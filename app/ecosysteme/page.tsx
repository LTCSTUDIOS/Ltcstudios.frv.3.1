import Link from "next/link";
import Image from "next/image";
import { brands } from "../data/site";
import s from "./directory.module.css";

export const metadata = { title: "Écosystème", alternates: { canonical: "/ecosysteme" } };
const entries = [
  ...brands.map(b => ({name:b.name, href:b.href, caption:b.cta})),
  {name:"LTC Residencies", href:"/residences", caption:"Proposer un lieu ou rejoindre une résidence"},
  {name:"LTC Academy", href:"/academy", caption:"Préparer ses pistes et ses sessions"},
  {name:"Sessions studio", href:"/reserver", caption:"Réserver avec Tom à la Prod"},
  {name:"Skylen", href:"/artistes/skylen", caption:"Artiste · résidences et scène"},
  {name:"Scène & booking", href:"/booking", caption:"Proposer une date à SeaKlone ou Skylen"},
  {name:"Mon espace", href:"/espace", caption:"Retrouver mon projet"},
];
export default function Ecosystem() {
  return <div className={s.directory}>
    <header className={s.hero}><div><p>La maison indépendante</p><h1>Les univers<br/>de LTC.</h1></div>
      <Image src="/images/archive-artifact.webp" width={1200} height={1200} alt="" priority/></header>
    <nav className={s.grid} aria-label="Explorer les univers">{entries.map(e =>
      <Link key={e.href} href={e.href}><h2>{e.name}</h2><span>{e.caption} →</span></Link>)}</nav>
    <section className={s.future}><h2>Projets à l’étude</h2><p>LTC Social Club · LTC Studio Design · LTC Habitat</p></section>
  </div>;
}
