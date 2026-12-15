"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
type Provider="apple"|"spotify"|"deezer"|"amazon"|"youtubeMusic"|"tidal"|"soundcloud"|"platforms";
type Source={provider:Provider;url:string};
type Props={title:string;provider:"apple"|"spotify";url:string;artist?:string;cover?:string;alternatives?:Source[]};
const names:Record<Provider,string>={apple:"Apple Music",spotify:"Spotify",deezer:"Deezer",amazon:"Amazon Music",youtubeMusic:"YouTube Music",tidal:"TIDAL",soundcloud:"SoundCloud",platforms:"Toutes les plateformes"};
const preferenceKey="ltc:music-preference:v1";
const preferenceEvent="ltc:music-preference";
function getEmbed(source:Source){
 if(source.provider==="apple")return source.url.replace("https://music.apple.com/","https://embed.music.apple.com/");
 if(source.provider==="spotify")return "https://open.spotify.com/embed"+new URL(source.url).pathname;
 return null;
}
export default function OfficialMusic({title,provider,url,artist,cover,alternatives=[]}:Props){
 const [active,setActive]=useState(false);
 const [blocked,setBlocked]=useState(false);
 const [preferred,setPreferred]=useState<Provider|null>(null);
 const sources:Source[]=[{provider,url},...alternatives.filter(s=>s.provider!==provider)];
 const selected=sources.find(s=>s.provider===preferred)??sources[0];
 const embed=getEmbed(selected);
 useEffect(()=>{
  const read=()=>{try{const p=localStorage.getItem(preferenceKey);setPreferred(p&&Object.hasOwn(names,p)?p as Provider:null)}catch{}};
  read();window.addEventListener(preferenceEvent,read);window.addEventListener("storage",read);
  return()=>{window.removeEventListener(preferenceEvent,read);window.removeEventListener("storage",read)};
 },[]);
 useEffect(()=>{
  const close=()=>setActive(false);
  const onMusic=(e:Event)=>{if((e as CustomEvent<string>).detail!==selected.url)close()};
  const onBlock=(e:SecurityPolicyViolationEvent)=>{if(embed&&e.disposition==="enforce"&&e.effectiveDirective==="frame-src"&&e.blockedURI.startsWith(new URL(embed).origin)){close();setBlocked(true)}};
  window.addEventListener("ltc:audio",close);window.addEventListener("ltc:video",close);window.addEventListener("ltc:official-music",onMusic);document.addEventListener("securitypolicyviolation",onBlock);
  return()=>{window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:video",close);window.removeEventListener("ltc:official-music",onMusic);document.removeEventListener("securitypolicyviolation",onBlock)};
 },[selected.url,embed]);
 useEffect(()=>{setActive(false);setBlocked(false)},[selected.url]);
 const stopOther=()=>{window.dispatchEvent(new Event("ltc:video"));window.dispatchEvent(new CustomEvent("ltc:official-music",{detail:selected.url}))};
 const choose=(p:Provider)=>{setPreferred(p);try{localStorage.setItem(preferenceKey,p)}catch{}window.dispatchEvent(new Event(preferenceEvent))};
 return <article style={{padding:".8rem",border:"1px solid #8295ae66",borderRadius:8,minWidth:0}}>
  <div style={{display:"grid",gridTemplateColumns:"minmax(58px,96px) minmax(0,1fr)",gap:".85rem",alignItems:"center"}}>
   <div style={{aspectRatio:"1",overflow:"hidden",border:"1px solid #8295ae66",display:"grid",placeItems:"center",background:"#10151d",color:"#d5dce7",textAlign:"center"}}>
    {cover?<Image src={cover} alt={"Pochette de "+title} width={96} height={96} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:".7rem",padding:".3rem"}}>VISUEL À VENIR</span>}
   </div>
   <div style={{minWidth:0}}>{artist&&<p className="eyebrow" style={{margin:0}}>{artist}</p>}<h3 style={{margin:".2rem 0",overflowWrap:"anywhere"}}>{title}</h3>
   <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".6rem"}}>
    {embed?<button type="button" className="clip-inline" aria-expanded={active} onClick={()=>{if(active)setActive(false);else{stopOther();setActive(true);setBlocked(false)}}}>{active?"Fermer":"▶ Écouter"}</button>:<a className="clip-inline" href={selected.url} onClick={()=>{stopOther();setActive(false)}} target="_blank" rel="noopener noreferrer">Écouter sur {names[selected.provider]} ↗</a>}
    {sources.length>1?<select aria-label={"Plateforme pour "+title} value={selected.provider} onChange={e=>choose(e.target.value as Provider)} style={{maxWidth:"100%",minWidth:0,font:"inherit",fontSize:".78rem",background:"#10151d",color:"#e5e9f1",border:"1px solid #8295ae88",padding:".4rem"}}>{sources.map(s=><option key={s.provider} value={s.provider}>{names[s.provider]}</option>)}</select>:<span style={{fontSize:".75rem"}}>{names[selected.provider]}</span>}
   </div>
   {embed&&<a className="text-link" style={{fontSize:".78rem"}} href={selected.url} onClick={()=>{stopOther();setActive(false)}} target="_blank" rel="noopener noreferrer">Ouvrir sur {names[selected.provider]} ↗</a>}
   </div>
  </div>
  {active&&embed&&<><iframe key={embed} title={title+" — lecteur officiel"} src={embed} width="100%" height={selected.provider==="apple"?450:152} style={{border:0,maxWidth:"100%",marginTop:".7rem"}} allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy"/><small>Lecture selon les conditions de {names[selected.provider]}.</small></>}
  {blocked&&<p role="status">Lecteur bloqué. Utilisez le lien vers la plateforme.</p>}
 </article>
}
