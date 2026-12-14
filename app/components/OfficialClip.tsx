"use client";
import {useState} from "react";
import Image from "next/image";
const url="https://www.youtube.com/watch?v=MLCAeD6bHSk";
export default function OfficialClip(){
 const [loaded,setLoaded]=useState(false);
 return <section id="clip" className="content-section official-clip">
 <p className="eyebrow">SeaKlone / Vidéo officielle</p><h2>VIDE.</h2>
 <div className="official-clip__screen">
 {loaded?<iframe title="SeaKlone — clip officiel VIDE" src="https://www.youtube.com/embed/MLCAeD6bHSk?playsinline=1" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
 <div className="official-clip__poster"><Image src="/media/seaklone/vide-cover.webp" width={960} height={960} alt="Pochette VIDE"/><div><a className="button button--paper" href={url}>▶ Regarder sur YouTube</a><button type="button" className="clip-inline" onClick={()=>setLoaded(true)}>Charger le lecteur intégré</button></div></div>}
 </div>
 {loaded&&<p>Le lecteur est vide ou bloqué ? <a className="text-link" href={url}>Ouvrir sur YouTube ↗</a> <button type="button" className="clip-inline" onClick={()=>setLoaded(false)}>Fermer le lecteur</button></p>}
 <a className="text-link" href={url}>Regarder sur YouTube ↗</a></section>;
}
