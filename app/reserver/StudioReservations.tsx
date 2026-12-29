import {Copy,LocalNav} from "../i18n/Language";
import Link from "next/link";
import {minimumStudioHours,studioPrice,studioRate} from "../data/studio";
import Calendar,{Reopening} from "./Calendar";
import ArtistContact from "./ArtistContact";
import RemoteServiceRequest from "./RemoteServiceRequest";
import {studioDay,studioBreak,intakePaused} from "./dates";
import {appointmentUrl} from "./schedule";
import s from "../components/carnet.module.css";
import styles from "./artist-contact.module.css";
export default function StudioReservations({immersive=false}:{immersive?:boolean}){
const now=new Date(),today=studioDay(now);
const schedule=appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);
return <>
<section className={immersive ? s.cover : s.cover+" "+styles.booking}>
  <div>
    <p><Copy text="TOMALAPROD · Gréoux-les-Bains / À distance"/></p>
    <h1><Copy text="Choisir une prestation."/></h1>
    <p><Copy text="Enregistrement au QG ou en déplacement, mixage et mastering à distance ou sur demande en présentiel. Chaque prestation a son propre tarif et sa propre demande."/></p>
  </div>
  <aside>
    {!immersive && <ArtistContact/>}
    <Link href={immersive?"/ingenieurs-son/tom-a-la-prod/residences#brief":"/residences#brief"}><Copy text="Résidences et studio mobile · Sur devis →"/></Link>
    {!immersive && <p><Link href="/booking#scene"><Copy text="Booking artistes →"/></Link></p>}
  </aside>
</section>
<LocalNav className="service-selector content-section" label="Choisir la prestation">
<a href="#calendrier"><small>01 / REC</small><strong><Copy text="Enregistrement"/></strong><span>{studioRate} €/h · <Copy text="dès"/> {studioPrice(minimumStudioHours)}</span><b>{intakePaused(today)?<Reopening/>:<Copy text="Choisir un créneau →"/>}</b></a>
<a href="#mixage"><small>02 / MIX</small><strong><Copy text="Mixage"/></strong><span><Copy text="100 € / titre · jusqu’à 10 pistes"/></span><b><Copy text="Envoyer mon projet →"/></b></a>
<a href="#mastering"><small>03 / MASTER</small><strong>Mastering</strong><span><Copy text="40 € / titre · sur acceptation du mix"/></span><b><Copy text="Soumettre mon mix →"/></b></a></LocalNav>
<section className="content-section rec-intro"><h2><Copy text="REC / Enregistrement"/></h2><p>{studioRate} €/h · {minimumStudioHours} h minimum. Au QG. Studio mobile sur devis, 4 h minimum hors résidence confirmée. Première mise à plat comprise si les prises se terminent au moins vingt minutes avant la fin.</p>{today>=studioBreak.resume&&schedule&&<a className="button button--paper" href={schedule} target="_blank" rel="noopener noreferrer"><Copy text="Voir les créneaux Google Agenda ↗"/></a>}</section>
<Calendar today={today} now={now.getTime()}/><RemoteServiceRequest kind="mixage"/><RemoteServiceRequest kind="mastering"/>
</>}
