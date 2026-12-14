"use client";
import {useState} from "react";
import Link from "next/link";
import {getSkyDVDs} from "../data/media";
export default function SkyDVDLibrary(){const discs=getSkyDVDs();const [selected,setSelected]=useState<string|null>(null);const disc=discs.find(d=>d.id===selected);
return <section className="sky-dvd"><div className="sky-dvd__mast"><span>SKY / VIDEO COLLECTION</span><span>DVD • CH06</span></div><h1>DVD.</h1><p>Choisissez un disque pour ouvrir sa vidéo.</p>
{discs.length?<div className="sky-disc-grid">{discs.map((d,i)=><button key={d.id} type="button" aria-pressed={d.id===selected} onClick={()=>setSelected(d.id)}><span className="sky-disc" aria-hidden="true"><span>DVD {String(i+1).padStart(2,"0")}</span></span><strong>{d.title}</strong><small>Lire le disque →</small></button>)}</div>:<p className="sky-disc-empty">Vidéothèque en préparation. Aucun disque disponible pour le moment.</p>}
{disc&&<div className="sky-disc-player"><div className="sky-disc-player__label"><span>{disc.title}</span><button className="clip-inline" type="button" onClick={()=>setSelected(null)}>Éjecter ⏏</button></div><video key={disc.id} src={disc.src} poster={disc.poster} controls playsInline preload="none" aria-label={disc.title}>{disc.captions&&<track kind="captions" src={disc.captions} srcLang="fr" label="Français"/>}</video></div>}
<div className="pocket-links"><Link className="text-link" href="/artistes/skylen">← SKY TV</Link> · <Link className="text-link" href="/artistes/skylen/radio">SKY RADIO →</Link></div></section>}
