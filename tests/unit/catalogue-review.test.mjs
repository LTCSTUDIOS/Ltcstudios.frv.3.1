import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { review, measurement } from "../../scripts/catalogue-review.mjs";

const tracks = JSON.parse(readFileSync("app/data/radio.json", "utf8"));

test("MAP V2 exige la bonne empreinte et reste limitée aux deux antennes", () => {
  const track = tracks.find(t => t.id === "seaklone-toi-map-v2");
  const hash = createHash("sha256").update(readFileSync("public" + track.src)).digest("hex");
  const row = review(track, hash);
  assert.equal(row.version, "MAP V2");
  assert.equal(row.releaseStatus, "unreleased");
  assert.deepEqual(row.stations, ["seaklone", "studio"]);
  assert.equal(review(track, "autre").version, null);
});

test("une archive et une rotation ne prouvent ni sortie ni droits", () => {
  const lab = review(tracks.find(t => t.id === "on-the-road"), "abc");
  assert.deepEqual(lab.stations, ["laboratory"]);
  const row = review({id: "watch", universes: ["wolfibeat"], rights: { reference: "privé" }}, "xyz");
  assert.deepEqual(row.stations, ["ltc", "wolfibeat"]);
  assert.equal(row.releaseStatus, "unknown");
  assert.equal(row.rightsEvidence, "external-review");
  assert.equal(JSON.stringify(row).includes("privé"), false);
  assert.deepEqual(review({id: "sans-decision", universes: ["studio"]}, "xyz").stations, []);
});

test("pic du canal le plus fort, premier créneau de 100 ms et mesure manquante", () => {
  const log = "t: 0.09998 FTPK: -inf -2.0 dBFS\nt: 1.19998 FTPK: -0.5 2.7 dBFS\nt: 2.19998 FTPK: 2.7 0.5 dBFS\n";
  assert.deepEqual(measurement(log + "True peak:\n Peak: 2.7 dBFS"), {truePeakDbTP: 2.7, peakWindowSeconds: 1.1});
  assert.equal(measurement(log + "True peak:\n Peak: 2.8 dBFS").peakWindowSeconds, null);
  assert.throws(() => measurement(log), /incomplète/);
});
