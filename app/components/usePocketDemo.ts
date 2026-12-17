"use client";
import {useEffect,useState} from "react";
import {flushSync} from "react-dom";
import {getRadioTracks,type RadioStation} from "../data/media";

const element=()=>document.getElementById("ltc-radio-player");
const events=["timeupdate","loadedmetadata","durationchange","play","pause","ended","emptied","volumechange"];
const initial={playing:false,elapsed:0,duration:0,volume:1};
export function usePocketDemo(station:RadioStation,trackId:string){
 const [state,setState]=useState(initial);
 const [failed,setFailed]=useState<string|null>(null);
 useEffect(()=>{
   const root=element();if(!root)return;
   function sync(){
     const audio=root?.querySelector("audio");
     if(!audio){setState(initial);return;}
     const volume=audio.muted?0:audio.volume;
     if(root?.dataset.track!==trackId){setState({...initial,volume});return;}
     setState({playing:!audio.paused,elapsed:audio.currentTime||0,duration:Number.isFinite(audio.duration)?audio.duration:0,volume});
   }
   function fail(){if(root?.dataset.track===trackId)setFailed(trackId);}
   const observer=new MutationObserver(sync);
   observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:["data-track"]});
   events.forEach(event=>root.addEventListener(event,sync,true));
   root.addEventListener("error",fail,true);sync();
   return()=>{observer.disconnect();events.forEach(event=>root.removeEventListener(event,sync,true));root.removeEventListener("error",fail,true)};
 },[trackId]);
 function toggle(){
   const root=element();const active=root?.querySelector("audio");
   if(root?.dataset.track===trackId&&active&&!active.paused){active.pause();return;}
   const index=getRadioTracks(station).findIndex(t=>t.id===trackId);
   if(index<0){setFailed(trackId);return;}
   setFailed(null);
   // Select the real header audio synchronously within this click, including on mobile Safari.
   flushSync(()=>window.dispatchEvent(new CustomEvent("ltc:radio:station",{detail:{station,index,single:true}})));
   const audio=element()?.querySelector("audio");
   if(!audio||element()?.dataset.track!==trackId){setFailed(trackId);return;}
   window.dispatchEvent(new Event("ltc:radio:open"));
   void audio.play().catch(()=>setFailed(trackId));
 }
 function seek(time:number){
   const root=element();const a=root?.querySelector("audio");
   if(a&&root?.dataset.track===trackId&&Number.isFinite(a.duration))a.currentTime=Math.max(0,Math.min(time,a.duration));
 }
 function adjustVolume(v:number){
   const a=element()?.querySelector("audio");
   if(!a||!Number.isFinite(v))return;
   a.volume=Math.max(0,Math.min(1,v));
   a.muted=a.volume===0;
   // A controlled slider needs the new value before the next keydown.
   const volume=a.muted?0:a.volume;
   setState(previous=>({...previous,volume}));
 }
 return {...state,error:failed===trackId,toggle,seek,adjustVolume};
}
