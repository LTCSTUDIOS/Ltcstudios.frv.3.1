import Link from "next/link";
import ProjectBrief from "../components/ProjectBrief";
import s from "../components/carnet.module.css";
import { appointmentUrl } from "./schedule";

export const metadata = { title: "Réserver une session studio", alternates: { canonical: "/reserver" } };

export default function Reservations() {
  const schedule = appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);
  return <>
    <section className={s.cover}>
      <div><p>Tom à la Prod · Sessions studio</p><h1>Réserver une session.</h1>
        <p>{schedule ? "Consultez les horaires ouverts par Tom et choisissez votre session sur Google Agenda." :
          "Prise de voix, production ou mixage ? Proposez votre créneau. Tom vous répond par email pour convenir du lieu, de la durée et du tarif."}</p>
        <a className="button button--paper" href={schedule ?? "#brief"}>{schedule ? "Choisir un créneau sur Google Agenda ↗" : "Demander un créneau ↓"}</a>
        {schedule && <p><a href="#brief">Demander une session sur mesure ↓</a></p>}
      </div>
      <aside><h2>Vous programmez un concert ?</h2><p>Pour une salle, un festival ou une session filmée, indiquez l’artiste et la date envisagée.</p><Link href="/booking#scene">Booking artistes · FR / EN →</Link></aside>
    </section>
    <ProjectBrief brand="studio" reservation />
  </>;
}
