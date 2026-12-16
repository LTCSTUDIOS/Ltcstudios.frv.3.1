import {test} from "node:test";
import assert from "node:assert/strict";
import {rotateFounderKey,resolveMember} from "../../app/espace/member-model.ts";
const founder={id:"tom-founder",role:"Professionnel",dashboard:"tom",digest:"a".repeat(64)};
const artist={id:"artist",role:"Artiste",dashboard:"sky",digest:"b".repeat(64)};
const next="c".repeat(64);
test("Rotate exactly one existing credential and reject the previous session",()=>{
  const list=[founder,artist];
  assert.equal(rotateFounderKey(list,undefined),list);
  const updated=rotateFounderKey(list,next);
  assert.deepEqual(updated,[{...founder,digest:next},artist]);
  assert.equal(resolveMember(updated,founder),undefined);
  assert.equal(resolveMember(updated,{...founder,digest:next}),updated[0]);
  assert.equal(resolveMember(updated,artist),artist);
});
test("Rotation never creates or promotes an account",()=>{
  assert.deepEqual(rotateFounderKey([],next),[]);
  for(const patch of [{id:"other"},{dashboard:undefined},{role:"Client"}]){
    const existing=[{...founder,...patch},artist];
    assert.deepEqual(rotateFounderKey(existing,next),existing);
  }
  for(const bad of ["","bad",artist.digest]){
    assert.deepEqual(rotateFounderKey([founder,artist],bad),[artist]);
  }
});
