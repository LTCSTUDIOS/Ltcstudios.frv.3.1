import Link from "next/link";
import MusicHero from "../../components/MusicHero";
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
  title: "WOLFIBEAT",
  description:
    "WOLFIBEAT développe un catalogue de productions originales, émotionnelles, mélodiques et cinématiques.",
  alternates: { canonical: "/beatmakers/wolfibeat" },
};

export default function WolfibeatPage() {
  const catalogue = projects.find(
    (project) => project.title === ".wav | volume.1",
  );

  const shop = platformLinks.wolfibeat.find(link => link.label === "BeatStars");

  return (
    <>
      <MusicHero name="WOLFIBEAT" role="Beatmaker · LTC Studios"
        introduction="Pianos mélancoliques, cordes et drums trap. Choisissez une instru pour poser votre voix, ou partons de votre maquette pour en composer une."
        cover={catalogue?.cover} caption={catalogue && catalogue.title + " · Archive inédite"}>
        {shop && <Link className="button button--paper" href="/beatmakers/wolfibeat/store">Écouter et acheter des productions</Link>}
        <a href="#brief">Commander une prod sur mesure</a>
        <a href="#artist-contact">Contact WOLFIBEAT ↓</a>
      </MusicHero>

      <section className="content-section" aria-labelledby="reperes"><p className="eyebrow">Sélection WOLFIBEAT</p><h2 id="reperes">Trois repères pour votre voix.</h2>
        <dl className="beat-references">{[["Golden Hour","112 BPM · mi mineur"],["After Rain","138 BPM · ré dièse mineur"],["3AM","142 BPM · fa dièse mineur"]].map(([name,key])=><div key={name}><dt>{name}</dt><dd>{key}</dd></div>)}</dl>
        <Link className="text-link" href="/beatmakers/wolfibeat/store">Écouter le catalogue Beat Store →</Link>
        <p><a className="text-link" href="#brief">Décrire une direction musicale →</a></p>
      </section>
      <section className="brand-manifesto content-section">
        <div className="brand-manifesto__title">
          <p className="eyebrow">Univers 02</p>
          <h2>Un beat n’est pas un fond. C’est le premier décor du morceau.</h2>
        </div>
        <div className="brand-manifesto__body">
          <p>
            WOLFIBEAT est la marque de production musicale de la maison. Son
            territoire principal mêle trap émotionnelle, rap mélodique, piano,
            cordes, textures atmosphériques et rythmiques propres.
          </p>
          <p>
            Chaque production est pensée comme une œuvre exploitable :
            composition originale, fichiers organisés, licence claire et
            possibilité d’adaptation selon le projet.
          </p>
          <PlatformList links={platformLinks.wolfibeat} />
        </div>
      </section>

      <section className="capability-panel content-section content-section--ink">
        <SectionHeading
          light
          eyebrow="Catalogue & commandes"
          title="Trouver la bonne matière. Ou la créer."
        />
        <div className="capability-grid">
          <article>
            <span>01</span>
            <h3>Catalogue</h3>
            <p>
              Parcourir les productions disponibles et choisir la licence
              adaptée à l’usage prévu.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Composition sur mesure</h3>
            <p>
              Développer une production autour d’une voix, d’une référence ou
              d’une direction précise.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Développement</h3>
            <p>
              Ajuster structure, instrumentation et dynamique pour servir
              réellement le morceau.
            </p>
          </article>
        </div>
        <div className="action-row"><Link className="button button--paper" href="/beatmakers/wolfibeat/store">Explorer le Beat Store</Link><a className="text-link" href="#brief">Commander sur mesure →</a></div>
      </section>

      <section id="digital" className="content-section">
        <SectionHeading eyebrow="WOLFIBEAT / SOUND SUPPLY" title="Drum kits & ressources." introduction="Des outils pour produire, apprendre et développer son propre son. Les collections sont en préparation." />
        <div className="capability-grid">
          <article><span>01</span><h3>Drum kits</h3><p>Kicks, snares, hi-hats et percussions originales.</p></article>
          <article><span>02</span><h3>Loop & sample packs</h3><p>Matières mélodiques et textures, avec conditions de licence explicites.</p></article>
          <article><span>03</span><h3>Guides PDF</h3><p>Beatmaking, composition et organisation de projet.</p></article>
        </div><p>Aucun achat ni téléchargement ouvert pour le moment.</p>
      </section>
      <ProjectBrief brand="wolfibeat" />

      {catalogue ? (
        <section className="featured-record featured-record--visual content-section">
          {catalogue.cover ? (
            <ProjectCoverImage
              className="featured-record__cover"
              cover={catalogue.cover}
              sizes="(max-width: 880px) calc(100vw - 2.5rem), 42vw"
            />
          ) : null}
          <div>
            <p className="eyebrow">Pièce d’archive · {catalogue.status}</p>
            <h2>{catalogue.title}</h2>
            <p>{catalogue.description}</p>
            {catalogue.details ? (
              <ul className="featured-record__details">
                {catalogue.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : null}
            <p className="featured-record__note">
              Cette pochette témoigne d’un projet instrumental conçu mais
              jamais commercialisé. Elle est présentée comme archive créative,
              pas comme une sortie disponible.
            </p>
          </div>
          <div className="featured-record__links">
            {catalogue.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <section className="next-panel content-section">
        <p className="eyebrow">Prochaine entrée</p>
        <h2>Quand l’intention devient un master fini.</h2>
        <TextLink href="/ingenieurs-son/tom-a-la-prod">
          Découvrir Tom à la Prod
        </TextLink>
      </section>
    </>
  );
}
