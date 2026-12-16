import {existsSync} from "node:fs";
import {join} from "node:path";
import StudyAudio from "../../components/StudyAudio";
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

  const records = (["VIDE","FAUX DÉPART","RÉSIDENTS"] as const).map((title,i)=>({
    title,cover:"/media/seaklone/"+["vide-cover.webp","faux-depart.jpg","residents.jpg"][i],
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
        <Library items={seaAlbums}/>
        {existsSync(join(process.cwd(), "public/media/studio/studies/seaklone-toi-map-v2.mp3")) && (
          <article className="brand-card" id="toi" aria-labelledby="seaklone-toi-title">
            <p className="eyebrow">Écoute studio · MAP V2</p>
            <h3 id="seaklone-toi-title">TOI</h3>
            <p>SeaKlone · prod. Prymus · réalisation et mise à plat : Tom à la Prod.</p>
            <StudyAudio src="/media/studio/studies/seaklone-toi-map-v2.mp3" title="SeaKlone — TOI, mise à plat V2"/>
            <Link className="text-link" href="/ingenieurs-son/tom-a-la-prod#toi-study">Découvrir la mise à plat chez Tom à la Prod →</Link>
          </article>
        )}
        <details><summary>FAUX DÉPART · Crédits des 5 titres</summary><p>Production · KYLO · REC / MIX / MASTER · TaLP · Label · LTC Studios</p><ol>{tracks.filter(t=>t.release==="FAUX DÉPART").map(t=><li key={t.url}>{t.title} — KYLO · TaLP · LTC Studios</li>)}</ol></details>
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
