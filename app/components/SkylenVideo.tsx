"use client";
import {useLanguage} from "../i18n/Language";
import {Case} from "./Stage";
import dvdArt from "./sky-dvd-art.module.css";
import {rooms} from "../data/rooms";
import SkyScreen from "./SkyScreen";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {getSkyDVDs,type SkyDVD} from "../data/media";
const channels=[{number:"01",label:"TV",href:"#sky-tv"},{number:"02",label:"MUSIQUE",href:"/artistes/skylen/sorties"},{number:"03",label:"LIVE",href:"/artistes/skylen/booking#scene"},{number:"04",label:"BIO",href:"#bio"},{number:"05",label:"PHOTOS",href:"#photos"},{number:"06",label:"DVD",href:"/artistes/skylen/dvd"}];
export default function SkylenVideo({presentation}:{presentation?:SkyDVD}){
 const {t,locale}=useLanguage();

 const discs=[...(presentation?[presentation]:[]),...getSkyDVDs()];
 const [selected,setSelected]=useState(0);const disc=discs[selected]??discs[0];
 const frame=useRef<HTMLElement>(null);
 useEffect(()=>{let raf=0;const update=()=>{raf=0;frame.current?.style.setProperty("--tv-scroll",String(window.scrollY%12));};function scroll(){if(!raf)raf=requestAnimationFrame(update);}window.addEventListener("scroll",scroll,{passive:true});return()=>{window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf)}},[]);
 return <section lang={locale} id="sky-tv" className="sky-tv-shell" ref={frame}>
 <div className="sky-tv-unit"><div className="sky-tv-top"><Link href="/SKYLEN">SKY / TELEVISION</Link><span>VIDEO {String(selected+1).padStart(2,"0")} / {String(discs.length).padStart(2,"0")} ●</span></div>
 <div key={disc.id} className="skylen-video skylen-crt tuning" aria-label={t("SKYLEN. — clip à la une")}>
  <SkyScreen key={disc.id} disc={disc} intro={disc.id==="presentation"}/>
 </div><div className="sky-tv-bottom"><button type="button" aria-label={t("Vidéo précédente")} disabled={discs.length<2} onClick={()=>setSelected(n=>(n+discs.length-1)%discs.length)}>◀</button><span>{disc.title}</span><button type="button" aria-label={t("Vidéo suivante")} disabled={discs.length<2} onClick={()=>setSelected(n=>(n+1)%discs.length)}>▶</button></div></div>
 <nav className="sky-remote" aria-label={t("Télécommande SKY TV")}><div className="remote-brand"><Link href="/SKYLEN">SKY</Link><i aria-hidden="true"/> <small>REMOTE CONTROL</small></div><div className="remote-pad"><Link aria-label={t("Retour à la télévision")} href="/artistes/skylen#sky-tv">⌂</Link><span>UHF</span><Link aria-label={t("Ouvrir SKY Radio")} href="/artistes/skylen/radio">♫</Link></div><div className="sky-video-bank"><span>VIDEO / SELECT DISC</span>{discs.map((d,i)=><button type="button" key={d.id} aria-pressed={i===selected} onClick={()=>setSelected(i)}><small>{String(i+1).padStart(2,"0")}</small>{d.title}</button>)}</div><div className="sky-remote__channels">{channels.map(ch=><Link key={ch.number} href={ch.href}><small>{ch.number}</small>{t(ch.label)}</Link>)}</div><a href="https://linktr.ee/skylenthecreator" target="_blank" rel="noopener noreferrer">{t("LINKTREE · MUSIQUE & RÉSEAUX ↗")}</a><a href="https://soundcloud.com/skylenthecreator/go-tosa" target="_blank" rel="noopener noreferrer">{t("ÉCOUTER #Go$Tosa · SOUNDCLOUD ↗")}</a></nav>
 <div id="sky-video-club" className={"vhs-bank "+dvdArt.club}><strong>SKY VIDEO CLUB</strong><div className="sleeves">{discs.map((d,i)=><button type="button" key={d.id} aria-label={"DVD "+(i+1)+" · "+d.title} aria-pressed={selected===i} data-release-cover={d.cover?"true":undefined} onClick={()=>{setSelected(i);frame.current?.scrollIntoView({block:"start",behavior:"instant"})}}><Case index={i} item={{title:d.title,cover:d.cover??rooms.skylen.sleeves?.[d.id]}}/></button>)}</div>
 <nav><a href="#clips">{t("Clips et tarifs")}</a><a href="#photos">{t("Photos")}</a><a href="#discographie">{t("Sorties")}</a><Link href="/artistes/skylen/dvd">{t("Vidéothèque ↗")}</Link></nav></div>
 </section>;
}
