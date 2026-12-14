import Link from "next/link";
import { minimumStudioHours, studioPrice, studioRate } from "../data/studio";
import Calendar from "./Calendar";
import RemoteServiceRequest from "./RemoteServiceRequest";
import { studioDay } from "./dates";

export const dynamic = "force-dynamic";
import s from "../components/carnet.module.css";
import { appointmentUrl } from "./schedule";

export const metadata = { title: "Réserver une session studio", alternates: { canonical: "/reserver" } };

export default function Reservations() { return <StudioReservations />; }

export function StudioReservations({immersive=false}:{immersive?:boolean}) {
  const schedule = appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);
  return <>
    <section className={s.cover}>
      <div><p>Tom à la Prod · Studio à Gréoux-les-Bains</p><h1>Choisir une prestation.</h1>
        <p><strong>{studioRate} €/h · {minimumStudioHours} h minimum · heures entières · dès {studioPrice(minimumStudioHours)}</strong></p>
        <p>{schedule ? "Consultez les horaires ouverts par Tom et choisissez votre session sur Google Agenda." :
          "Pour enregistrer au studio, proposez votre créneau. Tom vous répond par email pour confirmer la session. Une première mise à plat est incluse si les prises sont terminées au moins 20 minutes avant la fin."}</p>
        <a className="button button--paper" href={schedule ?? "#calendrier"}>{schedule ? "Choisir un créneau sur Google Agenda ↗" : "Demander un créneau ↓"}</a>
        {schedule && <p><a href="#calendrier">Demander une session sur mesure ↓</a></p>}
      </div>
      <aside><p><a href="#mixage">Mixage à distance · dès 100 € →</a></p><p><a href="#mastering">Mastering stéréo · 40 € →</a></p><p><Link href={immersive?"/ingenieurs-son/tom-a-la-prod/residences#brief":"/residences#brief"}>Organiser une résidence artistique →</Link></p>{!immersive&&<><h2>Vous programmez un concert ?</h2><p>Pour une salle, un festival ou une session filmée, indiquez l’artiste et la date envisagée.</p><Link href="/booking#scene">Booking artistes · FR / EN →</Link></>}</aside>
    </section>
    <nav className="studio-service-tabs content-section" aria-label="Prestations"><a href="#calendrier">REC · 40 €/h</a><a href="#mixage">MIX · dès 100 €/titre</a><a href="#mastering">MASTER · 40 €/titre</a></nav>
    <Calendar today={studioDay(new Date())} />
    <RemoteServiceRequest kind="mixage" />
    <RemoteServiceRequest kind="mastering" />
  </>;
}
