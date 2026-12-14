"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
type Identity="skylen"|"seaklone"|"wolfibeat"|"studio"|"rdlo";
type NavItem={readonly label:string;readonly href:string};
const controls:Record<Identity,{label:string;symbol:string;code:string}>={skylen:{label:"SKY / REMOTE",symbol:"●",code:"CH"},seaklone:{label:"CYCLONE / ORBIT",symbol:"◎",code:"ORBIT"},wolfibeat:{label:"WOLF / PAD",symbol:"▦",code:"PAD"},studio:{label:"TOM / CONSOLE",symbol:">_",code:"SYS"},rdlo:{label:"RDLO / SIGNAL",symbol:"◈",code:"CH"}};
export default function UniverseController({identity,navigation,root}:{identity:Identity;navigation:readonly NavItem[];root:string}){
 const pathname=usePathname(),details=useRef<HTMLDetailsElement>(null),[visible,setVisible]=useState(false),[active,setActive]=useState("");
 const c=controls[identity];
 useEffect(()=>{const update=()=>setVisible(pathname!==root||window.scrollY>Math.max(260,window.innerHeight*.55));update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[pathname,root]);
 if(!visible)return null;
 return <details ref={details} className="universe-controller" data-controller={identity}><summary><span className="ctl-symbol" aria-hidden="true">{c.symbol}</span>{c.label}<span className="ctl-plus" aria-hidden="true">＋</span></summary><nav aria-label={"Navigation "+c.label}>{navigation.map((item,i)=><Link key={item.href} href={item.href} aria-current={active===item.href?"true":undefined} onClick={()=>{setActive(item.href);details.current?.removeAttribute("open")}}><small>{c.code} {String(i+1).padStart(2,"0")}</small>{item.label.replace(/^CH\d+\s*·\s*/,"")}</Link>)}<Link href="/radio" onClick={()=>details.current?.removeAttribute("open")}><small>FM</small>RADIO ↗</Link><Link href="/" onClick={()=>details.current?.removeAttribute("open")}><small>EXIT</small>LTC HUB ↗</Link></nav></details>
}
