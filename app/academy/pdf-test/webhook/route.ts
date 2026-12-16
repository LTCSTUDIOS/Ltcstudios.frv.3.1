import {config,db,notify,stripe,validId} from "../server";
import {matches,verify} from "../checks";

const reply=(status:number)=>new Response(null,{status});
export async function POST(request:Request){
  const settings=config();
  if(!settings) return reply(404);
  const raw=Buffer.from(await request.arrayBuffer());
  if(!verify(raw,request.headers.get("stripe-signature")??"",settings.secret)) return reply(400);
  let event;
  try{event=JSON.parse(raw.toString())}catch{return reply(400)}
  if(event?.livemode!==false || !/^evt_[a-zA-Z0-9]+$/.test(event.id)) return reply(400);
  if(event.type!=="checkout.session.completed") return reply(204);
  const sessionId=event.data?.object?.id;
  if(!/^cs_test_[a-zA-Z0-9]+$/.test(sessionId)) return reply(400);
  try{
    const sql=db();
    const [order]=await sql<{id:string;session_id:string;amount:number;product:string}[]>`
      select id,session_id,amount,product from academy_test.orders where session_id=${sessionId}`;
    if(!order || !validId(order.id)) return reply(204);
    const session=await stripe("/"+sessionId+"?expand[]=line_items.data.price.product");
    if(!matches(order,session)) return reply(400);
    await sql`insert into academy_test.sales(order_id,payment_intent,event_id)
      values(${order.id},${session.payment_intent},${event.id}) on conflict(order_id) do nothing`;
    await notify(order.id);
    return reply(204);
  }catch{return reply(503)}
}
