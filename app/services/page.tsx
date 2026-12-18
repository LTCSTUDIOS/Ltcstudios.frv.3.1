import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading } from "../components/Elements";
import { services, site } from "../data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Production musicale, réalisation artistique, enregistrement, mixage, mastering, réalisation de clips et développement de catalogue par LTC Studios.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Services"
        title="Une chaîne de production courte, claire et responsable."
        introduction="Chaque mission commence par un diagnostic du projet. Le périmètre, les livrables, le calendrier et le devis sont confirmés avant toute production."
      />

      <section className="service-directory content-section">
        {services.map((service) => (
          <article key={service.title}>
            <div className="service-directory__index">
              <span>{service.index}</span>
              <small>{service.brand}</small>
            </div>
            <div className="service-directory__body">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                `${service.title} — demande LTC Studios`,
              )}`}
            >
              Demander un devis
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
        <article>
          <div className="service-directory__index">
            <span>05</span>
            <small>Vidéo</small>
          </div>
          <div className="service-directory__body">
            <h2>Clips</h2>
            <p>Du tournage au montage, découvrez les formules des réalisateurs de clips.</p>
          </div>
          <Link href="/clips">Explorer les clips <span aria-hidden="true">→</span></Link>
        </article>
      </section>

      <section className="working-rules content-section content-section--ink">
        <SectionHeading
          light
          eyebrow="Cadre de travail"
          title="Ce qui est clair au départ protège la création ensuite."
        />
        <div className="working-rules__grid">
          <article>
            <span>01</span>
            <h3>Écoute</h3>
            <p>
              Comprendre le morceau, le besoin réel et le niveau d’avancement
              avant de proposer une solution.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Périmètre</h3>
            <p>
              Définir les fichiers, versions, retours, crédits et délais
              attendus.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Production</h3>
            <p>
              Travailler par étapes vérifiables, avec des décisions simples et
              documentées.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Livraison</h3>
            <p>
              Remettre des fichiers propres, nommés, accompagnés des
              informations utiles à leur exploitation.
            </p>
          </article>
        </div>
      </section>

      <section id="mix" className="scope-panel content-section">
        <div><p className="eyebrow">Tom à la Prod · Mixage</p><h2>100 € le mix.</h2></div>
        <div><p>Un forfait pour mixer un morceau à partir de vos pistes séparées. Indiquez le nombre de pistes et joignez une écoute témoin. Tom confirme que le morceau entre dans le forfait avant de commencer.</p>
          <Link className="button button--ink" href="/reserver#mixage">Demander un mix · 100 € →</Link>
        </div>
      </section>
    </>
  );
}
