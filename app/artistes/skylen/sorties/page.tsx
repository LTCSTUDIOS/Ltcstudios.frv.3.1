import Link from "next/link";
import { singles } from "../../../data/skylen";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"Skylen · Toutes les sorties",alternates:{canonical:"/artistes/skylen/sorties"}};
export default function Releases() {
  return <section className={s.journal}><Link href="/artistes/skylen">← Skylen</Link><h1>Toutes les sorties</h1>
    <article><h2>Singles</h2><ul>{singles.map(([title,id])=><li key={id}><a target="_blank" rel="noopener noreferrer" href={`https://open.spotify.com/album/${id}`}>{title} ↗</a></li>)}</ul></article>
    <a target="_blank" rel="noopener noreferrer" href="https://soundcloud.com/skylenthecreator">Retrouver aussi les morceaux sur SoundCloud ↗</a>
  </section>;
}
