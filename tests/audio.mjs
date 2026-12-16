import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {existsSync,readFileSync} from "node:fs";
import {ordered,rotationLength,successor} from "../app/data/rotation.ts";
import {laboratory,trials} from "../app/data/media-bank.ts";

const catalogue=JSON.parse(readFileSync("app/data/radio.json","utf8"));
test("TOI is the authorized original MP3 and is absent from both queues",()=>{
  const data=readFileSync("public/media/studio/studies/seaklone-toi-map-v2.mp3");
  assert.equal(createHash("sha256").update(data).digest("hex"),"e80c18c0ef211924856d63fbe32699cf6df9cd981fb28f2c72249c06277acec7");
  assert.ok(!catalogue.some(t=>/\btoi\b/i.test(t.title+t.src)));
  assert.ok(!laboratory(trials).some(t=>/\btoi\b/i.test(t.title)));
});
test("Short rotations retain the entire catalogue and MY RADIO order",()=>{
  for(const name of ["ltc","seaklone","skylen","studio","wolfibeat","rdlo"]){
    const original=catalogue.filter(t=>name==="ltc"||t.universes.includes(name));
    const list=ordered(original);
    assert.deepEqual(new Set(list),new Set(original));
    const count=rotationLength(name,list);
    assert.ok(count>0 && count<=5);
    assert.ok(!list.slice(0,count).some(t=>t.releaseStatus==="unreleased"));
    assert.equal(successor(name,list,count-1),0);
    assert.equal(successor(name,list,list.length-1),0);
  }
  for(const id of ["crimes","sabes","walkin-in-the-valley"]){
    assert.ok(!catalogue.some(t=>t.id===id));
    assert.ok(!existsSync("public/media/radio/"+id+".mp3"));
  }
  assert.equal(rotationLength("favorites",catalogue),catalogue.length);
});
test("LAB requires an authorized public trial, never just an unreleased tag",()=>{
  const trial={id:"test",approval:"authorized",access:"public",submittedByArtist:true,
    edition:{title:"Test",artistId:"demo",version:"V1",kind:"audio",distribution:"public",
      rights:{audio:true,streaming:true,publicRepository:true}}};
  assert.deepEqual(laboratory([{...trial,approval:"pending",releaseStatus:"unreleased"},{...trial,approval:"withdrawn"}]),[]);
  assert.equal(laboratory([trial])[0].src,"/media/laboratory/test.mp3");
  assert.deepEqual(laboratory([{...trial,id:"../test"}]),[]);
});
