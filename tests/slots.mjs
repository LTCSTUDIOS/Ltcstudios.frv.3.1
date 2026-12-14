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
