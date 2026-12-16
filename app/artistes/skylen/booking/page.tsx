import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import LiveRequest from "../../../booking/LiveRequest";
import {site} from "../../../data/site";
import s from "../../../components/carnet.module.css";
export const metadata:Metadata={title:"SKYLEN. · Booking scène",alternates:{canonical:"/artistes/skylen/booking"}};
export default function SkylenBooking(){return <>
<section className={s.cover}><div><p>SKY / CH03 · LIVE</p><h1>Booker SKYLEN.</h1><p>Concert, showcase ou session filmée : proposez votre événement et ses conditions.</p><p lang="en">Book SKYLEN. for a concert, showcase or filmed session. Send the proposed venue, date and format.</p><a className="button button--paper" href="#scene">Proposer une date ↓</a><p>Le dossier de presse SKYLEN. sera disponible après validation de ses propres médias.</p><Link href="/artistes/skylen/sorties">Découvrir ses sorties →</Link></div>
<figure className="sky-booking-logo"><Image src="/media/skylen/logo-small.png" width={144} height={69} alt="SKYLEN."/><figcaption>SKYLEN. / LIVE SIGNAL</figcaption></figure></section>
<LiveRequest artist="Skylen"/>
<Link className="button button--paper" href="/booking">Booking collectif →</Link>
<section className="content-section"><h2>Écouter SKYLEN.</h2><p><a href="https://linktr.ee/skylenthecreator" target="_blank" rel="noopener noreferrer">Musique et réseaux ↗</a></p><p><a href={"mailto:"+site.email+"?subject="+encodeURIComponent("SKYLEN. — Live booking")}>Contact booking · LTC Studios</a></p><Link href="/artistes/skylen">← SKY TV</Link></section></>;}
