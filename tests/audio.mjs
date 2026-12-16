import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {existsSync,readFileSync} from "node:fs";
import {ordered,programme,successor,windowAt,nextAt,register,stationEligible,labArchive} from "../app/data/rotation.ts";
import {laboratory,trials} from "../app/data/media-bank.ts";

const catalogue=JSON.parse(readFileSync("app/data/radio.json","utf8"));
test("TOI uses the authorized original MP3 on CYCLONE and TALP only",()=>{
  const data=readFileSync("public/media/studio/studies/seaklone-toi-map-v2.mp3");
  assert.equal(createHash("sha256").update(data).digest("hex"),"e80c18c0ef211924856d63fbe32699cf6df9cd981fb28f2c72249c06277acec7");
  const toi=catalogue.find(t=>t.id==="seaklone-toi-map-v2");
  assert.ok(toi);
  assert.equal(toi.src,"/media/studio/studies/seaklone-toi-map-v2.mp3");
  assert.equal(toi.releaseStatus,"unreleased");
  assert.deepEqual(toi.universes,["seaklone","studio"]);
  for(const name of ["seaklone","studio","favorites"]) assert.ok(stationEligible(name,toi));
  for(const name of ["ltc","skylen","wolfibeat","rdlo"]) assert.ok(!stationEligible(name,toi));
  for(const name of ["seaklone","studio"]){
    assert.ok(Array.from({length:250},(_,slot)=>programme(name,catalogue,slot)).some(q=>q.some(i=>catalogue[i].id===toi.id)));
  }
  assert.ok(!laboratory(trials).some(t=>/\btoi\b/i.test(t.title)));
});
test("Short rotations retain the entire catalogue and MY RADIO order",()=>{
  for(const name of ["ltc","seaklone","skylen","studio","wolfibeat","rdlo"]){
    const original=catalogue.filter(t=>stationEligible(name,t)&&(name==="ltc"||t.universes.includes(name)));
    const list=ordered(original);
    assert.deepEqual(new Set(list),new Set(original));
    for(let slot=169000;slot<169250;slot++){
      const now=programme(name,list,slot);
      const next=programme(name,list,slot+1);
      assert.ok(now.length>0&&now.length<=5);
      assert.deepEqual(now,programme(name,list,slot));
      if(list.length>1) assert.equal(new Set([...now,...next]).size,now.length+next.length);
      assert.equal(successor(name,list,now.at(-1),1,slot),now[0]);
      assert.equal(successor(name,list,now[0],-1,slot),now.at(-1));
      assert.equal(successor(name,list,now[0],1,slot+1),next[0]);
    }
  }
  for(const id of ["crimes","sabes","walkin-in-the-valley"]){
    assert.ok(!catalogue.some(t=>t.id===id));
    assert.ok(!existsSync("public/media/radio/"+id+".mp3"));
  }
  assert.deepEqual(programme("favorites",catalogue,8),catalogue.flatMap((t,i)=>labArchive(t)?[]:[i]));
});
test("UTC boundaries, rights, weights and isolated station seeds",()=>{
  const edge=Date.parse("2026-12-15T00:00:00Z");
  assert.equal(nextAt(windowAt(edge-1)),edge);
  assert.equal(windowAt(edge+10800000),windowAt(edge)+1);
  const denied=["unknown","crimes","sabes","walkin-in-the-valley"].map(id=>({id}));
  denied.push({id:"watch",releaseStatus:"unreleased"});
  for(const station of ["ltc","favorites"]) assert.deepEqual(programme(station,denied,42),[]);
  assert.notDeepEqual(programme("ltc",catalogue,5),programme("studio",catalogue,5));
  const hits=w=>Array.from({length:500},(_,slot)=>programme("ltc",catalogue,slot,5,{watch:w})).filter(q=>q.some(i=>catalogue[i].id==="watch")).length;
  assert.equal(hits(0),0);
  assert.ok(hits(8)>hits(1));
  assert.ok(catalogue.every(t=>(register[t.id].status==="PUBLIC"||labArchive(t))&&existsSync("public"+t.src)));
});
test("LAB requires an authorized public trial, never just an unreleased tag",()=>{
  const trial={id:"test",approval:"authorized",access:"public",submittedByArtist:true,
    edition:{title:"Test",artistId:"demo",version:"V1",kind:"audio",distribution:"public",
      rights:{audio:true,streaming:true,publicRepository:true}}};
  assert.deepEqual(laboratory([{...trial,approval:"pending",releaseStatus:"unreleased"},{...trial,approval:"withdrawn"}]),[]);
  assert.equal(laboratory([trial])[0].src,"/media/laboratory/test.mp3");
  assert.deepEqual(laboratory([{...trial,id:"../test"}]),[]);
});

test("SeaKlone archives move to LAB; existing Skylen rotation stays intact",()=>{
  const moved=catalogue.filter(labArchive);
  assert.equal(moved.length,14);
  assert.ok(moved.every(t=>t.universes.includes("seaklone")&&!t.universes.includes("skylen")));
  for(const name of ["ltc","seaklone","studio","skylen","wolfibeat","rdlo","favorites"]){
    assert.ok(moved.every(t=>!stationEligible(name,t)));
  }
  assert.equal(programme("laboratory",moved,42).length,14);
  const sky=catalogue.filter(t=>t.universes.includes("skylen")).map(t=>t.id);
  assert.deepEqual(sky,["no-way","big-bo","timeless","ego-death","salomon-s-paradox","tangos-de-un-duende-andante"]);
  assert.ok(catalogue.filter(t=>sky.includes(t.id)).every(t=>stationEligible("skylen",t)));
  for(const id of ["crimes","sabes","walkin-in-the-valley","seaklone-toi-map-v2"]) assert.ok(!moved.some(t=>t.id===id));
});
