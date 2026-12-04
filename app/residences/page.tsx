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
      <div className={styles.poster}><span>SeaKlone × Skylen</span><strong>Madrid.</strong><span>Novembre 2026</span></div>
    </section>
    <section id="carnet" className={styles.journal}><p className="eyebrow">Carnet des résidences</p><h2>Du Trièves au lac de San Juan.</h2>
      <article><div><small>Espagne · Novembre 2026</small><h3>Autour de Madrid</h3></div><div><p>SeaKlone et Skylen alternent écriture solo et featurings. Après Madrid, ils installent leur matériel près du lac de San Juan et envisagent une session filmée en extérieur.</p><Link href="/marques/seaklone">Découvrir SeaKlone →</Link><p><Link href="/artistes/skylen">Découvrir Skylen →</Link></p></div></article>
      <article><div><small>France · Novembre 2026</small><h3>Le Trièves</h3></div><div><p>Avant l’Espagne, une cabane dans le Trièves a accueilli leurs sessions. Le matériel mobile permet de garder la prise de voix à portée de main.</p><Link href="/marques/tom-a-la-prod#session-mobile">Voir une session mobile →</Link></div></article>
    </section><ProjectBrief brand="residences" />
  </>;
}
