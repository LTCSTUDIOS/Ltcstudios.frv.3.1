"use client";
import SkyScreen from "./SkyScreen";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {getSkyDVDs,type SkyDVD} from "../data/media";
const channels=[{number:"01",label:"TV",href:"#sky-tv"},{number:"02",label:"MUSIQUE",href:"/artistes/skylen/sorties"},{number:"03",label:"LIVE",href:"/artistes/skylen/booking#scene"},{number:"04",label:"BIO",href:"#bio"},{number:"05",label:"PHOTOS",href:"#photos"},{number:"06",label:"DVD",href:"/artistes/skylen/dvd"}];
export default function SkylenVideo({presentation}:{presentation?:SkyDVD}){
 const discs=[...(presentation?[presentation]:[]),...getSkyDVDs()];
 const [selected,setSelected]=useState(0);const disc=discs[selected]??discs[0];
 const frame=useRef<HTMLElement>(null);const [sound,setSound]=useState(false);
 useEffect(()=>{let raf=0;const update=()=>{raf=0;frame.current?.style.setProperty("--tv-scroll",String(window.scrollY%12));};function scroll(){if(!raf)raf=requestAnimationFrame(update);}window.addEventListener("scroll",scroll,{passive:true});return()=>{window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf)}},[]);
 async function powerSound(){try{const ctx=new AudioContext();await ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.setValueAtTime(190,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(58,ctx.currentTime+.18);gain.gain.setValueAtTime(.035,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.21);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.22);osc.onended=()=>{void ctx.close()};setSound(true)}catch{setSound(false)}}
 return <section id="sky-tv" className="sky-tv-shell" ref={frame}>
 <div className="sky-tv-unit"><div className="sky-tv-top"><span>SKY / TELEVISION</span><span>VIDEO {String(selected+1).padStart(2,"0")} / {String(discs.length).padStart(2,"0")} ●</span></div>
 <div className="skylen-video skylen-crt" aria-label="SKYLEN. — clip à la une">
  <SkyScreen key={disc.id} disc={disc} intro={disc.id==="presentation"}/>
 </div><div className="sky-tv-bottom"><button type="button" aria-label="Vidéo précédente" disabled={discs.length<2} onClick={()=>setSelected(n=>(n+discs.length-1)%discs.length)}>◀</button><span>{disc.title}</span><button type="button" aria-label="Vidéo suivante" disabled={discs.length<2} onClick={()=>setSelected(n=>(n+1)%discs.length)}>▶</button><button type="button" onClick={powerSound}>⏻ SIGNAL SONORE {sound?"REJOUER":"TEST"}</button></div></div>
 <nav className="sky-remote" aria-label="Télécommande SKY TV"><div className="remote-brand"><span>SKY</span><i aria-hidden="true"/> <small>REMOTE CONTROL</small></div><div className="remote-pad"><Link aria-label="Retour à la télévision" href="/artistes/skylen#sky-tv">⌂</Link><span>UHF</span><Link aria-label="Ouvrir SKY Radio" href="/artistes/skylen/radio">♫</Link></div><div className="sky-video-bank"><span>VIDEO / SELECT DISC</span>{discs.map((d,i)=><button type="button" key={d.id} aria-pressed={i===selected} onClick={()=>setSelected(i)}><small>{String(i+1).padStart(2,"0")}</small>{d.title}</button>)}</div><div className="sky-remote__channels">{channels.map(ch=><Link key={ch.number} href={ch.href}><small>{ch.number}</small>{ch.label}</Link>)}</div><a href="https://linktr.ee/skylenthecreator" target="_blank" rel="noopener noreferrer">LINKTREE · MUSIQUE & RÉSEAUX ↗</a><a href="https://soundcloud.com/skylenthecreator/go-tosa" target="_blank" rel="noopener noreferrer">ÉCOUTER #Go$Tosa · SOUNDCLOUD ↗</a></nav>
 </section>;
}
