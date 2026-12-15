"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function ScrollStart(){
 const pathname=usePathname();
 useEffect(()=>{
  if(window.location.hash)return;
  const entry=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
  if(entry?.type==="back_forward")return;
  const previous=history.scrollRestoration;
  history.scrollRestoration="manual";
  window.scrollTo({top:0,left:0,behavior:"instant"});
  const frame=requestAnimationFrame(()=>{if(!window.location.hash)window.scrollTo({top:0,left:0,behavior:"instant"})});
  return()=>{cancelAnimationFrame(frame);history.scrollRestoration=previous};
 },[pathname]);
 return null;
}
