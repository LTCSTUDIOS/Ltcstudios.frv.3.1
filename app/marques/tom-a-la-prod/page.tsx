import type { Metadata } from "next";
import Image from "next/image";
import {rooms} from "../../data/rooms";
import Link from "next/link";
import {
  SectionHeading,
} from "../../components/Elements";
import ProjectBrief from "../../components/ProjectBrief";
import StudioEquipment from "../../components/StudioEquipment";
import {Stage} from "../../components/Stage";
import ControlRoom from "../../components/ControlRoom";
import MatrixRain from "../../components/MatrixRain";

export const metadata: Metadata = {
  title: "Tom à la Prod",
  description:
    "Tom à la Prod accompagne l’enregistrement, la réalisation artistique, le mixage et le mastering des projets musicaux.",
  alternates: { canonical: "/ingenieurs-son/tom-a-la-prod" },
};

export default function TomALaProdPage() {
  return (
    <>
      <MatrixRain />
      <div className="studio-terminal-ticker" aria-hidden="true"><span>SYS / ONLINE · RECORDING · MIXING · MASTERING · LTC AUDIO ENGINE · SIGNAL / ACTIVE · 01001100 01010100 01000011 · TOMALAPROD</span></div>
      <Stage className="studio-console room">
        <div className="console-top"><span>03 / LTC AUDIO SYSTEM</span><span>STUDIO · MOBILE · REMOTE</span></div>
        <div className="console-body">
          <div><p className="console-kicker">[ SIGNAL / HUMAN ]</p><h1 id="studio-console-title">Tom à la<br/>Prod<span className="console-cursor">_</span></h1>
          <p>L’ingé son préféré de ton ingé son préféré.</p>
          <p>REC / MIX / MASTER — Du premier souffle au master final.</p><Link className="button button--ink" href="/ingenieurs-son/tom-a-la-prod/reserver">Réserver une session →</Link></div>
          <ControlRoom/>
        </div>
        <nav className="console-routing" aria-label="Parcours studio">
          <Link href="/ingenieurs-son/tom-a-la-prod/reserver"><small>01 / REC</small><strong>Enregistrement</strong><span>→</span></Link>
          <Link href="#session-mobile"><small>02 / FIELD</small><strong>Studio mobile</strong><span>→</span></Link>
          <Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage"><small>03 / MIX</small><strong>Mix & master</strong><span>→</span></Link>
          <Link href="/ingenieurs-son/tom-a-la-prod/espace-studio"><small>04 / PREP</small><strong>Préparer sa session</strong><span>→</span></Link>
        </nav>
      </Stage>

      <section className="studio-quick-actions content-section" aria-label="Réservations rapides"><Link href="/ingenieurs-son/tom-a-la-prod/reserver#calendrier"><small>01 / RECORD</small><strong>2 h de studio</strong><span>80 € · Demander un créneau →</span></Link><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage"><small>02 / MIX</small><strong>Mixage à distance</strong><span>100 € · Voir le forfait →</span></Link><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mastering"><small>03 / MASTER</small><strong>Mastering stéréo</strong><span>40 € · Demander un master →</span></Link></section>
      <section id="session-mobile" className="content-section studio-mobile-info">
        <p className="eyebrow">MOBILE / RECORD</p><h2>Studio mobile.</h2><p>Votre studio, partout dans le monde. À domicile, en studio partenaire ou en résidence artistique : enregistrement et production sur place, selon les conditions techniques. Chaque déplacement fait l’objet d’un devis personnalisé et d’une confirmation préalable.</p>
        <div className="brand-grid"><article className="brand-card"><p className="eyebrow">FIELD / COMPACT</p><h3>Studio nomade.</h3><p>Antelope Zen Go Synergy Core, microphones adaptés aux voix, monitoring et traitement en temps réel selon la configuration. Un espace de création transportable pour enregistrer sans interrompre l'inspiration.</p></article><article className="brand-card"><p className="eyebrow">RESIDENCY / EXTENDED</p><h3>Résidence longue durée.</h3><p>Pour les projets plus ambitieux, le parc mobile peut intégrer le RØDE NT2-A ou l'Antelope Edge Duo, selon les besoins et les conditions du lieu. Captation, direction, production et suivi du projet sur plusieurs jours ou semaines.</p></article><article className="brand-card"><p className="eyebrow">RESIDENCY / FULL RACK</p><h3>Le studio en déplacement.</h3><p>Pour les résidences longue durée, une configuration sur mesure peut inclure la Discrete 8 Pro, le rack Midas Legend L10 et ses modules série 500 ainsi que le TL Audio FAT-2. Déploiement selon le lieu, le transport et les besoins du projet, sur devis.</p></article></div>
        <Link className="button button--paper" href="#brief">Demander une session mobile</Link>
      </section>
      {rooms.studio.photos?.map(photo=><Image key={photo.src} {...photo} alt={photo.alt} width={1200} height={800} className="studio-photo"/>)}
      <section className="content-section" aria-labelledby="hq-title"><p className="eyebrow">HQ / SIGNAL CHAIN</p><h2 id="hq-title">Un studio hybride. Pas une collection de gadgets.</h2><p>Le studio principal s'appuie sur une Antelope Discrete 8 Pro Synergy Core, une chaîne analogique modulaire au format 500 et des outils numériques de production, d'édition et de mixage. Le choix du micro et des traitements dépend de la voix, du morceau et de l'intention artistique.</p><p>Le parc comprend notamment le RØDE NT2-A, le Shure SM7B et l'Antelope Edge Duo. Ce dernier permet d'explorer plusieurs signatures de microphones et directivités grâce à la modélisation Antelope. </p><a className="text-link" href="https://en.antelopeaudio.com/products/edge-duo/" target="_blank" rel="noopener noreferrer">Découvrir la technologie de modélisation ↗</a></section>
      <StudioEquipment />
      <section className="content-section" aria-labelledby="method-talp"><p className="eyebrow">HUMAN / CRAFT</p><h2 id="method-talp">L'oreille avant la machine.</h2><p>Dix ans de musique, d’expérimentation et de recherche sonore. Mon parcours mêle pratique indépendante, développement de mon propre studio, rencontres artistiques et expériences professionnelles, dont un stage en studio en 2026. Artiste, producteur et ingénieur du son, j’aborde chaque morceau avec cette double sensibilité : celle du créateur et celle du technicien.</p><p>Je travaille autant sur la confiance et l'interprétation que sur la précision du signal. L'objectif : une session fluide, un son identifiable et des fichiers propres pour la suite du projet.</p><Link className="text-link" href="/ingenieurs-son/tom-a-la-prod/radio">Écouter les réalisations →</Link></section>
      <section id="mise-a-plat" className="content-section" aria-labelledby="talp-map-title">
        <p className="eyebrow">TaLP / WORK IN PROGRESS</p>
        <h2 id="talp-map-title">La mise à plat. Avant le mix final.</h2>
        <p>Une première version d’écoute pour saisir l’intention du morceau pendant la création. On cherche la cohérence de l’interprétation, de l’arrangement et de l’équilibre général, sans confondre cette étape avec un mix ou un master définitif.</p>
        <div className="brand-grid">
          <article className="brand-card"><p className="eyebrow">01 / CAPTURE</p><h3>Garder l’énergie.</h3><p>Fixer les prises, le placement de voix et les choix artistiques qui donnent son identité au morceau.</p></article>
          <article className="brand-card"><p className="eyebrow">02 / LISTEN</p><h3>Écouter le morceau.</h3><p>Repérer les transitions, les passages à reprendre et les intentions de balance. Conserver une écoute témoin datée.</p></article>
          <article className="brand-card"><p className="eyebrow">03 / NEXT</p><h3>Préparer la finition.</h3><p>Décider avec l’artiste de ce qui doit rester, évoluer ou être réenregistré avant le mix.</p></article>
        </div>
        <p className="eyebrow">Exemple d’écoute · En préparation</p>
        <p>Une étude de cas sonore sera ajoutée après validation de la version et des autorisations de diffusion.</p>
        <Link className="text-link" href="/ingenieurs-son/tom-a-la-prod/academy">Approfondir la méthode avec TaLP Academy →</Link>
      </section>

      <section className="brand-manifesto content-section">
        <div className="brand-manifesto__title">
          <p className="eyebrow">Univers 03</p>
          <h2>La technique n’a de valeur que lorsqu’elle sert l’émotion.</h2>
        </div>
        <div className="brand-manifesto__body">
          <p>
            Je suis Tom Loup, ingénieur du son, producteur et rappeur. Avec TaLP, je mets ces expériences au service de ton morceau, de la première maquette à la version finale.
          </p>
          <p>
            Le travail cherche l’équilibre entre précision, caractère et
            lisibilité : une réalisation cohérente, un mix qui laisse respirer
            la voix et un master adapté à sa diffusion.
          </p>
          <a
            className="button button--ink"
            href="#brief"
          >
            Présenter un morceau
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="studio-services content-section content-section--ink">
        <SectionHeading
          light
          eyebrow="Accompagnement"
          title="Un parcours adapté à l’état réel du morceau."
        />
        <div className="studio-services__list">
          <article>
            <span>01</span>
            <div>
              <h3>Prise de son</h3>
              <p>
                Préparation de session, placement, direction d’interprétation et
                captation propre.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Réalisation artistique</h3>
              <p>
                La réalisation fait partie de l’accompagnement en session, selon le temps réservé et les besoins du morceau. Après les prises : édition, sélection, restructuration de l’instrumentale, répétitions, silences, transitions et déplacements de phrases, en collaboration avec l’artiste.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Mixage</h3>
              <p>
                Équilibre, espace, dynamique et caractère au service du morceau
                et de sa voix principale.
              </p>
            </div>
          </article>
          <article>
            <span>04</span>
            <div>
              <h3>Mastering</h3>
              <p>
                Finition, contrôle technique et préparation cohérente pour la
                diffusion.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section" aria-labelledby="talp-learning"><p className="eyebrow">TaLP / KNOWLEDGE LAB</p><h2 id="talp-learning">Transmettre ce qui fonctionne.</h2><p>Des ressources originales pensées pour les artistes, producteurs et ingénieurs du son : préparation de session, raccourcis, méthodes d’édition et bases du mixage. Des guides PDF sont en préparation. Les futurs ateliers d’écriture et de réalisation seront proposés après validation de leur format.</p><Link className="text-link" href="/ingenieurs-son/tom-a-la-prod/academy">Explorer TaLP Academy →</Link></section>
      <section className="content-section" aria-labelledby="studio-portal-title">
        <p className="eyebrow">Votre parcours studio</p>
        <h2 id="studio-portal-title">Préparer votre session</h2>
        <p>Retrouvez les fichiers à préparer pour une prise de voix, un mix ou un mastering. Vous pouvez télécharger votre fiche avant de contacter Tom.</p>
        <Link className="button button--ink" href="/ingenieurs-son/tom-a-la-prod/espace-studio">Découvrir l’espace studio</Link>
      </section>
      <section id="mix" className="scope-panel content-section"><h2>Faire mixer un morceau</h2><p>Travail à distance possible. Présentez votre titre, le nombre de pistes et votre échéance.</p><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage">Demander un mix à partir du forfait à 100 € →</Link></section>
      <ProjectBrief brand="studio" />
    </>
  );
}
