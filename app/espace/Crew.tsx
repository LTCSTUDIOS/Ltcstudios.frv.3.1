"use client";

import Link from "next/link";
import {useEffect, useState} from "react";
import {universeThemes} from "../data/site";
import s from "./space.module.css";

const emblems = {
  seaklone: ["SK","#94dbff"], skylen: ["SY","#a7b7ff"],
  studio: ["TP","#88efb6"], wolfibeat: ["WB","#ffbe86"], rdlo: ["RD","#dfd3ff"]
};
const crews = [
  {key:"house",name:"Toute la maison",path:"/ecosysteme",mark:["LTC","#ffdb76"]},
  ...universeThemes.map(({key,name,path})=>({
    key, name:key==="studio"?"Tom à la Prod":name, path, mark:emblems[key]
  }))
];
const storageKey = "ltc.crew.v1";

export default function Crew(){
  const [choice,setChoice] = useState("");
  const [temporary,setTemporary] = useState(false);
  useEffect(()=>{
    function restore(){
      try { setChoice(localStorage.getItem(storageKey) ?? ""); }
      catch { setTemporary(true); }
    }
    restore();
    window.addEventListener("storage",restore);
    return ()=>window.removeEventListener("storage",restore);
  },[]);
  const active = crews.find(c=>c.key===choice);
  function choose(key:string){
    setChoice(key);
    try {
      if(key) localStorage.setItem(storageKey,key);
      else localStorage.removeItem(storageKey);
      setTemporary(false);
    } catch { setTemporary(true); }
  }
  return <section id="equipage" className={s.crew} aria-labelledby="crew-title">
    <div>
      <p className={s.label}>Badge local · facultatif</p>
      <h2 id="crew-title">Mon équipage.</h2>
      <p>Choisissez un univers pour retrouver son raccourci. Ce badge ne change aucun droit et n’implique aucun soutien financier.</p>
      <p role="status">{active?.name ?? "Sans badge"} · {temporary?"Choix temporaire sur cette page":"Préférence partagée sur ce navigateur uniquement"}</p>
      {active && <Link href={active.path}>Explorer {active.name} →</Link>}
    </div>
    <div>
      <div className={s.options}>
        {crews.map(c=><button type="button" key={c.key} aria-pressed={active===c}
          style={{color:c.mark[1]}} onClick={()=>choose(c.key)}>
          <span aria-hidden="true">{c.mark[0]}</span>{c.name}
        </button>)}
      </div>
      {active ? <button className={s.clear} type="button" onClick={()=>choose("")}>Retirer mon badge</button>
        : <a href="#music-preferences-heading">Passer à ma musique →</a>}
    </div>
  </section>;
}
