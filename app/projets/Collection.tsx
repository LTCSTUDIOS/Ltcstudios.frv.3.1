"use client";

import {useRef, useState} from "react";
import Link from "next/link";
import ResilientArtwork from "../components/ResilientArtwork";
import {projects, creativeUniverses} from "../data/site";
import {useLanguage} from "../i18n/Language";
import s from "./collection.module.css";

const number = (i:number) => String(i+1).padStart(2,"0");

function External(){
  return <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" strokeWidth="1.6"/>
  </svg>;
}

export default function Collection(){
  const {locale,t}=useLanguage();
  const [index,setIndex]=useState(0);
  const start=useRef<{x:number;y:number;id:number}|null>(null);
  const project=projects[index];
  const artist=creativeUniverses.find(item=>item.name===project.owner);
  const wrap=(i:number)=>(i+projects.length)%projects.length;
  const step=(direction:number)=>setIndex(i=>wrap(i+direction));
  const listen=project.links.find(l=>l.label==="Écouter le projet");
  return <section className={s.room} aria-labelledby="catalogue-heading" lang={locale}>
    <header className={s.header}>
      <h1 id="catalogue-heading">{t("Catalogue")}</h1>
      <a href="#univers">{t("Artistes & créatifs")} ↓</a>
    </header>
    <div className={s.layout}>
      <div className={s.selector} role="group" aria-label={t("Sélection des disques")}
        onKeyDown={e=>{
          if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
            e.preventDefault();
            step(e.key==="ArrowLeft"?-1:1);
          }
        }}>
        <div className={s.shelf}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            start.current={x:e.clientX,y:e.clientY,id:e.pointerId};
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onLostPointerCapture={()=>{start.current=null}}
          onPointerCancel={()=>{start.current=null}}
          onPointerUp={e=>{
            const first=start.current;
            start.current=null;
            if(first?.id!==e.pointerId)return;
            const dx=e.clientX-first.x,dy=e.clientY-first.y;
            if(Math.abs(dx)>35 && Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);
            else if(Math.hypot(dx,dy)<10){
              const side=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-side]")?.dataset.side;
              if(side)step(Number(side));
            }
          }}>
          {projects.map((item,i)=>{
            const side=i===index?0:i===wrap(index+1)?1:-1;
            return <div key={item.title} className={s.sleeve} data-side={side}
              hidden={i!==index && i!==wrap(index+1) && i!==wrap(index-1)}
              aria-hidden={side!==0}>
              {item.cover?<ResilientArtwork cover={item.cover} sizes="(max-width:680px) 60vw, 380px"/>:item.title}
            </div>;
          })}
        </div>
        <div className={s.transport}>
          <button type="button" aria-label={t("Disque précédent")} onClick={()=>step(-1)}>←</button>
          <span>{number(index)} <b>/</b> {number(projects.length-1)}</span>
          <button type="button" aria-label={t("Disque suivant")} onClick={()=>step(1)}>→</button>
        </div>
      </div>
      <div className={s.info}>
        <div aria-live="polite" aria-atomic="true">
          <p className={s.meta}>{project.owner}　·　{project.kind}　·　{project.year}</p>
          <h2>{project.title}</h2>
        </div>
        <ul lang="fr">{project.details?.map(detail=><li key={detail}>{detail}</li>)}</ul>
        <div className={s.actions}>
          {listen && <a href={listen.href} target="_blank" rel="noreferrer">{t(listen.label)} <External/></a>}
          {artist && <Link href={artist.href}>{artist.name} →</Link>}
        </div>
        <p lang="fr">{project.description}</p>
        <div className={s.extra}>
          {project.isLatestRelease && <span>{t("Dernière sortie")}</span>}
          {project.status && <span lang="fr">{project.status}</span>}
          {project.title==="VIDE" && <Link href="/projets/vide">{t("Fiche du projet")} →</Link>}
          {project.links.filter(l=>l!==listen).map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer">{t(link.label)} <External/></a>)}
        </div>
      </div>
    </div>
    <nav id="univers" className={s.worlds} aria-label={t("Accès direct aux univers")}>
      {creativeUniverses.map(u=><Link key={u.href} href={u.href}><small>{t(u.role)}</small><strong>{u.name} <span aria-hidden="true">→</span></strong></Link>)}
    </nav>
  </section>;
}
