import Link from "next/link";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

const singles = [
  ["#Go$Tosa", "25twLJR2RgWkRx4mKQ3Wp4"],
  ["Chugjug", "7pHLPoLb3PKJQ65msmokRV"],
  ["Whatuwant?", "2q8qWMEEHGYTxLoUm1fgrf"],
  ["#R!$Eupfree$Tyle!", "2o9ahkElJIG9Pgo4k2xYx4"],
  ["#W@$$Up", "1Sm70bljgosqx7icThcToi"],
  ["Cora & Mente", "7H8qzqWF6f24p0emV0G1t2"],
];

export default function Skylen() {
  return <>
    <section className={s.cover}><div><p>Artiste · Beatmaker · Graphiste</p><h1>Skylen.</h1>
      <p>Chez Skylen, la spiritualité côtoie la rage. Avec SeaKlone, il passe de l’écriture en solo aux morceaux à deux, du Trièves aux environs de Madrid.</p>
      <a className="button button--paper" href="https://linktr.ee/skylenthecreator">Musique et réseaux · Linktree ↗</a>
      <p><a href="https://soundcloud.com/skylenthecreator/go-tosa">Écouter #Go$Tosa ↗</a></p>
      <Link href="/booking?artiste=skylen#scene">Proposer une date à Skylen →</Link></div>
      <aside><h2>En résidence</h2><p>Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble.</p><Link href="/residences">Lire le carnet de résidence →</Link></aside>
    </section>
    <section className={s.journal} aria-labelledby="sorties">
      <h2 id="sorties">Singles</h2>
      <ul>{singles.map(([title, id]) => <li key={id}><a href={`https://open.spotify.com/album/${id}`}>{title} · Spotify ↗</a></li>)}</ul>
    </section>
  </>;
}
