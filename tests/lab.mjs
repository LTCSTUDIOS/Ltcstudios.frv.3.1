import test from "node:test";
import assert from "node:assert/strict";
import {trials,eligible,reception} from "../app/data/media-bank.ts";
const trial={id:"test",approval:"authorized",access:"public",submittedByArtist:true,feedbackEnabled:false,edition:{kind:"audio",distribution:"public",rights:{publicRepository:true,audio:true,streaming:true}}};
test("LAB vide, accord individuel, audience et retrait",()=>{
 assert.equal(trials.length,0);
 assert.equal(eligible(trial),true);
 for(const patch of [{approval:"withdrawn"},{submittedByArtist:false},{access:"members"},{approval:"pending"}])assert.equal(eligible({...trial,...patch}),false);
 for(const rights of [{audio:false},{publicRepository:false},{streaming:false},{expires:"2020-01-01"},{expires:"invalid"}])assert.equal(eligible({...trial,edition:{...trial.edition,rights:{...trial.edition.rights,...rights}}}),false);
});
test("Agrégats LAB indépendants, aucune statistique sans source",()=>{
 assert.equal(reception(trial),null);
 const totals={trialId:"test",starts:4,completed:3,replays:1,favorites:2,feedback:{production:1}};
 assert.equal(reception(trial,totals).completion,.75);
 assert.equal(reception(trial,totals).feedback,null);
 assert.equal(reception(trial,{...totals,completed:7}),null);
 assert.equal(reception(trial,{...totals,trialId:"other"}),null);
});
