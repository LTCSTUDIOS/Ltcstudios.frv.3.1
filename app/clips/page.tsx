import Link from "next/link";
import {clipmakers} from "../data/clips";
import {PageHero} from "../components/Elements";

export const metadata = {
  title: "Clips · Réalisation vidéo",
  description: "Retrouvez les réalisateurs de clips de LTC Studios, leurs formules et leurs tarifs.",
  alternates: {canonical: "/clips"},
};

export default function ClipsPage() {
  return <>
    <PageHero index="05" eyebrow="Services / Vidéo" title="Clips."
      introduction="Choisissez un réalisateur pour découvrir ses formules et demander un devis pour votre morceau."/>
    <section aria-label="Réalisateurs de clips" className="service-directory content-section">
      {clipmakers.map(({name,href,packages}, index) => (
        <article key={href}>
          <div className="service-directory__index">
            <span>{String(index+1).padStart(2,"0")}</span>
            <small>Réalisation</small>
          </div>
          <div className="service-directory__body">
            <h2>{name}</h2>
            <p>{packages.map(pack => pack.name).join(" · ")}</p>
          </div>
          <Link href={href}>Voir les offres de {name} <span aria-hidden="true">→</span></Link>
        </article>
      ))}
      <Link href="/services" className="text-link">← Tous les services</Link>
    </section>
  </>;
}
