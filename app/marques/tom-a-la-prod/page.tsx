import type { Metadata } from "next";
import Link from "next/link";
import {
  SectionHeading,
} from "../../components/Elements";
import ProjectBrief from "../../components/ProjectBrief";
import StudioEquipment from "../../components/StudioEquipment";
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
      <section className="studio-console" aria-labelledby="studio-console-title">
        <div className="console-top"><span>03 / LTC AUDIO SYSTEM</span><span>STUDIO · MOBILE · REMOTE</span></div>
        <div className="console-body">
          <div><p className="console-kicker">[ SIGNAL / HUMAN ]</p><h1 id="studio-console-title">Tom à la<br/>Prod<span className="console-cursor">_</span></h1>
          <p>Enregistrer l’intention. Organiser l’énergie. Préserver l’émotion.</p>
          <Link className="button button--ink" href="/ingenieurs-son/tom-a-la-prod/reserver">Réserver une session →</Link></div>
          <div className="console-meter" aria-hidden="true">
            <div className="console-meter-label"><span>INPUT / OUTPUT</span><span>48 kHz</span></div>
            <div className="console-bars">{Array.from({length:32},(_,i)=><i key={i} style={{height: (12+((i*37)%77))+"%",animationDelay: (i%9)*-0.13+"s"}}/>)}</div>
            <div className="console-meter-label"><span>01 — VOICE</span><span>02 — MUSIC</span></div>
          </div>
        </div>
        <nav className="console-routing" aria-label="Parcours studio">
          <Link href="/ingenieurs-son/tom-a-la-prod/reserver"><small>01 / REC</small><strong>Enregistrement</strong><span>→</span></Link>
          <Link href="#session-mobile"><small>02 / FIELD</small><strong>Studio mobile</strong><span>→</span></Link>
          <Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage"><small>03 / MIX</small><strong>Mix & master</strong><span>→</span></Link>
          <Link href="/ingenieurs-son/tom-a-la-prod/espace-studio"><small>04 / PREP</small><strong>Préparer sa session</strong><span>→</span></Link>
        </nav>
      </section>

      <section className="studio-quick-actions content-section" aria-label="Réservations rapides"><Link href="/ingenieurs-son/tom-a-la-prod/reserver#calendrier"><small>01 / RECORD</small><strong>2 h de studio</strong><span>80 € · Demander un créneau →</span></Link><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage"><small>02 / MIX</small><strong>Mixage à distance</strong><span>100 € · Voir le forfait →</span></Link><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mastering"><small>03 / MASTER</small><strong>Mastering stéréo</strong><span>40 € · Demander un master →</span></Link></section>
      <section id="session-mobile" className="content-section studio-mobile-info">
        <p className="eyebrow">MOBILE / RECORD</p><h2>Studio mobile.</h2><p>Enregistrement et production sur place, selon le lieu et les conditions techniques. Déplacement et matériel à convenir avant la session.</p>
        <Link className="button button--paper" href="#brief">Demander une session mobile</Link>
      </section>
      <StudioEquipment />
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
        <Link className="button button--ink" href="/ingenieurs-son/tom-a-la-prod/espace-studio">Découvrir l’espace studio</Link>
      </section>
      <section id="mix" className="scope-panel content-section"><h2>Faire mixer un morceau</h2><p>Travail à distance possible. Présentez votre titre, le nombre de pistes et votre échéance.</p><Link href="/ingenieurs-son/tom-a-la-prod/reserver#mixage">Demander un mix à partir du forfait à 100 € →</Link></section>
      <ProjectBrief brand="studio" />
    </>
  );
}
