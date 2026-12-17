"use client";
import Image from "next/image";
import Link from "next/link";
import record from "./record-reveal.module.css";
import {useRef,useState,useEffect, type ReactNode, type MouseEvent} from "react";

// De-duplicate the floating shortcut only while its hardware equivalent is visible.
export function usePanelShortcut(){
 const shortcut=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
   const el=shortcut.current;
   if(!el||!("IntersectionObserver" in window))return;
   const observer=new IntersectionObserver(([entry])=>{
     el.toggleAttribute("data-in-view",entry.intersectionRatio>=.99);
   },{rootMargin:"-95px 0px -15px",threshold:[0,.99,1]});
   observer.observe(el);
   return ()=>observer.disconnect();
 },[]);
 return shortcut;
}

export function Stage({children,className}:{children:ReactNode;className:string}){
 const ref=useRef<HTMLElement>(null);
 return <section className={className+" stage"} ref={ref} onPointerMove={e=>{
   if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const box=e.currentTarget.getBoundingClientRect();
   e.currentTarget.style.setProperty("--drift",((e.clientX-box.left)/box.width-.5)*24+"px");
 }} onPointerLeave={()=>ref.current?.style.setProperty("--drift","0px")}>{children}</section>
}

export type Sleeve={title:string;cover?:string;url?:string;serial?:number;tracks?:string[]};
export function Case({item,index}:{item:Sleeve;index:number}){
 return <><span className="case-face" aria-hidden="true">
 {item.cover?<Image src={item.cover} alt="" width={300} height={300}/>:<b>{item.title.split(" (")[0]}</b>}
 <i>{String(item.serial??(index+1)).padStart(2,"0")}</i></span><span>{item.title.split(" (")[0]}</span></>
}

export function Archive({items,cinematic=false}:{items:Sleeve[];cinematic?:boolean}){
 const viewer=useRef<HTMLDialogElement>(null);
 const [position,setPosition]=useState(0);
 const item=items[position];
 function examine(e:MouseEvent<HTMLButtonElement>,i:number){
   const dialog=viewer.current;
   if(!dialog)return;
   if(cinematic){
     const r=(e.currentTarget.querySelector(".case-face")??e.currentTarget).getBoundingClientRect();
     dialog.setAttribute("data-flight","");
     dialog.style.setProperty("--record-scale",String(Math.max(.24,Math.min(1,r.width/Math.min(208,Math.max(120,window.innerWidth*.24))))));
     dialog.style.setProperty("--record-x", (r.left+r.width/2-window.innerWidth/2)+"px");
     dialog.style.setProperty("--record-y", (r.top+r.height/2-window.innerHeight/2)+"px");
   }
   setPosition(i);dialog.showModal();
 }
 function step(offset:number){ viewer.current?.removeAttribute("data-flight");setPosition((position+items.length+offset)%items.length); }
 if(!item)return null;
 return <div className="archive">
 <div className="sleeves">{items.map((entry,i)=><button type="button" key={entry.title} aria-label={"Examiner "+entry.title} onClick={e=>examine(e,i)}><Case item={entry} index={i}/></button>)}</div>
 <dialog ref={viewer} className={cinematic?record.modal:undefined} aria-label="Pochettes et titres" onClick={e=>{if(e.target===viewer.current) viewer.current?.close()}}>
 {cinematic&&<span className={record.flightCover} key={"flight-"+item.title} aria-hidden="true">{item.cover&&<Image src={item.cover} alt="" width={300} height={300}/>}</span>}
 <div className={cinematic?record.panel:undefined}><form method="dialog"><button>Fermer ×</button></form>
 {cinematic?<div key={item.title} className={record.presentation} aria-hidden="true"><div className={record.jewel}><div className={record.disc}><b>{String(item.serial??(position+1)).padStart(2,"0")}</b></div><div className={record.lid}>{item.cover?<Image src={item.cover} alt="" width={300} height={300}/>:<span>{item.title}</span>}</div></div></div>:<div key={item.title} className="unpack"><Case item={item} index={position}/></div>}
 <h2 aria-live="polite">{item.title}</h2><ol>{item.tracks?.map(t=><li key={t}>{t}</li>)}</ol>
 <nav>{items.length>1&&<button onClick={()=>step(-1)} aria-label="Disque précédent">←</button>}
 {item.url?<Link href={item.url} onClick={()=>viewer.current?.close()}>Voir la fiche et écouter →</Link>:<a href={"#album-"+position} onClick={()=>viewer.current?.close()}>Accéder au lecteur ↓</a>}
 {items.length>1&&<button onClick={()=>step(1)} aria-label="Disque suivant">→</button>}</nav>
 </div></dialog></div>
}
