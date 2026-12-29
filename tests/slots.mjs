import test from "node:test";
import assert from "node:assert/strict";
import {sessionStart as slot} from "../app/reserver/dates.ts";
import {validStudioHours,studioPrice} from "../app/data/studio.ts";
test("Heures entières, durée et prix",()=>{
  assert.equal(slot("hq","2026-12-19","14:52",2),undefined);
  assert.equal(slot("hq","2026-12-19","14:00",3).toISOString(),"2026-12-19T13:00:00.000Z");
  assert.ok(!validStudioHours(1)&&!validStudioHours(2.5)&&validStudioHours(2));
  assert.match(studioPrice(3),/^120/);
});
test("Résidence, limites incluses et nuits",()=>{
  for(let n=14;n<=18;n++){
    const d="2026-12-"+n;
    assert.ok(!slot("hq",d,"15:00",2)&&slot("madrid",d,"15:00",2));
  }
  assert.ok(!slot("madrid","2026-12-18","23:00",2));
  assert.ok(!slot("hq","2026-12-13","23:00",2));
  assert.ok(!slot("madrid","2026-12-19","14:00",2));
});
test("Heure inexistante ou ambiguë",()=>{
  for(const d of ["2027-03-28","2027-10-31"]) assert.ok(!slot("hq",d,"02:00",2));
});

import {intakePaused,studioDay,dayOpen} from "../app/reserver/dates.ts";
test("Studio intake follows Paris midnight, independently of requested day",()=>{
  assert.equal(intakePaused(studioDay(new Date("2027-03-08T22:59:59Z"))),true);
  assert.equal(intakePaused(studioDay(new Date("2027-03-08T23:00:00Z"))),false);
  assert.equal(intakePaused("2027-05-10"),false);
});
test("Studio break, May and overnight boundaries",()=>{
  for(const location of ["hq","madrid","other"]){
    for(const d of ["03-08",...Array.from({length:31},(_,i)=>"05-"+String(i+1).padStart(2,"0"))]){
      assert.equal(dayOpen(location,"2027-"+d),false);
      assert.equal(slot(location,"2027-"+d,"14:00",4),undefined);
    }
    for(const d of ["03-09","04-30","06-01"])assert.ok(slot(location,"2027-"+d,"14:00",4));
  }
  assert.ok(slot("hq","2027-04-30","22:00",2));
  assert.equal(slot("hq","2027-04-30","23:00",2),undefined);
});
