"use client";
import {useEffect,useRef,useState,type CSSProperties} from "react";
import Link from "next/link";
import {useLibrary} from "./OfficialMusic";

// Draw the aperture from the current public track's measured stereo envelope.
export function Rift({wide=false,inside=false}:{wide?:boolean;inside?:boolean}){
 const [effects,save]=useLibrary("effects");
 const [exposed,set]=useState(false);
 const [error,warn]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const el=root.current,a=document.querySelector<HTMLAudioElement>("#ltc-radio-player audio");
   if(!el||!a||effects==="off")return;
   const reduce=matchMedia("(prefers-reduced-motion: reduce)");
   let levels:Record<string,string>={},live=true;
   const draw=()=>{
     if(document.hidden||!live)return;
     const track=a.closest<HTMLElement>("[data-track]")?.dataset.track||"";
     const pulse=levels[track]?.slice(Math.floor(a.currentTime*8)*2,Math.floor(a.currentTime*8)*2+2);
     const strength=pulse&&!reduce.matches&&!a.paused&&!a.muted?(parseInt(pulse[0],16)+parseInt(pulse[1],16))/30*a.volume:0;
     el.style.setProperty("--gap",strength*12+"px");
   };
   const update=()=>{if(!reduce.matches&&!a.paused&&!Object.keys(levels).length)void import("../data/pulses.json").then(data=>{if(live){levels=data.default;draw()}}).catch(()=>{});draw()};
   const events=["play","pause","volumechange"];
   a.addEventListener("timeupdate",draw);events.forEach(e=>a.addEventListener(e,update));reduce.addEventListener("change",update);update();
   return()=>{live=false;el.style.removeProperty("--gap");events.forEach(e=>a.removeEventListener(e,update));a.removeEventListener("timeupdate",draw);reduce.removeEventListener("change",update)};
 },[effects]);
 return <div ref={root} className={"rift"+(wide?" wide":"")} data-open={exposed} data-fx={effects==="off"?"off":"on"}>
 <button type="button" className="rift-key" aria-label="Ouvrir la fissure" aria-expanded={exposed} onClick={()=>set(v=>!v)}
 onPointerMove={e=>{if(e.pointerType!=="mouse"||effects==="off"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const box=e.currentTarget.getBoundingClientRect();root.current?.style.setProperty("--axis",100*(e.clientX-box.left)/box.width+"%")}}>
 <svg aria-hidden="true" viewBox="0 0 360 96" preserveAspectRatio="none">
 {[-1,1].map(side=><g key={side} style={{"--side":side} as CSSProperties}>
 {Array.from({length:14},(_,i)=><path key={i} d="M-5 49 L49 48 78 46 97 49 128 45 144 47 176 40 185 44 208 38 234 46 264 44 284 48 365 49"
 transform={"translate(0 "+(48-side*48*(1+i*.36))+") scale(1 "+side*(1+i*.36)+")"} opacity={1/(1+i*.38)}/>)}</g>)}
 </svg><span>{exposed?"−":"+"}</span></button>
 {exposed&&<div className="rift-inside"><small>THE OTHER WORLD　/　07</small><Link href={inside?"/radio":"/radio/laboratory"} onClick={()=>window.dispatchEvent(new Event("ltc:dock:fold"))}>{inside?"LTC RADIO ↗":"LTC LAB ↗"}</Link></div>}
 <button type="button" className="fx-switch" aria-pressed={effects!=="off"} onClick={()=>warn(!save(effects==="off"?"on":"off"))}>Effets visuels · {effects==="off"?"OFF":"ON"}</button>
 {error&&<small>Stockage local indisponible.</small>}
 </div>
}
