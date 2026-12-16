import {createHmac, timingSafeEqual} from "node:crypto";
import {quote, settle, release} from "../../../scripts/commerce-test.mjs";

export const product = {id:"academy-listening-v1", name:"Écouter un mix · Démo", amount:3000} as const;

export function verify(raw:Buffer, header:string, secret:string, now=Date.now()) {
  const parts=header.split(",").map(s=>s.trim());
  const timestamp=parts.find(s=>/^t=\d+$/.test(s))?.slice(2);
  if (!timestamp || Math.abs(now/1000-Number(timestamp))>300) return false;
  const digest=createHmac("sha256",secret).update(timestamp+".").update(raw).digest();
  return parts.some(s=>/^v1=[a-f0-9]{64}$/.test(s) && timingSafeEqual(digest,Buffer.from(s.slice(3),"hex")));
}

type Order={id:string; session_id:string; product:string; amount:number};
type Session={
  id:string; object:string; status:string; payment_intent:string;
  metadata:{product:string};
  line_items:{has_more:boolean;data:{quantity:number;currency:string;amount_total:number;
    price:{unit_amount:number;product:{metadata:{sku:string}}}}[]};
};

export function matches(order:Order, session:Session) {
  try {
    const lines=session.line_items;
    const item=lines.data[0];
    if (session.object!=="checkout.session" || session.status!=="complete" ||
        session.id!==order.session_id || order.product!==product.id || order.amount!==product.amount ||
        session.metadata.product!==product.id || !/^pi_[a-zA-Z0-9]+$/.test(session.payment_intent) ||
        lines.has_more!==false || lines.data.length!==1 || item.quantity!==1 ||
        item.price.product.metadata.sku!==order.product || item.currency!=="eur" ||
        item.amount_total!==order.amount || item.price.unit_amount!==order.amount) return false;
    return release(settle(quote(order.id,order.amount),session),true).stage==="delivered";
  } catch { return false; }
}
