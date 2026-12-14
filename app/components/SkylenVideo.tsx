"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {skylenClip} from "../data/media";
const channels=[{number:"01",label:"TV",href:"#sky-tv"},{number:"02",label:"MUSIQUE",href:"/artistes/skylen/sorties"},{number:"03",label:"LIVE",href:"/artistes/skylen/booking#scene"},{number:"04",label:"BIO",href:"#bio"},{number:"05",label:"PHOTOS",href:"#photos"}];
export default function SkylenVideo(){
 const frame=useRef<HTMLElement>(null);const [sound,setSound]=useState(false);
 const clip=skylenClip as {src:string;poster?:string;title:string;captions?:string}|null;
 useEffect(()=>{let raf=0;const update=()=>{raf=0;frame.current?.style.setProperty("--tv-scroll",String(window.scrollY%12));};function scroll(){if(!raf)raf=requestAnimationFrame(update);}window.addEventListener("scroll",scroll,{passive:true});return()=>{window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf)}},[]);
 async function powerSound(){if(sound){setSound(false);return;}try{const ctx=new AudioContext();await ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.setValueAtTime(190,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(58,ctx.currentTime+.18);gain.gain.setValueAtTime(.035,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.21);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.22);osc.onended=()=>{void ctx.close()};setSound(true)}catch{setSound(false)}}
 return <section id="sky-tv" className="sky-tv-shell" ref={frame}>
 <div className="sky-tv-unit"><div className="sky-tv-top"><span>SKY / TELEVISION</span><span>CH.01 ●</span></div>
 <div className="skylen-video skylen-crt" aria-label="SKYLEN. — clip à la une">
 {clip?<video src={clip.src} poster={clip.poster} controls playsInline preload="none" aria-label={clip.title}>{clip.captions&&<track kind="captions" src={clip.captions} srcLang="fr" label="Français"/>}</video>:<div className="skylen-video__empty"><p>CH01 / VIDEO SIGNAL</p><Image className="skylen-screen-logo" src="/media/skylen/logo-small.png" width={144} height={69} alt="SKYLEN." priority/><p>THE CREATOR</p><p>Clip à venir.</p></div>}
 </div><div className="sky-tv-bottom"><span>UHF / VIDEO</span><button type="button" onClick={powerSound} aria-pressed={sound}>⏻ SON TV {sound?"ON":"OFF"}</button></div></div>
 <nav className="sky-remote" aria-label="Télécommande SKY TV"><p>SKY / REMOTE CONTROL</p><div className="sky-remote__channels">{channels.map(ch=><Link key={ch.number} href={ch.href}><small>{ch.number}</small>{ch.label}</Link>)}</div><a href="https://linktr.ee/skylenthecreator" target="_blank" rel="noopener noreferrer">LINKTREE · MUSIQUE & RÉSEAUX ↗</a><a href="https://soundcloud.com/skylenthecreator/go-tosa" target="_blank" rel="noopener noreferrer">ÉCOUTER #Go$Tosa · SOUNDCLOUD ↗</a></nav>
 </section>;
}
