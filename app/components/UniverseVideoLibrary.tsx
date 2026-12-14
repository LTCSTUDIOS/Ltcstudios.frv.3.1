"use client";
import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import OfficialClip from "./OfficialClip";
type Identity="seaklone"|"rdlo"|"studio";
const profiles={seaklone:{name:"SeaKlone / VISION",root:"/artistes/seaklone",heading:"Clips.",description:"Sélection de vidéos officielles."},rdlo:{name:"RDLO / SIGNAL",root:"/artistes/rdlo",heading:"Archives vidéo.",description:"Clips et collaborations du collectif."},studio:{name:"TOMALAPROD / SHOWREEL",root:"/ingenieurs-son/tom-a-la-prod",heading:"Réalisations.",description:"Sessions, démonstrations et projets dont les crédits de réalisation sont confirmés."}} as const;
export default function UniverseVideoLibrary({identity}:{identity:Identity}){const p=profiles[identity];const [selected,setSelected]=useState(false);return <section className="universe-video-library"><p className="eyebrow">{p.name}</p><h1>{p.heading}</h1><p>{p.description}</p>
{identity==="seaklone"?<><div className="universe-video-grid"><button type="button" aria-pressed={selected} onClick={()=>setSelected(v=>!v)}><Image src="/media/seaklone/vide-cover.webp" width={240} height={240} alt=""/><small>01 / VIDÉO OFFICIELLE</small><strong>VIDE</strong><span>{selected?"Fermer le lecteur":"Ouvrir le lecteur →"}</span></button></div>{selected&&<OfficialClip/>}</>:identity==="rdlo"?<div className="universe-video-empty"><p><strong>Rappeurs de l’ombre — Seel feat. SeaKlone</strong></p><p>Le clip sera ajouté après vérification de son lien officiel.</p><a className="text-link" href="https://music.amazon.co.uk/tracks/B0B9YP2TRT" target="_blank" rel="noopener noreferrer">Écouter le titre sur Amazon Music ↗</a></div>:<p className="universe-video-empty">Les vidéos de réalisation seront ajoutées après sélection et validation des crédits.</p>}
<p><Link className="text-link" href={p.root}>← Retour à l’univers</Link></p></section>}
