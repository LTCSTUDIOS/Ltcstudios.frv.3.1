"use client";
import {useEffect,useState,useSyncExternalStore} from "react";
import Image from "next/image";
const subscribe=(callback:()=>void)=>{const query=window.matchMedia("(prefers-reduced-motion: reduce)");query.addEventListener("change",callback);return()=>query.removeEventListener("change",callback)};
const motionAllowed=()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const url="https://www.youtube.com/watch?v=MLCAeD6bHSk";
export default function OfficialClip({featured=false}:{featured?:boolean}){
 const [blocked,setBlocked]=useState(false);
 const [choice,setLoaded]=useState<boolean|null>(null),[sound,setSound]=useState(false);
 const autoplay=useSyncExternalStore(subscribe,motionAllowed,()=>false);
 const loaded=choice??(featured&&autoplay&&!blocked);
 useEffect(()=>{
   function close(){setLoaded(false);setSound(false)}
   function fallback(e:SecurityPolicyViolationEvent){
     if(e.disposition==="enforce" && e.effectiveDirective==="frame-src" && (e.blockedURI==="https://www.youtube.com" || e.blockedURI.startsWith("https://www.youtube.com/"))){
       close();setBlocked(true);
     }
   }
   // Native YouTube volume controls can unmute the film independently of our toolbar.
   function listen(e:MessageEvent){
     if(e.origin!=="https://www.youtube.com"||typeof e.data!=="string"||e.source!==document.querySelector<HTMLIFrameElement>("#clip iframe")?.contentWindow)return;
     try{const m=JSON.parse(e.data);if(m.event==="infoDelivery"&&m.info?.muted===false)window.dispatchEvent(new Event("ltc:video"))}catch{}
   }
   window.addEventListener("message",listen);
   document.addEventListener("securitypolicyviolation",fallback);
   window.addEventListener("ltc:audio",close);
   window.addEventListener("ltc:official-music",close);
   return ()=>{window.removeEventListener("message",listen);document.removeEventListener("securitypolicyviolation",fallback);window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:official-music",close)};
 },[]);
 function launch(){window.dispatchEvent(new Event("ltc:video"));setLoaded(true)}
 const embed="https://www.youtube.com/embed/MLCAeD6bHSk?playsinline=1&autoplay=1&mute="+(sound?"0":"1")+"&controls=1&enablejsapi=1&loop=1&playlist=MLCAeD6bHSk";
 return <section id="clip" className={"content-section official-clip"+(featured?" official-clip--featured":"")}><p className="eyebrow">{featured?"SEAKLONE / VISION 01 · FILM À LA UNE":"SeaKlone / Vidéo officielle"}</p><h2>VIDE.</h2><div className="official-clip__screen">
 {loaded?<iframe onLoad={e=>e.currentTarget.contentWindow?.postMessage(JSON.stringify({event:"listening"}),"https://www.youtube.com")} key={String(sound)} title="SeaKlone — clip officiel VIDE" src={embed} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<div className="official-clip__poster"><Image src="/media/seaklone/vide-cover.webp" width={960} height={960} alt="Pochette VIDE"/><div>{blocked?<p role="status">Lecture intégrée bloquée. Ouvrez VIDE sur YouTube.</p>:<button type="button" className="clip-inline" onClick={launch}>▶ Lancer le film sans son</button>}<a className="button button--paper" href={url} onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setLoaded(false);setSound(false)}} target="_blank" rel="noopener">Regarder sur YouTube ↗</a></div></div>}
 </div><div className="clip-controls">{loaded&&<><button type="button" className="clip-inline" onClick={()=>{if(!sound)window.dispatchEvent(new Event("ltc:video"));setSound(v=>!v)}}>{sound?"Demander la lecture sans son":"Activer le son"}</button><button type="button" className="clip-inline" onClick={()=>{setLoaded(false);setSound(false)}}>Fermer le lecteur</button></>}<a className="text-link" href={url} onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setLoaded(false);setSound(false)}} target="_blank" rel="noopener">YouTube · nouvel onglet ↗</a></div>{loaded&&<p className="clip-note">Si le lecteur est bloqué ou ne démarre pas, utilisez ses commandes ou ouvrez le clip sur YouTube.</p>}</section>;
}
