export const academyTopic = "academy-guides";
export const digitalTopic = "ltc-digital-editions";
export const newsTopic = "ltc-news";

export function parseInterest(topic: string, data: FormData, allowed: ReadonlySet<string>) {
  if (!allowed.has(topic)) return null;
  const raw = data.get("email");
  if (typeof raw !== "string" || raw.length > 254) return null;
  const email = raw.trim().toLowerCase();
  if (!/^[a-z0-9._%+!-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) return null;
  return {email, topic, news: topic !== newsTopic && data.get("news") === "yes"};
}

export type ExportInterest = {topic: string; email: string; created_at: Date};

function csvCell(value: string) {
  const cleaned = value.replace(/[\u0000-\u001f\u007f]+/g, " ");
  // Spreadsheet importers may discard leading whitespace before evaluating formulas.
  const neutral = /^[\s\uFEFF]*[=+@-]/.test(cleaned) ? "'" + cleaned : cleaned;
  return '"' + neutral.replace(/"/g, '""') + '"';
}

export function interestCsv(rows: readonly ExportInterest[]) {
  return "topic,email,created_at_utc\r\n" + rows
    .map(row => [row.topic, row.email, row.created_at.toISOString()].map(csvCell).join(",") + "\r\n")
    .join("");
}
