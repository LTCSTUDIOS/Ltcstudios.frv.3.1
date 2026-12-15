"use client";
import {useEffect,useState} from "react";
type Props={title:string;provider:"apple"|"spotify";url:string};
export default function OfficialMusic({title,provider,url}:Props){
 const [active,setActive]=useState(false);
 const [blocked,setBlocked]=useState(false);
 const source=new URL(url);
 const embed=provider==="apple"?url.replace("https://music.apple.com/","https://embed.music.apple.com/"):"https://open.spotify.com/embed"+source.pathname;
 useEffect(()=>{
  const close=()=>setActive(false);
  const onVideo=()=>close();
  const onMusic=(e:Event)=>{if((e as CustomEvent<string>).detail!==url)close()};
  const onBlock=(e:SecurityPolicyViolationEvent)=>{if(e.disposition==="enforce"&&e.effectiveDirective==="frame-src"&&e.blockedURI.startsWith(new URL(embed).origin)){close();setBlocked(true)}};
  window.addEventListener("ltc:audio",close);window.addEventListener("ltc:video",onVideo);window.addEventListener("ltc:official-music",onMusic);document.addEventListener("securitypolicyviolation",onBlock);
  return()=>{window.removeEventListener("ltc:audio",close);window.removeEventListener("ltc:video",onVideo);window.removeEventListener("ltc:official-music",onMusic);document.removeEventListener("securitypolicyviolation",onBlock)};
 },[url,embed]);
 return <article style={{padding:"1rem",border:"1px solid #8295ae66",borderRadius:4}}>
  <p className="eyebrow">{provider==="apple"?"Apple Music":"Spotify"}</p><h3>{title}</h3>
  {active?<><iframe title={title+" — lecteur officiel"} src={embed} width="100%" height={provider==="apple"?450:152} style={{border:0,maxWidth:"100%"}} allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy"/><button type="button" className="clip-inline" onClick={()=>setActive(false)}>Fermer le lecteur</button></>:<button type="button" className="clip-inline" onClick={()=>{window.dispatchEvent(new Event("ltc:video"));window.dispatchEvent(new CustomEvent("ltc:official-music",{detail:url}));setActive(true);setBlocked(false)}}>Ouvrir le lecteur officiel</button>}
  {blocked&&<p role="status">Lecteur bloqué par le navigateur.</p>}<p><small>Extraits ou écoute selon votre accès à la plateforme.</small></p><a className="text-link" href={url} onClick={()=>{window.dispatchEvent(new Event("ltc:video"));window.dispatchEvent(new CustomEvent("ltc:official-music",{detail:url}));setActive(false)}} target="_blank" rel="noopener noreferrer">Ouvrir sur {provider==="apple"?"Apple Music":"Spotify"} ↗</a>
 </article>
}
