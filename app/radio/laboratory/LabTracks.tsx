"use client";
import {getRadioTracks} from "../../data/media";

export default function LabTracks(){
  const tracks=getRadioTracks("laboratory");
  if(!tracks.length) return <p>Aucune session ouverte pour le moment.</p>;
  return <ul>{tracks.map((track,index)=><li key={track.id}>
    <button className="pocket-retune" type="button" onClick={()=>{
      window.dispatchEvent(new CustomEvent("ltc:radio:station",{
        detail:{station:"laboratory",index,play:true}
      }));
    }}>Écouter {track.title} · {track.artist}</button>
  </li>)}</ul>;
}
