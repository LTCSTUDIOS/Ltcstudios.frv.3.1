import assert from "node:assert/strict";
import test from "node:test";
import { releaseStatusLabel } from "../../app/data/release-status.ts";

test("les deux statuts de sortie explicites sont conservés", () => {
  assert.equal(releaseStatusLabel("released"), "RELEASED");
  assert.equal(releaseStatusLabel("unreleased"), "UNRELEASED");
});

test("une fiche sans statut vérifié ne devient pas un inédit", () => {
  assert.equal(releaseStatusLabel(), "Non renseigné");
  assert.equal(releaseStatusLabel("unknown"), "Non renseigné");
  assert.equal(releaseStatusLabel("PUBLIC"), "Non renseigné");
});
