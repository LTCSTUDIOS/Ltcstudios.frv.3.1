"use client";
import {useState} from "react";
import Image from "next/image";
const url="https://www.youtube.com/watch?v=MLCAeD6bHSk";
export default function OfficialClip(){
 const [loaded,setLoaded]=useState(false),[sound,setSound]=useState(false);
 const embed="https://www.youtube.com/embed/MLCAeD6bHSk?playsinline=1&autoplay=1&mute="+(sound?"0":"1")+"&loop=1&playlist=MLCAeD6bHSk";
 return <section id="clip" className="content-section official-clip"><p className="eyebrow">SeaKlone / Vidéo officielle</p><h2>VIDE.</h2><div className="official-clip__screen">
 {loaded?<iframe key={String(sound)} title="SeaKlone — clip officiel VIDE" src={embed} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<div className="official-clip__poster"><Image src="/media/seaklone/vide-cover.webp" width={960} height={960} alt="Pochette VIDE"/><div><button type="button" className="clip-inline" onClick={()=>setLoaded(true)}>▶ Lancer le clip sans son</button><a className="button button--paper" href={url} target="_blank" rel="noopener">Regarder sur YouTube ↗</a></div></div>}
 </div><div className="clip-controls">{loaded&&<><button type="button" className="clip-inline" onClick={()=>setSound(v=>!v)}>{sound?"Demander la lecture sans son":"Activer le son"}</button><button type="button" className="clip-inline" onClick={()=>{setLoaded(false);setSound(false)}}>Fermer le lecteur</button></>}<a className="text-link" href={url} target="_blank" rel="noopener">YouTube · nouvel onglet ↗</a></div>{loaded&&<p className="clip-note">Si le lecteur est bloqué ou ne démarre pas, utilisez ses commandes ou ouvrez le clip sur YouTube.</p>}</section>;
}
