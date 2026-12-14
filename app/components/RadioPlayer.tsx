"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {getRadioTracks,radioNames,type RadioUniverse} from "../data/media";
export default function RadioPlayer({universe}:{universe:RadioUniverse}){
 const [manual,setManual]=useState<RadioUniverse|null>(null);
 const station=manual??universe;
 const tracks=getRadioTracks(station);
 const [selection,setSelection]=useState<{station:RadioUniverse;index:number}>({station:"ltc",index:0});
 const [status,setStatus]=useState("");
 const audio=useRef<HTMLAudioElement>(null);
 const index=selection.station===station?selection.index%Math.max(1,tracks.length):0;
 const track=tracks[index];
 useEffect(()=>{
   function choose(e:Event){const s=(e as CustomEvent<RadioUniverse>).detail;if(Object.hasOwn(radioNames,s)){setManual(s);setStatus("");setSelection({station:s,index:0});}}
   function follow(){setManual(null);}
   function pauseVideo(e:Event){if(e.target instanceof HTMLVideoElement&&!e.target.muted)audio.current?.pause();}
   window.addEventListener("ltc:radio:station",choose);window.addEventListener("ltc:radio:follow",follow);document.addEventListener("play",pauseVideo,true);
   return()=>{window.removeEventListener("ltc:radio:station",choose);window.removeEventListener("ltc:radio:follow",follow);document.removeEventListener("play",pauseVideo,true);};
 },[]);
 function next(){setSelection({station,index:(index+1)%Math.max(1,tracks.length)});setStatus("");}
 return <div id="ltc-radio-player" className="ltc-radio" aria-label={radioNames[station]}><div className="ltc-radio__copy">
 <Link href="/radio"><strong>{radioNames[station]}</strong></Link>
 {track?<><span>{track.artist} — {track.title}</span><audio ref={audio} src={track.src} controls preload="none" aria-label={track.title} onPlay={()=>{document.querySelectorAll("video").forEach(v=>{if(!v.muted)v.pause()});setStatus("")}} onError={()=>setStatus("Audio indisponible")} onEnded={next}/></>:<span>Programmation à venir</span>}
 {status&&<span role="status">{status}</span>}</div>
 {tracks.length>1&&<button type="button" onClick={next} aria-label="Morceau suivant">›</button>}
 </div>;
}
