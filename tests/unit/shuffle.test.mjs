import test from "node:test";
import assert from "node:assert/strict";
import {shuffleStep} from "../../app/data/shuffle.ts";
const ids=["a","b","c","d","e"], random=()=>.41;
test("one shuffle cycle is unique, stays in the catalogue and avoids adjacent repeats",()=>{
 let active=ids[0],state=null,seen=new Set([active]);
 for(let i=0;i<ids.length-1;i++){
  const result=shuffleStep(state,"station",ids,active,1,random);
  assert.ok(ids.includes(result.id));assert.ok(!seen.has(result.id));
  active=result.id;state=result.state;seen.add(active);
 }
 const result=shuffleStep(state,"station",ids,active,1,random);assert.notEqual(result.id,active);
});
test("previous respects listening history and next retraces it",()=>{
 const b=shuffleStep(null,"station",ids,"a",1,random);
 const c=shuffleStep(b.state,"station",ids,b.id,1,random);
 const prev=shuffleStep(c.state,"station",ids,c.id,-1,random);
 assert.equal(prev.id,b.id);assert.equal(shuffleStep(prev.state,"station",ids,prev.id,1,random).id,c.id);
});
test("switching station, catalogue or choosing a title resets the shuffle history",()=>{
 const b=shuffleStep(null,"station",ids,"a",1,random);
 const other=shuffleStep(b.state,"another",["z","y"],"z",1,random);
 assert.equal(other.id,"y");
 assert.equal(shuffleStep(b.state,"station",["a"],"a",1,random).id,"a");
 assert.deepEqual(shuffleStep(b.state,"station",ids,"e",-1,random).state.history,["e"]);
});
