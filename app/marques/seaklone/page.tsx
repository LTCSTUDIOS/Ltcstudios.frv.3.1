import IdentityGallery from "../../components/IdentityGallery";
import Link from "next/link";
import {Stage,Archive} from "../../components/Stage";
import OfficialClip from "../../components/OfficialClip";
import styles from "./cinema.module.css";
import OfficialMusic from "../../components/OfficialMusic";
import tracks from "../../data/seaklone-tracks.json";
import ProjectBrief from "../../components/ProjectBrief";
import type { Metadata } from "next";
import {
  PlatformList,
  SectionHeading,
  TextLink,
} from "../../components/Elements";
import { platformLinks, projects } from "../../data/site";

export const metadata: Metadata = {
  title: "SeaKlone",
  description:
    "SeaKlone est le projet artistique fondateur de LTC Studios : un rap introspectif, mélancolique et cinématique.",
  alternates: { canonical: "/artistes/seaklone" },
};

export default function SeaKlonePage() {
  const seakloneProjects = projects.filter(
    (project) => project.owner === "SeaKlone",
  );

  // Official album destinations, not track URLs with the track query stripped.
  const albumUrls = ["https://music.apple.com/us/album/vide-feat-prod-prymus-ep/6780505570","https://music.apple.com/us/album/faux-d%C3%A9part-ep/1893363039","https://music.apple.com/us/album/r%C3%A9sidents-feat-prod-by-ojeez-ii-ep/1880414360"];
  // Release links from each official Dibsteur SmartLink (checked 2026-12-15).
  // External services use direct links; the Apple and Spotify embeds remain opt-in.
  const platformDestinations = {
    "VIDE": [
      {provider:"spotify",url:"https://open.spotify.com/album/57iaJXHFXBzGLpltpy7f8a"},
      {provider:"deezer",url:"https://www.deezer.com/album/1006178321"},
      {provider:"amazon",url:"https://music.amazon.com/albums/B0H5CSTNCM"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_lH_spxB7EUe0P8j305bHM9QoKLy1hgvCg"},
      {provider:"tidal",url:"https://tidal.com/album/533637556/u"},
      {provider:"soundcloud",url:"https://on.soundcloud.com/zlVQWlJqz9dMA7EBs1"}
    ],
    "FAUX DÉPART": [
      {provider:"spotify",url:"https://open.spotify.com/album/73Q1jKDyOACiAYs1RleFPT"},
      {provider:"deezer",url:"https://www.deezer.com/album/961407441"},
      {provider:"amazon",url:"https://music.amazon.fr/albums/B0GX78XCLX"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_kHGKzp30J70nApmY5lwAuU99QL45P2bN4"},
      {provider:"tidal",url:"https://tidal.com/album/515875388/u"},
      {provider:"soundcloud",url:"https://linktw.in/ArjiCZ"}
    ],
    "RÉSIDENTS": [
      {provider:"spotify",url:"https://open.spotify.com/album/776vxYKF71Je7ecBkpV6dW"},
      {provider:"deezer",url:"https://www.deezer.com/album/928114681"},
      {provider:"amazon",url:"https://music.amazon.fr/albums/B0GQCW6BXP"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_mMxMl2M6OIKSk_L3bGw7-K2oTlQafY5gw"},
      {provider:"tidal",url:"https://tidal.com/album/502588038/u"},
      {provider:"soundcloud",url:"https://on.soundcloud.com/Ax4IDEzTFaKToeTifW"}
    ]
  } as const;
  const records = (["VIDE","FAUX DÉPART","RÉSIDENTS"] as const).map((title,i)=>({
    title,appleUrl:albumUrls[i],cover:"/media/seaklone/"+["vide-cover.webp","faux-depart.jpg","residents.jpg"][i],
    tracks:tracks.filter(t=>t.ep&&t.release===title).map(t=>t.release==="FAUX DÉPART"?t.title+" · prod. KYLO · REC / MIX / MASTER TaLP · LTC Studios":t.title)
  }));
  const latest = seakloneProjects.find(project => project.isLatestRelease);
  const listen = latest?.links.find(link => link.label === "Écouter le projet");

  return (
    <>
      <Stage className={styles.cinema+" polar"}>
        <div className={styles.identity}><p className="eyebrow">CYCLONE ARCHIVE　/　01</p><h1>SeaKlone<span>.</span></h1><p className={styles.tagline}>Dire vrai, même quand la forme tremble.</p><p className={styles.intro}>Du rap français où le piano, les silences et la voix portent des textes sur le manque et les liens qui restent.</p><Archive items={records}/></div>
        <OfficialClip featured />
        <div className={styles.actions}>
        {listen && <a target="_blank" rel="noopener noreferrer" className="button button--paper" href={listen.href}>Écouter {latest?.title}</a>}
        <Link href="/projets/vide">Découvrir l’EP VIDE</Link>
        <Link href="/artistes/seaklone/booking">Press kit · Booking</Link>
        <a href="#clip">Voir le clip de VIDE ↓</a>
        <a target="_blank" rel="noopener noreferrer" href="https://linktr.ee/SeaKlone.ltc">Linktree ↗</a>
        <Link href="/artistes/seaklone/sorties">Toutes les sorties →</Link>
        <a href="#brief">Proposer une collaboration</a>
        </div>
      </Stage>

      <nav className="sea-index" aria-label="Explorer SeaKlone"><Link href="#discographie"><small>01 / LES ŒUVRES</small>Discographie</Link><Link href="/artistes/seaklone/sorties"><small>02 / LE CATALOGUE</small>Toutes les sorties</Link><Link href="/artistes/seaklone/booking"><small>03 / LA SCÈNE</small>Concerts</Link></nav>
      <section id="discographie" className="projects-section content-section content-section--ink">
        <SectionHeading
          light
          eyebrow="Sélection 2026"
          title="Discographie."
        />
        <div className={styles.players}>{records.map(({title:release,cover,appleUrl},i) => {
          const track = tracks.find(t => t.ep && t.release === release);
          const smartlink=seakloneProjects.find(p=>p.title===release)?.links.find(l=>l.label==="Écouter le projet")?.href;
          return track ? <div key={release} id={"album-"+i}><OfficialMusic title={release} artist="SeaKlone" cover={cover} provider="apple" url={appleUrl} alternatives={[...platformDestinations[release],...(smartlink?[{provider:"platforms" as const,url:smartlink}]:[])]} />{release==="FAUX DÉPART"&&<details><summary>Crédits des 5 titres</summary><p>Production : KYLO · REC / MIX / MASTER : TaLP · Label : LTC Studios</p><ol>{tracks.filter(t=>t.release===release).map(t=><li key={t.url}>{t.title} — KYLO · TaLP · LTC Studios</li>)}</ol></details>}{release==="RÉSIDENTS"&&<Link className="text-link" href="/merch#seaklone-residents-cd">CD numéroté · Lots de 15 →</Link>}</div> : null;
        })}</div>
        <a
          className="button button--paper"
          href="https://linktr.ee/SeaKlone.ltc"
          target="_blank"
          rel="noreferrer"
        >
          Tous les liens SeaKlone
          <span aria-hidden="true">↗</span>
        </a>
      </section>


      <section className="brand-manifesto content-section">
        <div className="brand-manifesto__title">
          <p className="eyebrow">Univers 01</p>
          <h2>Dire vrai, même quand la forme tremble.</h2>
        </div>
        <div className="brand-manifesto__body">
          <p>
            SeaKlone est le projet artistique porté par Tom Loup. Il constitue
            le laboratoire créatif de LTC Studios : un espace où l’écriture,
            l’interprétation, le son et l’image se développent ensemble.
          </p>
          <p>
            La direction ne cherche pas à courir après chaque tendance. Elle
            construit un catalogue cohérent autour d’une voix, d’une
            sensibilité et de thèmes qui peuvent encore résonner plusieurs
            années après leur sortie.
          </p>
          <PlatformList links={platformLinks.seaklone} />
        </div>
      </section>

      <IdentityGallery universe="seaklone" />
      <ProjectBrief brand="seaklone" />

      <section className="next-panel content-section">
        <p className="eyebrow">Prochaine entrée</p>
        <h2>Les productions qui nourrissent la maison.</h2>
        <div className="action-row"><TextLink href="/">← Entrée 00 / LTC Studios</TextLink><TextLink href="/beatmakers/wolfibeat">Entrée 02 / WOLFIBEAT</TextLink></div>
      </section>
    </>
  );
}
