"use client";
import {useState} from "react";

export default function YouTubeActions({videoId,title,onOpen}:{videoId:string;title:string;onOpen?:()=>void}){
 const url="https://www.youtube.com/watch?v="+encodeURIComponent(videoId);
 const [notice,setNotice]=useState("");
 async function share(){
  try{
   if(navigator.share){await navigator.share({title,url});setNotice("");return;}
   if(navigator.clipboard){await navigator.clipboard.writeText(url);setNotice("Lien copié.");return;}
  }catch(e){if(e instanceof DOMException&&e.name==="AbortError")return;}
  setNotice("Copiez le lien depuis YouTube.");
 }
 return <div className="youtube-actions" role="group" aria-label="Soutenir la vidéo" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".65rem",marginBlock:".65rem"}}>
   <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" onClick={onOpen}>J’aime / commenter sur YouTube ↗</a>
   <button type="button" className="clip-inline" onClick={()=>void share()}>Partager</button>
   {notice&&<small role="status">{notice}</small>}
 </div>;
}
