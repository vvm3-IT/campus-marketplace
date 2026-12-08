import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fixtures,filterItems,KEY,readHistory,saveInquiry,clearHistory} from '../docs/public/demo/model.mjs';
const uuid=n=>`00000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
function memory(){const data=new Map([['unrelated','keep']]);return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};}
test('combined filters, no results and available-only boundaries',()=>{
 assert.equal(fixtures.length,6);
 assert.deepEqual(filterItems({query:'calculator',category:'Calculators',budget:'30'}).map(x=>x.id),['calc-01','calc-02']);
 assert.equal(filterItems({query:'zzz'}).length,0);
 assert.equal(filterItems({budget:'-1'}).length,0);
 assert.ok(filterItems().every(x=>x.available));
 assert.equal(filterItems({budget:'0'}).length,0);
});
test('save persists exact snapshot and only necessary fields; new save differs',()=>{
 const s=memory(),a=saveInquiry(s,'calc-01',()=>uuid(1));
 assert.equal(a.priceCents,2500);assert.equal(a.status,'unconfirmed-demo');
 assert.deepEqual(readHistory(s),[a]);
 assert.deepEqual(Object.keys(a).sort(),['reference','itemId','title','priceCents','condition','area','window','status'].sort());
 const b=saveInquiry(s,'calc-01',()=>uuid(2));assert.notEqual(a.reference,b.reference);
 assert.equal(readHistory(s).length,2);
});
test('sold/invalid IDs and duplicate references do not write',()=>{
 const s=memory();assert.throws(()=>saveInquiry(s,'calc-04',()=>uuid(1)));assert.throws(()=>saveInquiry(s,'missing',()=>uuid(1)));
 assert.equal(s.getItem(KEY),null);saveInquiry(s,'calc-01',()=>uuid(1));const before=s.getItem(KEY);
 assert.throws(()=>saveInquiry(s,'calc-01',()=>uuid(1)));assert.equal(s.getItem(KEY),before);
});
test('corrupt/invalid records preserved and 20-record limit enforced',()=>{
 for(const raw of ['bad json',JSON.stringify({version:1,records:[{}]})]){
 const s=memory();s.setItem(KEY,raw);assert.throws(()=>saveInquiry(s,'calc-01',()=>uuid(1)));assert.equal(s.getItem(KEY),raw);
 }
 const s=memory();for(let i=1;i<=20;i++)saveInquiry(s,'calc-01',()=>uuid(i));
 const before=s.getItem(KEY);assert.throws(()=>saveInquiry(s,'calc-01',()=>uuid(21)));assert.equal(s.getItem(KEY),before);
});
test('blocked storage never returns a saved record; clear is scoped',()=>{
 const s=memory();saveInquiry(s,'calc-01',()=>uuid(1));clearHistory(s);assert.deepEqual(readHistory(s),[]);assert.equal(s.getItem('unrelated'),'keep');
 assert.throws(()=>saveInquiry({...s,setItem(){throw Error('blocked');}},'calc-01',()=>uuid(2)));
});

test('buyer details survive a fresh history read alongside the original price and legacy records', () => {
 const s = memory();
 const legacy = saveInquiry(s, 'calc-03', () => uuid(1));
 const details = {buyer: 'Alex Demo', offerCents: 3750, pickupTime: 'Weekend', message: 'Does it include batteries?'};
 const inquiry = saveInquiry(s, 'calc-03', () => uuid(2), details);
 const fresh = memory();
 fresh.setItem(KEY, s.getItem(KEY));
 const [current, previous] = readHistory(fresh);
 assert.equal(current.reference, inquiry.reference);
 assert.equal(current.priceCents, 4500);
 assert.deepEqual(current.details, details);
 assert.deepEqual(previous, legacy);
 const before = s.getItem(KEY);
 assert.throws(() => saveInquiry(s, 'calc-03', () => uuid(3), {...details, offerCents: -1}));
 assert.equal(s.getItem(KEY), before);
});
