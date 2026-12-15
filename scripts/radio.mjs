// Run from the repository root. Read only the three explicitly named files.
import {readFileSync,writeFileSync,renameSync,unlinkSync,existsSync,lstatSync,realpathSync} from "node:fs"
import {join,resolve,relative} from "node:path"
import {createHash} from "node:crypto"
import {execFileSync} from "node:child_process"
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"

const roles=["performance","writing","composition","production","recording","mix","mastering","artwork","direction"]
const text=v=>typeof v==="string"&&v.trim().length>0&&v.length<=180&&!/[\r\n]/.test(v)
export function validate(m,tracks){
 assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.id)&&text(m.id)&&m.id.length<=72,"Identifiant invalide")
 assert(!tracks.some(t=>t.id===m.id),"Identifiant déjà utilisé")
 assert(text(m.artist)&&text(m.title),"Artiste et titre requis")
 assert(Array.isArray(m.universes)&&m.universes.length&&new Set(m.universes).size===m.universes.length&&m.universes.every(u=>["skylen","seaklone","studio","wolfibeat","rdlo"].includes(u)),"Stations invalides. LTC est automatique.")
 assert(Array.isArray(m.credits)&&m.credits.length&&m.credits.every(c=>roles.includes(c.role)&&text(c.name)),"Crédits manquants ou invalides")
 assert(m.rights?.streaming===true&&m.rights?.artwork===true&&m.rights?.publicRepository===true&&text(m.rights.reference),"Valider les droits audio, visuel et dépôt public")
 const releaseStatus=m.releaseStatus??"unknown"
 assert(["released","unreleased","unknown"].includes(releaseStatus),"Statut de sortie invalide")
 assert(releaseStatus==="unknown"||text(m.releaseEvidence),"Justifier le statut de sortie dans la fiche de préparation")
 // Evidence and rights references stay outside the public catalog.
 const {id,title,artist,universes}=m
 return {id,title,artist,universes,releaseStatus,credits:m.credits.map(({role,name})=>({role,name})),src:"/media/radio/"+id+".mp3",cover:"/media/radio/"+id+".webp"}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [, ,folder,flag,approval]=process.argv
 assert(folder&&!/^d:/i.test(resolve(folder)),"Indiquer un dossier de préparation hors disque D")
 const dir=realpathSync(folder),rel=relative(realpathSync("."),dir)
 assert(!/^d:/i.test(dir)&&rel&&(/^[.][.][\\/]/.test(rel)||/^[A-Za-z]:/.test(rel)),"Préparer les titres en dehors du dépôt")
 const catalog="app/data/radio.json",original=readFileSync(catalog),tracks=JSON.parse(original)
 function input(name,limit){
   const f=join(dir,name),s=lstatSync(f)
   assert(s.isFile()&&s.size>0&&s.size<=limit,"Fichier incorrect ou trop volumineux : "+name)
   return readFileSync(f)
 }
 const meta=input("track.json",32768),t=validate(JSON.parse(meta),tracks)
 const audio=input("audio.mp3",15000000),art=input("cover.webp",1500000)
 for(const [bytes,codec] of [[audio,"mp3"],[art,"webp"]]){
   const probe=JSON.parse(execFileSync("ffprobe",["-v","error","-protocol_whitelist","pipe","-count_frames","-show_streams","-show_format","-of","json","pipe:0"],{input:bytes}))
   assert(probe.streams.length===1&&probe.streams[0].codec_name===codec,"Format inattendu ou flux supplémentaire")
   assert(Object.keys(probe.format.tags??{}).every(k=>k==="encoder")&&Object.keys(probe.streams[0].tags??{}).every(k=>k==="encoder"),"Retirer les métadonnées privées")
   execFileSync("ffmpeg",["-v","error","-xerror","-protocol_whitelist","pipe","-i","pipe:0","-f","null","-"],{input:bytes})
 }
 const hash=createHash("sha256").update(original).update(meta).update(audio).update(art).digest("hex")
 console.log(JSON.stringify(t,null,2),"\nValidation SHA-256",hash)
 if(flag!==undefined){
   assert(flag==="--approve"&&approval===hash,"Relire puis approuver cette version exacte")
   const tmp=catalog+".new",created=[]
   try{
     for(const [dest,bytes] of [["public"+t.src,audio],["public"+t.cover,art],[tmp,JSON.stringify([...tracks,t],null,2)+"\n"]]){
       assert(!existsSync(dest),"Fichier existant")
       writeFileSync(dest,bytes,{flag:"wx"});created.push(dest)
     }
     assert(original.equals(readFileSync(catalog)),"Catalogue modifié pendant la validation")
     renameSync(tmp,catalog)
     console.log("Ajout local terminé. Vérifier le diff et tester avant publication.")
   }catch(e){for(const f of created)unlinkSync(f);throw e}
 }
}


