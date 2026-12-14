"use client";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import type {SkyDVD} from "../data/media";

export default function SkyScreen({disc,intro=false}:{disc:SkyDVD;intro?:boolean}) {
  const video=useRef<HTMLVideoElement>(null);
  useEffect(()=>{const v=video.current;if(intro&&v&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){v.muted=true;void v.play().catch(()=>{});}},[intro]);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    function close(){setPlaying(false)}
    window.addEventListener("ltc:audio",close);
    return ()=>window.removeEventListener("ltc:audio",close);
  },[]);
  if(disc.kind==="local")return <video ref={video} data-radio-preview={intro?"true":"false"} controls playsInline muted={intro} loop={intro} preload={intro?"metadata":"none"} src={disc.src} poster={disc.poster} aria-label={disc.title}>
    {disc.captions&&<track kind="captions" src={disc.captions} srcLang="fr" label="Français"/>}
  </video>;
  return <div className="sky-screen">
    {playing?<iframe title={disc.title} src={"https://www.youtube.com/embed/"+disc.videoId+"?playsinline=1&autoplay=1"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
    <button className="sky-launch" type="button" onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setPlaying(true)}}>
      <Image src="/media/skylen/logo.png" width={320} height={150} alt="SKYLEN."/>
      <span>▶ {disc.title}</span>
    </button>}
    <a target="_blank" rel="noopener noreferrer" href={"https://www.youtube.com/watch?v="+disc.videoId}>Ouvrir sur YouTube ↗</a>
  </div>;
}
