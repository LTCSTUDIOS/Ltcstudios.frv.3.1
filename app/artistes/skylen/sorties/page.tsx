import Link from "next/link";
import {skySongs} from "../../../data/catalog";
import {Library} from "../../../components/OfficialMusic";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"Skylen · Toutes les sorties",alternates:{canonical:"/artistes/skylen/sorties"}};
export default function Releases() {
  return <section className={s.journal}><Link href="/artistes/skylen">← Skylen</Link><h1>Toutes les sorties</h1>
    <article><h2>Singles</h2><Library items={skySongs}/></article>
    <a target="_blank" rel="noopener noreferrer" href="https://soundcloud.com/skylenthecreator">Retrouver aussi les morceaux sur SoundCloud ↗</a>
  </section>;
}
