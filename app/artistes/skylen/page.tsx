import Link from "next/link";
import SkylenVideo from "../../components/SkylenVideo";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

export default function Skylen() {
  return <>
    <SkylenVideo />
    <nav className="sky-frame-nav" aria-label="Explorer Skylen"><Link href="/artistes/skylen/sorties"><small>01 / SOUND</small>Musique ↗</Link><a href="https://linktr.ee/skylenthecreator"><small>02 / WORLD</small>Créations ↗</a><Link href="/booking?artiste=skylen#scene"><small>03 / LIVE</small>Scène ↗</Link></nav>
    <section className={s.cover}><div><p>Artiste · Beatmaker · Graphiste</p><h1>Skylen.</h1>
      <p>Chez Skylen, la spiritualité côtoie la rage. Avec SeaKlone, il passe de l’écriture en solo aux morceaux à deux, du Trièves aux environs de Madrid.</p>
      <a className="button button--paper" href="https://linktr.ee/skylenthecreator">Musique et réseaux · Linktree ↗</a>
      <p><a href="https://soundcloud.com/skylenthecreator/go-tosa">Écouter #Go$Tosa ↗</a></p>
      <p id="sorties"><Link href="/artistes/skylen/sorties">Toutes les sorties →</Link></p>
      <Link href="/booking?artiste=skylen#scene">Proposer une date à Skylen →</Link></div>
      <aside><h2>En résidence</h2><p>Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble.</p><Link href="/residences">Lire le carnet de résidence →</Link></aside>
    </section>
  </>;
}
