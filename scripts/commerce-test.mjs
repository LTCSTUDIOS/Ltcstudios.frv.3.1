// Offline model only. No API credentials, customer records, delivery or charges.
import assert from "node:assert/strict"
export function quote(id,total,deposit=0){
  assert(typeof id==="string"&&id.length>0&&[total,deposit].every(Number.isSafeInteger)&&total>0&&deposit>=0&&deposit<total)
  return {id,total,deposit,paid:0,sessions:[],stage:deposit?"deposit":"sale"}
}
export function due(order){
  return order.stage==="deposit"?order.deposit:order.total-order.paid
}
// Input must come from a verified webhook followed by server-side session retrieval.
export function settle(order,session){
  assert(session.livemode===false&&session.mode==="payment"&&session.currency==="eur"&&session.payment_status==="paid")
  assert(session.client_reference_id===order.id&&session.id?.startsWith("cs_test_"))
  if(order.sessions.includes(session.id))return order
  assert(["sale","deposit","balance"].includes(order.stage)&&session.amount_total===due(order))
  const paid=order.paid+session.amount_total
  return {...order,paid,sessions:[...order.sessions,session.id],stage:paid===order.total?"ready":"balance"}
}
export function release(order,rightsApproved){
  assert(order.stage==="ready"&&order.total===order.paid&&rightsApproved===true)
  return {...order,stage:"delivered"}
}
