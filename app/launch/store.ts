import "server-only";
import postgres from "postgres";
import type {ExportInterest} from "./model";

const databaseUrl = process.env.LTC_LAUNCH_DATABASE_URL;
let client: ReturnType<typeof postgres> | undefined;

export function launchEnabled() {
  return process.env.LTC_LAUNCH_ENABLED === "true" && Boolean(databaseUrl);
}

function connection() {
  return (client ??= postgres(databaseUrl!, {max: 2, connect_timeout: 5, idle_timeout: 20}));
}

export async function registerInterest(interest: {email: string; topic: string; news: boolean}) {
  if (!launchEnabled()) return "offline";
  const sql = connection();
  return sql.begin(async tx => {
    // Serialize the short check-and-insert so concurrent submissions cannot bypass the cap.
    await tx`select pg_advisory_xact_lock(162602615)`;
    const recent = await tx<{count: number}[]>`
      select count(*)::int as count from ltc_launch_interests
      where created_at >= now() - interval '1 minute'`;
    if (recent[0].count >= 40) return "busy";
    await tx`insert into ltc_launch_interests (topic, email)
      values (${interest.topic}, ${interest.email}) on conflict do nothing`;
    if (interest.news) {
      await tx`insert into ltc_launch_interests (topic, email)
        values ('ltc-news', ${interest.email}) on conflict do nothing`;
    }
    return "saved";
  });
}


export async function exportInterests() {
  if (!launchEnabled()) return null;
  const sql = connection();
  return sql<ExportInterest[]>`select topic, email, created_at from ltc_launch_interests
    order by created_at desc, topic, email limit 5001`;
}
