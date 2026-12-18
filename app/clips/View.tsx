"use client";
import {useLanguage} from "../i18n/Language";
import Link from "next/link";
import {clipmakers} from "../data/clips";
import {PageHero} from "../components/Elements";

export default function ClipsPage() {
 const {t}=useLanguage();

  return <>
    <PageHero index="05" eyebrow={t("Services / Vidéo")} title={t("Clips.")}
      introduction={t("Choisissez un réalisateur pour découvrir ses formules et demander un devis pour votre morceau.")}/>
    <section aria-label={t("Réalisateurs de clips")} className="service-directory content-section">
      {clipmakers.map(({name,href,packages}, index) => (
        <article key={href}>
          <div className="service-directory__index">
            <span>{String(index+1).padStart(2,"0")}</span>
            <small>{t("Réalisation")}</small>
          </div>
          <div className="service-directory__body">
            <h2>{name}</h2>
            <p>{packages.map(pack => pack.name).join(" · ")}</p>
          </div>
          <Link href={href}>{t("Voir les offres de")} {name} <span aria-hidden="true">→</span></Link>
        </article>
      ))}
      <Link href="/services" className="text-link">{t("← Tous les services")}</Link>
    </section>
  </>;
}
