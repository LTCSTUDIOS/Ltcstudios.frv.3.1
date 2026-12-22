"use client";
import {useLanguage} from "../i18n/Language";
import WriteTo from "./WriteTo";
import Link from "next/link";
import {useUniversePath as usePathname} from "./useUniversePath";
import {universeThemes} from "../data/site";
const channels=[["1","Catalogue","/projets"],["2","Radio","/radio"],["3","Studio","/reserver"],["4","Artistes","/ecosysteme"],["5","Merch","/merch"],["6","Club","/club"],["7","Services","/services"],["8","Résidences","/residences"],["9","Mon espace","/espace"],["0","Accueil","/"]];
export function HubRemoteKeys(){
 const {t}=useLanguage();
function close(e:React.MouseEvent<HTMLAnchorElement>){e.currentTarget.closest("details")?.removeAttribute("open")}
return <div className="hub-remote-keys"><div className="hub-remote-brand"><Link onClick={close} href="/"><strong>LTC / REMOTE</strong></Link><span>● HOME</span></div><WriteTo/><div className="hub-remote-apps">{[...universeThemes].sort((a,b)=>a.key==="skylen"?-1:b.key==="skylen"?1:0).map(u=><Link key={u.key} href={u.path} data-app={u.key} onClick={close}>{u.name}</Link>)}</div><div className="hub-remote-number" aria-label={t("Raccourcis numériques")}>{channels.map(([number,label,href])=><Link key={number} href={href} onClick={close}><b>{number}</b><small>{t(label)}</small></Link>)}</div></div>}
export default function HubRemote(){const pathname=usePathname();return <details key={pathname} className="hub-remote-dock"><summary><span aria-hidden="true">▦</span> LTC / REMOTE <span aria-hidden="true">＋</span></summary><div className="hub-remote-panel"><HubRemoteKeys/></div></details>}
