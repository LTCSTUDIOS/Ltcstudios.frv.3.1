export const studioZone = "Europe/Paris";

const paris = new Intl.DateTimeFormat("sv-SE", {
  timeZone: studioZone, year:"numeric", month:"2-digit", day:"2-digit",
  hour:"2-digit", minute:"2-digit", hourCycle:"h23",
});

export function studioDay(now: Date) {
  return paris.format(now).slice(0,10);
}

// Both Paris offsets are checked so that a skipped or repeated local time
// cannot silently move an artist's session during a clock change.
export function studioStart(day: string, time: string) {
  const local = day + " " + time;
  const guess = Date.parse(day + "T" + time + ":00Z");
  if (!Number.isFinite(guess)) return;
  const candidates = [1,2].map(h => new Date(guess - h * 3600000))
    .filter(date => paris.format(date) === local);
  if (candidates.length === 1) return candidates[0];
}

export function googleStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
}

export function monthDays(month: string) {
  const first = new Date(month + "-01T12:00:00Z");
  const year = first.getUTCFullYear(), index = first.getUTCMonth();
  const length = new Date(Date.UTC(year,index+1,0)).getUTCDate();
  const offset = (first.getUTCDay()+6)%7;
  return {offset, length};
}

export function adjacentMonth(month: string, step: number) {
  const date = new Date(month + "-01T12:00:00Z");
  date.setUTCMonth(date.getUTCMonth()+step);
  return date.toISOString().slice(0,7);
}
export const locations = {
  hq: "QG · Gréoux-les-Bains",
  madrid: "Studio mobile · Madrid",
} as const;
export type LocationId = keyof typeof locations;
export const residency = {first: "2026-12-14", last: "2026-12-18"};
export const startTimes = Array.from({length:24}, (_, hour)=>String(hour).padStart(2,"0")+":00");

export function dayOpen(location: LocationId, day: string) {
  const away = day >= residency.first && day <= residency.last;
  return location === "hq" ? !away : location === "madrid" && away;
}

export function sessionStart(location: LocationId, day: string, time: string, hours: number) {
  if (!dayOpen(location,day) || !startTimes.includes(time) || !Number.isSafeInteger(hours) || hours <= 0) return;
  const start = studioStart(day,time);
  if (!start) return;
  const last = new Date(start.getTime()+hours*3600000-1);
  if (!Number.isFinite(last.getTime())) return;
  const endDay = studioDay(last);
  if (!dayOpen(location,endDay) || (location==="hq" && day < residency.first && endDay >= residency.first)) return;
  return start;
}
