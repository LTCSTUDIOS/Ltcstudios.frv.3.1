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
  madrid: "Madrid",
  paris: "Paris",
  marseille: "Marseille",
  montpellier: "Montpellier",
  lyon: "Lyon",
  bordeaux: "Bordeaux",
  nantes: "Nantes",
  toulouse: "Toulouse",
  lille: "Lille",
  nice: "Nice",
  barcelona: "Barcelone · Espagne",
  lisbon: "Lisbonne · Portugal",
  porto: "Porto · Portugal",
  brussels: "Bruxelles · Belgique",
  geneva: "Genève · Suisse",
  london: "Londres · Royaume-Uni",
  berlin: "Berlin · Allemagne",
  amsterdam: "Amsterdam · Pays-Bas",
  rome: "Rome · Italie",
  montreal: "Montréal · Canada",
  home: "À domicile · chez vous",
  other: "Autre destination · partout dans le monde",
} as const;
export type LocationId = keyof typeof locations;
export const mobileMinimumHours = 4;
export function minimumHoursAt(location:LocationId,day:string){return location==="hq"||(location==="madrid"&&day>=residency.first&&day<=residency.last)?2:mobileMinimumHours}
export const residency = {first: "2026-12-14", last: "2026-12-18"};
export const startTimes = Array.from({length:24}, (_, hour)=>String(hour).padStart(2,"0")+":00");

// Paris civil dates, exclusive ends. Intake closes even for later sessions.
export const studioBreak = {
  from: "2026-12-29", reopen: "2027-03-09",
  blockedFrom: "2027-05-01", resume: "2027-06-01",
} as const;
export function intakePaused(today:string) {
  return today>=studioBreak.from && today<studioBreak.reopen;
}
function blocked(first:string,last:string) {
  return (first<studioBreak.reopen && last>=studioBreak.from) ||
    (first<studioBreak.resume && last>=studioBreak.blockedFrom);
}

export function dayOpen(location: LocationId, day: string) {
  if (blocked(day,day)) return false;
  const away = day >= residency.first && day <= residency.last;
  return Object.hasOwn(locations,location) && (location === "hq" ? !away : true);
}

export function sessionStart(location: LocationId, day: string, time: string, hours: number) {
  if (!dayOpen(location,day) || !startTimes.includes(time) || !Number.isSafeInteger(hours) || hours < minimumHoursAt(location,day)) return;
  const start = studioStart(day,time);
  if (!start) return;
  const last = new Date(start.getTime()+hours*3600000-1);
  if (!Number.isFinite(last.getTime())) return;
  const endDay = studioDay(last);
  if (location!=="hq" && endDay!==day) return;
  if (blocked(day,endDay) || !dayOpen(location,endDay) || (location==="hq" && day < residency.first && endDay >= residency.first)) return;
  return start;
}
