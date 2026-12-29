"use server";

import { sign } from "node:crypto";
import { validStudioHours } from "../data/studio";
import { intakePaused, studioDay, sessionStart, type LocationId } from "./dates";

export type Availability = "invalid" | "free" | "busy" | "manual" | "unavailable";
let cachedToken: { value: string; until: number } | undefined;

async function accessToken(email: string, key: string) {
  if (cachedToken && cachedToken.until > Date.now()) return cachedToken.value;
  const now = Math.floor(Date.now() / 1000);
  const encode = (data: object) => Buffer.from(JSON.stringify(data)).toString("base64url");
  const audience = "https://oauth2.googleapis.com/token";
  const claims = { iss: email, scope: "https://www.googleapis.com/auth/calendar.events.freebusy", aud: audience, iat: now, exp: now + 3600 };
  const message = encode({ alg: "RS256", typ: "JWT" }) + "." + encode(claims);
  const assertion = message + "." + sign("RSA-SHA256", Buffer.from(message), key.replace(/\\n/g, "\n")).toString("base64url");
  const res = await fetch(audience, { method: "POST", cache: "no-store", signal: AbortSignal.timeout(6000),
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }) });
  if (!res.ok) throw new Error("Google authentication unavailable");
  const token = await res.json();
  if (typeof token.access_token !== "string") throw new Error("Missing token");
  cachedToken = { value: token.access_token, until: Date.now() + (Number(token.expires_in) - 60) * 1000 };
  return cachedToken.value;
}

export async function checkSlot(day: string, time: string, hours: number, location: LocationId): Promise<Availability> {
  if (intakePaused(studioDay(new Date()))) return "invalid";
  const id = process.env.LTC_GOOGLE_STUDIO_CALENDAR_ID;
  const email = process.env.LTC_GOOGLE_SERVICE_EMAIL;
  const key = process.env.LTC_GOOGLE_PRIVATE_KEY;

  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day) || typeof time !== "string" ||
      !/^\d{2}:\d{2}$/.test(time) || !validStudioHours(hours)) return "invalid";
  const start = sessionStart(location, day, time, hours);
  if (!start || start.getTime() <= Date.now()) return "invalid";
  if (location !== "hq") return "manual";
  if (!id || !email || !key) return "manual";
  try {
    const token = await accessToken(email, key);
    const response = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(6000),
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ timeMin: start.toISOString(), timeMax: new Date(start.getTime()+hours*3600000).toISOString(), items: [{ id }] }),
    });
    if (!response.ok) return "unavailable";
    const calendar = (await response.json()).calendars?.[id];
    if (calendar?.errors?.length || !Array.isArray(calendar?.busy)) return "unavailable";
    return calendar.busy.length ? "busy" : "free";
  } catch { return "unavailable"; }
}
