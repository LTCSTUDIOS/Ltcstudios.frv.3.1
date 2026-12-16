// Public metadata contract. Signed approvals, private files and member records never belong here.
export type Edition={
 id:string; artistId:string; title:string;
 kind:"photo"|"cover"|"clip"|"visualizer"|"audio"|"digital";
 version:string; contributors:{artistId:string;role:string}[];
 rights:{audio:boolean;visual:boolean;publicRepository:boolean;streaming:boolean;expires?:string};
 distribution:"withheld"|"members"|"public";
 commerce?:{currency:string;tiers:Partial<Record<"freeChoice"|"solidarity"|"standard"|"support",number>>};
};
export type Trial={
 id:string;edition:Edition;label:"Démo"|"Version alternative"|"Expérimentation";
 submittedByArtist:boolean;approval:"pending"|"authorized"|"withdrawn";
 access:"public"|"members";feedbackEnabled:boolean;
};
export type Reception={trialId:string;starts:number;completed:number;replays:number;favorites:number;feedback:Record<"production"|"interpretation"|"writing",number>};
// No import from the studio, file paths, member payloads or automatic release.
export const trials:readonly Trial[]=[];
export function eligible(t:Trial,now=Date.now()){
 const {rights,distribution,kind}=t.edition;
 return t.submittedByArtist===true&&t.approval==="authorized"&&t.access==="public"&&
 distribution==="public"&&kind==="audio"&&rights.publicRepository===true&&rights.audio===true&&rights.streaming===true&&
 (rights.expires===undefined||Date.parse(rights.expires)>now);
}
export function reception(trial:Trial,totals?:Reception){
 if(!eligible(trial)||!totals||totals.trialId!==trial.id)return null;
 const {starts,completed,replays,favorites,feedback}=totals;
 if(completed>starts||replays>starts||[starts,completed,replays,favorites,...Object.values(feedback)].some(n=>!Number.isSafeInteger(n)||n<0))return null;
 return {id:trial.id,starts,completion:starts?completed/starts:null,replays,favorites,feedback:trial.feedbackEnabled?feedback:null};
}

// LAB has its own files and approvals. An entry in radio.json never opts an artist in.
export function laboratory(entries:readonly Trial[]=trials,now=Date.now()){
 return entries.filter(t=>eligible(t,now)&&/^[a-z0-9-]+$/.test(t.id)).map(t=>({
   id:"lab-"+t.id, title:t.edition.title+" · "+t.edition.version,
   artist:t.edition.artistId, src:"/media/laboratory/"+t.id+".mp3",
   universes:[], releaseStatus:"unreleased" as const,
 }));
}
