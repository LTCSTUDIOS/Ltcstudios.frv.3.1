"use client";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
export type FeedPhoto={src:string;alt:string;caption?:string;credit?:string};
export default function PhotoFeed({photos,identity}:{photos:FeedPhoto[];identity:string}){
 const [selected,setSelected]=useState<number|null>(null);
 const dialog=useRef<HTMLDialogElement>(null),touch=useRef<number|null>(null),trigger=useRef<HTMLButtonElement|null>(null);
 const photo=selected===null?undefined:photos[selected];
 function step(n:number){setSelected(i=>i===null?null:(i+n+photos.length)%photos.length)}
 useEffect(()=>{const d=dialog.current;if(selected!==null&&d&&!d.open)d.showModal();if(selected===null&&d?.open)d.close()},[selected]);
 function close(){setSelected(null);trigger.current?.focus()}
 return <><div className="ltc-photo-feed">{photos.map((p,i)=><button type="button" key={p.src} className="ltc-photo-tile" onClick={e=>{trigger.current=e.currentTarget;setSelected(i)}} aria-label={"Agrandir : "+p.alt}><Image src={p.src} alt={p.alt} width={960} height={960} sizes="(max-width: 600px) 33vw, 320px"/><span aria-hidden="true">＋</span></button>)}</div>
 <dialog ref={dialog} className="ltc-photo-dialog" aria-label={"Galerie "+identity} onClose={close} onClick={e=>{if(e.target===e.currentTarget)close()}} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}if(e.key==="ArrowRight"){e.preventDefault();step(1)}}}>
 {photo&&<div className="ltc-photo-view"><header><strong>{identity}</strong><span>{selected!+1} / {photos.length}</span><button type="button" autoFocus aria-label="Fermer la galerie" onClick={close}>×</button></header><div className="ltc-photo-stage" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const x=touch.current;touch.current=null;if(x!==null){const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)step(dx<0?1:-1)}}}><Image src={photo.src} alt={photo.alt} width={1200} height={1200} sizes="90vw"/></div><footer><button type="button" disabled={photos.length<2} onClick={()=>step(-1)} aria-label="Photo précédente">←</button><div aria-live="polite"><strong>{photo.caption??photo.alt}</strong>{photo.credit&&<small>Photo : {photo.credit}</small>}</div><button type="button" disabled={photos.length<2} onClick={()=>step(1)} aria-label="Photo suivante">→</button></footer></div>}</dialog></>
}
