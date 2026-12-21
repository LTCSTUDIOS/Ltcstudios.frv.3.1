"use client";
import TransportIcon from "./TransportIcon";
import {usePanelShortcut} from "./Stage";
import {rooms} from "../data/rooms";
import Image from "next/image";
import {useEffect,useState} from "react";
import {getRadioTracks} from "../data/media";
import {seaSongs} from "../data/catalog";
import OfficialMusic from "./OfficialMusic";
import styles from "./wolf-sampler.module.css";

const songs=getRadioTracks("wolfibeat");
const tabs=["Instrumentales","Placements","Sorties officielles"];
export default function WolfLibrary(){
 const shortcut=usePanelShortcut();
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
  const current=songs.find(t=>t.id===active);
  const facts=(t?:typeof songs[number])=>[t?.bpm ? t.bpm+" BPM" : null,t?.musicalKey || null].filter(Boolean).join(" · ");
  return <section className={"wolf-bank sampler stage "+styles.chassis} id="productions" aria-labelledby="bank-title">
    <div className={styles.plate}><div><strong>WOLFIBEAT</strong><small>WB / SAMPLER ROOM · SOUND SUPPLY</small></div><div className={styles.stamp}>LTC STUDIOS<br/>DIGITAL INSTRUMENT</div></div>
    <h3 id="bank-title">Sampler Room</h3>
    <div className={"sample-led "+styles.lcd}><div className={styles.readout} aria-live="polite"><small><i aria-hidden="true" className={styles.lamp} data-on={Boolean(songs.find(t=>t.id===active))}/>{songs.find(t=>t.id===active)?"PLAYBACK":"BANK SELECT"}</small><strong>{current?.title||tabs[category]}</strong>{facts(current)&&<small className={styles.telemetry}>{facts(current)}</small>}</div><button type="button" ref={shortcut} onClick={()=>window.dispatchEvent(new Event("ltc:radio:open"))}>POCKET ↗</button></div>
    <div role="group" aria-label="Filtrer les productions">{tabs.map((label,i)=>
      <button key={label} type="button" aria-pressed={category===i} onClick={()=>select(i)}>{label}</button>)}</div>
    <div key={category} className="wolf-pads">{category===2?seaSongs.filter(t=>/wolfibeat/i.test(t.title+" "+t.artist)).map(t=>
      <OfficialMusic key={t.id} item={t}/>):
      songs.map((t,index)=>{
        if(t.wolfBank!==(category===0?"instrumental":"placement"))return null;
        const playing=t.id===active;
        return <button key={t.id} type="button" aria-pressed={playing} aria-label={(playing?"Pause · ":"Écouter · ")+t.title}
          onClick={()=>{
            if(playing)document.querySelector<HTMLAudioElement>("#ltc-radio-player audio")?.pause();
            else window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station:"wolfibeat",index,play:true}}));
          }}>
          {t.cover?<Image alt="" width={200} height={200} src={t.cover}/>:<span className="wolf-pad-face" aria-hidden="true"><small>WOLF / {String(index+1).padStart(2,"0")}</small><b><TransportIcon playing={playing}/></b></span>}
          <strong>{t.title}</strong><small>{t.artist}</small>{facts(t)&&<small className={styles.telemetry}>{facts(t)}</small>}
        </button>
      })}</div>
    {rooms.wolfibeat.packs?.map(pack=><a href={pack.href} key={pack.href}>{pack.title}</a>)}
  </section>
}
