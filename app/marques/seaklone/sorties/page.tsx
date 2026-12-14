import Image from "next/image";
import Link from "next/link";
import {projects} from "../../../data/site";
import tracks from "../../../data/seaklone-tracks.json";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"SeaKlone · Toutes les sorties",alternates:{canonical:"/artistes/seaklone/sorties"}};
function Cover({title}:{title:string}) {
  const project=projects.find(p=>p.owner==="SeaKlone" && p.title===title);
  const url=project?.links.find(l=>l.label==="Écouter le projet")?.href;
  if (!project?.cover || !url) return null;
  return <a href={url} target="_blank" rel="noopener noreferrer">
    <Image src={project.cover.src} alt={project.cover.alt} width={112} height={112}/>
    <small>{project.year} · Écouter ↗</small>
  </a>;
}

export default function Releases() {
  const albums = [...new Set(tracks.filter(track => track.ep).map(track => track.release))];
  return <section className={s.journal}><Link href="/artistes/seaklone">← SeaKlone</Link>
    <h1>Toutes les sorties</h1>{projects.filter(p=>p.owner==="SeaKlone"&&!albums.some(a=>a.toUpperCase()===p.title.toUpperCase())).map(p=><article key={p.title}><div><Cover title={p.title}/><small>{p.kind}</small><h2>{p.title}</h2></div><a target="_blank" rel="noopener noreferrer" href={p.links.find(l=>l.label==="Écouter le projet")?.href}>Écouter le projet ↗</a></article>)}{albums.map(album=><article key={album}><div><Cover title={album}/><small>EP</small><h2>{album}</h2></div>
      <ol>{tracks.filter(track=>track.ep && track.release===album).map(track=><li key={track.url}><a target="_blank" rel="noopener noreferrer" href={track.url}>{track.title} ↗</a></li>)}</ol></article>)}
    <article><h2>Singles & collaborations</h2><ul>{tracks.filter(track=>!track.ep).map(track=><li key={track.url}><a target="_blank" rel="noopener noreferrer" href={track.url}>{track.title} · {track.year} ↗</a></li>)}</ul></article>
  </section>;
}
