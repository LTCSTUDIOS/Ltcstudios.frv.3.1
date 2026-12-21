"use client";
import TransportIcon, {SkipIcon} from "./TransportIcon";
import RadioVolume from "./RadioVolume";
import {usePanelShortcut} from "./Stage";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {getRadioTracks,radioTracks} from "../data/media";
import levels from "../data/pulses.json";
import TrackCredits from "./TrackCredits";

const bank=getRadioTracks("studio");
const audio=()=>document.querySelector<HTMLAudioElement>("#ltc-radio-player audio");
const tune=(index:number)=>window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:"studio",index,play:true}}));
const path="/ingenieurs-son/tom-a-la-prod/reserver";
export default function ControlRoom(){
 const [open,setOpen]=useState(false);
 return <details className="studio-bank" onToggle={e=>setOpen(e.currentTarget.open)}>
   <summary>POCKET · Radio studio</summary>
   {open && <Monitor/>}
 </details>;
}

function Monitor(){
 const shortcut=usePanelShortcut();
 const [state,set]=useState({id:"",playing:false,time:0,duration:0});
 const rack=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const a=audio(),player=a?.closest<HTMLElement>("#ltc-radio-player");
  if(!a||!player)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  function sync(){
    if(!a||!player)return;
    const id=player.dataset.track||"",time=a.currentTime;
    set({id,playing:!a.paused,time,duration:Number.isFinite(a.duration)?a.duration:0});
  }
  const events=["playing","pause","timeupdate","loadedmetadata","emptied"];
  events.forEach(e=>a.addEventListener(e,sync));sync();
  const timer=setInterval(()=>{
    if(document.hidden||!rack.current)return;
    const data=(levels as Record<string,string>)[player.dataset.track||""];
    for(const [i,key] of ["--left","--right"].entries()){
      const rms=parseInt(data?.[Math.floor(a.currentTime*8)*2+i]||"0",16);
      const n=a.paused||a.muted||reduced.matches?0:Math.max(0,rms+20*Math.log10(a.volume)/3);
      rack.current.style.setProperty(key,n*100/15+"%");
    }
  },125);
  return()=>{clearInterval(timer);events.forEach(e=>a.removeEventListener(e,sync))};
 },[]);
 const track=radioTracks.find(t=>t.id===state.id);
 const index=bank.findIndex(t=>t.id===state.id);
 return <div className="rack" ref={rack}>
 <div className="rack-face">
 <div className="rack-readout">
 <div><small>{state.playing?"● PLAY":"STANDBY"}　/　{Math.floor(state.time/60)}:{String(Math.floor(state.time%60)).padStart(2,"0")}</small>
 <strong>{track?.title||"TA LP"}</strong><span>{track?.artist}</span></div>
 <div className="rack-vu" aria-hidden="true"><small>{index<0?"EXT":"RMS"}　L　R</small><div><i/><i/></div></div>
 </div>
 <label>SEEK<input type="range" min="0" max={state.duration||1} step=".1" value={state.time} disabled={!state.duration} onChange={e=>{const a=audio();if(a)a.currentTime=+e.target.value}}/></label>
 <RadioVolume label="Gain studio"/>
 <div className="transport"><button aria-label="Titre studio précédent" onClick={()=>tune(index<=0?bank.length-1:index-1)}><SkipIcon previous/></button>
 <button onClick={()=>{const a=audio();if(!a)return;if(!a.paused)a.pause();else void a.play().catch(()=>window.dispatchEvent(new Event("ltc:radio:open")))}}><TransportIcon playing={state.playing}/> {state.playing?"PAUSE":"PLAY"}</button>
 <button aria-label="Titre studio suivant" onClick={()=>tune((index+1)%bank.length)}><SkipIcon/></button>
 <button ref={shortcut} onClick={()=>window.dispatchEvent(new Event("ltc:radio:open"))}>POCKET</button></div>
 </div>
 <nav aria-label="Réservations studio">{[["REC","calendrier"],["MIX","mixage"],["MASTER","mastering"]].map(([label,id])=><Link key={id} href={path+"#"+id}>{label}</Link>)}</nav>
 <details><summary>Bandes studio　/　Titres et crédits</summary>{bank.map((t,i)=>t.id==="seaklone-toi-map-v2"?null:<div key={t.id}><button aria-pressed={index===i&&state.playing} onClick={()=>index===i&&state.playing?audio()?.pause():tune(i)}>{index===i&&state.playing?"Ⅱ":"▶"}　{t.title}</button><TrackCredits track={t}/></div>)}</details>
 </div>
}
