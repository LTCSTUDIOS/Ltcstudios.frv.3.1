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
