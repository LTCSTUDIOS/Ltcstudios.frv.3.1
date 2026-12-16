import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
// Only explicitly catalogued public radio files. 125 ms stereo RMS buckets, -45 to 0 dBFS.
const levels={};
for(const track of JSON.parse(readFileSync("app/data/radio.json","utf8"))){
 if(!/^\/media\/radio\/[a-z0-9-]+\.mp3$/.test(track.src))continue;
 const buffer=execFileSync("ffmpeg",["-v","error","-i","public"+track.src,"-ac","2","-ar","16000","-f","s16le","-"],{maxBuffer:64000000});
 let result="";
 for(let i=0;i+8000<=buffer.length;i+=8000){
  for(const channel of [0,2]){
   let sum=0;
   for(let j=i+channel;j<i+8000;j+=4)sum+=(buffer.readInt16LE(j)/32768)**2;
   result+=Math.max(0,Math.round(15+10*Math.log10(sum/2000)/3)).toString(16);
  }
 }
 levels[track.id]=result;
}
writeFileSync("app/data/pulses.json",JSON.stringify(levels)+"\n");
const studio=JSON.parse(readFileSync("app/data/radio.json","utf8")).filter(t=>t.universes.includes("studio"));
writeFileSync("app/data/levels.json",JSON.stringify(Object.fromEntries(studio.map(t=>[t.id,levels[t.id]])))+"\n");
