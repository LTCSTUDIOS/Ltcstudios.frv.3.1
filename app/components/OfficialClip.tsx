"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
const url="https://www.youtube.com/watch?v=MLCAeD6bHSk";
const videoId="MLCAeD6bHSk";
type Player={destroy:()=>void};
type YTApi={Player:new (element:HTMLElement,options:{videoId:string;playerVars:Record<string,string|number>;events:{onReady:()=>void;onError:(e:{data:number})=>void}})=>Player};
export default function OfficialClip(){
 const [loaded,setLoaded]=useState(false),[error,setError]=useState(""),[ready,setReady]=useState(false);
 const mount=useRef<HTMLDivElement>(null);
 useEffect(()=>{
 if(!loaded)return;
 let active=true,player:Player|undefined,poll=0,timeout=0;
 const host=mount.current;
 if(!host)return;
 const w=window as Window&{YT?:YTApi};
 function start(){if(!active||!host||player||!w.YT?.Player)return;const slot=document.createElement("div");host.replaceChildren(slot);try{player=new w.YT.Player(slot,{videoId,playerVars:{playsinline:1,origin:window.location.origin,autoplay:0},events:{onReady:()=>{if(active){setReady(true);window.clearTimeout(timeout)}},onError:e=>{if(active)setError("Lecture intégrée indisponible (YouTube "+e.data+").")}}})}catch{if(active)setError("Le lecteur YouTube n’a pas pu démarrer.")}}
 if(!document.getElementById("ltc-youtube-api")){const script=document.createElement("script");script.id="ltc-youtube-api";script.src="https://www.youtube.com/iframe_api";script.async=true;document.head.appendChild(script)}
 start();poll=window.setInterval(start,150);timeout=window.setTimeout(()=>{if(active)setError("Le lecteur ne répond pas. Le clip reste disponible sur YouTube.")},9000);
 return()=>{active=false;window.clearInterval(poll);window.clearTimeout(timeout);try{player?.destroy()}catch{}host.replaceChildren()};
 },[loaded]);
 function open(){setError("");setReady(false);setLoaded(true)}
 function close(){setLoaded(false);setError("");setReady(false)}
 return <section id="clip" className="content-section official-clip"><p className="eyebrow">SeaKlone / Vidéo officielle</p><h2>VIDE.</h2><div className="official-clip__screen">
 {loaded?<><div ref={mount} className="official-clip__player"/>{(!ready||error)&&<div className="official-clip__message" role="status"><p>{error||"Connexion au lecteur YouTube…"}</p><a href={url} target="_blank" rel="noopener">Ouvrir sur YouTube ↗</a><button type="button" className="clip-inline" onClick={close}>Fermer le lecteur</button></div>}</>:<div className="official-clip__poster"><Image src="/media/seaklone/vide-cover.webp" width={960} height={960} alt="Pochette VIDE"/><div><a className="button button--paper" href={url} target="_blank" rel="noopener">▶ Regarder sur YouTube ↗</a><button type="button" className="clip-inline" onClick={open}>Charger le lecteur intégré</button></div></div>}
 </div><p><a className="text-link" href={url} target="_blank" rel="noopener">Regarder sur YouTube · nouvel onglet ↗</a>{loaded&&<> · <button type="button" className="clip-inline" onClick={close}>Fermer le lecteur</button></>}</p></section>;
}
