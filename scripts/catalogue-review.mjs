// Read-only review of the radio manifest. No discovery, uploads or tag inference.
import { readFileSync, realpathSync } from "node:fs";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { register, stationEligible, labArchive } from "../app/data/rotation.ts";

export function measurement(log) {
  let peak = -Infinity, at;
  for (const [, time, channels] of log.matchAll(/t:\s*([\d.]+).*?FTPK:\s*([-\d. inf]+) dBFS/g)) {
    const value = Math.max(...channels.trim().split(/\s+/).map(v => v === "-inf" ? -Infinity : Number(v)));
    if (value > peak) {
      peak = value;
      at = Math.max(0, Math.round(Number(time) * 10) - 1) / 10;
    }
  }
  const total = Number(log.match(/True peak:\s*Peak:\s*([-\d.]+) dBFS/)?.[1]);
  if (!Number.isFinite(total) || !Number.isFinite(peak)) throw Error("Mesure EBU R128 incomplète");
  return { truePeakDbTP: total, peakWindowSeconds: total === peak ? at : null };
}

export function review(track, sha256) {
  const { id, title, artist, releaseStatus = "unknown" } = track;
  const stations = ["ltc", ...new Set(track.universes.filter(u => u !== "ltc"))]
    .filter(s => stationEligible(s, track));
  if (labArchive(track)) stations.push("laboratory");
  const version = id === "seaklone-toi-map-v2" &&
    sha256 === "e80c18c0ef211924856d63fbe32699cf6df9cd981fb28f2c72249c06277acec7"
    ? "MAP V2" : null;
  return { id, title, artist, sha256, version, releaseStatus, stations,
    distribution: register[id]?.status ?? "UNLISTED", rightsEvidence: "external-review" };
}

function inspect(track, measure) {
  if (!/^\/media\/(?:radio|studio\/studies)\/[a-z0-9-]+\.mp3$/.test(track.src))
    throw Error("Source non prise en charge : " + track.id);
  const file = realpathSync("public" + track.src);
  if (!file.startsWith(resolve("public/media") + sep)) throw Error("Source hors catalogue");
  const bytes = readFileSync(file);
  const row = review(track, createHash("sha256").update(bytes).digest("hex"));
  if (!measure) return row;
  const result = spawnSync("ffmpeg", ["-nostdin", "-hide_banner", "-xerror", "-f", "mp3",
    "-i", "pipe:0", "-af", "ebur128=peak=true", "-f", "null", "-"],
    { input: bytes, encoding: "utf8", maxBuffer: 8 * 1024 * 1024, windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error("Décodage impossible : " + track.id);
  return { ...row, ...measurement(result.stderr) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tracks = JSON.parse(readFileSync("app/data/radio.json", "utf8"));
  if (new Set(tracks.map(t => t.id)).size !== tracks.length) throw Error("Identifiant en double");
  console.log(JSON.stringify(tracks.map(t => inspect(t, process.argv.includes("--measure"))), null, 2));
}
