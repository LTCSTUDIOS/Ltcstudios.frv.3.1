"use client";
import {useState} from "react";
import {skylenBio} from "../data/skylen-bio";
type Locale = keyof typeof skylenBio;
const languages = [{id:"fr",label:"Français"},{id:"en",label:"English"},{id:"es",label:"Español"}] as const;
export default function SkylenBiography(){
 const [locale,setLocale]=useState<Locale>("fr");
 return <div>
   <div role="group" aria-label="Langue de la biographie" style={{display:"flex",flexWrap:"wrap",gap:".5rem",marginBlock:"1rem"}}>
    {languages.map(l=><button type="button" className="clip-inline" key={l.id} lang={l.id} aria-pressed={locale===l.id} onClick={()=>setLocale(l.id)}>{l.label}{locale===l.id?" · ✓":""}</button>)}
   </div>
   <div lang={locale}>{skylenBio[locale].map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
 </div>;
}
