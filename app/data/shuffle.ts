export type ShuffleRun = { key:string; history:string[]; cursor:number; remaining:string[] };

function randomize(list:readonly string[],random:()=>number){
 const values=[...list];
 for(let i=values.length-1;i>0;i--){
  const j=Math.min(i,Math.floor(random()*(i+1)));
  [values[i],values[j]]=[values[j],values[i]];
 }
 return values;
}

// Full eligible station catalogue, not unrelated stations; no duplicates in a cycle.
export function shuffleStep(previous:ShuffleRun|null,station:string,ids:readonly string[],active:string,offset:number,random=Math.random){
 const key=JSON.stringify([station,ids]);
 let state=previous;
 if(!state||state.key!==key||state.history[state.cursor]!==active){
  state={key,history:[active],cursor:0,remaining:randomize(ids.filter(id=>id!==active),random)};
 }
 if(ids.length<2)return {id:active,state};
 const {history,cursor,remaining}=state;
 if(offset<0){
  const at=Math.max(0,cursor-1);
  return {id:history[at],state:{...state,cursor:at}};
 }
 if(cursor<history.length-1)return {id:history[cursor+1],state:{...state,cursor:cursor+1}};
 const [id,...rest]=remaining.length?remaining:randomize(ids.filter(value=>value!==active),random);
 const past=[...history,id].slice(-256);
 return {id,state:{key,history:past,cursor:past.length-1,remaining:rest}};
}
