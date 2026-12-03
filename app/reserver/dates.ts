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
