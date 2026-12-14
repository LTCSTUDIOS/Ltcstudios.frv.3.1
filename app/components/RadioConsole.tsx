"use client";
import {useState} from "react";
import Link from "next/link";
import {getRadioTracks,type RadioUniverse} from "../data/media";
const stations=[
  {id:"ltc",name:"LTC RADIO",style:"Sélection de la maison",href:"/"},
  {id:"skylen",name:"SKY RADIO",style:"SKYLEN.",href:"/artistes/skylen"},
  {id:"seaklone",name:"CYCLONE RADIO",style:"SeaKlone",href:"/marques/seaklone"},
  {id:"wolfibeat",name:"WOLF RADIO",style:"Instrumentales",href:"/marques/wolfibeat"},
  {id:"studio",name:"STUDIO RADIO",style:"Réalisations",href:"/marques/tom-a-la-prod"},
] satisfies {id:RadioUniverse;name:string;style:string;href:string}[];
export default function RadioConsole(){
 const [station,setStation]=useState<RadioUniverse>("ltc");
 const selected=stations.find(s=>s.id===station)??stations[0];
 const tracks=getRadioTracks(station);
 return <section className="radio-console"><p>INDEPENDENT SOUND / LTC STUDIOS</p><h1>LTC RADIO.</h1><p>Choisissez votre fréquence.</p>
 <div className="radio-console__dial" aria-label="Stations">{stations.map((s,i)=><button type="button" key={s.id} aria-pressed={station===s.id} onClick={()=>setStation(s.id)}><small>CH {String(i+1).padStart(2,"0")}</small><strong>{s.name}</strong><br/>{s.style}</button>)}</div>
 <div className="radio-console__now" aria-live="polite"><h2>{selected.name}</h2><p>{tracks.length?tracks.length+" titres disponibles":"Programmation en préparation. Aucun titre chargé."}</p><Link href={selected.href}>Découvrir l’univers →</Link></div>
 </section>;
}
