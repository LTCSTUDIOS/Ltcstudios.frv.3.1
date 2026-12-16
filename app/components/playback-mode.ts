"use client";
import {useSyncExternalStore} from "react";

type Mode="repeat"|"shuffle";
const prefix="ltc.playback.";
const change="ltc:playback-mode";
const memory:Record<Mode,boolean>={repeat:false,shuffle:false};

function subscribe(callback:()=>void){
 window.addEventListener(change,callback);
 window.addEventListener("storage",callback);
 return()=>{window.removeEventListener(change,callback);window.removeEventListener("storage",callback)};
}
export function usePlaybackMode(mode:Mode){
 const value=useSyncExternalStore(subscribe,()=>{
   try{return window.localStorage.getItem(prefix+mode)==="1";}catch{return memory[mode];}
 },()=>false);
 const set=(on:boolean)=>{
   memory[mode]=on;
   try{window.localStorage.setItem(prefix+mode,on?"1":"0");}catch{/* use the tab's preference for this visit */}
   window.dispatchEvent(new Event(change));
 };
 return [value,set] as const;
}
