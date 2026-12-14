import Link from "next/link";
import tracks from "../../../data/seaklone-tracks.json";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"SeaKlone · Toutes les sorties",alternates:{canonical:"/artistes/seaklone/sorties"}};
export default function Releases() {
  const albums = [...new Set(tracks.filter(track => track.ep).map(track => track.release))];
  return <section className={s.journal}><Link href="/artistes/seaklone">← SeaKlone</Link>
    <h1>Toutes les sorties</h1>{albums.map(album=><article key={album}><div><small>EP</small><h2>{album}</h2></div>
      <ol>{tracks.filter(track=>track.ep && track.release===album).map(track=><li key={track.url}><a href={track.url}>{track.title} ↗</a></li>)}</ol></article>)}
    <article><h2>Singles & collaborations</h2><ul>{tracks.filter(track=>!track.ep).map(track=><li key={track.url}><a href={track.url}>{track.title} · {track.year} ↗</a></li>)}</ul></article>
  </section>;
}
