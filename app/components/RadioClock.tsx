"use client";
import {useSyncExternalStore} from "react";
import {nextAt,windowAt} from "../data/rotation";

const snapshot=()=>windowAt(Date.now());
function subscribe(refresh:()=>void){
  let timer:number;
  function sync(){
    window.clearTimeout(timer);
    refresh();
    timer=window.setTimeout(sync,Math.max(1,nextAt(snapshot())-Date.now()));
  }
  sync();
  document.addEventListener("visibilitychange",sync);
  window.addEventListener("pageshow",sync);
  window.addEventListener("focus",sync);
  return ()=>{
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange",sync);
    window.removeEventListener("pageshow",sync);
    window.removeEventListener("focus",sync);
  };
}
export function useSlot(){
  return useSyncExternalStore(subscribe,snapshot,()=>0);
}
export function Renewal({station}:{station:string}){
  const slot=useSlot();
  if(!slot||station==="favorites"||station==="laboratory")return null;
  const next=new Date(nextAt(slot));
  return <small>Prochaine sélection · <time dateTime={next.toISOString()}>{next.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</time> (heure locale)</small>;
}
