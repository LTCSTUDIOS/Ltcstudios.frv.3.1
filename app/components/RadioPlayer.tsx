"use client";
import {useLanguage} from "../i18n/Language";
import TransportIcon from "./TransportIcon";
import {useSlot} from "./RadioClock";
import {usePlaybackMode} from "./playback-mode";
import {shuffleStep,type ShuffleRun} from "../data/shuffle";
import {programme,windowAt,successor} from "../data/rotation";
import Link from "next/link";
import RadioDock from "./RadioDock";
import RadioSignal from "./RadioSignal";
import {favoriteIds,useFavorites} from "./RadioFavorites";
import {useEffect,useEffectEvent,useRef,useState} from "react";
import {getRadioTracks,radioNames,radioRoutes,type RadioUniverse,type RadioStation} from "../data/media";
type Tune={station:RadioStation;index?:number;play?:boolean;single?:boolean};
export default function RadioPlayer({universe,home}:{universe:RadioUniverse;home:boolean}){
 const {t}=useLanguage();

 const [manual,setManual]=useState<RadioStation|null>(null);
 const favorites=useFavorites();
 const [repeat]=usePlaybackMode("repeat"),[shuffle]=usePlaybackMode("shuffle");
 const run=useRef<ShuffleRun|null>(null);
 useEffect(()=>{if(!shuffle)run.current=null},[shuffle]);
 const station=manual??universe,tracks=getRadioTracks(station,favorites);
 const [selection,setSelection]=useState<{station:RadioStation;index:number}|null>(null);
 const [playing,setPlaying]=useState(false);const [status,setStatus]=useState("");
 const audio=useRef<HTMLAudioElement>(null),resume=useRef(false),single=useRef(false);
 useEffect(()=>{
   const a=audio.current;if(!a)return;
   const key="ltc.radio.volume";
   try{const saved=localStorage.getItem(key);if(saved!==null&&Number(saved)>=0&&Number(saved)<=1)a.volume=Number(saved)}catch{}
   const remember=()=>{try{localStorage.setItem(key,String(a.muted?0:a.volume))}catch{}};
   a.addEventListener("volumechange",remember);
   return()=>a.removeEventListener("volumechange",remember);
 },[]);
 const positions=useRef(new Map<string,number>());
 const last=useRef(new Map<RadioStation,number>());
 const restore=useRef(0);
 const slot=useSlot();
 const index=selection?.station===station?Math.min(selection.index,Math.max(0,tracks.length-1)):(programme(station,tracks,slot)[0]??0);
 const track=tracks[index],src=track?.src;
 useEffect(()=>{
   function choose(e:Event){const detail=(e as CustomEvent<RadioStation|Tune>).detail;const t=typeof detail==="string"?{station:detail}:detail;
   if(!t||!Object.hasOwn(radioNames,t.station))return;
   const list=getRadioTracks(t.station,favoriteIds());
   if(t.station==="laboratory"&&!list.length)return;
   if(t.station==="favorites"&&!list.length){setStatus("Ajoutez des titres à vos favoris.");return;}
   const a=audio.current;
   if(t.index===undefined&&document.getElementById("ltc-radio-player")?.dataset.station===t.station){if(t.play&&a)void a.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."));return;}
   const i=t.index===undefined?(last.current.get(t.station)??programme(t.station,list,windowAt(Date.now()))[0]??0):Number.isInteger(t.index)&&t.index!>=0&&t.index!<list.length?t.index!:0;
   const target=list[i];
   run.current=null;
   single.current=t.single===true;
   if(a&&target&&a.getAttribute("src")!==target.src)restore.current=t.index===undefined||single.current?(positions.current.get(target.id)??0):0;
   resume.current=!single.current&&Boolean(list.length&&(t.play||audio.current&&!audio.current.paused));
   setManual(t.station);setSelection({station:t.station,index:i});setStatus("");
   if(a&&list[i]&&a.getAttribute("src")===list[i].src){if(t.play)void a.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."));resume.current=false;}
   }
   function follow(){run.current=null;single.current=false;resume.current=false;audio.current?.pause();setManual(null);}
   function silence(){resume.current=false;const a=audio.current;if(a&&!a.paused){a.pause();setStatus("Radio en pause · reprenez votre écoute quand vous le souhaitez.")}}
   function pauseVideo(e:Event){if(e.target instanceof HTMLVideoElement&&!e.target.paused&&!e.target.muted&&e.target.volume>0)silence()}
   window.addEventListener("ltc:video",silence);
   document.addEventListener("volumechange",pauseVideo,true);
   window.addEventListener("ltc:radio:station",choose);window.addEventListener("ltc:radio:follow",follow);document.addEventListener("play",pauseVideo,true);
   return()=>{window.removeEventListener("ltc:video",silence);document.removeEventListener("volumechange",pauseVideo,true);window.removeEventListener("ltc:radio:station",choose);window.removeEventListener("ltc:radio:follow",follow);document.removeEventListener("play",pauseVideo,true);};
 },[]);
 useEffect(()=>{const a=audio.current;if(resume.current&&src&&a){resume.current=false;void a.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."))}},[src]);
 function move(offset:number,ended=false){single.current=false;restore.current=0;if(!tracks.length)return;resume.current=ended||Boolean(audio.current&&!audio.current.paused);let next:number;
 if(shuffle&&track&&tracks.length>1){
   const result=shuffleStep(run.current,station,tracks.map(t=>t.id),track.id,offset);
   run.current=result.state;
   next=tracks.findIndex(t=>t.id===result.id);
 }else next=successor(station,tracks,index,offset);
 if(next<0){resume.current=false;return;}if(next===index){if(audio.current&&resume.current){audio.current.currentTime=0;void audio.current.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."))}resume.current=false;return;}setSelection({station,index:next});setStatus("")}
 const manualStep=useEffectEvent((offset:number)=>move(offset));
 useEffect(()=>{
   function handleStep(e:Event){const offset=(e as CustomEvent<number>).detail;if(offset===1||offset===-1)manualStep(offset);}
   window.addEventListener("ltc:radio:step",handleStep);
   return()=>window.removeEventListener("ltc:radio:step",handleStep);
 },[]);
 return <><div id="ltc-radio-player" data-home={home || undefined} data-station={station} data-track={track?.id} data-skin={universe} data-pinned={manual!==null} data-playing={playing} className="ltc-radio" aria-label={radioNames[station]}><div className="header-radio-mark"><RadioSignal playing={playing}/></div><div className="ltc-radio__copy">
 <Link href={radioRoutes[station]}><strong>{radioNames[station]}</strong><small className="header-radio-state">{playing?"ON AIR":"STANDBY"}</small></Link>
 {track?<><span>{track.artist} — {track.title}</span><audio ref={audio} src={src} hidden loop={repeat} preload="none" aria-label={track.title} onLoadedMetadata={e=>{const a=e.currentTarget;if(restore.current>0&&restore.current<a.duration-.5)a.currentTime=restore.current;restore.current=0}} onTimeUpdate={e=>{const a=e.currentTarget;if(a.currentTime>0&&!a.ended&&a.currentSrc.endsWith(track.src)){last.current.set(station,index);positions.current.set(track.id,a.currentTime)}}} onPause={()=>setPlaying(false)} onEmptied={()=>setPlaying(false)} onPlay={()=>{setSelection({station,index});setPlaying(true);setManual(station);window.dispatchEvent(new Event("ltc:audio"));document.querySelectorAll("video").forEach(v=>{if(!v.muted)v.pause()});setStatus("")}} onError={()=>setStatus("Audio indisponible")} onEnded={()=>{positions.current.delete(track.id);if(!single.current||shuffle)move(1,true);else setPlaying(false)}}/>
 <button type="button" className="compact-play"
   aria-label={home ? [t(playing?"Pause":"Écouter"), track.title, track.artist].join(" · ") : t(playing?"Pause radio":"Lecture radio")}
   onClick={()=>{const a=audio.current;if(!a)return;if(a.paused)void a.play().catch(()=>setStatus("Lecture indisponible"));else a.pause()}}>
   <TransportIcon playing={playing}/>
   {home && <>
     <span className="home-play-label">{t(playing?"Pause":"Écouter")}</span>
     <span className="home-play-track"><strong>{track.title}</strong><small>{track.artist}</small></span>
   </>}
 </button></>:<span>Programmation à venir</span>}
 {status&&<span role="status">{status}</span>}</div>
 <button type="button" className="header-radio-open" aria-label={t("Ouvrir les commandes radio")} onClick={()=>window.dispatchEvent(new Event("ltc:radio:open"))}>＋</button>
 {tracks.length>1&&<div className="radio-skip"><button type="button" onClick={()=>move(-1)} aria-label={t("Morceau précédent")}>‹</button><button type="button" onClick={()=>move(1)} aria-label={t("Morceau suivant")}>›</button></div>}
 </div><RadioDock seek={time=>{if(audio.current)audio.current.currentTime=time}} skin={universe} station={station} track={track} tracks={tracks} playing={playing} audio={audio} previous={()=>move(-1)} next={()=>move(1)} status={status}/></>;
}
