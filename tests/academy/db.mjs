import postgres from "postgres";
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const url=new URL(process.env.ACADEMY_TEST_DATABASE_URL);
assert.equal(url.hostname,"127.0.0.1");
assert.match(url.pathname,/^\/academy_disposable(_[0-9]+)?$/);
const sql=postgres(url.href);
try{
  if(process.argv[2]==="init"){
    await sql.unsafe(readFileSync("scripts/db/academy-pdf-test.sql","utf8"));
  }else{
    const rows=await sql`select * from academy_test.sales`;
    assert.equal(rows.length,1);
    assert.ok(rows[0].notified_at);
    await sql`update academy_test.sales set expires_at=now()-interval '1 second'`;
  }
}finally{await sql.end()}
