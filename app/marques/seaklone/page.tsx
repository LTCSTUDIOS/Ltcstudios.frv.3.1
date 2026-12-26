import {Copy,LocalNav} from "../../i18n/Language";
import {existsSync} from "node:fs";
import {join} from "node:path";
import FirstListen from "./FirstListen";
import CurrentDemos from "./CurrentDemos";
import IdentityGallery from "../../components/IdentityGallery";
import Link from "next/link";
import {seaAlbums} from "../../data/catalog";
import {Stage,Archive} from "../../components/Stage";
import OfficialClip from "../../components/OfficialClip";
import styles from "./cinema.module.css";
import {Library} from "../../components/OfficialMusic";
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

  const demo = existsSync(join(process.cwd(), "public/media/studio/studies/seaklone-toi-map-v2.mp3"))
    ? {id:"toi",title:"TOI",version:"Mise à plat · MAP V2",credits:"SeaKlone · prod. Prymus · réalisation et mise à plat : Tom à la Prod",trackId:"seaklone-toi-map-v2"} : null;
  const records = (["VIDE","FAUX DÉPART","RÉSIDENTS"] as const).map((title,i)=>({
    title,cover:"/media/seaklone/"+["vide-cover.webp","faux-depart.jpg","residents.jpg"][i],
    tracks:tracks.filter(t=>t.ep&&t.release===title).map(t=>t.title)
  }));
  const latest = seakloneProjects.find(project => project.isLatestRelease);
  const listen = latest?.links.find(link => link.label === "Écouter le projet");

  return (
    <div className={styles.odyssey}>
      <Stage className={styles.cinema+" polar"}>
        <div className={styles.ridge} aria-hidden="true"><div/><div/></div>
        <div className={styles.identity}><p className="eyebrow">CYCLONE　/　<Copy text="Rap français"/></p><h1>SeaKlone<span>.</span></h1><p className={styles.tagline}><Copy text="Dire vrai, même quand la forme tremble."/></p><p className={styles.intro}><Copy text="Du rap français où le piano, les silences et la voix portent des textes sur le manque et les liens qui restent."/></p>
          {demo && <FirstListen trackId={demo.trackId} title={demo.title}/>}
          <Archive items={records} cinematic/>
        </div>
        <OfficialClip featured />
        <div className={styles.actions}>
        {listen && <a target="_blank" rel="noopener noreferrer" className="button button--paper" href={listen.href}><Copy text="Écouter"/> {latest?.title}</a>}
        <Link href="#maquettes"><Copy text="Maquettes du moment ↓"/></Link>
        <Link href="/projets/vide"><Copy text="Découvrir l’EP VIDE"/></Link>
        <Link href="/artistes/seaklone/booking">Press kit · Booking</Link>
        <a href="#clip"><Copy text="Voir le clip de VIDE ↓"/></a>
        <a target="_blank" rel="noopener noreferrer" href="https://linktr.ee/SeaKlone.ltc">Linktree ↗</a>
        <Link href="/artistes/seaklone/sorties"><Copy text="Toutes les sorties →"/></Link>
        <a href="#brief"><Copy text="Proposer une collaboration"/></a>
        </div>
      </Stage>

      <LocalNav className="sea-index" label="Explorer SeaKlone"><Link href="#discographie"><small><Copy text="01 / LES ŒUVRES"/></small><Copy text="Discographie"/></Link><Link href="/artistes/seaklone/sorties"><small><Copy text="02 / LE CATALOGUE"/></small><Copy text="Toutes les sorties"/></Link><Link href="/artistes/seaklone/booking"><small><Copy text="03 / LA SCÈNE"/></small><Copy text="Concerts"/></Link></LocalNav>
      {demo && <CurrentDemos demos={[demo]}/>}
      <section id="discographie" className={"projects-section content-section content-section--ink "+styles.depth}>
        <SectionHeading
          light
          eyebrow="Sélection 2026"
          title="Discographie."
        />
        <Library items={seaAlbums}/>
        <Link className="text-link" href="/merch#seaklone-residents-cd">RÉSIDENTS · CD numéroté · Lots de 15 →</Link>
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
          <h2><Copy text="Dire vrai, même quand la forme tremble."/></h2>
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
    </div>
  );
}
