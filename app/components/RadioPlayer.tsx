"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {getRadioTracks,radioNames,radioRoutes,type RadioUniverse} from "../data/media";
type Tune={station:RadioUniverse;index?:number;play?:boolean};
export default function RadioPlayer({universe}:{universe:RadioUniverse}){
 const [manual,setManual]=useState<RadioUniverse|null>(null);
 const station=manual??universe,tracks=getRadioTracks(station);
 const [selection,setSelection]=useState<{station:RadioUniverse;index:number}>({station:"ltc",index:0});
 const [playing,setPlaying]=useState(false);const [status,setStatus]=useState("");
 const audio=useRef<HTMLAudioElement>(null),resume=useRef(false);
 const index=selection.station===station?Math.min(selection.index,Math.max(0,tracks.length-1)):0;
 const track=tracks[index],src=track?.src;
 useEffect(()=>{
   function choose(e:Event){const detail=(e as CustomEvent<RadioUniverse|Tune>).detail;const t=typeof detail==="string"?{station:detail}:detail;
   if(!t||!Object.hasOwn(radioNames,t.station))return;
   const list=getRadioTracks(t.station),i=Number.isInteger(t.index)&&t.index!>=0&&t.index!<list.length?t.index!:0;
   resume.current=Boolean(list.length&&(t.play||audio.current&&!audio.current.paused));
   setManual(t.station);setSelection({station:t.station,index:i});setStatus("");
   const a=audio.current;
   if(a&&list[i]&&a.getAttribute("src")===list[i].src){if(t.play)void a.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."));resume.current=false;}
   }
   function follow(){resume.current=false;audio.current?.pause();setManual(null);}
   function pauseVideo(e:Event){if(e.target instanceof HTMLVideoElement&&!e.target.paused&&!e.target.muted){resume.current=false;audio.current?.pause()}}
   function silence(){resume.current=false;audio.current?.pause()}
   window.addEventListener("ltc:video",silence);
   document.addEventListener("volumechange",pauseVideo,true);
   window.addEventListener("ltc:radio:station",choose);window.addEventListener("ltc:radio:follow",follow);document.addEventListener("play",pauseVideo,true);
   return()=>{window.removeEventListener("ltc:video",silence);document.removeEventListener("volumechange",pauseVideo,true);window.removeEventListener("ltc:radio:station",choose);window.removeEventListener("ltc:radio:follow",follow);document.removeEventListener("play",pauseVideo,true);};
 },[]);
 useEffect(()=>{const a=audio.current;if(resume.current&&src&&a){resume.current=false;void a.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."))}},[src]);
 function move(offset:number,ended=false){if(!tracks.length)return;resume.current=ended||Boolean(audio.current&&!audio.current.paused);const next=(index+offset+tracks.length)%tracks.length;if(next===index){if(audio.current&&resume.current){audio.current.currentTime=0;void audio.current.play().catch(()=>setStatus("Appuyez sur lecture pour démarrer."))}resume.current=false;return;}setSelection({station,index:next});setStatus("")}
 return <div id="ltc-radio-player" data-station={station} data-track={track?.id} className="ltc-radio" aria-label={radioNames[station]}><div className="ltc-radio__copy">
 <Link href={radioRoutes[station]}><strong>{radioNames[station]}</strong></Link>
 {track?<><span>{track.artist} — {track.title}</span><audio ref={audio} src={src} controls preload="none" aria-label={track.title} onPause={()=>setPlaying(false)} onEmptied={()=>setPlaying(false)} onPlay={()=>{setPlaying(true);setManual(station);window.dispatchEvent(new Event("ltc:audio"));document.querySelectorAll("video").forEach(v=>{if(!v.muted)v.pause()});setStatus("")}} onError={()=>setStatus("Audio indisponible")} onEnded={()=>move(1,true)}/><button type="button" className="compact-play" aria-label={playing?"Pause radio":"Lecture radio"} onClick={()=>{const a=audio.current;if(!a)return;if(a.paused)void a.play().catch(()=>setStatus("Lecture indisponible"));else a.pause()}}>{playing?"Ⅱ":"▶"}</button></>:<span>Programmation à venir</span>}
 {status&&<span role="status">{status}</span>}</div>
 {tracks.length>1&&<div className="radio-skip"><button type="button" onClick={()=>move(-1)} aria-label="Morceau précédent">‹</button><button type="button" onClick={()=>move(1)} aria-label="Morceau suivant">›</button></div>}
 </div>;
}
