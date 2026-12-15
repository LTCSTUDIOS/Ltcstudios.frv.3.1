import Link from "next/link";
import { singles, skylenAlternatives } from "../../../data/skylen";
import OfficialMusic from "../../../components/OfficialMusic";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"Skylen · Toutes les sorties",alternates:{canonical:"/artistes/skylen/sorties"}};
export default function Releases() {
  return <section className={s.journal}><Link href="/artistes/skylen">← Skylen</Link><h1>Toutes les sorties</h1>
    <article><h2>Singles</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:"1rem"}}>{singles.map(([title,id])=><OfficialMusic key={id} title={title} artist="SKYLEN." provider="spotify" url={"https://open.spotify.com/album/"+id} alternatives={skylenAlternatives(id)}/>)}</div></article>
    <a target="_blank" rel="noopener noreferrer" href="https://soundcloud.com/skylenthecreator">Retrouver aussi les morceaux sur SoundCloud ↗</a>
  </section>;
}
