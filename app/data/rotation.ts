type Entry = {id:string; releaseStatus?:string};
export type Status = "PUBLIC"|"PORTFOLIO"|"LABORATORY"|"REVIEW"|"PRIVATE";
type Decision = {status:Status; weight:number; allowUnreleased?:boolean; stations?:readonly string[]};
export const policy = {hours:3, limit:5};

// The public register contains only already disclosed IDs. Never put private media here.
export const register:Record<string,Decision> = {
  ...Object.fromEntries([
    "watch","big-bo","no-way","timeless","ego-death","salomon-s-paradox","cheating","scandal"
  ].map(id=>[id,{status:"PUBLIC",weight:2}])),
  "tangos-de-un-duende-andante":{status:"PUBLIC",weight:1},
  // Copies déjà publiques de SeaKlone : réaffectation éditoriale, pas de nouveau média.
  ...Object.fromEntries([
    "on-the-road","mist4k3","afida","aleas","d00r","essencia","gtm",
    "jeu-lassant","l0g1qu3","my-truth","polies-moi","realidad","v1b3","dmb"
  ].map(id=>[id,{status:"LABORATORY",weight:1}])),
  // Version MAP V2 explicitement autorisée par le fondateur, exclusivement sur les deux antennes.
  "seaklone-toi-map-v2":{status:"PUBLIC",weight:2,allowUnreleased:true,stations:["seaklone","studio"]},
  "walkin-in-the-valley":{status:"REVIEW",weight:0},
  sabes:{status:"REVIEW",weight:0},
  crimes:{status:"PRIVATE",weight:0}
};
export function labArchive(t:Entry){ return register[t.id]?.status==="LABORATORY"; }
export function cleared(t:Entry){
  const decision=register[t.id];
  return decision?.status==="PUBLIC" && (t.releaseStatus!=="unreleased" || decision.allowUnreleased===true);
}
export function stationEligible(station:string,t:Entry){
  if(!cleared(t))return false;
  const stations=register[t.id].stations;
  return station==="favorites"||!stations||stations.includes(station);
}
export function ordered<T extends Entry>(catalogue:T[]){
  return catalogue.filter(cleared).sort((a,b)=>register[b.id].weight-register[a.id].weight);
}
export const windowAt=(ms:number,hours=policy.hours)=>Math.floor(ms/(hours*3600000));
export const nextAt=(slot:number,hours=policy.hours)=>(slot+1)*hours*3600000;

// FNV-1a followed by an avalanche. Weighted sampling without replacement.
function score(key:string,weight:number){
  let h=2166136261;
  for(let i=0;i<key.length;i++)h=Math.imul(h^key.charCodeAt(i),16777619);
  h=Math.imul(h^(h>>>16),0x85ebca6b);
  h=Math.imul(h^(h>>>13),0xc2b2ae35);
  const u=(((h^(h>>>16))>>>0)+1)/4294967297;
  return -Math.log(u)/weight;
}

// Return stable transport indices. Only the programme changes, never the source list.
export function programme(station:string,tracks:Entry[],slot:number,limit=policy.limit,
  weights:Record<string,number>={}){
  const indices=tracks.map((_,i)=>i);
  if(station==="favorites")return indices.filter(i=>stationEligible(station,tracks[i]));
  if(station==="laboratory")return indices; // already gated by laboratory()
  const weight=(i:number)=>weights[tracks[i].id]??register[tracks[i].id]?.weight;
  const pool=indices.filter(i=>stationEligible(station,tracks[i])&&Number.isFinite(weight(i))&&weight(i)>0);
  if(pool.length<2)return pool;
  const size=Math.min(limit,Math.max(1,Math.floor(pool.length/2)));
  function draw(from:number[],seed:number|string){
    return from.map(i=>({i,value:score([station,seed,tracks[i].id].join("|"),weight(i))}))
      .sort((a,b)=>a.value-b.value||a.i-b.i).map(row=>row.i);
  }
  // With limited material alternate disjoint banks, including across midnight.
  if(pool.length>1&&pool.length<3*size){
    const banks=draw(pool,"banks");
    return draw(banks.filter((_,i)=>i%2===(slot&1)),slot).slice(0,size);
  }
  // Odd windows exclude BOTH neighbouring even draws. No history or recursion.
  const even=(n:number)=>draw(pool,n).slice(0,size);
  if(!(slot&1))return even(slot);
  const avoid=new Set([...even(slot-1),...even(slot+1)]);
  return draw(pool.filter(i=>!avoid.has(i)),slot).slice(0,size);
}

export function successor(station:string,tracks:Entry[],index:number,offset=1,slot=windowAt(Date.now())){
  const list=programme(station,tracks,slot);
  const pos=list.indexOf(index);
  if(!list.length)return -1;
  if(pos<0)return offset<0?list[list.length-1]:list[0];
  return list[(pos+offset+list.length)%list.length];
}
