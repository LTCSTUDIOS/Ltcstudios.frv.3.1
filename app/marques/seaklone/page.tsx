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
  ProjectCoverImage,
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

  const records = ["VIDE","FAUX DÉPART","RÉSIDENTS"].map((title,i)=>({
    title,cover:"/media/seaklone/"+["vide-cover.webp","faux-depart.jpg","residents.jpg"][i],
    tracks:tracks.filter(t=>t.ep&&t.release===title).map(t=>t.title)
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
        <div className="seaklone-discography">
          {seakloneProjects.map(project=>{
            const url=project.links.find(link=>link.label==="Écouter le projet")?.href;
            return <article className="release-mini" key={project.title}>
              {project.cover && url && <a target="_blank" rel="noopener noreferrer" className="release-mini__cover" href={url} aria-label={"Écouter "+project.title}>
                <ProjectCoverImage className="release-mini__image" cover={project.cover} sizes="(max-width: 600px) 30vw, 240px"/>
              </a>}
              <p className="release-mini__meta">{project.year} / {project.kind}</p>
              <h3>{project.title}</h3>
              {url && <a target="_blank" rel="noopener noreferrer" className="text-link" href={url}>Écouter le projet ↗</a>}
            </article>;
          })}
        </div>
        <div className={styles.players}>{records.map(({title:release},i) => {
          const track = tracks.find(t => t.ep && t.release === release);
          return track ? <div key={release} id={"album-"+i}><OfficialMusic title={release} provider="apple" url={track.url.split("?")[0]} /></div> : null;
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

      <ProjectBrief brand="seaklone" />

      <section className="next-panel content-section">
        <p className="eyebrow">Prochaine entrée</p>
        <h2>Les productions qui nourrissent la maison.</h2>
        <div className="action-row"><TextLink href="/">← Entrée 00 / LTC Studios</TextLink><TextLink href="/beatmakers/wolfibeat">Entrée 02 / WOLFIBEAT</TextLink></div>
      </section>
    </>
  );
}
