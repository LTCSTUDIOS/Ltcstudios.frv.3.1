import Link from "next/link";
import { minimumStudioHours, studioPrice, studioRate } from "../data/studio";
import Calendar from "./Calendar";
import { studioDay } from "./dates";

export const dynamic = "force-dynamic";
import s from "../components/carnet.module.css";
import { appointmentUrl } from "./schedule";

export const metadata = { title: "Réserver une session studio", alternates: { canonical: "/reserver" } };

export default function Reservations() {
  const schedule = appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);
  return <>
    <section className={s.cover}>
      <div><p>Tom à la Prod · Studio à Gréoux-les-Bains</p><h1>Réserver une session.</h1>
        <p><strong>{studioRate} €/h · {minimumStudioHours} h minimum · heures entières · dès {studioPrice(minimumStudioHours)}</strong></p>
        <p>{schedule ? "Consultez les horaires ouverts par Tom et choisissez votre session sur Google Agenda." :
          "Prise de voix, production ou mixage ? Proposez votre créneau. Tom vous répond par email pour confirmer la session au studio."}</p>
        <a className="button button--paper" href={schedule ?? "#calendrier"}>{schedule ? "Choisir un créneau sur Google Agenda ↗" : "Demander un créneau ↓"}</a>
        {schedule && <p><a href="#calendrier">Demander une session sur mesure ↓</a></p>}
      </div>
      <aside><p><Link href="/services#mix">Faire mixer un titre · 100 € →</Link></p><p><Link href="/residences#brief">Organiser une résidence artistique →</Link></p><h2>Vous programmez un concert ?</h2><p>Pour une salle, un festival ou une session filmée, indiquez l’artiste et la date envisagée.</p><Link href="/booking#scene">Booking artistes · FR / EN →</Link></aside>
    </section>
    <Calendar today={studioDay(new Date())} />
  </>;
}
