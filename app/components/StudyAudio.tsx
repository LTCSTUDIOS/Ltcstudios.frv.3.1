"use client";
import {useEffect,useRef,useState} from "react";

export default function StudyAudio({src,title}:{src:string;title:string}){
 const audio=useRef<HTMLAudioElement>(null);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
   function stop(e:Event){if(e instanceof CustomEvent&&e.detail==="talp-study")return;audio.current?.pause()}
   window.addEventListener("ltc:audio",stop);
   window.addEventListener("ltc:video",stop);
   window.addEventListener("ltc:official-music",stop);
   return()=>{window.removeEventListener("ltc:audio",stop);window.removeEventListener("ltc:video",stop);window.removeEventListener("ltc:official-music",stop)};
 },[]);
 return <div><audio ref={audio} controls preload="none" src={src} aria-label={title} style={{width:"100%",maxWidth:620}} onError={()=>setFailed(true)} onPlay={()=>{
   window.dispatchEvent(new CustomEvent("ltc:video",{detail:"talp-study"}));
   window.dispatchEvent(new CustomEvent("ltc:audio",{detail:"talp-study"}));
   document.querySelectorAll("video").forEach(v=>{if(!v.muted)v.pause()});
 }}/>{failed&&<p role="status">L’extrait est momentanément indisponible.</p>}</div>
}
