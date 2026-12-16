// Priority is editorial. A release label never grants new streaming rights.
const selection = [
  "on-the-road", "watch", "big-bo", "crimes", "no-way",
  "timeless", "mist4k3", "ego-death", "salomon-s-paradox", "cheating", "scandal"
];
type Entry={id:string;releaseStatus?:string};
export function inRotation(track:Entry){
  return selection.includes(track.id) && track.releaseStatus!=="unreleased";
}
export function ordered<T extends Entry>(catalogue:T[]){
  const rank=(track:T)=>inRotation(track)?selection.indexOf(track.id):selection.length;
  return [...catalogue].sort((a,b)=>rank(a)-rank(b));
}
export function rotationLength(station:string,tracks:Entry[]){
  if(station==="favorites" || station==="laboratory") return tracks.length;
  return Math.min(5,tracks.filter(inRotation).length);
}
export function successor(station:string,tracks:Entry[],index:number){
  const count=rotationLength(station,tracks);
  return count===0 ? -1 : index+1<count ? index+1 : 0;
}
