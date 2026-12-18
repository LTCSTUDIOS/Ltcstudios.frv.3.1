"use client";
import {useLanguage} from "../i18n/Language";
import Link from "next/link";
import { PageHero, SectionHeading } from "../components/Elements";
import { services, site } from "../data/site";

export default function ServicesPage() {
 const {t}=useLanguage();

  return (
    <>
      <PageHero
        index="04"
        eyebrow={t("Services")}
        title={t("Une chaîne de production courte, claire et responsable.")}
        introduction={t("Chaque mission commence par un diagnostic du projet. Le périmètre, les livrables, le calendrier et le devis sont confirmés avant toute production.")}
      />

      <section className="service-directory content-section">
        {services.map((service) => (
          <article key={service.title}>
            <div className="service-directory__index">
              <span>{service.index}</span>
              <small>{service.brand}</small>
            </div>
            <div className="service-directory__body">
              <h2>{t(service.title)}</h2>
              <p>{t(service.description)}</p>
            </div>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                `${t(service.title)} — ${t("demande LTC Studios")}`,
              )}`}
            >{t("Demander un devis")} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
        <article>
          <div className="service-directory__index">
            <span>05</span>
            <small>{t("Vidéo")}</small>
          </div>
          <div className="service-directory__body">
            <h2>{t("Clips")}</h2>
            <p>{t("Du tournage au montage, découvrez les formules des réalisateurs de clips.")}</p>
          </div>
          <Link href="/clips">{t("Explorer les clips")} <span aria-hidden="true">→</span></Link>
        </article>
      </section>

      <section className="working-rules content-section content-section--ink">
        <SectionHeading
          light
          eyebrow={t("Cadre de travail")}
          title={t("Ce qui est clair au départ protège la création ensuite.")}
        />
        <div className="working-rules__grid">
          <article>
            <span>01</span>
            <h3>{t("Écoute")}</h3>
            <p>{t("Comprendre le morceau, le besoin réel et le niveau d’avancement avant de proposer une solution.")} </p>
          </article>
          <article>
            <span>02</span>
            <h3>{t("Périmètre")}</h3>
            <p>{t("Définir les fichiers, versions, retours, crédits et délais attendus.")} </p>
          </article>
          <article>
            <span>03</span>
            <h3>{t("Production")}</h3>
            <p>{t("Travailler par étapes vérifiables, avec des décisions simples et documentées.")} </p>
          </article>
          <article>
            <span>04</span>
            <h3>{t("Livraison")}</h3>
            <p>{t("Remettre des fichiers propres, nommés, accompagnés des informations utiles à leur exploitation.")} </p>
          </article>
        </div>
      </section>

      <section id="mix" className="scope-panel content-section">
        <div><p className="eyebrow">{t("Tom à la Prod · Mixage")}</p><h2>{t("100 € le mix.")}</h2></div>
        <div><p>{t("Un forfait pour mixer un morceau à partir de vos pistes séparées. Indiquez le nombre de pistes et joignez une écoute témoin. Tom confirme que le morceau entre dans le forfait avant de commencer.")}</p>
          <Link className="button button--ink" href="/reserver#mixage">{t("Demander un mix · 100 € →")}</Link>
        </div>
      </section>
    </>
  );
}
