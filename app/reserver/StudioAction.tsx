"use client";
import {useSyncExternalStore} from "react";
import {useLanguage} from "../i18n/Language";
import {intakePaused,studioBreak,studioDay,studioStart,studioZone} from "./dates";

function phase(){
  return intakePaused(studioDay(new Date())) ? "paused" : "open";
}
// Static pages must not freeze the booking state at build time.
function subscribe(refresh:()=>void){
  const midnight=studioStart(studioBreak.reopen,"00:00")!.getTime();
  let timeout:number|undefined;
  function schedule(){
    const delay=midnight-Date.now();
    if(delay>0) timeout=window.setTimeout(()=>{refresh();schedule()},Math.min(delay,86400000));
  }
  schedule();
  window.addEventListener("focus",refresh);
  return ()=>{window.clearTimeout(timeout);window.removeEventListener("focus",refresh)};
}

export function useReopening(){
  const {locale}=useLanguage();
  const date=new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:studioZone})
    .format(new Date(studioBreak.reopen+"T12:00:00Z"));
  const prefix={fr:"Réouverture prévue le",en:"Scheduled to reopen on",es:"Reapertura prevista para el"};
  return prefix[locale]+" "+date;
}

export function useStudioAction(){
  const state=useSyncExternalStore(subscribe,phase,()=>"pending");
  const {locale}=useLanguage();
  const date=useReopening();
  const view={fr:"Consulter le calendrier",en:"View calendar",es:"Consultar el calendario"};
  return {open:state==="open",notice:state==="paused"?date:"",view:view[locale]};
}

export function StudioAction({label}:{label:string}){
  const {t,locale}=useLanguage();
  const {open,notice,view}=useStudioAction();
  return <span lang={locale}>{open?t(label):<>{notice&&<>{notice}<br/></>}{view} →</>}</span>;
}
