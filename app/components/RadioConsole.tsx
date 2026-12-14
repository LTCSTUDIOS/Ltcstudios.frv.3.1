"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {getRadioTracks,radioNames,type RadioUniverse} from "../data/media";
const stations=[
 {id:"ltc",style:"Sélection de la maison",href:"/"},{id:"skylen",style:"SKYLEN.",href:"/artistes/skylen"},{id:"seaklone",style:"SeaKlone",href:"/artistes/seaklone"},{id:"wolfibeat",style:"Instrumentales",href:"/beatmakers/wolfibeat"},{id:"studio",style:"Réalisations",href:"/ingenieurs-son/tom-a-la-prod"},{id:"rdlo",style:"Rappeurs de l’ombre",href:"/artistes/rdlo"}
] satisfies {id:RadioUniverse;style:string;href:string}[];
export default function RadioConsole(){
 const [station,setStation]=useState<RadioUniverse>("ltc"),[current,setCurrent]=useState("");
 const selected=stations.find(s=>s.id===station)??stations[0],tracks=getRadioTracks(station);
 useEffect(()=>{const player=document.getElementById("ltc-radio-player");if(!player)return;const sync=()=>{const s=player.dataset.station as RadioUniverse;if(Object.hasOwn(radioNames,s))setStation(s);setCurrent(player.dataset.track??"")};sync();const observer=new MutationObserver(sync);observer.observe(player,{attributes:true,attributeFilter:["data-station","data-track"]});return()=>observer.disconnect()},[]);
 function tune(id:RadioUniverse,index?:number,play=false){setStation(id);window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:id,index,play}}))}
 return <section className="radio-console" data-station={station}><p>INDEPENDENT SOUND / LTC STUDIOS</p><h1>LTC RADIO.</h1><p>Choisissez votre fréquence. Le lecteur de l’en-tête conserve votre station pendant la navigation.</p>
 <div className="radio-console__dial" aria-label="Stations">{stations.map((s,i)=><button type="button" key={s.id} aria-pressed={station===s.id} onClick={()=>tune(s.id)}><small>CH {String(i+1).padStart(2,"0")}</small><strong>{radioNames[s.id]}</strong><br/>{s.style}</button>)}</div>
 <div className="radio-console__now" aria-live="polite"><h2>{radioNames[station]}</h2><p>{tracks.length?tracks.length+" titres disponibles":"Programmation en préparation. Aucun titre chargé."}</p><Link href={selected.href}>Découvrir l’univers →</Link><p><button type="button" onClick={()=>{setStation("ltc");window.dispatchEvent(new Event("ltc:radio:follow"));}}>Suivre automatiquement l’univers visité</button></p></div>
 {tracks.length>0&&<div className="radio-track-grid" aria-label="Titres">{tracks.map((t,i)=><button type="button" key={t.id} aria-pressed={current===t.id} onClick={()=>tune(station,i,true)}><span className="radio-track-index" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span><strong>{t.title}</strong><small>{t.artist}</small></span><span aria-hidden="true">▶</span></button>)}</div>}
 </section>;
}
