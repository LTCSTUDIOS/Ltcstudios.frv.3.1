"use client";
import {useLanguage} from "../i18n/Language";
import {usePlaybackMode} from "./playback-mode";
import s from "./playback-mode.module.css";

export default function PlaybackModeButtons({track,multiple}:{track:boolean;multiple:boolean}){
 const {t,locale}=useLanguage();

 const [repeat,setRepeat]=usePlaybackMode("repeat");
 const [shuffle,setShuffle]=usePlaybackMode("shuffle");
 return <div lang={locale} className={s.modes} role="group" aria-label={t("Mode de lecture")}>
  <button type="button" aria-label={t("Répéter ce titre")} aria-pressed={repeat} disabled={!track} onClick={()=>setRepeat(!repeat)}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10V8a3 3 0 0 1 3-3h14m-3-3 3 3-3 3M21 14v2a3 3 0 0 1-3 3H4m3-3-3 3 3 3M10 10l2-1v6"/>
    </svg>{t("Répéter")} </button>
  <button type="button" aria-label={t("Lecture aléatoire")} aria-pressed={shuffle} disabled={!multiple} onClick={()=>setShuffle(!shuffle)}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3.5M14 9.5C16 7 17 6 19 6h2m-3-3 3 3-3 3"/>
    </svg>{t("Aléatoire")} </button>
 </div>;
}
