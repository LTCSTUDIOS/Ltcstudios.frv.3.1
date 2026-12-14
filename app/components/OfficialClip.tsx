"use client";
import {useState} from "react";
export default function OfficialClip(){
  const [loaded,setLoaded]=useState(false);
  return <section id="clip" className="content-section official-clip">
    <p className="eyebrow">SeaKlone / Vidéo officielle</p><h2>VIDE.</h2>
    <div className="official-clip__screen">
      {loaded?<iframe title="SeaKlone — clip officiel VIDE" src="https://www.youtube-nocookie.com/embed/MLCAeD6bHSk" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
        <button type="button" onClick={()=>setLoaded(true)}><strong>▶ Charger le clip officiel</strong><span>Lecteur YouTube · lancement à votre initiative</span></button>}
    </div>
    <a className="text-link" href="https://www.youtube.com/watch?v=MLCAeD6bHSk">Regarder sur YouTube ↗</a>
  </section>;
}
