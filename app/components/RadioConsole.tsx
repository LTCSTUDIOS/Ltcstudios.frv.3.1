"use client";
import {useLanguage} from "../i18n/Language";
import TransportIcon, {SkipIcon} from "./TransportIcon";
import RadioVolume from "./RadioVolume";
import {useEffect,useRef,useState} from "react";
import {useSlot,Renewal} from "./RadioClock";
import PlaybackModeButtons from "./PlaybackModeButtons";
import {programme} from "../data/rotation";
import Link from "next/link";
import {Rift} from "./Rift";
import Image from "next/image";
import RadioSignal from "./RadioSignal";
import TrackCredits from "./TrackCredits";
import {FavoriteButton,useFavorites} from "./RadioFavorites";
import {getRadioTracks,radioNames,radioRoutes,releaseStatusLabel,type RadioUniverse,type RadioStation} from "../data/media";
const stations=[
 {id:"ltc",style:"Sélection de la maison",href:"/"},{id:"skylen",style:"SKYLEN.",href:"/artistes/skylen"},{id:"seaklone",style:"SeaKlone",href:"/artistes/seaklone"},{id:"wolfibeat",style:"Instrumentales",href:"/beatmakers/wolfibeat"},{id:"studio",style:"Réalisations TOMALAPROD",href:"/ingenieurs-son/tom-a-la-prod"},{id:"rdlo",style:"Rappeurs de l’ombre",href:"/artistes/rdlo"},{id:"laboratory",style:"Versions de travail",href:"/radio/laboratory"},{id:"favorites",style:"Mes favoris",href:"/espace"}
] satisfies {id:RadioStation;style:string;href:string}[];
function formatTime(n:number){return Number.isFinite(n)?Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"):"0:00"}
function playerAudio(){return document.querySelector<HTMLAudioElement>("#ltc-radio-player audio")}
export default function RadioConsole({initialStation}:{initialStation?:RadioUniverse}){
 const {t,locale}=useLanguage();

 const [station,setStation]=useState<RadioStation>(initialStation??"ltc"),[current,setCurrent]=useState(""),[playing,setPlaying]=useState(false),[elapsed,setElapsed]=useState(0),[duration,setDuration]=useState(0),[notice,setNotice]=useState("");

 const favorites=useFavorites();
 const selected=stations.find(s=>s.id===station)??stations[0],tracks=getRadioTracks(station,favorites),index=Math.max(0,tracks.findIndex(t=>t.id===current)),track=tracks[index];
 const [expanded,setExpanded]=useState<RadioStation|null>(null);
 const queue=programme(station,tracks,useSlot());
 const count=queue.length;
 const visible=expanded===station ? tracks : queue.map(i=>tracks[i]);
 const disabled=(id:RadioStation)=>id==="favorites"?!favorites.length:id==="laboratory"&&!getRadioTracks(id).length;

 const [shareNotice,setShareNotice]=useState("");
 const sharedStation=initialStation??station;
 async function shareStation(){
   const url=new URL(radioRoutes[sharedStation],window.location.origin).href;
   try{if(navigator.share){await navigator.share({title:radioNames[sharedStation],url});setShareNotice("");return;}}catch(e){if(e instanceof DOMException&&e.name==="AbortError")return;}
   try{await navigator.clipboard.writeText(url);setShareNotice("Lien de la radio copié.");}catch{setShareNotice(url);}
 }
 const listRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const player=document.getElementById("ltc-radio-player");if(!player)return;const sync=()=>{const s=player.dataset.station as RadioStation;if(Object.hasOwn(radioNames,s))setStation(s);setCurrent(player.dataset.track??"")};const observer=new MutationObserver(sync);observer.observe(player,{attributes:true,attributeFilter:["data-station","data-track"]});
 sync(); // Entering a radio page must never retune an active transport.
 return()=>observer.disconnect()},[initialStation]);
 useEffect(()=>{const a=playerAudio();if(!a)return;const update=()=>{setPlaying(!a.paused);setElapsed(a.currentTime||0);setDuration(Number.isFinite(a.duration)?a.duration:0)};const events=["play","pause","timeupdate","loadedmetadata","durationchange","ended","emptied"];events.forEach(e=>a.addEventListener(e,update));update();return()=>events.forEach(e=>a.removeEventListener(e,update))},[station,current]);
 function tune(id:RadioStation,i?:number,play=false){if(id==="favorites"&&!favorites.length){setNotice("Ajoutez des titres à vos favoris.");return;}setStation(id);setNotice("");window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:id,index:i,play}}))}
 function toggle(){const a=playerAudio();if(!a)return;if(a.paused){void a.play().catch(()=>setNotice("La lecture n’a pas démarré. Réessayez."))}else a.pause()}
 function step(offset:number){if(tracks.length>1)window.dispatchEvent(new CustomEvent("ltc:radio:step",{detail:offset}))}
 return <section className="pocket-radio" data-station={station} data-skin={initialStation??(station==="favorites"||station==="laboratory"?"ltc":station)} data-playing={playing}><div className="pocket-radio__mast"><span>LTC / MUSIC TELEVISION · 2077</span><span>FM / DIGITAL</span></div><h1>{radioNames[initialStation??station]}.</h1><p>Votre écoute continue entre les univers. Changez de fréquence uniquement lorsque vous le souhaitez.</p>
 <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".8rem",marginBlock:"1rem"}}><button className="pocket-retune" type="button" onClick={()=>void shareStation()}>Partager {radioNames[sharedStation]} ↗</button><details><summary>Ma radio dans la poche</summary><p>Dans le menu de votre navigateur, choisissez « Ajouter à l’écran d’accueil » ou « Installer » si cette option est proposée. Vérifiez que le raccourci ouvre bien cette radio. Une connexion Internet reste nécessaire.</p></details>{shareNotice&&<p role="status">{shareNotice}</p>}</div>
 {initialStation&&initialStation!==station&&<button className="pocket-retune" type="button" onClick={()=>tune(initialStation)}>Passer à {radioNames[initialStation]} →</button>}
 <div className="pocket-radio__layout"><div className="pocket-device"><div className="pocket-hardware" aria-hidden="true"><i/><span>◉ &nbsp; {({ltc:"LTC / DIGITAL",seaklone:"CINÉMA / STÉRÉO",skylen:"SKY / CRT",wolfibeat:"MPC / SAMPLER",studio:"TALP / MONITOR",rdlo:"RDLO / MONOCHROME",laboratory:"LAB / SESSIONS",favorites:"MY RADIO / DIGITAL"})[initialStation??station]}</span><i/></div><div className="pocket-device__badge"><span>LTC / POCKET 2077</span><span>{(initialStation??station).toUpperCase()}</span></div><div className="pocket-screen">
 <div className="pocket-screen__status"><span>{radioNames[station]}</span><span>{track?(playing?"▶ PLAY":"PAUSE"):"STANDBY"}</span></div>
 <div className="pocket-screen__signal"><RadioSignal playing={playing}/><span>FM / DIGITAL</span><span>{String(tracks.length?index+1:0).padStart(2,"0")} / {String(tracks.length).padStart(2,"0")}</span></div><div className="pocket-screen__track">{track?.cover?<Image className="pocket-cover" src={track.cover} alt="" width={65} height={65}/>:<span className="pocket-cover" aria-hidden="true"/>}<div><strong>{track?.title??"Aucun titre chargé"}</strong><small>{track?.artist??"Programmation en préparation"}</small>{track?.releaseStatus&&track.releaseStatus!=="unknown"&&<small>{releaseStatusLabel(track.releaseStatus)}</small>}</div></div>
 <input aria-label={t("Position de lecture")} type="range" min={0} max={track?duration||1:1} value={track?Math.min(elapsed,duration||1):0} step=".1" disabled={!track||!duration} onChange={e=>{const a=playerAudio();if(a){a.currentTime=Number(e.target.value);setElapsed(a.currentTime)}}}/><div className="pocket-timing"><span>{formatTime(track?elapsed:0)}</span><span>{formatTime(track?duration:0)}</span></div></div>
 <div className="pocket-wheel" style={{"--progress":(track && duration ? Math.min(100,100*elapsed/duration):0)+"%"} as React.CSSProperties}><button className="wheel-menu" type="button" onClick={()=>listRef.current?.scrollIntoView({block:"start"})}>MENU</button><button className="wheel-prev" type="button" aria-label={t("Titre précédent")} disabled={tracks.length<2} onClick={()=>step(-1)}><SkipIcon previous/></button><button className="wheel-play" type="button" aria-label={t(playing?"Pause":"Lecture")} disabled={!track} onClick={toggle}><TransportIcon playing={!!track && playing}/></button><button className="wheel-next" type="button" aria-label={t("Titre suivant")} disabled={tracks.length<2} onClick={()=>step(1)}><SkipIcon/></button><Link className="wheel-home" href={stations.find(s=>s.id===(initialStation??station))?.href??"/"} aria-label={t("Retour à l’univers")}>⌂</Link></div><PlaybackModeButtons track={!!track} multiple={tracks.length>1}/><RadioVolume disabled={!track}/><label className="pocket-frequency">{t("Station")}<select value={station} onChange={e=>tune(e.target.value as RadioStation)}>{stations.map(s=><option key={s.id} value={s.id} disabled={disabled(s.id)}>{radioNames[s.id]}</option>)}</select></label>{track&&<>{station!=="laboratory"&&<FavoriteButton id={track.id}/>}<TrackCredits track={track}/></>}<div className="pocket-speaker" aria-hidden="true"/><div className="pocket-device__footer">PORTABLE SOUND / {String(tracks.length).padStart(2,"0")} TITRES</div>{notice&&<p role="status">{notice}</p>}</div>
 <div className="pocket-library" ref={listRef}><h2>{t("Choisir une fréquence.")}</h2><div className="pocket-stations" aria-label="Stations">{stations.map((s,i)=><button type="button" key={s.id} aria-pressed={station===s.id} disabled={disabled(s.id)} onClick={()=>{if(station!==s.id)tune(s.id)}}><small>CH {String(i+1).padStart(2,"0")}</small><strong>{radioNames[s.id]}</strong><span>{t(s.style)}</span></button>)}</div>{!initialStation&&<Link className="lab-channel" href="/radio/laboratory">LABORATORY · Station expérimentale →</Link>}<Rift wide/><h2>Bibliothèque / {selected.style}</h2><Renewal station={station}/><p>{favorites.length} favoris · Enregistrés sur cet appareil.</p>
 {tracks.length>count&&<button type="button" className="pocket-retune" aria-expanded={expanded===station} onClick={()=>setExpanded(expanded===station?null:station)}>
   {expanded===station?"Revenir à la sélection":"Voir tout le catalogue"} · {count} en rotation / {tracks.length} titres
 </button>}
 {tracks.length?<div className="radio-track-grid" aria-label={t("Titres")}>{visible.map((item,i)=>{
   const active=current===item.id;
   const running=active && playing;
   const action=running?t("Mettre en pause"):active && elapsed>0?t("Reprendre"):t("Écouter");
   return <div key={item.id} style={{display:"flex",alignItems:"center",gap:".4rem"}}>
     <button type="button" style={{flex:1,minWidth:0}} aria-current={active?"true":undefined}
       onClick={()=>active && (playing || elapsed>0) ? toggle() : tune(station,tracks.indexOf(item),true)}>
       {item.cover?<Image src={item.cover} alt="" width={42} height={42}/>:<span className="radio-track-index" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>}
       <span><strong>{item.title}</strong><small>{item.artist}</small>
         {item.releaseStatus&&item.releaseStatus!=="unknown"&&<small>{releaseStatusLabel(item.releaseStatus)}</small>}
         <small lang={locale} className="track-action">
           {active && <>{running?t("En lecture"):elapsed>0?t("En pause"):t("Titre sélectionné")} · </>}
           <b>{action}</b>
         </small>
       </span>
       <TransportIcon playing={running}/>
     </button>
     {station!=="laboratory"&&<FavoriteButton id={item.id}/>}
   </div>;
 })}</div>:<p className="pocket-empty">Aucun enregistrement chargé sur cette station. Retrouvez les sorties et les liens officiels dans l’univers de l’artiste.</p>}
 <div className="pocket-links"><Link href={selected.href}>Découvrir l’univers →</Link>{station==="skylen"&&<Link href="/artistes/skylen/dvd">DVD / vidéothèque →</Link>}<button type="button" onClick={()=>{window.dispatchEvent(new Event("ltc:radio:follow"))}}>Revenir à la station de cet univers</button></div></div></div></section>;
}
