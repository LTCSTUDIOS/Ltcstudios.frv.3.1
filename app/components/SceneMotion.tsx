"use client";
import {useUniversePath} from "./useUniversePath";
import {useLibrary} from "./OfficialMusic";
import s from "./scene-motion.module.css";

function within(path:string,prefix:string){return path===prefix||path.startsWith(prefix+"/")}
function identity(p:string){
 if(within(p,"/artistes/skylen")||within(p,"/espace")||within(p,"/academy/pdf-test"))return;
 if(within(p,"/artistes/seaklone"))return "sea";
 if(within(p,"/ingenieurs-son/tom-a-la-prod"))return "studio";
 if(within(p,"/beatmakers/wolfibeat"))return "wolf";
 if(within(p,"/radio/laboratory"))return "lab";
 if(within(p,"/artistes/rdlo"))return "rdlo";
 if(p==="/"||within(p,"/ecosysteme")||p==="/ltc-studios")return "orbit";
 if(["/radio","/academy","/merch","/club","/projets","/reserver"].some(prefix=>within(p,prefix)))return "ltc";
}
export default function SceneMotion(){
 const path=useUniversePath();
 const scene=identity(path);
 const [effects,save]=useLibrary("effects");
 if(!scene)return null;
 return <div className={s.wrap} data-scene={scene} data-still={effects==="off"}>
   <div aria-hidden="true" className={s.field}><span/><i/></div>
   {scene!=="sea"&&<button type="button" className={s.switch} aria-label="Ambiance animée" aria-pressed={effects!=="off"} onClick={()=>save(effects==="off"?"":"off")}>{effects==="off"?"Mode léger":"Mode animé"}</button>}
 </div>;
}
