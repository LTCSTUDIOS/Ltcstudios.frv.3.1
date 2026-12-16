"use client";
import {useState} from "react";
import {getRadioTracks,radioNames,type RadioUniverse} from "../../data/media";
import {programme,register,policy,windowAt,nextAt} from "../../data/rotation";

const stations:RadioUniverse[]=["ltc","studio","seaklone","skylen","wolfibeat","rdlo"];
export default function ProgramDraft({timestamp}:{timestamp:number}){
  const [station,tune]=useState<RadioUniverse>("ltc");
  const [hours,setHours]=useState(policy.hours);
  const [limit,setLimit]=useState(policy.limit);
  const [weights,setWeights]=useState<Record<string,number>>({});
  const tracks=getRadioTracks(station);
  const slot=windowAt(timestamp,hours);
  return <section className="content-section">
    <h2>Simuler la programmation</h2>
    <p>Brouillon local au chargement de la page. Les poids s’appliquent à toutes les stations. Seule une publication du registre modifie l’antenne.</p>
    <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
      <label>Station <select value={station} onChange={e=>tune(e.target.value as RadioUniverse)}>
        {stations.map(id=><option key={id} value={id}>{radioNames[id]}</option>)}
      </select></label>
      <label>Intervalle <select value={hours} onChange={e=>setHours(Number(e.target.value))}>
        {[1,2,3,4,6,8,12,24].map(h=><option key={h} value={h}>{h} h</option>)}
      </select></label>
      <label>Maximum de titres <select value={limit} onChange={e=>setLimit(Number(e.target.value))}>
        {[1,2,3,4,5].map(n=><option key={n}>{n}</option>)}
      </select></label>
    </div>
    <details><summary>Priorités et exclusions</summary>
      {tracks.map(t=><p key={t.id}><label>{t.title} <select value={weights[t.id]??register[t.id].weight}
        onChange={e=>setWeights({...weights,[t.id]:Number(e.target.value)})}>
        <option value="0">À la demande</option><option value="1">Normal</option>
        <option value="2">Prioritaire ×2</option><option value="4">Prioritaire ×4</option>
      </select></label></p>)}
    </details>
    <div aria-live="polite">{[slot,slot+1].map(n=><p key={n}>
      <strong>{new Date(nextAt(n-1,hours)).toISOString().slice(0,16).replace("T"," ")} UTC</strong>
      {" · "}{programme(station,tracks,n,limit,weights).map(i=>tracks[i].title).join(" → ")||"Sélection vide"}
    </p>)}</div>
    <details><summary>Réglages à transmettre pour publication</summary>
      <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{JSON.stringify({hours,limit,weights},null,2)}</pre>
    </details>
    <button className="button button--ink" type="button" onClick={()=>{setHours(policy.hours);setLimit(policy.limit);setWeights({})}}>Réinitialiser</button>
  </section>;
}
