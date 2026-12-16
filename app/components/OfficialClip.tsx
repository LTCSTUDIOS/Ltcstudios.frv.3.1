"use client";
import {MediaSlot,useMedium,stopMedium} from "./PocketMedia";
import {useEffect,useState,useSyncExternalStore} from "react";
import Image from "next/image";
import YouTubeActions from "./YouTubeActions";
const subscribe=(callback:()=>void)=>{const query=window.matchMedia("(prefers-reduced-motion: reduce)");query.addEventListener("change",callback);return()=>query.removeEventListener("change",callback)};
const motionAllowed=()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const films=[{id:"MLCAeD6bHSk",title:"VIDE"},{id:"66yONG84yR0",title:"Vecteurs de l’espace (ft. Kylo, Chocho)"}];
export default function OfficialClip({featured=false}:{featured?:boolean}){
 const [index,select]=useState(0);
 const film=films[index],url="https://www.youtube.com/watch?v="+film.id;
 const [blocked,setBlocked]=useState(false);
 const [choice,setLoaded]=useState<boolean|null>(null),[sound,setSound]=useState(false);
 const autoplay=useSyncExternalStore(subscribe,motionAllowed,()=>false);
 const [radioActive,setRadioActive]=useState(false);
 useEffect(()=>{const player=document.getElementById("ltc-radio-player");if(!player)return;const sync=()=>setRadioActive(player.dataset.playing==="true");sync();const observer=new MutationObserver(sync);observer.observe(player,{attributes:true,attributeFilter:["data-playing"]});return()=>observer.disconnect()},[]);
 const medium=useMedium();
 const loaded=choice??(featured&&!radioActive&&autoplay&&!blocked&&(!medium?.mini||medium.source===film.id));
 useEffect(()=>{
   function close(){setLoaded(false);setSound(false)}
   function fallback(e:SecurityPolicyViolationEvent){
     if(e.disposition==="enforce" && e.effectiveDirective==="frame-src" && (e.blockedURI==="https://www.youtube.com" || e.blockedURI.startsWith("https://www.youtube.com/"))){
       close();setBlocked(true);
     }
   }
   // Native YouTube volume controls can unmute the film independently of our toolbar.
   function listen(e:MessageEvent){
     if(e.origin!=="https://www.youtube.com"||typeof e.data!=="string"||e.source!==document.querySelector<HTMLIFrameElement>(".media-host iframe")?.contentWindow)return;
     try{const m=JSON.parse(e.data);if(m.event==="infoDelivery"&&m.info?.muted===false)window.dispatchEvent(new Event("ltc:video"))}catch{}
   }
   window.addEventListener("message",listen);
   document.addEventListener("securitypolicyviolation",fallback);
   window.addEventListener("ltc:audio",close);
   window.addEventListener("ltc:official-music",close);
   return ()=>{window.removeEventListener("message",listen);document.removeEventListener("securitypolicyviolation",fallback);window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:official-music",close)};
 },[]);
 function launch(){setLoaded(true)}
 const embed="https://www.youtube.com/embed/"+film.id+"?playsinline=1&rel=0&autoplay=1&mute="+"1"+"&controls=1&enablejsapi=1&loop=1&playlist="+film.id;
 return <section id="clip" className={"content-section official-clip"+(featured?" official-clip--featured":"")}><p className="eyebrow">{featured?"SEAKLONE / VISION 01 · FILM À LA UNE":"SeaKlone / Vidéo officielle"}</p><h2 aria-live="polite">{film.title}</h2><div key={film.id} className="official-clip__screen splice">
 {loaded?<MediaSlot title={film.title} service="YouTube" artist="SeaKlone" source={film.id} preview={choice===null} onClose={()=>{setLoaded(false);setSound(false)}}><iframe onLoad={e=>e.currentTarget.contentWindow?.postMessage(JSON.stringify({event:"listening"}),"https://www.youtube.com")} key={film.id} title={"SeaKlone — "+film.title} src={embed} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></MediaSlot>:<div className="official-clip__poster">{index===0&&<Image src="/media/seaklone/vide-cover.webp" width={960} height={960} alt="Pochette VIDE"/>}<div>{blocked?<p role="status">Lecture intégrée bloquée. Ouvrez la vidéo sur YouTube.</p>:<button type="button" className="clip-inline" onClick={launch}>▶ Lancer le film sans son</button>}<a className="button button--paper" href={url} onClick={()=>{window.dispatchEvent(new Event("ltc:video"));setLoaded(false);setSound(false)}} target="_blank" rel="noopener">Regarder sur YouTube ↗</a></div></div>}
 </div><div className="clip-controls">{loaded&&<><button type="button" className="clip-inline" onClick={()=>{if(!sound)window.dispatchEvent(new Event("ltc:video"));const target=document.querySelector<HTMLIFrameElement>(".media-host iframe");target?.contentWindow?.postMessage(JSON.stringify({event:"command",func:sound?"mute":"unMute",args:[]}),"https://www.youtube.com");setSound(v=>!v)}}>{sound?"Demander la lecture sans son":"Activer le son"}</button><button type="button" className="clip-inline" onClick={()=>{stopMedium(film.id);setLoaded(false);setSound(false)}}>Fermer le lecteur</button></>}<YouTubeActions videoId={film.id} title={film.title} onOpen={()=>{stopMedium(film.id);window.dispatchEvent(new Event("ltc:video"));setLoaded(false);setSound(false)}}/></div><div className="film-select" role="group" aria-label="Choisir le film">{films.map((f,i)=><button type="button" key={f.id} aria-pressed={i===index} onClick={()=>{if(index===i&&loaded){document.querySelector<HTMLElement>(".media-host iframe")?.focus();return}select(i);setSound(false);setBlocked(false);launch()}}><span className="film-spine" aria-hidden="true">DVD　0{i+1}</span> {f.title}</button>)}</div>{loaded&&<p className="clip-note">Si le lecteur est bloqué ou ne démarre pas, utilisez ses commandes ou ouvrez le clip sur YouTube.</p>}</section>;
}
