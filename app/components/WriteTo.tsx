"use client";

import Link from "next/link";
import {useRef,useState} from "react";
import {createPortal} from "react-dom";
import {site} from "../data/site";
import {useLanguage} from "../i18n/Language";
import s from "./write-to.module.css";

export const channels = {
  ltc: {name:"LTC Studios Label", href:"/contact", action:"Contacter le label"},
  skylen: {name:"SKYLEN.", href:"/artistes/skylen#clips", action:"Devis pour un clip"},
  seaklone: {name:"SeaKlone", href:"/artistes/seaklone#brief", action:"Proposer une collaboration"},
  wolfibeat: {name:"WOLFIBEAT", href:"/beatmakers/wolfibeat#brief", action:"Production et licences"},
  studio: {name:"Tom à la Prod", href:"/ingenieurs-son/tom-a-la-prod#brief", action:"Présenter un morceau"},
};
type Destination = keyof typeof channels;


export default function WriteTo({identity="ltc", label, className=s.trigger}:{
  identity?:Destination | "rdlo";
  label?:string;
  className?:string;
}) {
  const {t,enabled}=useLanguage();
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  if(!enabled) return null;
  const target=identity==="rdlo" ? "ltc" : identity;
  const title=t("Écrire à")+" "+channels[target].name;
  const choices=identity==="ltc" ? Object.keys(channels) as Destination[] : [target];
  function follow() {
    trigger.current?.closest("details")?.removeAttribute("open");
    setOpen(false);
  }
  return <>
    <button type="button" ref={trigger} className={className} data-theme={identity}
      aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      {label ?? title}
    </button>
    {open && createPortal(
      <dialog className={s.panel} data-theme={identity} aria-labelledby="write-title"
        ref={node=>{if(node && !node.open) node.showModal()}} onClose={()=>setOpen(false)}>
        <div className={s.heading}>
          <h2 id="write-title">{identity==="ltc" ? t("À qui souhaitez-vous écrire ?") : title}</h2>
          <form method="dialog"><button aria-label={t("Fermer")} type="submit">×</button></form>
        </div>
        <p>{t("Adresse de réception du label")}<br/><strong>{site.email}</strong></p>
        {choices.map(id=><Link key={id} href={channels[id].href} onClick={follow}>
          <span><strong>{channels[id].name}</strong><small>{t(channels[id].action)}</small></span>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h12m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </Link>)}
        <p>{t("Préparez votre demande sur le site, puis confirmez l’envoi dans votre application e-mail.")}</p>
      </dialog>, document.body)}
  </>;
}
