"use client";
import Image from "next/image";
import dvdArt from "./sky-dvd-art.module.css";
import {useState} from "react";
import SkyScreen from "./SkyScreen";
import Link from "next/link";
import {getSkyDVDs,type SkyDVD} from "../data/media";
export default function SkyDVDLibrary({presentation}:{presentation?:SkyDVD}){const discs=[...(presentation?[presentation]:[]),...getSkyDVDs()];const [selected,setSelected]=useState<string|null>(null);const disc=discs.find(d=>d.id===selected);
return <section className={"sky-dvd "+dvdArt.library}><div className="sky-dvd__mast"><span>SKY / VIDEO COLLECTION</span><span>DVD • CH06</span></div><h1>DVD.</h1><p>Choisissez un disque pour ouvrir sa vidéo.</p>
{discs.length?<div className="sky-disc-grid">{discs.map((d,i)=><button key={d.id} type="button" aria-pressed={d.id===selected} onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setSelected(d.id)}}><span className={"sky-disc"+(d.cover?" "+dvdArt.sleeve:"")} aria-hidden="true">{d.cover&&<Image src={d.cover} alt="" width={300} height={300} unoptimized/>}<span>DVD {String(i+1).padStart(2,"0")}</span></span><strong>{d.title}</strong><small>Lire le disque →</small></button>)}</div>:<p className="sky-disc-empty">Vidéothèque en préparation. Aucun disque disponible pour le moment.</p>}
{disc&&<div className="sky-disc-player"><div className="sky-disc-player__label"><span>{disc.title}</span><button className="clip-inline" type="button" onClick={()=>setSelected(null)}>Éjecter ⏏</button></div><SkyScreen key={disc.id} disc={disc}/></div>}
<div className="pocket-links"><Link className="text-link" href="/artistes/skylen">← SKY TV</Link> · <Link className="text-link" href="/artistes/skylen/radio">SKY RADIO →</Link></div></section>}
