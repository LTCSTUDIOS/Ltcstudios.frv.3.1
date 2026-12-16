import {currentMember} from "../../access";
import {isFounder} from "../../member-model";
import {interestCsv} from "../../../launch/model";
import {exportInterests} from "../../../launch/store";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function GET(request: Request) {
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site" || !isFounder(await currentMember())) {
      return new Response(null, {status: 404, headers: privateHeaders});
    }
    const rows = await exportInterests();
    if (!rows) return new Response(null, {status: 404, headers: privateHeaders});
    if (rows.length > 5000) return new Response("Export volumineux : demander un export filtré.", {
      status: 413, headers: privateHeaders,
    });
    return new Response(interestCsv(rows), {headers: {
      ...privateHeaders,
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="ltc-launch-interests.csv"',
    }});
  } catch {
    return new Response("Export indisponible.", {status: 503, headers: privateHeaders});
  }
}
