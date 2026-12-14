import type { Metadata } from "next";
import styles from "../../components/carnet.module.css";
import Link from "next/link";
import {
  PageHero,
  SectionHeading,
} from "../../components/Elements";
import ProjectBrief from "../../components/ProjectBrief";
import MatrixRain from "../../components/MatrixRain";

export const metadata: Metadata = {
  title: "Tom à la Prod",
  description:
    "Tom à la Prod accompagne l’enregistrement, la réalisation artistique, le mixage et le mastering des projets musicaux.",
  alternates: { canonical: "/marques/tom-a-la-prod" },
};

export default function TomALaProdPage() {
  return (
    <>
      <MatrixRain />
      <div className="studio-terminal-ticker" aria-hidden="true"><span>SYS / ONLINE · RECORDING · MIXING · MASTERING · LTC AUDIO ENGINE · SIGNAL / ACTIVE · 01001100 01010100 01000011 · TOMALAPROD</span></div>
      <PageHero
        index="03"
        eyebrow="Studio & ingénierie"
        title="TOMALAPROD"
        introduction="Enregistrer l’intention, organiser l’énergie et livrer un son qui fonctionne partout sans effacer ce qui rend l’artiste reconnaissable."
      />

      <section className="studio-quick-actions content-section" aria-label="Réservations rapides"><Link href="/marques/tom-a-la-prod/reserver#calendrier"><small>01 / RECORD</small><strong>2 h de studio</strong><span>80 € · Demander un créneau →</span></Link><Link href="#mix"><small>02 / MIX</small><strong>Mixage à distance</strong><span>100 € · Voir le forfait →</span></Link><Link href="#brief"><small>03 / PROJECT</small><strong>Sur mesure</strong><span>Présenter mon projet →</span></Link></section>
      <section id="session-mobile" className={styles.cover}><div><p>Tom à la Prod · Carnet de session</p>
        <h2>Une prod et une voix, sur place.</h2><p>Au cours d’une session mobile de quatre heures, Tom compose une instrumentale au piano en do dièse mineur, enregistre la voix et prépare une première version écoutée avec l’artiste en voiture.</p></div>
        <aside><h2>La prise de voix</h2><p>SM7B et Zen Go. L’artiste entend un retour traité dans le casque, tandis que la voix sèche reste disponible pour le mix.</p><Link href="/marques/tom-a-la-prod/reserver">Réserver une session →</Link></aside></section>
      <section className="brand-manifesto content-section">
        <div className="brand-manifesto__title">
          <p className="eyebrow">Univers 03</p>
          <h2>La technique n’a de valeur que lorsqu’elle sert l’émotion.</h2>
        </div>
        <div className="brand-manifesto__body">
          <p>
            Tom à la Prod regroupe l’activité de studio et d’ingénierie du son
            portée par Tom Loup. L’accompagnement peut commencer à la prise de
            voix, au stade de la maquette ou sur une session déjà organisée.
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
                Choix de structure, arrangement, sélection des prises et
                cohérence entre le fond et la forme.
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

      <section className="content-section" aria-labelledby="studio-portal-title">
        <p className="eyebrow">Votre parcours studio</p>
        <h2 id="studio-portal-title">Préparer votre session</h2>
        <p>Retrouvez les fichiers à préparer pour une prise de voix, un mix ou un mastering. Vous pouvez télécharger votre fiche avant de contacter Tom.</p>
        <Link className="button button--ink" href="/marques/tom-a-la-prod/espace-studio">Découvrir l’espace studio</Link>
      </section>
      <section id="mix" className="scope-panel content-section"><h2>Faire mixer un morceau</h2><p>Travail à distance possible. Présentez votre titre, le nombre de pistes et votre échéance.</p><Link href="#brief">Demander un mix à partir du forfait à 100 € →</Link></section>
      <ProjectBrief brand="studio" />
    </>
  );
}
