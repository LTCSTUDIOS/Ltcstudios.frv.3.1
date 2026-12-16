"use client";
import {usePocketDemo} from "./usePocketDemo";

export default function StudyAudio({trackId,title}:{trackId:string;title:string}){
 const {playing,elapsed,duration,error,toggle,seek}=usePocketDemo("studio",trackId);
 return <div>
   <button type="button" className="button button--paper" aria-label={(playing?"Pause : ":"Écouter : ")+title} onClick={toggle}>{playing?"Pause":"▶ Écouter dans POCKET"}</button>
   <label style={{display:"block",marginTop:".6rem"}}>Position de lecture <input style={{width:"100%",maxWidth:620}} type="range" min={0} max={duration||1} step={0.1} value={Math.min(elapsed,duration||1)} disabled={!duration} onChange={e=>seek(Number(e.currentTarget.value))}/></label>
   {error&&<p role="status">L’extrait est momentanément indisponible.</p>}
 </div>;
}
