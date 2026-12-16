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

export function parseMembers(raw: string): Member[] {
  try {
    const list: unknown = JSON.parse(raw);
    if (!Array.isArray(list) || !list.every(isMember) ||
      ["tom","sky"].some(view=>list.filter(m=>m.dashboard===view).length>1) ||
      new Set(list.map(m => m.id)).size !== list.length ||
      new Set(list.map(m => m.digest)).size !== list.length) return [];
    return list;
  } catch { return []; }
}

export type MemberIdentity = { id?: string; digest?: string; dashboard?: Member["dashboard"]; role?: Member["role"] };

export function resolveMember(list: Member[], saved: MemberIdentity): Member | undefined {
  return list.find(m => m.id === saved.id && m.role === saved.role && m.dashboard === saved.dashboard && m.digest === saved.digest);
}

export function upcomingSessions(member: Member, now: number): StudioSession[] {
  return (member.sessions??[]).filter(s=>Date.parse(s.startsAt)>=now).sort((a,b)=>Date.parse(a.startsAt)-Date.parse(b.startsAt));
}

export function isFounder(member?: Pick<Member, "id" | "role" | "dashboard">) {
  return member?.id === "tom-founder" && member.role === "Professionnel" && member.dashboard === "tom";
}

// LTC_MEMBERS is a write-only sensitive registry in Vercel. Rotate only the
// existing founder's digest, never create an account or grant a role here.
export function rotateFounderKey(list: Member[], digest: string | undefined): Member[] {
  if (digest === undefined) return list;
  const valid = /^[a-f0-9]{64}$/.test(digest) &&
    !list.some(member => !isFounder(member) && member.digest === digest);
  if (!valid) return list.filter(member => !isFounder(member));
  return list.map(member => isFounder(member) ? {...member, digest} : member);
}
