import {randomBytes,randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {config,cookieName,db,hash,noStore,path,stripe} from "../server";
import {product} from "../checks";

export async function POST(request:Request){
  const settings=config();
  if(!settings || request.headers.get("origin")!==settings.origin) return new Response(null,{status:403});
  const id=randomUUID(), token=randomBytes(32).toString("base64url");
  try{
    const session=await stripe("",new URLSearchParams({
      mode:"payment",client_reference_id:id,"metadata[product]":product.id,
      "payment_method_types[0]":"card","line_items[0][quantity]":"1",
      "line_items[0][price_data][currency]":"eur",
      "line_items[0][price_data][unit_amount]":String(product.amount),
      "line_items[0][price_data][product_data][name]":product.name,
      "line_items[0][price_data][product_data][metadata][sku]":product.id,
      success_url:settings.origin+path+"/confirmation?order="+id,
      cancel_url:settings.origin+path+"?cancel=1"
    }));
    if(session.livemode!==false || !/^cs_test_[a-zA-Z0-9]+$/.test(session.id) ||
        new URL(session.url).origin!=="https://checkout.stripe.com") throw new Error();
    const sql=db();
    await sql`insert into academy_test.orders(id,browser_hash,session_id,product,amount)
      values(${id},${hash(token)},${session.id},${product.id},${product.amount})`;
    const res=NextResponse.json({url:session.url},{headers:noStore});
    res.cookies.set(cookieName(id),token,{path,httpOnly:true,secure:settings.origin.startsWith("https:"),sameSite:"lax",maxAge:90000});
    return res;
  }catch{return new Response(null,{status:503})}
}
