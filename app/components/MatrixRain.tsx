"use client";

import Link from "next/link";
import {useUniversePath as usePathname} from "./useUniversePath";
import { useEffect, useRef, useState } from "react";
import styles from "./matrix-rain.module.css";

export default function MatrixRain() {
  const pathname=usePathname();
  const booking=pathname?.endsWith("/reserver");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const node = canvas.current;
    const context = node?.getContext("2d");
    if (!node || !context || !enabled) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let lastScroll = window.scrollY;
    let delta = 0;
    let width = 0, height = 0, columns: number[] = [];
    const size = 17;
    const glyphs = "0100110101100110";
    function resize() {
      if (!node || !context) return;
      width = node.clientWidth;
      height = node.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      node.width = Math.round(width * ratio);
      node.height = Math.round(height * ratio);
      context.setTransform(ratio,0,0,ratio,0,0);
      columns = Array.from({length:Math.ceil(width / size)},() => Math.random()*height/size);
      context.clearRect(0,0,width,height);
    }
    function draw(time: number) {
      if (!node || !context) return;
      if (media.matches || document.hidden) { frame=0; return; }
      if (time-last >= 32 && Math.abs(delta) > .5) {
        last=time;
        context.globalCompositeOperation="destination-out";
        context.fillStyle="rgba(0,0,0,.24)";
        context.fillRect(0,0,width,height);
        context.globalCompositeOperation="source-over";
        context.font="15px monospace";
        columns.forEach((y,i)=>{
          // Leave the central reading area clear; stronger at the outer edges.
          const x=i*size;
          const edge=Math.abs(x-width/2)/(width/2 || 1);
          if(edge > .48) {
            context.fillStyle= i%7===0 ? "#aaffc8" : "#38e878";
            context.fillText(glyphs[Math.floor(Math.random()*glyphs.length)],x,y*size);
          }
          columns[i]=y+Math.sign(delta)*Math.min(3,Math.max(.5,Math.abs(delta)/18));
          if(y*size>height) columns[i]=0;
          if(y<0) columns[i]=height/size;
        });
        delta=0;
      }
      frame=Math.abs(delta)>.5 ? requestAnimationFrame(draw) : 0;
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame=0;
      context?.clearRect(0,0,width,height);
      delta=0;
      lastScroll=window.scrollY;
    }
    function onScroll(){
      const position=window.scrollY;
      delta+=position-lastScroll;
      lastScroll=position;
      if(!frame && !media.matches && !document.hidden) frame=requestAnimationFrame(draw);
    }
    resize(); sync();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",resize);
    media.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("resize",resize);
      window.removeEventListener("scroll",onScroll);
      media.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      context.clearRect(0,0,width,height);
    };
  },[enabled]);

  return <div className={styles.layer}>
    {enabled && <canvas ref={canvas} className={styles.rain} aria-hidden="true"/>}
    <div className={styles.dock}>
      {!booking&&<><Link className={styles.action} href="/ingenieurs-son/tom-a-la-prod/reserver#calendrier">Studio 2 h · 80 €</Link><Link className={styles.action} href="/ingenieurs-son/tom-a-la-prod/reserver#mixage">Mix · 100 €</Link></>}
    <button className={styles.toggle} type="button" aria-pressed={enabled} onClick={()=>setEnabled(v=>!v)}>
      {enabled ? "MATRIX / ON" : "MATRIX / OFF"}
    </button>
    </div>
  </div>;
}
