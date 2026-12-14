import Link from "next/link";
import SkylenGallery from "../../components/SkylenGallery";
import {getSkyPresentation} from "../../data/skylen-media.server";
import SkylenVideo from "../../components/SkylenVideo";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

export default function Skylen() {
  return <>
    <SkylenVideo presentation={getSkyPresentation()} />
    <section id="bio" className={s.cover}><div><p>Artiste · Beatmaker · Graphiste</p><h1>SKYLEN.</h1>
      <p>Chez Skylen, la spiritualité côtoie la rage. Avec SeaKlone, il passe de l’écriture en solo aux morceaux à deux, du Trièves aux environs de Madrid.</p>
      <p>Retrouvez les chaînes musique, réseaux et booking sur la télécommande.</p></div>
      <aside><h2>En résidence</h2><p>Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble.</p><Link href="/residences">Lire le carnet de résidence →</Link></aside>
    </section>
    <SkylenGallery />
  </>;
}
