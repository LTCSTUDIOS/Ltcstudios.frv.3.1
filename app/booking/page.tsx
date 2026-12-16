import LiveRequest from "./LiveRequest";
import Link from "next/link";
import s from "../components/carnet.module.css";

export const metadata = { title:"Booking scène · LTC Studios",alternates:{canonical:"/booking"} };
export default async function Booking({searchParams}:{searchParams:Promise<{artiste?:string}>}){
 const slug=(await searchParams).artiste;
 const artist=slug==="skylen"?"Skylen":slug==="seaklone"||slug==="both"?"SeaKlone":"";
 return <>
  <section className={s.cover}><div><p>LTC Studios · Live booking</p>
  <h1>{artist?"Booker "+artist+".":"Booking scène."}</h1>
  <p>{artist?"Concert, showcase ou session filmée. Ajoutez un deuxième artiste si votre programmation le prévoit.":"Choisissez un artiste ou proposez une affiche commune."}</p>
  <a className="button button--paper" href="#scene">Proposer une date ↓</a>
  {artist&&<p><Link href="/booking">Booking collectif →</Link></p>}</div>
  <div><p lang="en">Live bookings · Tell us about your venue, date and format. Availability and terms are confirmed separately.</p>
  {artist==="SeaKlone"&&<Link href="/SeaKlone">Découvrir SeaKlone →</Link>}
  {artist==="Skylen"&&<Link href="/SKYLEN">Découvrir SKYLEN. →</Link>}</div></section>
  <LiveRequest duo={slug==="both"} key={slug} artist={artist}/>
 </>;
}
