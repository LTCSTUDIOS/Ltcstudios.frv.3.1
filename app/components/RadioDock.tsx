"use client";
import {useEffect,useRef,useState,useSyncExternalStore,type RefObject} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import Link from "next/link";
import RadioSignal from "./RadioSignal";
import TrackCredits from "./TrackCredits";
import {radioNames,radioRoutes,type RadioTrack,type RadioUniverse} from "../data/media";
const subscribe=()=>()=>{};
const client=()=>true;
const server=()=>false;
const stations=Object.keys(radioNames) as RadioUniverse[];
function time(n:number){return Number.isFinite(n)?Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"):"0:00"}
type Props={skin:RadioUniverse;station:RadioUniverse;track?:RadioTrack;tracks:RadioTrack[];playing:boolean;audio:RefObject<HTMLAudioElement|null>;previous:()=>void;next:()=>void;status:string};
export default function RadioDock({skin,station,track,tracks,playing,audio,previous,next,status}:Props){
 const mounted=useSyncExternalStore(subscribe,client,server);
 const [open,setOpen]=useState(false),[elapsed,setElapsed]=useState(0),[duration,setDuration]=useState(0),[volume,setVolume]=useState(1),[notice,setNotice]=useState("");
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const a=audio.current;if(!a)return;function sync(){if(!a)return;setElapsed(a.currentTime||0);setDuration(Number.isFinite(a.duration)?a.duration:0);setVolume(a.muted?0:a.volume)}const events=["timeupdate","loadedmetadata","durationchange","volumechange","emptied"];events.forEach(e=>a.addEventListener(e,sync));sync();return()=>events.forEach(e=>a.removeEventListener(e,sync))},[audio,track?.src]);
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener("ltc:radio:open",show);return()=>window.removeEventListener("ltc:radio:open",show)},[]);
 useEffect(()=>{if(!open)return;function close(e:KeyboardEvent){if(e.key==="Escape"){setOpen(false);trigger.current?.focus()}}document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[open]);
 function toggle(){const a=audio.current;if(!a)return;setNotice("");if(a.paused)void a.play().catch(()=>setNotice("La lecture n’a pas démarré. Réessayez."));else a.pause()}
 if(!mounted)return null;
 return createPortal(<aside className="radio-dock" data-skin={skin} data-playing={playing} aria-label="Lecteur radio portable">
 {open&&<div className="radio-dock__panel" id="radio-dock-panel"><div className="radio-dock__top"><span>{skin.toUpperCase()} / POCKET · {radioNames[station]}</span><button type="button" aria-label="Replier le lecteur" onClick={()=>{setOpen(false);trigger.current?.focus()}}>×</button></div>
 <div className="dock-signal-line"><RadioSignal playing={playing}/><span>{playing?"ON AIR":"STANDBY"}</span></div><div className="radio-dock__art">{track?.cover&&<Image src={track.cover} alt="" width={120} height={120}/>}</div>
 <p className="radio-dock__title">{track?.title??"Aucun titre chargé"}</p><p className="radio-dock__artist">{track?.artist??radioNames[station]}</p>
 <input type="range" aria-label="Position de lecture" min={0} max={duration||1} step=".1" value={Math.min(elapsed,duration||1)} disabled={!track||!duration} onChange={e=>{if(audio.current){audio.current.currentTime=Number(e.target.value);setElapsed(audio.current.currentTime)}}}/><div className="radio-dock__time"><span>{time(elapsed)}</span><span>{time(duration)}</span></div>
 <div className="radio-dock__transport"><button type="button" aria-label="Titre précédent" disabled={tracks.length<2} onClick={previous}>◀◀</button><button type="button" aria-label={playing?"Pause":"Lecture"} disabled={!track} onClick={toggle}>{playing?"Ⅱ":"▶"}</button><button type="button" aria-label="Titre suivant" disabled={tracks.length<2} onClick={next}>▶▶</button></div>
 <label className="radio-dock__volume">Volume<input type="range" min={0} max={1} step=".01" value={volume} disabled={!track} onChange={e=>{if(audio.current){audio.current.volume=Number(e.target.value);audio.current.muted=audio.current.volume===0;setVolume(audio.current.volume)}}}/></label>
 <label className="radio-dock__station">Fréquence<select value={station} onChange={e=>{setNotice("");window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:e.target.value}}))}}>{stations.map(s=><option key={s} value={s}>{radioNames[s]}</option>)}</select></label>
 {track&&<TrackCredits track={track}/>}<Link className="radio-dock__library" href={radioRoutes[skin]} onClick={()=>setOpen(false)}>Bibliothèque complète →</Link>{(notice||status)&&<p role="status">{notice||status}</p>}</div>}
 <button ref={trigger} className="radio-dock__trigger" type="button" aria-expanded={open} aria-controls={open?"radio-dock-panel":undefined} onClick={()=>setOpen(v=>!v)}><span aria-hidden="true">{playing?"♫":"♪"}</span><small>POCKET / RADIO</small><RadioSignal playing={playing}/><span aria-hidden="true">{open?"−":"+"}</span></button></aside>,document.body)
}
