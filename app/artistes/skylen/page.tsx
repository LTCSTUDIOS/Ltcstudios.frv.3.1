import Link from "next/link";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

export default function Skylen() {
  return <>
    <section className={s.cover}><div><p>Artiste · Rap</p><h1>Skylen.</h1>
      <p>Chez Skylen, la spiritualité côtoie la rage. Avec SeaKlone, il passe de l’écriture en solo aux morceaux à deux, du Trièves aux environs de Madrid.</p>
      <Link href="/booking?artiste=skylen#scene" className="button button--paper">Proposer une date à Skylen →</Link></div>
      <aside><h2>En résidence</h2><p>Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble.</p><Link href="/residences">Lire le carnet de résidence →</Link></aside>
    </section>
  </>;
}
