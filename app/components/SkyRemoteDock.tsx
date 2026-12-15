"use client";
import Link from "next/link";
import {useUniversePath as usePathname} from "./useUniversePath";
import {useEffect,useRef,useState} from "react";
const channels=[["01","TV","/artistes/skylen#sky-tv"],["02","MUSIQUE","/artistes/skylen/sorties"],["03","LIVE","/artistes/skylen/booking#scene"],["04","BIO","/artistes/skylen#bio"],["05","PHOTOS","/artistes/skylen#photos"],["06","RADIO","/radio"]];
export default function SkyRemoteDock(){const pathname=usePathname();const details=useRef<HTMLDetailsElement>(null);const [visible,setVisible]=useState(false);
useEffect(()=>{const update=()=>setVisible(pathname!=="/artistes/skylen"||window.scrollY>Math.max(260,window.innerHeight*.55));update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[pathname]);
if(!visible)return null;
return <details ref={details} className="sky-remote-dock"><summary>SKY / REMOTE <span>＋</span></summary><nav aria-label="Télécommande portable SKY TV">{channels.map(([number,label,href])=><Link key={number} href={href} onClick={()=>details.current?.removeAttribute("open")}><small>CH {number}</small>{label}</Link>)}</nav></details>}
