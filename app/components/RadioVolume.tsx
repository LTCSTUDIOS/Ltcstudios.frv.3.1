"use client";
import {useLanguage} from "../i18n/Language";
import {useRef, useSyncExternalStore, type PointerEvent} from "react";
import s from "./radio-volume.module.css";

const player = () => document.querySelector<HTMLAudioElement>("#ltc-radio-player audio");
const hardwareOnly = new WeakSet<HTMLAudioElement>();
const events = ["volumechange", "loadstart", "emptied", "ltc:volume"];

function subscribe(update: () => void) {
  events.forEach(name => document.addEventListener(name, update, true));
  return () => events.forEach(name => document.removeEventListener(name, update, true));
}

function read() {
  const audio = player();
  if (!audio) return null;
  if (hardwareOnly.has(audio)) return "hardware";
  return audio.muted ? 0 : Math.round(audio.volume * 100);
}

function change(value: number) {
  const audio = player();
  if (!audio) return;
  try {
    audio.volume = value / 100;
    if (Math.round(audio.volume * 100) !== value) hardwareOnly.add(audio);
    else audio.muted = value === 0;
  } catch {
    hardwareOnly.add(audio);
  }
  // Native volumechange is asynchronous. Read back before the next keypress.
  document.dispatchEvent(new Event("ltc:volume"));
}

export default function RadioVolume({label="Volume POCKET", disabled=false}: {label?:string; disabled?:boolean}) {
 const {t}=useLanguage();

  const value = useSyncExternalStore(subscribe, read, () => null);
  const track = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const gesture = useRef<{
    id: number; x: number; y: number; start: number; dial: boolean;
    axis?: "horizontal" | "vertical";
  } | null>(null);

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (e.target === input.current || !e.isPrimary || e.button !== 0 || value === null || value === "hardware" || disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const dial = e.currentTarget.firstElementChild?.getBoundingClientRect();
    gesture.current = {id:e.pointerId, x:e.clientX, y:e.clientY, start:value,
      dial:!!dial && e.clientX <= dial.right && e.clientY <= dial.bottom};
  }

  function adjust(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId || !track.current) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 7) {
      g.axis = Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
    }
    // Defer taps until release. A native vertical scroll cancels the pointer.
    if (g.axis === "vertical" || (!g.axis && e.type !== "pointerup")) return;
    const rail = track.current.getBoundingClientRect();
    const next = g.dial ? g.start + dx : 100 * (e.clientX - rail.left) / rail.width;
    input.current?.focus({preventScroll:true});
    change(Math.round(Math.min(100, Math.max(0, next))));
  }

  if (value === "hardware") return <div role="status" className={s.hint}>{t("Volume · utilisez les boutons de votre appareil.")}</div>;
  const percent = value ?? 0;
  return <div className={s.volume} onPointerDown={begin} onPointerMove={adjust}
      onPointerUp={adjust} onLostPointerCapture={()=>{gesture.current=null}}>
    <span className={s.dial} aria-hidden="true">
      <i style={{transform:"rotate(" + (percent * 2.7 - 135) + "deg)"}}/>
    </span>
    <span className={s.rail} aria-hidden="true">
      <span>VOL <b>{value === null ? "—" : percent + " %"}</b></span>
      <span ref={track} className={s.track}><i style={{width:percent+"%"}}/></span>
    </span>
    <input ref={input} type="range" aria-label={t(label)} min={0} max={100} step={1}
      value={percent} aria-valuetext={percent+" %"} disabled={disabled || value===null}
      onChange={event=>change(event.currentTarget.valueAsNumber)}/>
  </div>;
}
