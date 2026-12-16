import "server-only";
import postgres from "postgres";
import {createHash} from "node:crypto";
import {cookies} from "next/headers";
import {product} from "./checks";

export const path="/academy/pdf-test";
export const noStore={"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"};
export const cookieName=(id:string)=>"academy_"+id;
export const hash=(token:string)=>createHash("sha256").update(token).digest("hex");
export const validId=(id:unknown):id is string=>typeof id==="string" && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id);

export function config(){
  const {ACADEMY_TEST_ORIGIN:origin, ACADEMY_TEST_STRIPE_KEY:key, ACADEMY_TEST_WEBHOOK_SECRET:secret,
    ACADEMY_TEST_DATABASE_URL:url, ACADEMY_TEST_RESEND_KEY:mail}=process.env;
  if (process.env.VERCEL_ENV==="production" || process.env.ACADEMY_PDF_TEST!=="enabled" ||
      !origin || !/^sk_test_/.test(key??"") || !key || !secret?.startsWith("whsec_") || !url || !mail) return;
  const parsed=new URL(origin);
  if(parsed.origin!==origin || (parsed.protocol!=="https:" && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))) return;
  return {origin,key,secret,url,mail};
}

let client:ReturnType<typeof postgres>|undefined;
export function db(){
  const settings=config();
  if(!settings) throw new Error("Test disabled");
  return client??=postgres(settings.url,{max:3,connect_timeout:4,idle_timeout:15});
}

export async function stripe(endpoint:string,body?:URLSearchParams){
  const settings=config();
  if(!settings) throw new Error("Test disabled");
  const res=await fetch("https://api.stripe.com/v1/checkout/sessions"+endpoint,{
    method:body?"POST":"GET",body,redirect:"error",cache:"no-store",signal:AbortSignal.timeout(8000),
    headers:{Authorization:"Bearer "+settings.key,"Stripe-Version":"2024-06-20"}
  });
  if(!res.ok) throw new Error("Stripe unavailable");
  return res.json();
}

export async function access(id:unknown){
  if(!validId(id) || !config()) return;
  const token=(await cookies()).get(cookieName(id))?.value;
  if(!token) return;
  const sql=db();
  const [row]=await sql`select s.expires_at, s.expires_at > now() as active
    from academy_test.orders o left join academy_test.sales s on s.order_id=o.id
    where o.id=${id} and o.browser_hash=${hash(token)} and o.product=${product.id}`;
  return row;
}

// Serialize attempts and reuse the provider's idempotency key after uncertain delivery.
// Stop before Resend's 24h deduplication window ends. Older failures need reconciliation.
export async function notify(order:string){
  const sql=db();
  await sql.begin(async tx=>{
    const [sale]=await tx`select notified_at, paid_at > now()-interval '23 hours' as recent
      from academy_test.sales where order_id=${order} for update`;
    if(!sale || sale.notified_at) return;
    if(!sale.recent) throw new Error("Review required");
    const result=await fetch("https://api.resend.com/emails",{
      method:"POST",redirect:"error",signal:AbortSignal.timeout(5000),
      headers:{Authorization:"Bearer "+config()!.mail,"Content-Type":"application/json","Idempotency-Key":"academy-test/"+order},
      body:JSON.stringify({from:"LTC Academy <onboarding@resend.dev>",to:["delivered@resend.dev"],
        subject:"[TEST] Vente PDF · "+order,text:product.name+" · "+product.amount/100+" EUR de test · "+order})
    });
    if(!result.ok || !(await result.json()).id) throw new Error("Notification pending");
    await tx`update academy_test.sales set notified_at=now() where order_id=${order}`;
  });
}
