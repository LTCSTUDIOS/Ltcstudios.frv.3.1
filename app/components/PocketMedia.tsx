"use client";
import {useEffect,useLayoutEffect,useRef,useSyncExternalStore,type ReactNode} from "react";
import {createPortal} from "react-dom";

type Slot={title:string;artist:string;service:string;source:string;children:ReactNode;preview?:boolean;onClose:()=>void};
type Medium=Slot & {host:HTMLDivElement;origin:HTMLDivElement;mini:boolean};
let current:Medium|null=null;
const listeners=new Set<()=>void>();
function subscribe(fn:()=>void){listeners.add(fn);return()=>{listeners.delete(fn)}}
function publish(media:Medium|null){current=media;listeners.forEach(fn=>fn())}
export const useMedium=()=>useSyncExternalStore(subscribe,()=>current,()=>null);

export function stopMedium(source?:string){
 if(!source||source===current?.source)discard();
}
function discard(notify=true){
 const old=current;
 if(!old)return;
 old.host.querySelector("video")?.pause();
 old.host.remove();
 publish(null);
 if(notify&&old.origin.isConnected)old.onClose();
}
type Container=HTMLElement & {moveBefore?:(child:Node,reference:Node|null)=>void};
function move(destination:Container,mini:boolean){
 if(!current||!destination.isConnected||typeof destination.moveBefore!=="function")return;
 destination.moveBefore(current.host,null);
 publish({...current,mini});
}

export function MediaSlot(props:Slot){
 const ref=useRef<HTMLDivElement>(null);
 const active=useMedium();
 const {source}=props;
 // One immutable player per source. POCKET owns rendering beyond the lifetime of a route.
 useLayoutEffect(()=>{
   const origin=ref.current!;
   function mount(){
     if(current?.source===source&&current.mini){
       publish({...current,origin,onClose:props.onClose});
       return;
     }
     discard();
     const host=document.createElement("div");
     host.className="media-host";
     origin.append(host);
     publish({...props,host,origin,mini:false});
   }
   mount();
   return()=>{
     if(current?.origin!==origin)return;
     if(!current.mini)discard(false);
   };
 // Only a new source may replace the underlying media element.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[source]);
 const elsewhere=active?.mini&&active.source===source;
 return <div className="media-slot" data-service={props.service}>
  <div ref={ref} className="media-origin"/>
  {elsewhere&&<button type="button" className="back-screen" onClick={()=>move(ref.current!,false)}>Replacer ici</button>}
 </div>
}

export function MediaMount(){
 const active=useMedium();
 useEffect(()=>{
   function silence(){
     if(!current)return;
     const video=current.host.querySelector("video");
     if(video&&!current.mini) {if(!video.muted)video.pause();return}
     discard();
   }
   window.addEventListener("ltc:audio",silence);
   return()=>window.removeEventListener("ltc:audio",silence);
 },[]);
 return active?createPortal(active.children,active.host):null;
}

export function PocketPanel(){
 const media=useMedium();
 if(!media)return null;
 const movable=typeof (media.host as Container).moveBefore==="function";
 return <section className="media-meta">
 <strong>{media.title}</strong><small>{media.artist} · {media.service}</small>
 <div>{media.origin.isConnected&&<button onClick={()=>{if(media.mini)move(media.origin,false);media.origin.scrollIntoView({block:"center"});window.dispatchEvent(new Event("ltc:dock:fold"))}}>Voir sur la page</button>}
 {!media.mini&&movable&&<button onClick={()=>{const screen=document.getElementById("pocket-screen");if(screen){move(screen,true);window.dispatchEvent(new Event("ltc:dock:fold"))}}}>Mini-lecteur</button>}
 <button onClick={()=>discard()}>Fermer la source</button></div>
 </section>
}

export function PocketScreen(){
 const media=useMedium();
 return <div className="pocket-mini" hidden={!media?.mini} data-service={media?.service}>
 <div><span>{media?.title} · {media?.artist}</span><button aria-label="Fermer le mini-lecteur" onClick={()=>discard()}>×</button></div>
 <div id="pocket-screen"/>
 </div>
}
