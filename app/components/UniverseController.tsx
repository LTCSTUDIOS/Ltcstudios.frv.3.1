"use client";
import Link from "next/link";
import {radioRoutes} from "../data/media";
import {useUniversePath as usePathname} from "./useUniversePath";
import {useEffect,useRef,useState} from "react";
type Identity="skylen"|"seaklone"|"wolfibeat"|"studio"|"rdlo";
type NavItem={readonly label:string;readonly href:string};
const controls:Record<Identity,{label:string;symbol:string;code:string}>={skylen:{label:"SKY / REMOTE",symbol:"●",code:"CH"},seaklone:{label:"CYCLONE / ORBIT",symbol:"◎",code:"ORBIT"},wolfibeat:{label:"WOLF / PAD",symbol:"▦",code:"PAD"},studio:{label:"TOM / CONSOLE",symbol:">_",code:"SYS"},rdlo:{label:"RDLO / SIGNAL",symbol:"◈",code:"CH"}};
export default function UniverseController({identity,navigation,root}:{identity:Identity;navigation:readonly NavItem[];root:string}){
 const pathname=usePathname(),details=useRef<HTMLDetailsElement>(null),[visible,setVisible]=useState(false);
 const [pulse,setPulse]=useState(0);const c=controls[identity];
 useEffect(()=>{const update=()=>setVisible(pathname!==root||window.scrollY>Math.max(260,window.innerHeight*.55));update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[pathname,root]);
 if(!visible||!(pathname===root||pathname?.startsWith(root+"/")))return null;
 function activate(){details.current?.removeAttribute("open");if(identity==="seaklone")setPulse(n=>n+1)}
 return <div className="controller-shell" data-controller={identity}>
 <details key={pathname} ref={details} className="universe-controller" data-controller={identity}>
 <summary><span className="ctl-symbol" aria-hidden="true">{c.symbol}</span>{c.label}<span className="ctl-plus" aria-hidden="true">＋</span></summary>
 <nav aria-label={"Navigation "+c.label}>
 {identity==="wolfibeat"&&<div className="pad-display" aria-hidden="true"><span>WOLF / SAMPLER</span><strong>SELECT BANK</strong><span className="pad-indicators" aria-hidden="true">● ● ● ▂ ▅ ▃ ▆</span></div>}
 {identity==="studio"&&<div className="pad-display"><span className="terminal-live"><i aria-hidden="true"/> SYS / ONLINE</span><strong>SELECT COMMAND<span className="terminal-cursor" aria-hidden="true">_</span></strong><span>REC · MIX · MASTER</span></div>}
 {navigation.filter(item=>item.href!==radioRoutes[identity]).map((item,i)=><Link key={item.href} href={item.href} onClick={activate}><small>{c.code} {String(i+1).padStart(2,"0")}</small>{item.label.replace(/^CH\d+\s*·\s*/,"")}</Link>)}
 <Link href={radioRoutes[identity]} onClick={activate}><small>FM</small>RADIO ↗</Link><Link href="/" onClick={activate} aria-label="Retour à l’accueil LTC Studios"><small>EXIT</small>LTC · ACCUEIL ↗</Link></nav></details>
 <Link className="controller-home" href="/" onClick={activate} aria-label="Retour à l’accueil LTC Studios">LTC ↖</Link>
 {identity==="wolfibeat"&&<Link className="controller-quick" href="/beatmakers/wolfibeat/store"><span aria-hidden="true">▦</span> BEAT STORE</Link>}
 {identity==="seaklone"&&pulse>0&&<span key={pulse} className="orbit-pulse" aria-hidden="true"><i/><i/><i/></span>}
 </div>
}
