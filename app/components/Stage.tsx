"use client";
import Image from "next/image";
import {useRef,useState,useEffect, type ReactNode} from "react";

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

export type Sleeve={title:string;cover?:string;url?:string;tracks?:string[]};
export function Case({item,index}:{item:Sleeve;index:number}){
 return <><span className="case-face" aria-hidden="true">
 {item.cover?<Image src={item.cover} alt="" width={300} height={300}/>:<b>{item.title.split(" (")[0]}</b>}
 <i>0{index+1}</i></span><span>{item.title.split(" (")[0]}</span></>
}

export function Archive({items}:{items:Sleeve[]}){
 const viewer=useRef<HTMLDialogElement>(null);
 const [position,setPosition]=useState(0);
 const item=items[position];
 if(!item)return null;
 return <div className="archive">
 <div className="sleeves">{items.map((entry,i)=><button type="button" key={entry.title} aria-label={"Examiner "+entry.title} onClick={()=>{setPosition(i);viewer.current?.showModal()}}><Case item={entry} index={i}/></button>)}</div>
 <dialog ref={viewer} aria-label="Pochettes et titres" onClick={e=>{if(e.target===viewer.current) viewer.current?.close()}}>
 <div><form method="dialog"><button>Fermer ×</button></form>
 <div key={item.title} className="unpack"><Case item={item} index={position}/></div>
 <h2 aria-live="polite">{item.title}</h2><ol>{item.tracks?.map(t=><li key={t}>{t}</li>)}</ol>
 <nav><button onClick={()=>setPosition((position+items.length-1)%items.length)} aria-label="Disque précédent">←</button>
 <a href={"#album-"+position} onClick={()=>viewer.current?.close()}>Accéder au lecteur ↓</a>
 <button onClick={()=>setPosition((position+1)%items.length)} aria-label="Disque suivant">→</button></nav>
 </div></dialog></div>
}
