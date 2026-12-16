"use client";

import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import s from "./current-demos.module.css";

export type Demo = {id:string; title:string; version:string; credits:string; src:string};
const TOGGLE = "seaklone-current-demos";
const clock = (n:number) => Number.isFinite(n) ? `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}` : "0:00";

export default function CurrentDemos({demos}:{demos:Demo[]}){
 const rows=demos.slice(0,5);
 const [selected,setSelected]=useState(0),[playing,setPlaying]=useState(false),[elapsed,setElapsed]=useState(0),[duration,setDuration]=useState(0),[error,setError]=useState(false);
 const audio=useRef<HTMLAudioElement>(null);
 const demo=rows[selected];
 useEffect(()=>{
   function pause(e:Event){if(e instanceof CustomEvent&&e.detail===TOGGLE)return;audio.current?.pause();}
   const events=["ltc:audio","ltc:video","ltc:official-music","ltc:radio:station"];
   events.forEach(e=>window.addEventListener(e,pause));
   return()=>events.forEach(e=>window.removeEventListener(e,pause));
 },[]);
 if(!demo)return null;
 function announce(){
   for(const name of ["ltc:audio","ltc:video"])window.dispatchEvent(new CustomEvent(name,{detail:TOGGLE}));
   document.querySelectorAll("video").forEach(v=>{if(!v.muted)v.pause()});
   setPlaying(true);
 }
 const number=String(selected+1).padStart(2,"0");
 return <section className={s.section} id="maquettes" aria-labelledby="sea-demos-title">
  <header className={s.header}><div><p className={s.eyebrow}>CYCLONE / TRANSMISSIONS</p><h2 id="sea-demos-title">Maquettes du moment.</h2><p>Une sélection de versions de travail que j’ai envie de partager, en marge des sorties officielles.</p></div><span className={s.badge}>STUDIO FEED</span></header>
  <div className={s.deck} id="toi">
   <div className={s.plate}><div className={s.scan} aria-hidden="true"/><div><span className={s.index}>{number}</span><span className={s.plateLabel}>FRÉQUENCE CYCLONE</span></div></div>
   <div className={s.controls}>
    <p className={s.eyebrow}>{demo.version}</p><h3>{demo.title}</h3><p className={s.credits}>{demo.credits}</p>
    <audio key={demo.id} ref={audio} preload="metadata" src={demo.src} onLoadedMetadata={()=>setDuration(Number.isFinite(audio.current?.duration)?audio.current!.duration:0)} onTimeUpdate={()=>setElapsed(audio.current?.currentTime??0)} onPlay={announce} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>setError(true)}/>
    <div className={s.transport}>
     <button type="button" className={s.play} aria-label={(playing?"Mettre en pause ":"Écouter ")+demo.title} onClick={()=>{const a=audio.current;if(!a)return;if(a.paused){setError(false);void a.play().catch(()=>setError(true))}else a.pause()}}>{playing?"Pause":"▶ Écouter"}</button>
     <label className={s.seek}><span className={s.sr}>Position dans {demo.title}</span><input type="range" min={0} max={duration||1} step={0.1} value={Math.min(elapsed,duration||1)} disabled={!duration} onChange={e=>{const t=Number(e.currentTarget.value);if(audio.current)audio.current.currentTime=t;setElapsed(t)}}/></label>
     <span className={s.time}>{clock(elapsed)} / {clock(duration)}</span>
    </div>
    {error&&<p role="status">Impossible de lire la maquette. Réessaie dans un instant.</p>}
    {demo.id==="toi"&&<Link className={s.link} href="/ingenieurs-son/tom-a-la-prod#toi-study">Voir la mise à plat chez Tom à la Prod ↗</Link>}
   </div>
  </div>
  {rows.length>1&&<ol className={s.queue} aria-label="Maquettes sélectionnées">{rows.map((entry,i)=><li key={entry.id}><button type="button" aria-pressed={i===selected} onClick={()=>{if(i===selected)return;audio.current?.pause();setElapsed(0);setDuration(0);setError(false);setSelected(i)}}><strong>{entry.title}</strong><span>{entry.version}</span></button></li>)}</ol>}
  <Link className={s.link} href="/radio/laboratory">Explorer les archives du LABORATORY ↗</Link>
 </section>;
}
