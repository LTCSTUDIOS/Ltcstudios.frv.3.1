"use client";
import TransportIcon from "../../components/TransportIcon";
import {useLanguage} from "../../i18n/Language";
import RadioVolume from "../../components/RadioVolume";

import {useState} from "react";
import {usePocketDemo} from "../../components/usePocketDemo";
import Link from "next/link";
import {useLibrary} from "../../components/OfficialMusic";
import s from "./current-demos.module.css";

export type Demo = {id:string; title:string; version:string; credits:string; trackId:string};
const clock = (n:number) => Number.isFinite(n) ? `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}` : "0:00";

export default function CurrentDemos({demos}:{demos:Demo[]}){
 const {t,locale}=useLanguage();

 const rows=demos.slice(0,5);
 const [effects,saveEffects]=useLibrary("effects");
 const [selected,setSelected]=useState(0);
 const demo=rows[selected];
 const {playing,elapsed,duration,error,toggle,seek}=usePocketDemo("seaklone",demo?.trackId??"");
 if(!demo)return null;
 const number=String(selected+1).padStart(2,"0");
 return <section lang={locale} className={s.section} id="maquettes" aria-labelledby="sea-demos-title">
  <header className={s.header}><div><p className={s.eyebrow}>CYCLONE / SPOTLIGHT</p><h2 id="sea-demos-title">{t("Maquettes du moment.")}</h2><p>{t("Une sélection de versions de travail que j’ai envie de partager, en marge des sorties officielles.")}</p></div><div className={s.modes}><Link className={s.badge} href="/artistes/seaklone/radio">RADIO LIVE ↗</Link><button type="button" className={s.motion} aria-pressed={effects!=="off"} onClick={()=>saveEffects(effects==="off"?"":"off")}>{t("Ambiance animée")}</button></div></header>
  <div className={s.deck} id="toi" data-on-air={playing}>
   <div className={s.plate}><div className={s.slot} aria-hidden="true"></div><button className={s.discButton} type="button" onClick={toggle} aria-label={t(playing?"Pause":"Charger le disque")+" : "+demo.title}><span className={s.disc}><i/><strong>{number}</strong></span></button><div className={s.volume}><RadioVolume label="Volume de l’autoradio"/></div></div>
   <div className={s.controls}>
    <div className={s.lcd}><span>LTC / CD RECEIVER</span><span>{playing?"ON AIR":"STANDBY"}</span><h3>{demo.title}</h3><span>{number} / MP3</span></div><p className={s.eyebrow}>{t(demo.version)}</p><p className={s.credits}>{t(demo.credits)}</p>
    <div className={s.transport}>
     <button type="button" className={s.play} aria-label={t(playing?"Mettre en pause":"Écouter")+" "+demo.title} onClick={toggle}><TransportIcon playing={playing}/> {t(playing?"Pause":"Écouter")}</button>
     <label className={s.seek}><span className={s.sr}>{t("Position dans")} {demo.title}</span><input type="range" min={0} max={duration||1} step={0.1} value={Math.min(elapsed,duration||1)} disabled={!duration} onChange={e=>seek(Number(e.currentTarget.value))}/></label>
     <span className={s.time}>{clock(elapsed)} / {clock(duration)}</span>
    </div>
    {error&&<p role="status">{t("Impossible de lire la maquette. Réessaie dans un instant.")}</p>}
    {demo.id==="toi"&&<Link className={s.link} href="/ingenieurs-son/tom-a-la-prod#toi-study">{t("Voir la mise à plat chez Tom à la Prod ↗")}</Link>}
   </div>
  </div>
  {rows.length>1&&<ol className={s.queue} aria-label={t("Maquettes sélectionnées")}>{rows.map((entry,i)=><li key={entry.id}><button type="button" aria-pressed={i===selected} onClick={()=>setSelected(i)}><strong>{entry.title}</strong><span>{entry.version}</span></button></li>)}</ol>}
  <Link className={s.link} href="/radio/laboratory">{t("Explorer les archives du LABORATORY ↗")}</Link>
 </section>;
}
