"use client";
import {usePlaybackMode} from "./playback-mode";
import s from "./playback-mode.module.css";

export default function PlaybackModeButtons({track,multiple}:{track:boolean;multiple:boolean}){
 const [repeat,setRepeat]=usePlaybackMode("repeat");
 const [shuffle,setShuffle]=usePlaybackMode("shuffle");
 return <div className={s.modes} role="group" aria-label="Mode de lecture">
  <button type="button" aria-label="Répéter ce titre" aria-pressed={repeat} disabled={!track} onClick={()=>setRepeat(!repeat)}><span aria-hidden="true">↻ 1</span> Répéter</button>
  <button type="button" aria-label="Lecture aléatoire" aria-pressed={shuffle} disabled={!multiple} onClick={()=>setShuffle(!shuffle)}><span aria-hidden="true">⤨</span> Aléatoire</button>
 </div>;
}
