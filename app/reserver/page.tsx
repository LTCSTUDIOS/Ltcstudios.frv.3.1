import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "../components/Elements";
import { minimumStudioHours, studioPrice, studioRate } from "../data/studio";
import Calendar from "./Calendar";
import { studioDay } from "./dates";

export const dynamic = "force-dynamic";
import s from "../components/carnet.module.css";
import { appointmentUrl } from "./schedule";

export const metadata: Metadata = {
  title: "Réserver une session studio",
  description:
    "Préparez une demande de session avec Tom à la Prod à Gréoux-les-Bains : prise de voix, production ou mixage, à partir de 40 €/h avec 2 h minimum.",
  alternates: { canonical: "/reserver" },
};

export default function Reservations() {
  const schedule = appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);

  return <>
    <section className={s.cover}>
      <div>
        <p>Tom à la Prod · Studio à Gréoux-les-Bains</p>
        <h1>Réserver une session.</h1>
        <p><strong>{studioRate} €/h · {minimumStudioHours} h minimum · heures entières · dès {studioPrice(minimumStudioHours)}</strong></p>
        <p>{schedule
          ? "Consultez les horaires ouverts par Tom et choisissez votre session sur Google Agenda."
          : "Prise de voix, production ou mixage ? Proposez votre créneau. Tom vous répond par email pour confirmer la session au studio."}</p>
        <a
          className="button button--paper"
          href={schedule ?? "#calendrier"}
          {...(schedule ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {schedule ? "Choisir un créneau sur Google Agenda ↗" : "Demander un créneau ↓"}
        </a>
        {schedule && <p><a href="#calendrier">Demander une session sur mesure ↓</a></p>}
      </div>
      <aside>
        <p><Link href="/services#mix">Faire mixer un titre · 100 € →</Link></p>
        <p><Link href="/residences#brief">Organiser une résidence artistique →</Link></p>
        <h2>Vous programmez un concert ?</h2>
        <p>Pour une salle, un festival ou une session filmée, indiquez l’artiste et la date envisagée.</p>
        <Link href="/booking#scene">Booking artistes · FR / EN →</Link>
      </aside>
    </section>

    <section className="working-rules content-section content-section--ink" aria-labelledby="booking-process-title">
      <SectionHeading
        light
        eyebrow="Réservation"
        title="Trois étapes, sans faux créneau confirmé."
        introduction="Le site prépare et vérifie votre demande quand l’agenda technique est disponible. La session n’est considérée comme réservée qu’après confirmation de Tom."
      />
      <div className="working-rules__grid">
        <article>
          <span>01</span>
          <h3>Choisir</h3>
          <p>Proposez une date, une heure, une durée et le type de session dont vous avez besoin.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Vérifier</h3>
          <p>Le site contrôle les informations et, lorsque l’agenda est connecté, vérifie les conflits connus.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Confirmer</h3>
          <p>Vous transmettez la demande. Tom confirme le créneau ou vous propose une alternative.</p>
        </article>
        <article>
          <span>04</span>
          <h3>Préparer</h3>
          <p>Une fois la session confirmée, préparez vos fichiers et références depuis l’espace studio.</p>
          <Link href="/espace-studio">Voir la préparation studio →</Link>
        </article>
      </div>
    </section>

    <Calendar today={studioDay(new Date())} />
  </>;
}
