import assert from "node:assert/strict";
import { test } from "node:test";
import { parseMembers, resolveMember, upcomingSessions } from "../../app/espace/member-model.ts";

const digestA = "a".repeat(64), digestB = "b".repeat(64);
const now = Date.parse("2030-01-01T10:00:00Z");
const visit = (id,startsAt,status="confirmed") => ({id,startsAt,status,title:"Session "+id,place:"Studio de test"});
const tom = {id:"test-tom",digest:digestA,name:"Test Tom",role:"Professionnel",dashboard:"tom",project:"Projet A",note:"Privé A",sessions:[
  visit("later","2030-01-03T10:00:00Z"),
  visit("past","2029-12-31T10:00:00Z"),
  visit("next","2030-01-02T10:00:00Z","requested")
]};
const sky = {id:"test-sky",digest:digestB,name:"Test Sky",role:"Artiste",dashboard:"sky",project:"Projet B",note:"Privé B",sessions:[visit("sky-only","2030-01-04T10:00:00Z")]};
const parse = (...records) => parseMembers(JSON.stringify(records));
const identity = ({id,digest,role,dashboard}) => ({id,digest,role,dashboard});

test("Existing accounts remain compatible without sessions",()=>{
 const {sessions,...legacy}=tom;
 assert.equal(parse(legacy).length,1);
 assert.deepEqual(upcomingSessions(legacy,now),[]);
});
test("Invalid or duplicate accounts fail closed",()=>{
 assert.deepEqual(parseMembers("not json"),[]);
 assert.deepEqual(parseMembers("{}"),[]);
 assert.deepEqual(parse(tom,{...sky,id:tom.id}),[]);
 assert.deepEqual(parse(tom,{...sky,digest:tom.digest}),[]);
 assert.deepEqual(parse({...tom,role:"Client"}),[]);
 assert.deepEqual(parse(tom,{...sky,dashboard:"tom",role:"Professionnel"}),[]);
});
test("Private sessions require valid identifiers, dates and status",()=>{
 for(const bad of [{...tom.sessions[0],startsAt:"2030-01-03"},{...tom.sessions[0],status:"paid"},{...tom.sessions[0],place:""}]){
  assert.deepEqual(parse({...tom,sessions:[bad]}),[]);
 }
 assert.deepEqual(parse({...tom,sessions:[tom.sessions[0],tom.sessions[0]]}),[]);
});
test("Unauthenticated, forged and revoked identities cannot access a member",()=>{
 const list=parse(tom,sky);
 assert.equal(resolveMember(list,{}),undefined);
 assert.equal(resolveMember(list,{...identity(tom),id:sky.id}),undefined);
 assert.equal(resolveMember(list,{...identity(tom),role:"Client"}),undefined);
 assert.equal(resolveMember(list,{...identity(tom),dashboard:"sky"}),undefined);
 assert.equal(resolveMember(list,{...identity(tom),digest:digestB}),undefined);
 assert.equal(resolveMember(parse(sky),identity(tom)),undefined);
 assert.equal(resolveMember(parse({...tom,digest:"c".repeat(64)},sky),identity(tom)),undefined);
});
test("Each authenticated member sees only their own future sessions, ordered by time",()=>{
 const list=parse(tom,sky);
 const a=resolveMember(list,identity(tom)),b=resolveMember(list,identity(sky));
 assert.ok(a);assert.ok(b);
 assert.deepEqual(upcomingSessions(a,now).map(s=>s.id),["next","later"]);
 assert.deepEqual(upcomingSessions(b,now).map(s=>s.id),["sky-only"]);
 assert.equal(a.sessions[0].id,"later");
 assert.equal(upcomingSessions(a,now)[0].status,"requested");
});
