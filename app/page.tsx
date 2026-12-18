import {Copy,LocalNav} from "./i18n/Language";
import Link from "next/link";
import Image from "next/image";
import {Archive} from "./components/Stage";
import {seaAlbums} from "./data/catalog";
import shelf from "./catalog-shelf.module.css";
import {
  SectionHeading,
  TextLink,
} from "./components/Elements";
import {
  brands,
  creativeUniverses,
  method,
  platformLinks,
  projects,
  services,
  site,
} from "./data/site";

const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.domain,
  description: site.description,
  founder: {
    "@type": "Person",
    name: "Tom Loup",
  },
  sameAs: platformLinks.ltc.map((link) => link.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />

      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow house-signal"><span className="house-signal__dot" aria-hidden="true"/> <Copy text="Creative House indépendante"/></p>
          <h1><Copy text="Créer. Produire."/> <br /><Copy text="Faire"/> <em><Copy text="durer."/></em>
          </h1>
          <p className="home-hero__intro"><Copy text="Production musicale, développement d’artistes et exploitation de catalogues."/> </p>
          <div className="action-row">
            <Link className="button button--ink" href="/ecosysteme"><Copy text="Explorer les planètes"/> </Link>
            <Link className="button-link" href="/reserver"><Copy text="Réserver une session"/> <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <figure className="home-hero__art">
          <div className="archive-registration" aria-hidden="true">
            <span>LTC—001</span>
            <span>ARCHIVE ACTIVE</span>
          </div>
          <Image
            src="/images/archive-artifact.webp"
            width={1200}
            height={1200}
            alt="Composition éditoriale d’une pochette d’archive et d’un disque vinyle"
            priority
          />
          <figcaption>
            <span><Copy text="Collection fondatrice"/></span>
            <span>France · MMXXVI</span>
          </figcaption>
        </figure>
      </section>

      <div className="house-portal-label"><span><Copy text="01 — IDENTITÉS"/></span><span><Copy text="Choisissez votre univers ↓"/></span></div>
      <LocalNav className="universe-index" label="Accès direct aux univers">
        {creativeUniverses.map((brand) => (
          <Link key={brand.href} href={brand.href} data-portal={brand.index}>
            <span className="universe-index__meta">
              <small><Copy text={brand.role}/></small>
              <small>{brand.index}</small>
            </span>
            <strong>{brand.name}</strong>
            <span className="universe-index__footer">
              <small><Copy text={brand.cta}/></small>

            </span>
          </Link>
        ))}
      </LocalNav>

      <section className="house-action-grid content-section" aria-label="Accès rapides"><Link href="/ingenieurs-son/tom-a-la-prod/reserver"><small>01 / STUDIO</small><strong><Copy text="Réserver une session"/></strong><span>→</span></Link><Link href="/beatmakers/wolfibeat/store"><small>02 / PRODUCTION</small><strong><Copy text="Choisir une instrumentale"/></strong><span>→</span></Link><Link href="/radio"><small>03 / RADIO</small><strong><Copy text="Écouter la maison"/></strong><span>→</span></Link><Link href="/booking"><small>04 / LIVE</small><strong><Copy text="Booker un artiste"/></strong><span>→</span></Link></section>
      <section className="statement-section content-section">
        <div className="statement-section__index">
          <span>01</span>
          <span>La maison</span>
        </div>
        <div className="statement-section__content">
          <p>
            LTC Studios relie la création artistique, la production musicale et
            l’ingénierie du son à une même ambition :
          </p>
          <h2>transformer les œuvres en patrimoine vivant.</h2>
          <p className="statement-section__detail">
            Une structure indépendante, volontairement sélective, construite
            pour accompagner moins de projets — mais les accompagner mieux et
            plus longtemps.
          </p>
          <TextLink href="/ltc-studios"><Copy text="Comprendre notre approche"/></TextLink>
        </div>
      </section>

      <section className="brands-section content-section">
        <SectionHeading
          eyebrow="02 — Identités & créateurs"
          title="Une maison. Des univers singuliers."
          introduction="Découvrez les artistes et les créatifs, leurs identités, leurs œuvres et leurs savoir-faire. Chaque univers conserve sa personnalité."
        />
        <div className="brand-grid">
          {[brands[0], ...creativeUniverses].map((brand) => (
            <Link className="brand-card identity-portal" key={brand.href} href={brand.href} data-portal={brand.index}>
              <div className="brand-card__meta">
                <span>{brand.index}</span>
                <span><Copy text={brand.role}/></span>
              </div>
              <h3>{brand.name}</h3>
              <p>{brand.description}</p>
              <span className="text-link"><Copy text={brand.cta}/> <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-section content-section content-section--ink">
        <SectionHeading
          light
          eyebrow="03 — Capacités"
          title="Du premier son à l’actif exploitable."
          introduction="Une chaîne courte, lisible et humaine. Les prestations sont cadrées selon le projet et proposées sur demande."
        />
        <div className="service-list">
          {services.map((service) => (
            <article key={service.title}>
              <span>{service.index}</span>
              <h3><Copy text={service.title}/></h3>
              <p><Copy text={service.description}/></p>
              <small>{service.brand}</small>
            </article>
          ))}
        </div>
        <TextLink href="/services"><Copy text="Voir les services"/></TextLink>
      </section>

      <section id="catalogue-vivant" className={"projects-section content-section content-section--ink "+shelf.room}>
        <SectionHeading light
          eyebrow="04 — Catalogue vivant"
          title="Des projets avant les promesses."
          introduction="Sorties, catalogues et réalisations sélectionnés : la preuve du travail se trouve dans les œuvres."
        />
        <div className={"project-grid "+shelf.grid}>
          {projects.map((project) => {
            const releaseIndex=seaAlbums.findIndex(album=>album.title===project.title);
            const release=seaAlbums[releaseIndex];
            return (
            <article className={"project-card "+shelf.release} key={project.title}>
              <div className="project-card__meta">
                <span>{project.year}</span>
                <span>{project.kind}</span>
              </div>
              {project.cover&&<div className={shelf.sleeve}><Archive cinematic items={[{title:project.title,cover:project.cover.src,tracks:release?.titles,serial:releaseIndex>=0?Math.max(1,releaseIndex+1):undefined,url:release?"/artistes/seaklone#album-"+releaseIndex:"/projets"}]}/></div>}
              <h3>{project.title}</h3>
              <p className="project-card__owner">{project.owner}</p>
              <p>{project.description}</p>
              <div className="project-card__links">
                {project.links.map((link) => (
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
            </article>
          );})}
        </div>
        <TextLink href="/projets"><Copy text="Parcourir le catalogue"/></TextLink>
      </section>

      <section className="method-section content-section">
        <SectionHeading
          eyebrow="05 — Méthode"
          title="La valeur se construit dans le temps."
        />
        <ol className="method-list">
          {method.map((step) => (
            <li key={step.index}>
              <span>{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="contact-panel content-section">
        <div>
          <p className="eyebrow">06 — Contact professionnel</p>
          <h2>Une idée claire suffit pour commencer.</h2>
        </div>
        <div>
          <p>
            Présentez le projet, son état d’avancement et ce que vous cherchez.
            Nous reviendrons vers vous avec une réponse concrète.
          </p>
          <a
            className="button button--ink"
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              "Nouveau projet — LTC Studios",
            )}`}
          >
            {site.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
