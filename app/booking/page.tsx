import Link from "next/link";
import Image from "next/image";
import { projects, site } from "../data/site";
import s from "../components/carnet.module.css";

export const metadata = { title: "SeaKlone · Press kit & booking", alternates: { canonical: "/booking" } };
const bookingMail = "mailto:" + site.email + "?subject=" + encodeURIComponent("SeaKlone · Live booking") + "&body=" + encodeURIComponent("Venue / Salle :\nCity & country / Ville et pays :\nDate :\nFormat & duration / Format et durée :\nTechnical setup / Régie :\nOffer & travel / Budget et transport :\nContact :");
export default function Booking(){
  const release = projects.find(p => p.isLatestRelease && p.owner === "SeaKlone");
  const listen = release?.links.find(l => l.label === "Écouter le projet");
  return <>
    <section className={s.cover}><div><p>LTC Studios · Press kit / Dossier de presse</p><h1>SeaKlone.</h1>
      <p>Rap français introspectif. Des textes sur le manque, les liens et ce qui reste, portés par des pianos et des productions cinématiques.</p>
      <p lang="en">French-language rap artist SeaKlone writes about absence and the ties that endure, over piano-led cinematic production.</p>
      <a className="button button--paper" href={bookingMail}>Proposer une date / Booking</a>
      <p><a href="/press/SeaKlone-FR-EN.pdf" download>Télécharger le dossier · PDF FR / EN</a></p></div>
      <figure><Image src="/media/seaklone/vide-cover.webp" alt="Pochette de VIDE, SeaKlone × Prymus" width={600} height={600} style={{width:"100%",height:"auto",maxWidth:"24rem"}}/><figcaption>VIDE · SeaKlone × Prymus</figcaption></figure>
    </section>
    <section className={s.journal}><article><div><h2>Scène / Live</h2></div><div>
      <h3>Showcase · Concert · Live filmé</h3><p>Formats à discuter selon le lieu. Indiquez ville, pays, jauge, durée souhaitée et moyens techniques. Le studio confirme ensuite disponibilité, transport et fiche technique.</p>
      <p lang="en">For a showcase, concert or filmed session, send the venue, country, capacity, proposed set length and available equipment. Availability, travel and technical requirements are agreed directly.</p>
      <a href={bookingMail}>{site.email}</a></div></article>
      <article><h2>Écouter / Listen</h2><div>{listen && <p><a href={listen.href}>{release?.title} · Streaming ↗</a></p>}<Link href="/marques/seaklone#discographie">Voir la discographie →</Link></div></article>
    </section></>;
}
