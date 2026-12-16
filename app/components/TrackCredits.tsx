import {releaseStatusLabel,type RadioTrack} from "../data/media";
import s from "./credits-reveal.module.css";
const labels={performance:"Interprétation",writing:"Écriture",composition:"Composition",production:"Production",recording:"Prise de son",mix:"Mixage",mastering:"Mastering",artwork:"Visuel",direction:"Réalisation artistique"} as const;
const technicalRoles = ["recording","mix","mastering"] as const;
const shortLabels = {recording:"REC",mix:"MIX",mastering:"MASTER"} as const;
export default function TrackCredits({track,cinematic=false}:{track:RadioTrack;cinematic?:boolean}){
 const credits=track.credits??[];
 const required=technicalRoles.filter(role=>role!=="recording"||track.wolfBank!=="instrumental");
 const missing=required.filter(role=>!credits.some(c=>c.role===role));
 const technical=technicalRoles.map(role=>({role,entries:credits.filter(c=>c.role===role)}));
 const groups=new Map<string,(typeof technicalRoles)[number][]>();
 for(const {role,entries} of technical)for(const {name} of entries){
   const roles=groups.get(name)??[];
   if(!roles.includes(role))roles.push(role);
   groups.set(name,roles);
 }
 return <details className={"track-credits"+(cinematic?" "+s.drawer:"")} key={track.id}>
 <summary>Crédits du titre</summary>
 <div className={cinematic?s.inner:undefined}><dl><div><dt>Artiste / attribution catalogue</dt><dd>{track.artist}</dd></div>
 <div><dt>Statut de sortie</dt><dd>{releaseStatusLabel(track.releaseStatus)}</dd></div>
 {track.organization&&<div><dt>Structure</dt><dd>{track.organization}</dd></div>}
 {credits.filter(c=>!technicalRoles.some(role=>role===c.role)).map((c,i)=><div key={i}><dt>{labels[c.role]}</dt><dd>{c.name}</dd></div>)}
 {Array.from(groups.entries()).map(([name,roles])=><div key={name}><dt title={roles.map(role=>labels[role]).join(" / ")}>{roles.map(role=>shortLabels[role]).join(" / ")}</dt><dd>{name}</dd></div>)}
 </dl>
 {missing.length>0&&<p>Crédits à compléter : {missing.map(role=>labels[role]).join(", ")}.</p>}
 </div></details>
}
