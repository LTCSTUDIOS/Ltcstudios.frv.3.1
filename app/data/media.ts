// Only add media cleared for public streaming. Do not put private masters here.
export type RadioUniverse = "ltc" | "seaklone" | "skylen" | "wolfibeat" | "studio";
export type RadioTrack = { id: string; artist: string; title: string; src: string; universes: RadioUniverse[] };
export const radioTracks: RadioTrack[] = [];
// Set after Skylen approves and delivers the web-encoded clip.
export const skylenClip: { src: string; poster?: string; title: string; captions?: string } | null = null;
export function getRadioTracks(universe: RadioUniverse): RadioTrack[] {
  return universe === "ltc" ? radioTracks : radioTracks.filter(track => track.universes.includes(universe));
}
