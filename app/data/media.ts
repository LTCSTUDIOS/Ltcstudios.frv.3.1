import {laboratory} from "./media-bank";
import {labArchive,ordered,stationEligible} from "./rotation";
// Only add media cleared for public streaming. Do not put private masters here.
export type RadioUniverse = "ltc" | "seaklone" | "skylen" | "wolfibeat" | "studio" | "rdlo";
export type RadioStation = RadioUniverse | "favorites" | "laboratory";
export type TrackCredit={role:"performance"|"writing"|"composition"|"production"|"recording"|"mix"|"mastering"|"artwork"|"direction";name:string};
export type ReleaseStatus = "released" | "unreleased" | "unknown";
export const releaseStatusLabel = (status?: ReleaseStatus) => status === "released" ? "RELEASED" : "UNRELEASED";
export type WolfBank = "instrumental" | "placement";
export type RadioTrack = { bpm?:number; musicalKey?:string; wolfBank?: WolfBank; organization?: string; releaseStatus?: ReleaseStatus; id: string; artist: string; title: string; src: string; cover?: string; credits?: TrackCredit[]; universes: RadioUniverse[] };
import tracks from "./radio.json";
const catalogue = tracks as RadioTrack[];
export const radioTracks = ordered(catalogue);
export type SkyDVD={id:string;title:string;cover?:string} & ({kind:"youtube";videoId:string}|{kind:"local";src:string;poster?:string;captions?:string});
export const skylenClip:SkyDVD={id:"whatuwant",cover:"/api/artwork/2q8qWMEEHGYTxLoUm1fgrf",kind:"youtube",videoId:"kHncwO2sr4M",title:"SKYLEN. — WHATUWANT? (lyric visualizer)"};
export function getRadioTracks(universe: RadioStation, favorites: readonly string[] = []): RadioTrack[] {
  if(universe==="laboratory")return [...catalogue.filter(labArchive),...laboratory()];
  return universe === "favorites" ? favorites.flatMap(id=>radioTracks.filter(t=>t.id===id)) : radioTracks.filter(track => stationEligible(universe,track) && (universe === "ltc" || track.universes.includes(universe)));
}

export const radioNames:Record<RadioStation,string>={laboratory:"LABORATORY",favorites:"MY RADIO",ltc:"LTC RADIO",skylen:"SKY RADIO",seaklone:"CYCLONE RADIO",wolfibeat:"WOLF RADIO",studio:"TALP RADIO",rdlo:"RDLO RADIO"};

export const radioRoutes:Record<RadioStation,string>={laboratory:"/radio/laboratory",favorites:"/radio",ltc:"/radio",skylen:"/artistes/skylen/radio",seaklone:"/artistes/seaklone/radio",wolfibeat:"/beatmakers/wolfibeat/radio",studio:"/ingenieurs-son/tom-a-la-prod/radio",rdlo:"/artistes/rdlo/radio"};
export const skylenDVDs:SkyDVD[]=[];
export function getSkyDVDs(){return [skylenClip,...skylenDVDs.filter(d=>d.id!==skylenClip.id)]}
