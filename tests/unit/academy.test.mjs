import assert from "node:assert/strict";
import {test} from "node:test";
import {createHmac,randomUUID} from "node:crypto";
import {verify,matches,product} from "../../app/academy/pdf-test/checks.ts";
test("signature brute, rotation, ancienneté, altération",()=>{
  const key=randomUUID(), raw=Buffer.from('{"id":"test"}');
  const digest=createHmac("sha256",key).update("1000.").update(raw).digest("hex");
  const header="t=1000,v1=old,v1="+digest;
  assert.ok(verify(raw,header,key,1000000));
  assert.ok(!verify(raw,header,key,1301000));
  assert.ok(!verify(Buffer.concat([raw,Buffer.from(" ")]),header,key,1000000));
  assert.ok(!verify(raw,header,randomUUID(),1000000));
});
test("Une seule ligne correspondant à la commande et au paiement test",()=>{
  const order={id:randomUUID(),product:product.id,session_id:"cs_test_abc",amount:3000};
  const item={currency:"eur",amount_total:3000,quantity:1,price:{unit_amount:3000,product:{metadata:{sku:product.id}}}};
  const session={id:order.session_id,object:"checkout.session",status:"complete",payment_intent:"pi_1",livemode:false,
    mode:"payment",payment_status:"paid",currency:"eur",amount_total:3000,client_reference_id:order.id,
    metadata:{product:product.id},line_items:{has_more:false,data:[item]}};
  assert.ok(matches(order,session));
  for (const patch of [{id:"cs_test_else"},{status:"expired"},{payment_status:"unpaid"},{livemode:true},
    {mode:"subscription"},{amount_total:1},{currency:"usd"},{metadata:{}},{client_reference_id:"other"},
    {line_items:{has_more:false,data:[item,item]}},{line_items:{has_more:false,data:[{...item,quantity:2}]}},
    {line_items:{has_more:false,data:[{...item,price:{unit_amount:3000,product:{metadata:{sku:"wrong"}}}}]}}]){
    assert.equal(matches(order,{...session,...patch}),false);
  }
});
