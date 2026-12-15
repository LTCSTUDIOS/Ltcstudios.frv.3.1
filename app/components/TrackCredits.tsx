import {releaseStatusLabel,type RadioTrack} from "../data/media";
const labels={performance:"Interprétation",writing:"Écriture",composition:"Composition",production:"Production",recording:"Prise de son",mix:"Mixage",mastering:"Mastering",artwork:"Visuel",direction:"Réalisation artistique"} as const;
export default function TrackCredits({track}:{track:RadioTrack}){
 const credits=track.credits??[];
 const missing=(["recording","mix","mastering"] as const).filter(role=>!credits.some(c=>c.role===role));
 return <details className="track-credits" key={track.id}>
 <summary>Crédits du titre</summary>
 <dl><div><dt>Artiste / attribution catalogue</dt><dd>{track.artist}</dd></div>
 <div><dt>Statut de sortie</dt><dd>{releaseStatusLabel(track.releaseStatus)}</dd></div>
 {track.organization&&<div><dt>Structure</dt><dd>{track.organization}</dd></div>}
 {credits.map((c,i)=><div key={i}><dt>{labels[c.role]}</dt><dd>{c.name}</dd></div>)}
 </dl>
 {missing.length>0&&<p>Crédits à compléter : {missing.map(role=>labels[role]).join(", ")}.</p>}
 </details>
}
