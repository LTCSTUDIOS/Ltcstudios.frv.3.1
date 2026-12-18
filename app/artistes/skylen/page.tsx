import {Copy,LocalNav} from "../../i18n/Language";
import Link from "next/link";
import {Library} from "../../components/OfficialMusic";
import {skySongs} from "../../data/catalog";
import SkylenGallery from "../../components/SkylenGallery";
import {getSkyPresentation} from "../../data/skylen-media.server";
import SkylenVideo from "../../components/SkylenVideo";
import ClipOffers from "./ClipOffers";
import SkylenBiography from "../../components/SkylenBiography";
import s from "../../components/carnet.module.css";

export const metadata = { title: "Skylen · Artiste", alternates: { canonical: "/artistes/skylen" } };

export default function Skylen() {
  return <>
    <SkylenVideo presentation={getSkyPresentation()} />
    <LocalNav className="sky-frame-nav" label="Explorer Skylen"><Link href="/artistes/skylen/sorties"><small>01 / SOUND</small><Copy text="Musique ↗"/></Link><a target="_blank" rel="noopener noreferrer" href="https://linktr.ee/skylenthecreator"><small>02 / WORLD</small><Copy text="Créations ↗"/></a><Link href="/artistes/skylen/booking#scene"><small>03 / LIVE</small><Copy text="Scène ↗"/></Link></LocalNav>
    <ClipOffers/>
    <section id="bio" className={s.cover}><div><p><Copy text="Artiste · Beatmaker · Graphiste"/></p><h1>SKYLEN.</h1>
      <SkylenBiography/>
      <p><Copy text="Retrouvez les chaînes musique, réseaux et booking sur la télécommande."/></p></div>
      <aside><h2><Copy text="En résidence"/></h2><p><Copy text="Deux artistes, un studio mobile et un lieu pour écrire et enregistrer ensemble."/></p><Link href="/residences"><Copy text="Lire le carnet de résidence →"/></Link></aside>
    </section>
    <section className="content-section content-section--ink" id="discographie"><p className="eyebrow">SKYLEN. / MUSIC</p><h2><Copy text="Discographie."/></h2><Library items={skySongs}/></section>
    <SkylenGallery />
  </>;
}
