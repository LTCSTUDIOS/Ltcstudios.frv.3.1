import {Copy,LocalNav} from "../../i18n/Language";
import IdentityGallery from "../../components/IdentityGallery";
import Link from "next/link";
import MusicHero from "../../components/MusicHero";
import ProjectBrief from "../../components/ProjectBrief";
import type { Metadata } from "next";
import {
  PlatformList,
  SectionHeading,
  TextLink,
} from "../../components/Elements";
import { platformLinks } from "../../data/site";
import WolfLibrary from "../../components/WolfLibrary";

export const metadata: Metadata = {
  title: "WOLFIBEAT",
  description:
    "WOLFIBEAT développe un catalogue de productions originales, émotionnelles, mélodiques et cinématiques.",
  alternates: { canonical: "/beatmakers/wolfibeat" },
};

export default function WolfibeatPage() {
  const shop = platformLinks.wolfibeat.find(link => link.label === "BeatStars");

  return (
    <>
      <MusicHero name="WOLFIBEAT" role="Beatmaker · LTC Studios"
        introduction={<Copy text="Pianos mélancoliques, cordes et drums trap. Choisissez une instru pour poser votre voix, ou partons de votre maquette pour en composer une."/>}
        >
        {shop && <Link className="button button--paper" href="/beatmakers/wolfibeat/store"><Copy text="Écouter et acheter des productions"/></Link>}
        <a href="#productions"><Copy text="Jouer les pads ↓"/></a>
        <a href="#brief"><Copy text="Commander une prod sur mesure"/></a>
        <a href="#artist-contact"><Copy text="Contact WOLFIBEAT ↓"/></a>
      </MusicHero>
      <div className="sampler-desk"><WolfLibrary/></div>

      <LocalNav className="wolf-index" label="Explorer WOLFIBEAT"><Link href="#productions"><small>01 / CATALOGUE</small><Copy text="Instrumentales"/></Link><Link href="#brief"><small>02 / CUSTOM</small><Copy text="Production sur mesure"/></Link><Link href="/beatmakers/wolfibeat/store"><small>03 / EXPLORE</small>Beat Store</Link></LocalNav>
      <section className="content-section" aria-labelledby="reperes"><p className="eyebrow">WOLFIBEAT / LISTEN</p><h2 id="reperes"><Copy text="Écouter les productions."/></h2><p>Les licences sont proposées via BeatStars. Écoutez une sélection sur WOLF RADIO et retrouvez les licences disponibles dans le Beat Store.</p><div className="action-row"><Link className="button button--paper" href="/beatmakers/wolfibeat/radio">Écouter WOLF RADIO →</Link><Link className="text-link" href="/beatmakers/wolfibeat/store">Beat Store →</Link><a className="text-link" href="https://www.youtube.com/@WOLFIBEAT" target="_blank" rel="noopener">YouTube WOLFIBEAT ↗</a></div>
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
            <h3><Copy text="Catalogue"/></h3>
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
        </div><p className="resource-status"><span aria-hidden="true">▰ ▰ ▱ ▱</span> En préparation — aucun téléchargement ni achat ouvert.</p>
      </section>
      <IdentityGallery universe="wolfibeat" />
      <ProjectBrief brand="wolfibeat" />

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
