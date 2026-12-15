"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
import {getRadioTracks} from "../data/media";
import releases from "../data/seaklone-tracks.json";
import OfficialMusic from "./OfficialMusic";

const songs=getRadioTracks("wolfibeat");
const tabs=["Instrumentales","Collaborations","Sorties officielles"];
export default function WolfLibrary(){
  const [category,select]=useState(0);
  const [active,setActive]=useState("");
  useEffect(()=>{
    const player=document.getElementById("ltc-radio-player");
    if(!player)return;
    const sync=()=>setActive(player.dataset.playing==="true"?player.dataset.track??"":"");
    const observer=new MutationObserver(sync);
    observer.observe(player,{attributes:true,attributeFilter:["data-track","data-playing"]});
    sync();
    return ()=>observer.disconnect();
  },[]);
  return <section className="wolf-bank" id="productions" aria-labelledby="bank-title">
    <h3 id="bank-title">Banque de productions</h3>
    <div role="group" aria-label="Filtrer les productions">{tabs.map((label,i)=>
      <button key={label} type="button" aria-pressed={category===i} onClick={()=>select(i)}>{label}</button>)}</div>
    <div className="wolf-pads">{category===2?releases.filter(t=>/wolfibeat/i.test(t.title)).map(t=>
      <OfficialMusic key={t.url} provider="apple" title={t.title+" · "+t.year} url={t.url}/>):
      songs.map((t,index)=>{
        const solo=t.artist.trim().toUpperCase()==="WOLFIBEAT";
        if(solo!==(category===0))return null;
        const playing=t.id===active;
        return <button key={t.id} type="button" aria-pressed={playing} aria-label={(playing?"Pause · ":"Écouter · ")+t.title}
          onClick={()=>{
            if(playing)document.querySelector<HTMLAudioElement>("#ltc-radio-player audio")?.pause();
            else window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:"wolfibeat",index,play:true}}));
          }}>
          {t.cover?<Image alt="" width={200} height={200} src={t.cover}/>:<span className="wolf-pad-face" aria-hidden="true"><small>WOLF / {String(index+1).padStart(2,"0")}</small><b>{playing?"Ⅱ":"▶"}</b></span>}
          <strong>{t.title}</strong><small>{t.artist}</small>
        </button>
      })}</div>
  </section>
}
