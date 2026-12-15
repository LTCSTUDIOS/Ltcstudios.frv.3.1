import Link from "next/link";
import OfficialMusic from "../../components/OfficialMusic";
import {singles} from "../../data/skylen";
import SkylenGallery from "../../components/SkylenGallery";
import {getSkyPresentation} from "../../data/skylen-media.server";
import SkylenVideo from "../../components/SkylenVideo";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

export default function Skylen() {
  return <>
    <SkylenVideo presentation={getSkyPresentation()} />
    <nav className="sky-frame-nav" aria-label="Explorer Skylen"><Link href="/artistes/skylen/sorties"><small>01 / SOUND</small>Musique ↗</Link><a target="_blank" rel="noopener noreferrer" href="https://linktr.ee/skylenthecreator"><small>02 / WORLD</small>Créations ↗</a><Link href="/artistes/skylen/booking#scene"><small>03 / LIVE</small>Scène ↗</Link></nav>
    <section id="bio" className={s.cover}><div><p>Artiste · Beatmaker · Graphiste</p><h1>SKYLEN.</h1>
      <p>Chez Skylen, la spiritualité côtoie la rage. Avec SeaKlone, il passe de l’écriture en solo aux morceaux à deux, du Trièves aux environs de Madrid.</p>
      <p>Retrouvez les chaînes musique, réseaux et booking sur la télécommande.</p></div>
      <aside><h2>En résidence</h2><p>Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble.</p><Link href="/residences">Lire le carnet de résidence →</Link></aside>
    </section>
    <section className="content-section content-section--ink" id="discographie"><p className="eyebrow">SKYLEN. / MUSIC</p><h2>Discographie.</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:"1rem"}}>{singles.map(([title,id])=><OfficialMusic key={id} title={title} artist="SKYLEN." provider="spotify" url={"https://open.spotify.com/album/"+id} alternatives={id==="2q8qWMEEHGYTxLoUm1fgrf"?[{provider:"amazon",url:"https://music.amazon.es/albums/B0GZKVW3JP"}]:id==="2o9ahkElJIG9Pgo4k2xYx4"?[{provider:"amazon",url:"https://music.amazon.es/albums/B0GSRZ4SDS"}]:id==="7H8qzqWF6f24p0emV0G1t2"?[{provider:"apple",url:"https://music.apple.com/us/song/1767243132"}]:[]}/>)}</div></section>
    <SkylenGallery />
  </>;
}
