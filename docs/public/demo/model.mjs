export const KEY = 'campus-marketplace:demo-inquiries:v1';
export const STATUS = 'unconfirmed-demo';
export const fixtures = Object.freeze([
  {id:'calc-01', title:'Study calculator', category:'Calculators', priceCents:2500, available:true, condition:'Used · casing scratch. Solar assist does not work; supplied battery operation is a demo fact.', area:'Public campus meeting area (seller proposal, not an approved location)', window:null, kind:'calculator'},
  {id:'calc-02', title:'Compact calculator', category:'Calculators', priceCents:2800, available:true, condition:'Used · worn keys; display described as readable in this sample.', area:null, window:null, kind:'calculator'},
  {id:'calc-03', title:'Graphing calculator', category:'Calculators', priceCents:4500, available:true, condition:'Used · cover missing; fictional listing.', area:'General campus area (seller proposal)', window:'Afternoon (proposal only)', kind:'calculator'},
  {id:'calc-04', title:'Pocket calculator', category:'Calculators', priceCents:1500, available:false, condition:'Used · scuffed case; fictional listing.', area:null, window:null, kind:'calculator'},
  {id:'book-01', title:'Practice notebook', category:'Books', priceCents:800, available:true, condition:'Used · several pages marked; fictional listing.', area:'General campus area (seller proposal)', window:null, kind:'book'},
  {id:'lamp-01', title:'Desk lamp', category:'Home', priceCents:1800, available:true, condition:'Used · shade dent; fictional listing.', area:null, window:null, kind:'lamp'}
].map(Object.freeze));
export const money = cents => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
export function filterItems({query='',category='',budget=''}={}) {
  const max = budget === '' ? Infinity : Number(budget);
  if (!Number.isFinite(max) && max !== Infinity || max < 0) return [];
  return fixtures.filter(x=>x.available && (!category || x.category===category) && x.priceCents <= max*100 && (x.title+' '+x.category+' '+x.condition).toLowerCase().includes(query.trim().toLowerCase()));
}
const fields = ['reference','itemId','title','priceCents','condition','area','window','status'];
const detailFields = ['buyer', 'offerCents', 'pickupTime', 'message'];
const pickupTimes = ['', 'Weekday morning', 'Weekday afternoon', 'Weekday evening', 'Weekend'];

function validDetails(details) {
  return details && typeof details === 'object' && !Array.isArray(details)
    && Object.keys(details).length === detailFields.length
    && detailFields.every(key => Object.hasOwn(details, key))
    && typeof details.buyer === 'string' && details.buyer.length <= 60
    && (details.offerCents === null || Number.isInteger(details.offerCents)
      && details.offerCents >= 1 && details.offerCents <= 999999)
    && pickupTimes.includes(details.pickupTime)
    && typeof details.message === 'string' && details.message.length <= 500;
}

export function validRecord(x) {
  return x && typeof x==='object' && !Array.isArray(x) && fields.every(k=>Object.hasOwn(x,k))
    && (Object.hasOwn(x, 'details')
      ? Object.keys(x).length === fields.length + 1 && validDetails(x.details)
      : Object.keys(x).length === fields.length)
    && /^CM-[A-F0-9-]{36}$/.test(x.reference) && fixtures.some(f=>f.id===x.itemId)
    && typeof x.title==='string' && x.title.length>0 && x.title.length<=100
    && Number.isSafeInteger(x.priceCents) && x.priceCents>=0
    && typeof x.condition==='string' && x.condition.length<=500
    && [x.area,x.window].every(v=>v===null || typeof v==='string' && v.length<=200)
    && x.status===STATUS;
}
export function readHistory(storage) {
  const raw=storage.getItem(KEY);
  if (raw===null) return [];
  let data;
  try { data=JSON.parse(raw); } catch { throw new Error('Unreadable demo history. No saved data was changed. Clear this demo history explicitly to reset it.'); }
  if (!data || data.version!==1 || Object.keys(data).length!==2 || !Array.isArray(data.records) || data.records.length>20 || !data.records.every(validRecord) || new Set(data.records.map(x=>x.reference)).size!==data.records.length) throw new Error('Unreadable demo history. No saved data was changed. Clear this demo history explicitly to reset it.');
  return data.records;
}
export function saveInquiry(storage,id,uuid=()=>crypto.randomUUID(),details) {
  const item=fixtures.find(x=>x.id===id);
  if (!item || !item.available) throw new Error('This sample item is missing or sold. No inquiry was saved.');
  const records=readHistory(storage);
  if (records.length>=20) throw new Error('Demo history has 20 records. Clear this demo history to save another inquiry.');
  const reference='CM-'+uuid().toUpperCase();
  if (records.some(x=>x.reference===reference)) throw new Error('Could not create a unique reference. Please retry.');
  const record={reference,itemId:item.id,title:item.title,priceCents:item.priceCents,condition:item.condition,area:item.area,window:item.window,status:STATUS};
  if (details !== undefined) record.details = details;
  if (!validRecord(record)) throw new Error('Invalid demo record. No inquiry was saved.');
  storage.setItem(KEY,JSON.stringify({version:1,records:[record,...records]}));
  return record;
}
export function clearHistory(storage) {storage.removeItem(KEY);}
