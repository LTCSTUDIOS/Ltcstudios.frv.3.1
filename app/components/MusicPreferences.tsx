"use client";

import {useSyncExternalStore} from "react";

export const musicProviders = {
  apple: "Apple Music",
  spotify: "Spotify",
  deezer: "Deezer",
  amazon: "Amazon Music",
  youtubeMusic: "YouTube Music",
  tidal: "TIDAL",
  soundcloud: "SoundCloud",
  platforms: "Toutes les plateformes"
} as const;
export type MusicProvider = keyof typeof musicProviders;
const storageKey = "ltc:music-preference:v1";
const eventName = "ltc:music-preference";
let temporaryPreference: MusicProvider | null = null;

function isProvider(value: unknown): value is MusicProvider {
  return typeof value === "string" && Object.hasOwn(musicProviders, value);
}
export function readMusicPreference(): MusicProvider | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(storageKey);
    temporaryPreference = isProvider(value) ? value : null;
  } catch { /* The preference remains available for this page session. */ }
  return temporaryPreference;
}
export function setMusicPreference(value: MusicProvider | null) {
  if (value !== null && !isProvider(value)) return;
  temporaryPreference = value;
  try {
    if (value === null) window.localStorage.removeItem(storageKey);
    else window.localStorage.setItem(storageKey, value);
  } catch { /* No private account data is stored. */ }
  window.dispatchEvent(new Event(eventName));
}
function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}
export function useMusicPreference() {
  return useSyncExternalStore(subscribe, readMusicPreference, () => null);
}

export default function MusicPreferences() {
  const preferred = useMusicPreference();
  return <section aria-labelledby="music-preferences-heading" className="content-section content-section--ink" style={{paddingBlock:"clamp(1.5rem,4vw,3rem)"}}>
    <p className="eyebrow">POCKET / PRÉFÉRENCES</p>
    <h2 id="music-preferences-heading">Ma musique.</h2>
    <div style={{maxWidth:"38rem",display:"grid",gap:".9rem"}}>
      <label htmlFor="ltc-preferred-provider">Ma plateforme d’écoute</label>
      <select id="ltc-preferred-provider" value={preferred??""} onChange={e=>setMusicPreference(isProvider(e.target.value)?e.target.value:null)} style={{width:"100%",font:"inherit",background:"#10151d",color:"#f1f3f5",border:"1px solid #8295ae88",padding:".8rem",borderRadius:6}}>
        <option value="">Automatique · selon le titre</option>
        {Object.entries(musicProviders).map(([id,name])=><option key={id} value={id}>{name}</option>)}
      </select>
      <p role="status" style={{margin:0}}>{preferred?`Préférence : ${musicProviders[preferred]}`:"Aucune plateforme imposée."}</p>
      <small>Ce choix s’applique aux lecteurs compatibles sur ce navigateur. Si la sortie n’est pas disponible sur votre plateforme, une autre source est proposée. La mémorisation dépend des réglages de votre navigateur.</small>
      <button type="button" className="clip-inline" onClick={()=>setMusicPreference(null)} disabled={!preferred}>Réinitialiser mon choix</button>
      <div style={{borderTop:"1px solid #8295ae55",paddingTop:".8rem"}}>
        <p className="eyebrow">CONNEXION DES SERVICES</p>
        <p>La connexion d’un compte musical et la synchronisation entre appareils ne sont pas encore disponibles. Vous pouvez déjà choisir votre service sans partager vos identifiants.</p>
      </div>
    </div>
  </section>;
}
