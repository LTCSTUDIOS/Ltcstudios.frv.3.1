import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

export type StudioSession = {
  id: string;
  startsAt: string;
  title: string;
  place: string;
  status: "requested" | "confirmed";
};

function isStudioSession(value: unknown): value is StudioSession {
  if (!value || typeof value !== "object") return false;
  const s = value as Record<string, unknown>;
  return ["id","title","place"].every(k => typeof s[k] === "string" && String(s[k]).trim().length>0 && String(s[k]).length<=200)
    && typeof s.startsAt === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/.test(s.startsAt) && Number.isFinite(Date.parse(s.startsAt))
    && (s.status === "requested" || s.status === "confirmed");
}

export type Member = {
  sessions?: StudioSession[];
  dashboard?: "tom" | "sky";
  updates?: Record<string,string>;
  id: string;
  digest: string;
  name: string;
  role: "Client" | "Artiste" | "Professionnel";
  project: string;
  note: string;
  listeningUrl?: string;
};

function isMember(value: unknown): value is Member {
  if (!value || typeof value !== "object") return false;
  const m = value as Record<string, unknown>;
  return (m.sessions===undefined || (Array.isArray(m.sessions) && m.sessions.every(isStudioSession) && new Set(m.sessions.map(s=>s.id)).size===m.sessions.length)) &&
    (m.dashboard===undefined || (m.dashboard==="tom" && m.role==="Professionnel") || (m.dashboard==="sky" && m.role==="Artiste")) &&
    (m.updates===undefined || (m.updates!==null && typeof m.updates==="object" && !Array.isArray(m.updates) && Object.values(m.updates).every(v=>typeof v==="string"))) &&
    typeof m.role==="string" && ["id", "name", "project", "note"].every(k => typeof m[k] === "string" && m[k]) &&
    ["Client", "Artiste", "Professionnel"].includes(String(m.role)) &&
    typeof m.digest === "string" && /^[a-f0-9]{64}$/.test(m.digest);
}

export function members(): Member[] {
  try {
    const list: unknown = JSON.parse(process.env.LTC_MEMBERS ?? "[]");
    if (!Array.isArray(list) || !list.every(isMember) ||
      ["tom","sky"].some(view=>list.filter(m=>m.dashboard===view).length>1) ||
      new Set(list.map(m => m.id)).size !== list.length ||
      new Set(list.map(m => m.digest)).size !== list.length) return [];
    return list;
  } catch { return []; }
}

export function available() {
  return (process.env.LTC_SESSION_KEY?.length ?? 0) >= 32 && members().length > 0;
}

export function identify(token: string) {
  if (!/^[\w-]{43}$/.test(token)) return;
  const hash = createHash("sha256").update(token).digest();
  return members().find(member => timingSafeEqual(hash, Buffer.from(member.digest, "hex")));
}

export async function session() {
  return getIronSession<{ id?: string; digest?: string; dashboard?: Member["dashboard"]; role?: Member["role"] }>(await cookies(), {
    password: process.env.LTC_SESSION_KEY!,
    cookieName: "ltc_portal",
    ttl: 4 * 60 * 60,
    cookieOptions: { secure: process.env.NODE_ENV === "production", httpOnly: true, sameSite: "lax", path: "/espace" },
  });
}

export async function currentMember() {
  if (!available()) return;
  const saved = await session();
  return members().find(m => m.id === saved.id && m.role===saved.role && m.dashboard === saved.dashboard && m.digest === saved.digest);
}

export function listeningLink(raw?: string) {
  try {
    const url = new URL(raw ?? "");
    if (url.protocol === "https:" && ["untitled.stream", "web.untitled.stream"].includes(url.hostname) &&
      !url.username && !url.password && !url.port) return url.href;
  } catch { /* No listening link for this project. */ }
}
