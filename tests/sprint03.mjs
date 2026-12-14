import test from "node:test"
import assert from "node:assert/strict"
import {validate} from "../scripts/radio.mjs"
import {quote,settle,release,due} from "../scripts/commerce-test.mjs"
const m={id:"test-01",artist:"Test",title:"Test",credits:[{role:"mix",name:"Test",privateNote:"secret"}],rights:{streaming:true,artwork:true,publicRepository:true,reference:"internal"},universes:["studio"]}
test("catalogue public sans justificatifs ni notes internes",()=>{
 const t=validate(m,[]);assert(!JSON.stringify(t).match(/internal|secret/));assert.equal(t.cover,"/media/radio/test-01.webp")
 for(const x of [{rights:{}},{id:"../x"},{universes:["typo"]},{credits:[]},{universes:["rdlo","rdlo"]}])assert.throws(()=>validate({...m,...x},[]))
 assert.throws(()=>validate(m,[t]))
})
const session={id:"cs_test_01",client_reference_id:"demo",livemode:false,currency:"eur",mode:"payment",payment_status:"paid",amount_total:3000}
test("vente test, acompte, solde, doublons et livraison unique",()=>{
 const one=settle(quote("demo",3000),session);assert.equal(release(one,true).stage,"delivered")
 const dep=settle(quote("demo",10000,3000),session);assert.equal(due(dep),7000)
 assert.equal(settle(dep,session),dep);assert.throws(()=>release(dep,true))
 const paid=settle(dep,{...session,id:"cs_test_02",amount_total:7000});assert.throws(()=>release(paid,false))
 assert.throws(()=>release(release(paid,true),true))
})
test("refus du réel, du mauvais montant et des sessions impayées",()=>{
 for(const patch of [{livemode:true},{amount_total:1},{currency:"usd"},{payment_status:"unpaid"},{client_reference_id:"other"}])assert.throws(()=>settle(quote("demo",3000),{...session,...patch}))
})
