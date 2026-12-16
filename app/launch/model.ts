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
