import test from "node:test";
import assert from "node:assert/strict";
import {parseInterest} from "../../app/launch/model.ts";

const allowed = new Set(["academy-guides", "ltc-news"]);
function make(email, news) {
  const d = new FormData();
  d.set("email", email);
  if (news != null) d.set("news", news);
  return d;
}

test("product interest normalizes an email, not consent", () => {
  assert.deepEqual(parseInterest("academy-guides", make("  FAN@Example.test "), allowed),
    {topic: "academy-guides", email: "fan@example.test", news: false});
});

test("consent is separate and explicit", () => {
  assert.equal(parseInterest("academy-guides", make("fan@example.test", "yes"), allowed).news, true);
  assert.equal(parseInterest("academy-guides", make("fan@example.test", "on"), allowed).news, false);
  assert.equal(parseInterest("ltc-news", make("fan@example.test", "yes"), allowed).news, false);
});

test("forged topics and malformed or oversized addresses fail", () => {
  assert.equal(parseInterest("forged", make("fan@example.test"), allowed), null);
  for (const address of ["", "not-mail", "a@b", "abc@example.test\nCc: a@b.test", "a".repeat(256)+"@example.test"]) {
    assert.equal(parseInterest("academy-guides", make(address), allowed), null);
  }
  assert.equal(parseInterest("academy-guides", new FormData(), allowed), null);
});

test("CSV escapes formulas, quotes and newlines", async () => {
  const {interestCsv} = await import("../../app/launch/model.ts");
  const csv = interestCsv([{topic:'  =10,"topic"\nnewline', email:"+fan@example.test", created_at:new Date(0)}]);
  assert.equal(csv, 'topic,email,created_at_utc\r\n"\'  =10,""topic"" newline","\'+fan@example.test","1970-01-01T00:00:00.000Z"\r\n');
});

test("export authorization requires the exact founder identity", async () => {
  const {isFounder} = await import("../../app/espace/member-model.ts");
  const founder = {id:"tom-founder", role:"Professionnel", dashboard:"tom"};
  assert.equal(isFounder(founder), true);
  assert.equal(isFounder(), false);
  assert.equal(isFounder({...founder, id:"not-tom"}), false);
  assert.equal(isFounder({...founder, role:"Artiste"}), false);
  assert.equal(isFounder({...founder, dashboard:undefined}), false);
});
