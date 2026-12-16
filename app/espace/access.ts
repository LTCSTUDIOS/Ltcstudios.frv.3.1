import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

import {parseMembers, rotateFounderKey, resolveMember, type Member, type MemberIdentity} from "./member-model";
export type {Member,StudioSession} from "./member-model";

export function members(): Member[] {
  return rotateFounderKey(parseMembers(process.env.LTC_MEMBERS ?? "[]"), process.env.LTC_FOUNDER_KEY_DIGEST);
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
  return getIronSession<MemberIdentity>(await cookies(), {
    password: process.env.LTC_SESSION_KEY!,
    cookieName: "ltc_portal",
    ttl: 4 * 60 * 60,
    cookieOptions: { secure: process.env.NODE_ENV === "production", httpOnly: true, sameSite: "lax", path: "/espace" },
  });
}

export async function currentMember() {
  if (!available()) return;
  const saved = await session();
  return resolveMember(members(), saved);
}

export function listeningLink(raw?: string) {
  try {
    const url = new URL(raw ?? "");
    if (url.protocol === "https:" && ["untitled.stream", "web.untitled.stream"].includes(url.hostname) &&
      !url.username && !url.password && !url.port) return url.href;
  } catch { /* No listening link for this project. */ }
}
