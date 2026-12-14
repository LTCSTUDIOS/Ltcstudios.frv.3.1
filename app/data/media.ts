// Only add media cleared for public streaming. Do not put private masters here.
export type RadioUniverse = "ltc" | "seaklone" | "skylen" | "wolfibeat" | "studio" | "rdlo";
export type RadioTrack = { id: string; artist: string; title: string; src: string; cover?: string; universes: RadioUniverse[] };
export const radioTracks: RadioTrack[] = [];
// Set after Skylen approves and delivers the web-encoded clip.
export const skylenClip: { src: string; poster?: string; title: string; captions?: string } | null = null;
export function getRadioTracks(universe: RadioUniverse): RadioTrack[] {
  return universe === "ltc" ? radioTracks : radioTracks.filter(track => track.universes.includes(universe));
}

export const radioNames:Record<RadioUniverse,string>={ltc:"LTC RADIO",skylen:"SKY RADIO",seaklone:"CYCLONE RADIO",wolfibeat:"WOLF RADIO",studio:"STUDIO RADIO",rdlo:"RDLO RADIO"};

export const radioRoutes:Record<RadioUniverse,string>={ltc:"/radio",skylen:"/artistes/skylen/radio",seaklone:"/artistes/seaklone/radio",wolfibeat:"/beatmakers/wolfibeat/radio",studio:"/ingenieurs-son/tom-a-la-prod/radio",rdlo:"/artistes/rdlo/radio"};
export type SkyDVD={id:string;title:string;src:string;poster?:string;captions?:string};
// Add only videos approved for public playback. The featured clip is included automatically.
export const skylenDVDs:SkyDVD[]=[];
export function getSkyDVDs():SkyDVD[]{const featured=skylenClip;return featured?[{id:"featured",...featured},...skylenDVDs.filter(d=>d.src!==featured.src)]:skylenDVDs;}
