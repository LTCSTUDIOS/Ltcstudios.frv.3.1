import LiveRequest from "./LiveRequest";
import Link from "next/link";
import Image from "next/image";
import { projects, site } from "../data/site";
import s from "../components/carnet.module.css";

export const metadata = { title: "SeaKlone & Skylen · Booking scène", alternates: { canonical: "/booking" } };
const bookingMail = "mailto:" + site.email + "?subject=" + encodeURIComponent("SeaKlone · Live booking") + "&body=" + encodeURIComponent("Venue / Salle :\nCity & country / Ville et pays :\nDate :\nFormat & duration / Format et durée :\nTechnical setup / Régie :\nOffer & travel / Budget et transport :\nContact :");
export default async function Booking({ searchParams }: {searchParams: Promise<{artiste?: string}>}){
  const selected = (await searchParams).artiste;
  const artist = selected === "skylen" ? "Skylen" : selected === "both" ? "SeaKlone × Skylen" : "SeaKlone";
  const release = projects.find(p => p.isLatestRelease && p.owner === "SeaKlone");
  const listen = release?.links.find(l => l.label === "Écouter le projet");
  return <>
    <section className={s.cover}><div><p>LTC Studios · Booking international</p><h1>Booking scène.</h1>
      <p>Invitez SeaKlone, Skylen ou les deux artistes pour un concert, un showcase ou une session filmée.</p>
      <p lang="en">Send a live booking enquiry for SeaKlone, Skylen or both artists.</p>
      <a className="button button--paper" href="#scene">Proposer une date / Booking</a>
      <p><a href="/press/SeaKlone-FR-EN.pdf" download>Dossier de presse SeaKlone · PDF FR / EN</a></p><Link href="/artistes/skylen">Découvrir Skylen →</Link></div>
      <figure><Image src="/media/seaklone/vide-cover.webp" alt="Pochette de VIDE, SeaKlone × Prymus" width={600} height={600} style={{width:"100%",height:"auto",maxWidth:"24rem"}}/><figcaption>VIDE · SeaKlone × Prymus</figcaption></figure>
    </section>
    <LiveRequest artist={artist} />
    <section className={s.journal}><article><div><h2>Scène / Live</h2></div><div>
      <h3>Showcase · Concert · Live filmé</h3><p>Formats à discuter selon le lieu. Indiquez ville, pays, jauge, durée souhaitée et moyens techniques. Le studio confirme ensuite disponibilité, transport et fiche technique.</p>
      <p lang="en">For a showcase, concert or filmed session, send the venue, country, capacity, proposed set length and available equipment. Availability, travel and technical requirements are agreed directly.</p>
      <a href={bookingMail}>{site.email}</a></div></article>
      <article><h2>Écouter / Listen</h2><div>{listen && <p><a target="_blank" rel="noopener noreferrer" href={listen.href}>{release?.title} · Streaming ↗</a></p>}<Link href="/artistes/seaklone#discographie">Voir la discographie →</Link></div></article>
    </section></>;
}
