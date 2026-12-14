import {existsSync} from "node:fs";
import path from "node:path";
import type {SkyDVD} from "./media";
export function getSkyPresentation():SkyDVD|undefined{
 const src="/media/skylen/presentation.mp4",poster="/media/skylen/presentation.webp";
 if(!existsSync(path.join(process.cwd(),"public",src)))return undefined;
 return {id:"presentation",kind:"local",title:"SKYLEN. — Présentation",src,poster:existsSync(path.join(process.cwd(),"public",poster))?poster:undefined};
}
