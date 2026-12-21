"use client";
import {useLanguage} from "../i18n/Language";
import TransportIcon, {SkipIcon} from "./TransportIcon";
import RadioVolume from "./RadioVolume";
import PlaybackModeButtons from "./PlaybackModeButtons";
import {Renewal} from "./RadioClock";
import {useEffect,useRef,useState,useSyncExternalStore,type RefObject} from "react";
import {createPortal,flushSync} from "react-dom";
import {MediaMount,PocketScreen,PocketPanel,useMedium} from "./PocketMedia";
import {useLibrary} from "./OfficialMusic";
import {Rift} from "./Rift";
import {FavoriteButton,useFavorites} from "./RadioFavorites";
import Image from "next/image";
import hardware from "./pocket-hardware.module.css";
import Link from "next/link";
import RadioSignal from "./RadioSignal";
import TrackCredits from "./TrackCredits";
import {getRadioTracks,radioNames,radioRoutes,releaseStatusLabel,type RadioTrack,type RadioUniverse,type RadioStation} from "../data/media";
const subscribe=()=>()=>{};
const client=()=>true;
const server=()=>false;
const stations=Object.keys(radioNames) as RadioStation[];
function time(n:number){return Number.isFinite(n)?Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"):"0:00"}
type Props={seek:(time:number)=>void;skin:RadioUniverse;station:RadioStation;track?:RadioTrack;tracks:RadioTrack[];playing:boolean;audio:RefObject<HTMLAudioElement|null>;previous:()=>void;next:()=>void;status:string};
export default function RadioDock({seek,skin,station,track,tracks,playing,audio,previous,next,status}:Props){

 const {t}=useLanguage();
 const favorites=useFavorites();
 const compact=skin==="seaklone"||skin==="studio";
 const [effects]=useLibrary("effects");
 useEffect(()=>{
   document.documentElement.toggleAttribute("data-ltc-still",effects==="off");
   return()=>document.documentElement.removeAttribute("data-ltc-still");
 },[effects]);
 const medium=useMedium();
 const mounted=useSyncExternalStore(subscribe,client,server);
 const [open,setOpen]=useState(false),[elapsed,setElapsed]=useState(0),[duration,setDuration]=useState(0),[notice,setNotice]=useState("");
 useEffect(()=>{
   const fold=()=>{setExpanded(false);setOpen(false)};
   window.addEventListener("ltc:dock:fold",fold);
   return()=>{window.removeEventListener("ltc:dock:fold",fold)};
 },[]);
 const [expanded,setExpanded]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const a=audio.current;if(!a)return;function sync(){if(!a)return;setElapsed(a.currentTime||0);setDuration(Number.isFinite(a.duration)?a.duration:0)}const events=["timeupdate","loadedmetadata","durationchange","emptied"];events.forEach(e=>a.addEventListener(e,sync));sync();return()=>events.forEach(e=>a.removeEventListener(e,sync))},[audio,track?.src]);
 useEffect(()=>{const show=()=>{setExpanded(false);setOpen(true)};window.addEventListener("ltc:radio:open",show);return()=>window.removeEventListener("ltc:radio:open",show)},[]);
 useEffect(()=>{if(!open)return;function close(e:KeyboardEvent){if(e.key==="Escape"){foldPanel()}}document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[open]);
 function foldPanel(){
   flushSync(()=>{setOpen(false);setExpanded(false)});
   trigger.current?.focus({preventScroll:true});
 }
 function toggle(){const a=audio.current;if(!a)return;setNotice("");if(a.paused)void a.play().catch(()=>setNotice("La lecture n’a pas démarré. Réessayez."));else a.pause()}
 if(!mounted)return null;
 const settings=<> <RadioVolume label="Volume radio" disabled={!track}/>
 <label className="radio-dock__station">{t("Fréquence")}<select value={station} onChange={e=>{setNotice("");window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:e.target.value}}))}}>{stations.map(s=><option key={s} value={s} disabled={s==="favorites"?!favorites.length:s==="laboratory"&&!getRadioTracks(s).length}>{radioNames[s]}</option>)}</select></label>
 {track&&<>{station!=="laboratory"&&<FavoriteButton id={track.id}/>}<TrackCredits track={track} cinematic={skin==="studio"||skin==="seaklone"}/></>}</>;
 return createPortal(<aside className="radio-dock" data-skin={skin} data-playing={playing} aria-label={t("Lecteur multimédia POCKET")}><MediaMount/><PocketScreen/>
 {open&&<div className="pocket-strip">
   <strong>{track?.title??radioNames[station]}</strong>
   <button type="button" disabled={!track} aria-label={t(playing?"Pause":"Lecture")} onClick={toggle}><TransportIcon playing={playing}/></button>
   <button type="button" aria-label={t("Commandes détaillées")} aria-expanded={expanded} aria-controls="radio-dock-panel" onClick={()=>setExpanded(v=>!v)}>•••</button>
   <button type="button" aria-label={t("Replier le lecteur")} onClick={foldPanel}>×</button>
 </div>}
 {open&&<div data-expanded={expanded} className={"radio-dock__panel"+(compact?" "+hardware.shell:"")} id="radio-dock-panel"><div className="radio-dock__top"><span>{skin.toUpperCase()} / POCKET · {medium&&!playing?medium.service:radioNames[station]}</span><button type="button" aria-label={t("Replier le lecteur")} onClick={foldPanel}>×</button></div>
 <PocketPanel/>{!compact&&<Renewal station={station}/>}<div className="dock-signal-line"><span>{radioNames[station]} · </span><RadioSignal playing={playing}/><span>{playing?"ON AIR":"STANDBY"}</span></div><div className={compact?hardware.display:undefined}><div className="radio-dock__art" hidden={!!medium&&!playing}>{track?.cover?<Image src={track.cover} alt="" width={120} height={120}/>:<div aria-hidden="true" style={{width:"100%",height:"100%",minHeight:100,display:"grid",placeContent:"center",textAlign:"center",padding:".65rem",background:"radial-gradient(circle at center, currentColor 0 2%, transparent 3% 12%), repeating-radial-gradient(circle at center, transparent 0 7px, #8883 8px 9px)",border:"1px solid currentColor"}}><small>{radioNames[station]}</small><strong>{track?.title??"POCKET"}</strong><small>VISUEL RADIO</small></div>}</div>
 <div className={compact?hardware.readout:undefined}><p className="radio-dock__title" hidden={!!medium&&!playing}>{track?.title??"Aucun titre chargé"}</p><p className="radio-dock__artist" hidden={!!medium&&!playing}>{track?.artist??radioNames[station]}</p>
 {track?.releaseStatus&&track.releaseStatus!=="unknown"&&<small>{releaseStatusLabel(track.releaseStatus)}</small>}</div></div>
 <input type="range" aria-label={t("Position de lecture")} min={0} max={duration||1} step=".1" value={Math.min(elapsed,duration||1)} disabled={!track||!duration} onChange={e=>{seek(Number(e.target.value))}}/><div className="radio-dock__time"><span>{time(elapsed)}</span><span>{time(duration)}</span></div>
 <div className="radio-dock__transport"><button type="button" aria-label={t("Titre précédent")} disabled={tracks.length<2} onClick={previous}><SkipIcon previous/></button><button type="button" aria-label={t(playing?"Pause":"Lecture")} disabled={!track} onClick={toggle}><TransportIcon playing={playing}/></button><button type="button" aria-label={t("Titre suivant")} disabled={tracks.length<2} onClick={next}><SkipIcon/></button></div>
 <PlaybackModeButtons track={!!track} multiple={tracks.length>1}/>
 {compact?<details className={hardware.settings}><summary>{t("Réglages et crédits")}</summary><Renewal station={station}/>{settings}</details>:settings} <Rift/><Link className="radio-dock__library" href={radioRoutes[station]} onClick={()=>setOpen(false)}>{t("Bibliothèque complète →")}</Link>{(notice||status)&&<p role="status">{notice||status}</p>}</div>}
 <button ref={trigger} className="radio-dock__trigger" type="button" aria-expanded={open} aria-controls={open?"radio-dock-panel":undefined} onClick={()=>{setExpanded(false);setOpen(v=>!v)}}><span aria-hidden="true">{playing?"♫":"♪"}</span><small>POCKET / {medium&&!playing?medium.title:"RADIO"}</small><RadioSignal playing={playing}/><span aria-hidden="true">{open?"−":"+"}</span></button></aside>,document.body)
}
