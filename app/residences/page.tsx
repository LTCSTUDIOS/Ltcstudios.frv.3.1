import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import ProjectBrief from "../components/ProjectBrief";
import styles from "../components/carnet.module.css";

export const metadata: Metadata = {
  title: "Résidences de création",
  description: "Du Trièves aux environs de Madrid, le carnet de résidence de SeaKlone et Skylen.",
  alternates: { canonical: "/residences" },
};
export default function Residences() {
  return <>
    <section className={styles.cover}><div><p>LTC Studios · Carnet de création</p><h1>Les résidences.</h1>
      <p>Partir avec de quoi enregistrer. Habiter un lieu quelques jours. Lui laisser une place dans les morceaux.</p>
      <a href="#carnet">Lire le carnet ↓</a></div>
      <figure><Image src="/media/residences/madrid/studio/micro-grand-angle.webp" width={850} height={850} priority alt="Micro au centre du salon transformé en studio"/><figcaption>Le studio mobile installé en résidence · décembre 2026</figcaption></figure>
    </section>
    <section id="carnet" className={styles.journal}><p className="eyebrow">Carnet des résidences</p><h2>Du Trièves au lac de San Juan.</h2>
      <article><div><small>Espagne · Novembre 2026</small><h3>Autour de Madrid</h3></div><div><p>SeaKlone et Skylen alternent écriture solo et featurings. Après Madrid, ils installent leur matériel près du lac de San Juan et envisagent une session filmée en extérieur.</p><Link href="/artistes/seaklone">Découvrir SeaKlone →</Link><p><Link href="/artistes/skylen">Découvrir Skylen →</Link></p></div></article>
      <article><div><small>France · Novembre 2026</small><h3>Le Trièves</h3></div><div><p>Avant l’Espagne, une cabane dans le Trièves a accueilli leurs sessions. Le matériel mobile permet de garder la prise de voix à portée de main.</p><Link href="/ingenieurs-son/tom-a-la-prod#session-mobile">Voir une session mobile →</Link></div></article>
      <h2>Journal photo</h2>
      <div className={styles.photos}>{[
        ["production/arrangement","Construction d’une instrumentale sur le portable"],
        ["studio/prise-voix","Le micro face à la session multipiste"],
        ["studio/poele","Le poste de travail près du poêle"],
        ["portraits/micro","Au micro, vu au fisheye"],
        ["portraits/intruso","Devant l’Intruso Bar à Madrid"],
      ].map(([file,caption])=><figure key={file}><Image src={`/media/residences/madrid/${file}.webp`} width={850} height={850} alt={caption}/><figcaption>{caption}</figcaption></figure>)}</div>
      <details className={styles.more}><summary>Voir les autres photos de la résidence</summary><div className={styles.photos}>
        {[
          ["studio/table-ecriture","La table d’écriture en fin de soirée"],
          ["studio/vue-ensemble","Le salon pendant une session de nuit"],
          ["portraits/mouvement","Portrait en mouvement"],
          ["studio/carnet","Carnet et micro à côté du poêle"],
        ].map(([file,caption])=><figure key={file}><Image loading="lazy" src={`/media/residences/madrid/${file}.webp`} width={850} height={850} alt={caption}/><figcaption>{caption}</figcaption></figure>)}
      </div></details>
    </section><ProjectBrief brand="residences" />
  </>;
}
