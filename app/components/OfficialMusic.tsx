"use client";
import {MediaSlot,stopMedium} from "./PocketMedia";
import {musicProviders,useMusicPreference,setMusicPreference,type MusicProvider} from "./MusicPreferences";
import Image from "next/image";
import creditStyle from "./credits-reveal.module.css";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";
import type {Work} from "../data/catalog";
import {getRadioTracks} from "../data/media";

function subscribe(update:()=>void){
 window.addEventListener("storage",update);window.addEventListener("ltc:library",update);
 return()=>{window.removeEventListener("storage",update);window.removeEventListener("ltc:library",update)};
}
export function useLibrary(key:string){
 const name="ltc.library."+key;
 const value=useSyncExternalStore(subscribe,()=>{try{return localStorage.getItem(name)||""}catch{return ""}},()=>"");
 const save=(next:string)=>{try{if(next)localStorage.setItem(name,next);else localStorage.removeItem(name);window.dispatchEvent(new Event("ltc:library"));return true}catch{return false}};
 return [value,save] as const;
}

export function Library({items,label="Discographie"}:{items:Work[];label?:string}){
 const choice=useMusicPreference(),preferred=choice?musicProviders[choice]:"";
 return <div className="music-library">
 <label>Plateforme préférée<select value={preferred} onChange={e=>setMusicPreference((Object.keys(musicProviders) as MusicProvider[]).find(k=>musicProviders[k]===e.target.value)??null)}>
 <option value="">Automatique</option>{Object.values(musicProviders).map(name=><option key={name}>{name}</option>)}</select></label>
 <small>Favoris et préférence sur cet appareil. Extraits ou écoute selon votre accès. Les services proposés varient par œuvre.</small>

 <div role="group" className="music-grid" aria-label={label}>{items.map((item,i)=><OfficialMusic key={item.id} item={item} anchor={item.titles?"album-"+i:undefined}/>)}</div></div>
}

export default function OfficialMusic({item,anchor}:{item:Work;anchor?:string}){
 const {id,artist,title,links,cover}=item;
 const choice=useMusicPreference(),preferred=choice?musicProviders[choice]:"",[favorite,save]=useLibrary("fav."+id);
 const [active,setActive]=useState("");
 const [notice,setNotice]=useState("");
 const [failed,setFailed]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const local=getRadioTracks("ltc").findIndex(t=>t.id===item.radioId);
 const canEmbed=(key:string)=>key==="Spotify"?links[key]?.startsWith("https://open.spotify.com/album/"):key==="Apple Music"&&links[key]?.startsWith("https://music.apple.com/fr/album/");
 const service=Object.hasOwn(links,preferred)?preferred:Object.keys(links).find(canEmbed)||Object.keys(links)[0];
 const primary=canEmbed(service)?service:Object.keys(links).find(canEmbed);
 const url=links[active];
 const embed=url&&(active==="Spotify"?"https://open.spotify.com/embed"+new URL(url).pathname:url.replace("https://music.apple.com/","https://embed.music.apple.com/"));
 useEffect(()=>{
  if(!active)return;
  const close=()=>setActive("");
  const blocked=(e:SecurityPolicyViolationEvent)=>{if(e.disposition==="enforce"&&e.effectiveDirective==="frame-src"&&e.blockedURI.startsWith(new URL(embed).origin)){close();setNotice("Lecteur bloqué. Utilisez le lien direct.")}};
  window.addEventListener("ltc:audio",close);window.addEventListener("ltc:video",close);window.addEventListener("ltc:official-music",close);document.addEventListener("securitypolicyviolation",blocked);
  return()=>{window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:video",close);window.removeEventListener("ltc:official-music",close);document.removeEventListener("securitypolicyviolation",blocked)};
 },[active,embed]);
 function quiet(){stopMedium();window.dispatchEvent(new Event("ltc:video"));window.dispatchEvent(new CustomEvent("ltc:official-music",{detail:id}))}
 function play(key:string){quiet();setNotice("");setActive(key)}
 return <article className="music-card" id={anchor||"work-"+id}>
 <div className="music-sleeve">
 {cover&&!failed?<Image src={cover} unoptimized alt={"Pochette de "+title} width={280} height={280} onError={()=>setFailed(true)}/>:<div className="record-mark" aria-hidden="true">{artist==="SKYLEN."?"SKY":"LTC"}<br/>RELEASE</div>}
 <div><small>{artist} {item.year&&"· "+item.year}</small><h3>{title}</h3>
 <button className="work-info" onClick={()=>dialog.current?.showModal()}>Fiche de l’œuvre</button></div></div>
 <div className="music-keys">
 {active?<button className="clip-inline" onClick={()=>{stopMedium(embed);setActive("")}}>Fermer</button>:local>=0?<button className="clip-inline" onClick={()=>window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:"ltc",index:local,play:true}}))}>▶ LTC</button>:primary&&<button className="clip-inline" aria-label={"Écouter "+title+" sur "+primary} onClick={()=>play(primary)}>▶ Écouter</button>}
 <button aria-pressed={!!favorite} aria-label={"Favori · "+title} onClick={()=>setNotice(save(favorite?"":"1")?"":"Stockage local indisponible.")}>{favorite?"♥":"♡"}</button>
 <details><summary aria-label={"Plateformes · "+title}>•••</summary><div>{Object.keys(links).map(key=><div key={key}><a href={links[key]} target="_blank" rel="noopener noreferrer" onClick={quiet}>{key} ↗</a>{canEmbed(key)&&<button aria-label={"Intégrer "+key} onClick={e=>{e.currentTarget.closest("details")!.open=false;play(key)}}>▶</button>}</div>)}</div></details>
 </div>
 <a className="music-direct" href={links[service]} onClick={quiet} target="_blank" rel="noopener noreferrer">{service} ↗</a>
 {active&&<MediaSlot source={embed} service={active} title={title} artist={artist} onClose={()=>setActive("")}><iframe title={title+" — "+active} src={embed} width="100%" height={active==="Spotify"?152:450} allow="encrypted-media; fullscreen; picture-in-picture"/></MediaSlot>}
 {notice&&<small role="status">{notice}</small>}
 <dialog ref={dialog} aria-label={title} className={artist==="SeaKlone"?creditStyle.card:undefined}><form method="dialog"><button>Fermer ×</button></form><h3>{title}</h3><p>{artist} {item.year}</p>{item.info&&<p>{item.info}</p>}{item.credits&&<div className={creditStyle.inner}><p className={creditStyle.kicker}>Fiche signal / Crédits</p><p>{item.credits}</p></div>}<ol>{item.titles?.map(t=><li key={t}>{t}</li>)}</ol><a href={links[service]} onClick={quiet} target="_blank" rel="noopener noreferrer">{service} ↗</a></dialog>
 </article>
}
