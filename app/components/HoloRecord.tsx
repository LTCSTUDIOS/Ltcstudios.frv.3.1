"use client";
import Image from "next/image";
import {useEffect,useId,useRef,type KeyboardEvent,type PointerEvent} from "react";
import s from "./holo-record.module.css";

const f=(v:number)=>v.toFixed(1);
const TAU=Math.PI*2;
// A projected vortex mesh. Curves converge into the eye and the light comes from above left.
const filaments=Array.from({length:34},(_,n)=>{
 const arm=n%7,layer=Math.floor(n/7),seed=n*1.73;
 const points=Array.from({length:73},(_,j)=>{
   const a=j/72,r=104*(1-a*.90), theta=arm*TAU/7+layer*.065+a*8.6+Math.sin(a*7+seed)*.10;
   return [110+Math.cos(theta)*r,109+Math.sin(theta)*r*.77+a*15+Math.sin(a*9+n*.15)*(2+a*3)];
  });
 return {d:points.map(([x,y],j)=>(j?"L":"M")+f(x)+","+f(y)).join(" "),weight:n%7===0?1.7:n%3===0?.85:.57,opacity:n%7===0?.88:.26+(n%5)*.11};
});
const stars=Array.from({length:25},(_,i)=>({x:(i*53+23)%216+2,y:(i*67+16)%206+8,r:i%7===0?1.25:.55,opacity:.18+i%4*.14}));

function Vortex(){
 const id=useId().replace(/:/g,"");
 return <svg viewBox="0 0 220 220" className={s.mesh} aria-hidden="true">
  <defs>
   <linearGradient id={id+"wire"} x1="0%" y1="0%" x2="95%" y2="100%"><stop stopColor="#0d2944"/><stop offset=".29" stopColor="#4779a8"/><stop offset=".47" stopColor="#c6f7fa"/><stop offset=".60" stopColor="#8f9af1"/><stop offset=".76" stopColor="#2b5a85"/><stop offset="1" stopColor="#75979f"/></linearGradient>
   <radialGradient id={id+"eye"}><stop stopColor="#cae5fa" stopOpacity=".84"/><stop offset=".19" stopColor="#588fca" stopOpacity=".45"/><stop offset=".5" stopColor="#35479c" stopOpacity=".20"/><stop offset="1" stopColor="#101622" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="111" cy="111" rx="98" ry="78" fill="none" stroke="#688db7" strokeOpacity=".22" strokeDasharray="1 9"/>
  <ellipse cx="110" cy="118" rx="69" ry="53" fill={"url(#"+id+"eye)"}/>
  {stars.map((v,i)=><circle key={i} cx={v.x} cy={v.y} r={v.r} opacity={v.opacity} fill="#bce6ff"/>)}
  <g fill="none" stroke={"url(#"+id+"wire)"} strokeLinecap="round">{filaments.map((v,i)=><path key={i} d={v.d} strokeWidth={v.weight} opacity={v.opacity}/>)}</g>
  <circle cx="110" cy="122" r="13" fill="#060b17" stroke="#c1eaff" strokeOpacity=".63" strokeWidth=".7"/>
  <circle cx="110" cy="122" r="15.7" fill="none" stroke="#7296bd" strokeOpacity=".47" strokeWidth=".65" strokeDasharray="5 3 2 3"/>
 </svg>;
}

function SignalMatrix(){
 const ribs=Array.from({length:11},(_,i)=>({x:20+i*18,y:32+(i%4)*19,edge:i%2?174:148}));
 return <svg viewBox="0 0 220 220" className={s.mesh} aria-hidden="true">
  <path d="M22 182V35H192V182Z M51 162V58H168V162Z M84 137V83H136V137Z" fill="none" stroke="#77ffb6" strokeOpacity=".25"/>
  {ribs.map(({x,y,edge},i)=><g key={i} fill="none" stroke={i%3===0?"#acffd4":"#408f78"} strokeWidth={i%3===0?1.2:.67}><path d={"M"+x+" "+y+"v"+(114-y)+"l"+(i%2?14:-14)+" 14V"+edge}/><circle cx={x} cy={y} r={i%3===0?2:1.2}/></g>)}
  <path d="M34 144h38l22-24h29l25-26h42" fill="none" stroke="#c3ffe4" strokeWidth="1.75"/><circle cx="110" cy="111" r="13" fill="#04140f" stroke="#d7ffe9"/>
  <path d="M103 106l5 5-5 5m8 0h6" fill="none" stroke="#afffd3" strokeWidth="1.8"/>
 </svg>;
}

export default function HoloRecord({title,cover,serial="01",tile=false,theme="cyclone"}:{title:string;cover?:string;serial?:string;tile?:boolean;theme?:"cyclone"|"matrix"}){
 const root=useRef<HTMLDivElement>(null),frame=useRef(0),last=useRef({x:0,y:0});
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 function render(x:number,y:number){
   const el=root.current;if(!el)return;
   last.current={x,y};
   el.style.setProperty("--rx",(-y*14).toFixed(2)+"deg");
   el.style.setProperty("--ry",(x*17).toFixed(2)+"deg");
   el.style.setProperty("--spot-x",(50+x*45).toFixed(1)+"%");
   el.style.setProperty("--spot-y",(50+y*45).toFixed(1)+"%");
 }
 function handleMove(e:PointerEvent<HTMLDivElement>){
   if(e.pointerType==="touch"||document.documentElement.hasAttribute("data-ltc-still")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const box=e.currentTarget.getBoundingClientRect();
   const x=Math.max(-1,Math.min(1,(e.clientX-box.left)/box.width*2-1));
   const y=Math.max(-1,Math.min(1,(e.clientY-box.top)/box.height*2-1));
   cancelAnimationFrame(frame.current);frame.current=requestAnimationFrame(()=>render(x,y));
 }
 function reset(){cancelAnimationFrame(frame.current);render(0,0);}
 function key(e:KeyboardEvent<HTMLDivElement>){
   if(document.documentElement.hasAttribute("data-ltc-still")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const directions:Record<string,[number,number]>={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,-.22],ArrowDown:[0,.22]};const d=directions[e.key];if(!d)return;e.preventDefault();
   const limit=(v:number)=>Math.max(-1,Math.min(1,v));
   render(limit(last.current.x+d[0]),limit(last.current.y+d[1]));
 }
 return <div ref={root} className={s.scene} data-tile={tile} data-theme={theme} aria-hidden={tile?true:undefined} tabIndex={tile?undefined:0} aria-label={tile?undefined:title+" · carte à incliner avec les flèches"} onPointerMove={handleMove} onPointerLeave={reset} onBlur={reset} onKeyDown={tile?undefined:key}>
  <div className={s.object}>
   <div aria-hidden="true" className={s.depth}/><div aria-hidden="true" className={s.base}/>
   <div className={s.vortex}>{theme==="matrix"?<SignalMatrix/>:<Vortex/>}</div><div className={s.shine} aria-hidden="true"/>
   <div className={s.inscription}><span>{theme==="matrix"?"TALP / IO":<>SEA<span className={s.dim}>KLONE</span></>}</span><small>LTC / {serial}</small></div>
   <div className={s.name}>{cover&&!tile&&<Image src={cover} alt="" width={54} height={54}/>}<div><span>{theme==="matrix"?"CONSOLE / SIGNAL":tile?"CHAMBRE DE PRESSION":"ÉDITION / ARCHIVE"}</span><strong>{theme==="matrix"?"MATRIX":tile?"CYCLONE":title}</strong></div></div>
  </div>
 </div>;
}
