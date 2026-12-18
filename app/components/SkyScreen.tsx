"use client";
import {useLanguage} from "../i18n/Language";
import {MediaSlot,useMedium,stopMedium} from "./PocketMedia";
import Image from "next/image";
import dvdArt from "./sky-dvd-art.module.css";
import YouTubeActions from "./YouTubeActions";
import {useEffect,useRef,useState} from "react";
import type {SkyDVD} from "../data/media";

export default function SkyScreen({disc,intro=false}:{disc:SkyDVD;intro?:boolean}) {
  const {t}=useLanguage();
  const [closed,setClosed]=useState(false);
  const medium=useMedium();
  const video=useRef<HTMLVideoElement>(null);
  const [audible,setAudible]=useState(false);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    function close(){setPlaying(false);if(video.current&&!video.current.muted)video.current.pause()}
    window.addEventListener("ltc:official-music",close);
    window.addEventListener("ltc:audio",close);
    return ()=>{window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:official-music",close)};
  },[]);
  if(disc.kind==="local"&&(closed||(intro&&medium?.mini&&medium.source!==disc.src)))return <button className="sky-launch" onClick={()=>{setClosed(false);stopMedium()}}>▶ {disc.title}</button>;
  if(disc.kind==="local")return <div className="sky-native"><MediaSlot service="Vidéo LTC" artist="SKYLEN." title={disc.title} source={disc.src} preview={intro} onClose={()=>{setClosed(true);setAudible(false)}}><video ref={video} onLoadedMetadata={e=>{if(intro&&!matchMedia("(prefers-reduced-motion: reduce)").matches){e.currentTarget.muted=true;void e.currentTarget.play().catch(()=>{})}}} onPlay={e=>{if(!e.currentTarget.muted)window.dispatchEvent(new Event("ltc:video"))}} onVolumeChange={e=>{const v=e.currentTarget;setAudible(!v.muted&&v.volume>0);if(!v.muted&&!v.paused)window.dispatchEvent(new Event("ltc:video"))}} data-radio-preview={intro?"true":"false"} controls playsInline muted={intro} loop={intro} preload={intro?"metadata":"none"} src={disc.src} poster={disc.poster} aria-label={disc.title}>
    {disc.captions&&<track kind="captions" src={disc.captions} srcLang="fr" label="Français"/>}
  </video></MediaSlot>{intro&&!medium?.mini&&<button type="button" className="sky-sound" aria-pressed={audible} onClick={e=>{const v=e.currentTarget.closest(".sky-native")?.querySelector("video");if(!v)return;const wasAudible=!v.muted&&v.volume>0;v.muted=wasAudible;setAudible(!wasAudible);if(!wasAudible){if(!v.volume)v.volume=1;window.dispatchEvent(new Event("ltc:video"));void v.play().catch(()=>{v.muted=true})}}}>{t(audible?"Couper le son":"Activer le son")}</button>}</div>;
  return <div className="sky-screen">
    {playing?<MediaSlot service="YouTube" artist="SKYLEN." title={disc.title} source={disc.videoId} onClose={()=>setPlaying(false)}><iframe title={disc.title} src={"https://www.youtube.com/embed/"+disc.videoId+"?playsinline=1&rel=0&autoplay=1"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></MediaSlot>:
    <button className="sky-launch" type="button" onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setPlaying(true)}}>
      {disc.cover ? <Image className={dvdArt.screenCover} src={disc.cover} width={300} height={300} alt="" unoptimized/> : <Image src="/media/skylen/logo.png" width={320} height={150} alt="SKYLEN."/>}
      <span>▶ {disc.title}</span>
    </button>}
    <YouTubeActions videoId={disc.videoId} title={disc.title} onOpen={()=>{setPlaying(false);window.dispatchEvent(new Event("ltc:video"))}}/>
  </div>;
}
