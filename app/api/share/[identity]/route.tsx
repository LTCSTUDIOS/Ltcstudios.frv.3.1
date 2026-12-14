import {ImageResponse} from "next/og";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {shareProfiles,type ShareKey} from "../../../data/share";
export const runtime="nodejs";
export async function GET(_request:Request,{params}:{params:Promise<{identity:string}>}){
 const {identity}=await params;
 if(!Object.hasOwn(shareProfiles,identity))return new Response(null,{status:404});
 const key=identity as ShareKey,p=shareProfiles[key];
 let logo:string|undefined;
 if(key==="skylen"){try{const bytes=await readFile(path.join(process.cwd(),"public/media/skylen/logo.png"));logo="data:image/png;base64,"+bytes.toString("base64")}catch{}}
 return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",position:"relative",background:p.bg,color:p.fg,padding:64,flexDirection:"column",justifyContent:"space-between",fontFamily:"sans-serif"}}>
 <div style={{position:"absolute",display:"flex",right:-130,top:-180,width:830,height:830,border:"1px solid "+p.accent,borderRadius:key==="seaklone"?"50%":48,opacity:.35,transform:key==="studio"?"rotate(0deg)":"rotate(-18deg)"}}/>
 <div style={{position:"absolute",display:"flex",right:-25,top:-70,width:600,height:600,border:"2px solid "+p.accent,borderRadius:key==="seaklone"?"50%":36,opacity:.25,transform:"rotate(12deg)"}}/>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:24,letterSpacing:4,fontWeight:700}}><span>LTC / INDEPENDENT</span><span style={{color:p.accent}}>2077</span></div>
 <div style={{display:"flex",flexDirection:"column",gap:25,alignItems:"flex-start",justifyContent:"center",flex:1}}><div style={{display:"flex",fontSize:24,letterSpacing:4,color:p.accent,fontWeight:700}}>{p.role}</div>{logo?<img alt="SKYLEN." src={logo} width={600} height={260} style={{objectFit:"contain"}}/>:<div style={{display:"flex",fontSize:key==="studio"?105:120,fontWeight:800,letterSpacing:-5}}>{p.name}</div>}<div style={{display:"flex",width:120,height:8,background:p.accent}}/></div>
 <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",borderTop:"1px solid "+p.accent,paddingTop:20,fontSize:23}}><span>www.ltcstudios.fr{p.path==="/"?"":p.path}</span><span style={{color:p.accent}}>↗</span></div>
 </div>,{width:1200,height:630});
}
