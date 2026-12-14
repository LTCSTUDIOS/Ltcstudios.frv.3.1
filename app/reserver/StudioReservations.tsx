import Link from "next/link";
import {minimumStudioHours,studioPrice,studioRate} from "../data/studio";
import Calendar from "./Calendar";
import RemoteServiceRequest from "./RemoteServiceRequest";
import {studioDay,residency} from "./dates";
import {appointmentUrl} from "./schedule";
import s from "../components/carnet.module.css";
export default function StudioReservations({immersive=false}:{immersive?:boolean}){
const now=new Date(),today=studioDay(now);
const schedule=appointmentUrl(process.env.LTC_STUDIO_BOOKING_URL);
return <>
<section className={s.cover}><div><p>TOMALAPROD · Gréoux-les-Bains / À distance</p><h1>Choisir une prestation.</h1><p>Enregistrement au QG ou en déplacement, mixage et mastering à distance ou sur demande en présentiel. Chaque prestation a son propre tarif et sa propre demande.</p></div><aside><Link href={immersive?"/ingenieurs-son/tom-a-la-prod/residences#brief":"/residences#brief"}>Résidences et studio mobile · Sur devis →</Link>{!immersive&&<p><Link href="/booking#scene">Booking artistes →</Link></p>}</aside></section>
<nav className="service-selector content-section" aria-label="Choisir la prestation">
<a href="#calendrier"><small>01 / REC</small><strong>Enregistrement</strong><span>{studioRate} €/h · dès {studioPrice(minimumStudioHours)}</span><b>Choisir un créneau →</b></a>
<a href="#mixage"><small>02 / MIX</small><strong>Mixage</strong><span>100 € / titre · jusqu’à 10 pistes</span><b>Envoyer mon projet →</b></a>
<a href="#mastering"><small>03 / MASTER</small><strong>Mastering</strong><span>40 € / titre · sur acceptation du mix</span><b>Soumettre mon mix →</b></a></nav>
<section className="content-section rec-intro"><h2>REC / Enregistrement</h2><p>{studioRate} €/h · {minimumStudioHours} h minimum. Au QG. Studio mobile sur devis, 4 h minimum hors résidence confirmée. Première mise à plat comprise si les prises se terminent au moins vingt minutes avant la fin.</p>{today>residency.last&&schedule&&<a className="button button--paper" href={schedule} target="_blank" rel="noopener noreferrer">Voir les créneaux Google Agenda ↗</a>}</section>
<Calendar today={today} now={now.getTime()}/><RemoteServiceRequest kind="mixage"/><RemoteServiceRequest kind="mastering"/>
</>}
