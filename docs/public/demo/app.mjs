import {readFilters, writeFilters} from './filter-session.mjs';
import {fixtures, money, filterItems, readHistory, saveInquiry, clearHistory, KEY} from './model.mjs?v=inquiry-details';
const root=document.querySelector('#app'), mode=document.body.dataset.mode;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art=kind=>`<svg viewBox="0 0 240 150" role="img" aria-label="Sample ${kind} illustration"><rect x="1" y="1" width="238" height="148" rx="12" fill="#d9e2df"/>${kind==='calculator'?'<rect x="80" y="19" width="80" height="113" rx="9" fill="#253b37"/><rect x="90" y="31" width="60" height="24" rx="3" fill="#dce0ed"/><path d="M94 73h10m12 0h10m12 0h8M94 91h10m12 0h10m12 0h8M94 109h10m12 0h10m12 0h8" stroke="#f3f0e9" stroke-width="8"/>':kind==='book'?'<path d="M75 30h90v95H75z" fill="#253b37"/><path d="M90 48h60M90 63h45M90 105h60" stroke="#dce0ed" stroke-width="5"/>':'<path d="M95 30h50l20 40H75z" fill="#253b37"/><path d="M120 70v50m-32 0h64" stroke="#253b37" stroke-width="8"/>'}</svg>`;
const storefront=mode==='a'||mode==='detail';
const listingPhoto=x=>`<img class="listing-photo" src="demo/photos/${x.id}.jpg?v=3" alt="Sample photo of the ${esc(x.title.toLowerCase())}" width="512" height="512">`;
const status='<span class="badge">Unconfirmed — demo inquiry only</span>';
function pickup(x){return `<dl><div><dt>Seller-proposed general area</dt><dd>${esc(x.area??'Area not supplied')}</dd></div><div><dt>Proposed time</dt><dd>${esc(x.window??'Time to be agreed')}</dd></div></dl>`;}
function buyerDetails(details) {
 return `<h3>Your inquiry details</h3><dl>
  <div><dt>Demo buyer</dt><dd class="sent-message">${esc(details.buyer || 'Demo Buyer')}</dd></div>
  <div><dt>Your proposed offer</dt><dd>${details.offerCents === null ? 'No offer entered' : money(details.offerCents)}</dd></div>
  <div><dt>Your preferred pickup time</dt><dd>${esc(details.pickupTime || 'No preference')}</dd></div>
  ${details.message ? `<div><dt>Your question or note</dt><dd class="sent-message">${esc(details.message)}</dd></div>` : ''}
 </dl>`;
}
function facts(x){return `<p class="price">${money(x.priceCents)} <small>demo price</small></p><p><strong>Condition and limitations</strong><br>${esc(x.condition)}</p><p>Item ID: ${esc(x.id??x.itemId)}</p>${pickup(x)}`;}
function detail(x){
 if(!x || !x.available)return '<div class="notice" role="alert">This sample item is missing or sold. No inquiry can be saved.</div><a href="demo-a.html">Return to available items</a>';
 return `<div class="detail-content"><div>${mode==='detail'?listingPhoto(x):art(x.kind)}<p class="badge">Available — sample listing</p></div><div><h2>${esc(x.title)}</h2>${facts(x)}<p class="hint">A proposal is not an agreement. No location has been inspected or approved by this demo.</p><button class="primary" data-preview="${x.id}">Review demo inquiry</button></div></div>`;
}
root.innerHTML=`<div class="demo-banner">Classroom demo · Fictional listings · No seller contact, booking or payment</div><header class="wrap"><a class="brand" href="${storefront?'demo-a.html':'build.html'}">Campus<span>${storefront?' Marketplace':'Marketplace'}</span></a><nav aria-label="Demo navigation"><a href="demo-a.html" ${mode==='a'?'aria-current="page"':''}>A · Cards</a><a href="demo-b.html" ${mode==='b'?'aria-current="page"':''}>B · List</a><a href="demo-history.html" ${mode==='history'?'aria-current="page"':''}>Inquiry history</a><a href="build.html">Build record</a></nav></header><main id="main" class="wrap" tabindex="-1"></main><footer class="wrap"><p>Independent student prototype · Not affiliated with NJIT.</p><p>Fictional data only. Search filters are remembered separately for A and B in this tab; Reset filters clears them. Saved inquiries stay in this browser on this site. Clearing site data or changing devices can remove or hide them.</p><a href="research.html">Research</a> · <a href="plan.html">Plan</a> · <a href="https://github.com/vvm3-IT/campus-marketplace">Repository</a></footer><dialog id="preview" aria-labelledby="preview-title"><h2 id="preview-title">Review demo inquiry</h2><div id="preview-facts"></div>${mode==='detail'?`<form id="inquiry-fields" class="inquiry-message" aria-describedby="inquiry-message-help">
  <p class="hint" id="inquiry-message-help">Use fictional details. These optional fields are saved with your inquiry in this browser.</p>
  <p><label for="buyer-name">Demo buyer name</label><input id="buyer-name" maxlength="60" placeholder="Alex (demo name)" autocomplete="off"></p>
  <p><label for="offer-price">Your offer ($)</label><input id="offer-price" type="number" min="0.01" max="9999.99" step="0.01" inputmode="decimal" placeholder="Enter an amount" aria-describedby="offer-help"><span class="hint" id="offer-help">This is a proposed price for the simulation.</span></p>
  <p><label for="pickup-time">Preferred pickup time</label><select id="pickup-time"><option value="">No preference</option><option>Weekday morning</option><option>Weekday afternoon</option><option>Weekday evening</option><option>Weekend</option></select></p>
  <label for="inquiry-message">Question or note for the seller</label><textarea id="inquiry-message" rows="3" maxlength="500" placeholder="Would you take my offer?"></textarea>
</form>`:'<p><strong>Demo Buyer</strong> · fixed fictional identity</p>'}${status}<p>Saving only creates a record in this browser. It does not contact a seller, reserve an item, agree a meeting, or take payment.</p><p id="save-error" role="alert"></p><div class="actions"><button id="cancel-preview">Cancel</button><button class="primary" id="save">Save demo inquiry</button></div></dialog>`;
const main=document.querySelector('main'), dialog=document.querySelector('dialog');
const inquiryFields=document.querySelector('#inquiry-fields');
inquiryFields?.addEventListener('submit',event=>event.preventDefault());
let selected=null, pending=false, saved=false, opener=null;
function preview(id,button){
 selected=id; opener=button; saved=false;
 const item=fixtures.find(x=>x.id===id && x.available);
 document.querySelector('#preview-facts').innerHTML=item?`<h3>${esc(item.title)}</h3>${facts(item)}`:'<p>Invalid or sold item.</p>';
 inquiryFields?.reset();
 if(inquiryFields && item)document.querySelector('#offer-price').placeholder=(item.priceCents/100).toFixed(2);
 document.querySelector('#save-error').textContent='';
 document.querySelector('#save').disabled=!item;
 dialog.showModal(); document.querySelector('#cancel-preview').focus();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-preview]');if(b)preview(b.dataset.preview,b);});
document.querySelector('#cancel-preview').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{if(!saved && opener?.isConnected)opener.focus();});
document.querySelector('#save').addEventListener('click',()=>{
 if(pending || saved || (inquiryFields && !inquiryFields.reportValidity()))return;
 pending=true; const button=document.querySelector('#save'); button.disabled=true;
 try{
  let details;
  if (inquiryFields) {
   const offer = document.querySelector('#offer-price').valueAsNumber;
   details = {
    buyer: document.querySelector('#buyer-name').value.trim(),
    offerCents: Number.isFinite(offer) ? Math.round(offer * 100) : null,
    pickupTime: document.querySelector('#pickup-time').value,
    message: document.querySelector('#inquiry-message').value.trim()
   };
  }
  const record = saveInquiry(window.localStorage, selected, undefined, details);
  const summary = record.details ? buyerDetails(record.details) : '';
  saved = true;
  dialog.close(); main.innerHTML=`<section class="panel" id="saved" tabindex="-1" aria-labelledby="saved-title"><p class="eyebrow">Saved in your browser</p><h1 id="saved-title">Your demo inquiry</h1><p class="reference">${esc(record.reference)}</p><h2>${esc(record.title)}</h2>${facts(record)}${status}${summary}<p>No seller has been contacted. No pickup, reservation, payment or sale has occurred.</p><div class="actions"><a class="primary" href="demo-history.html">Find it in inquiry history</a><a href="demo-${mode==='b'?'b':'a'}.html">Start another demo inquiry</a></div></section>`;document.querySelector('#saved').focus();
 }catch(error){document.querySelector('#save-error').textContent='Could not save. '+(error.message.startsWith('Unreadable')||error.message.startsWith('Demo history')||error.message.startsWith('This sample')?error.message:'Allow browser storage and try again. No inquiry is confirmed.');button.disabled=false;}
 finally{pending=false;}
});
if(mode==='a'||mode==='b'){
 main.innerHTML=`${mode==='a'?`<section class="store-hero"><p class="eyebrow">NJIT student marketplace demo</p><h1>Shop campus listings</h1><p>Browse secondhand calculators, notebooks, and dorm essentials.</p></section>`:`<section class="intro"><p class="eyebrow">Version ${mode.toUpperCase()} · ${mode==='a'?'Cards and detail':'List and inline detail'}</p><h1>Useful things.<br>A second chapter.</h1><p>Browse used essentials, understand the details, and save a demo inquiry.</p><div class="task"><strong>Try the same task:</strong> find the available $25 calculator within a $30 budget, review its condition and proposed pickup, then save and find your inquiry after reloading.</div></section>`}<section class="filters" aria-label="Filter sample listings"><div><label for="query">Search items</label><input id="query" type="search" placeholder="Try calculator"></div><div><label for="category">Category</label><select id="category"><option value="">All categories</option><option>Calculators</option><option>Books</option><option>Home</option></select></div><div><label for="budget">Maximum demo price ($)</label><input id="budget" type="number" min="0" step="0.01" placeholder="No limit" aria-describedby="budget-help"></div><button id="reset">Reset filters</button><p id="budget-help" class="hint">Available sample items only. Budget must be zero or more.</p></section><p id="result-count" role="status"></p><section id="results" class="${mode==='a'?'cards':'rows'}" aria-label="Available sample listings"></section><section class="guidance"><h2>Before you make an inquiry</h2><p>Read the condition and limitations. Pickup areas and times are seller proposals, not agreements or approved locations. An available label describes a sample item; it does not reserve it.</p><p>This useful guidance is free to read. No sign-up or personal details required.</p></section>`;
 const remembered=readFilters(mode);
 for(const id of ['query','category','budget'])document.querySelector('#'+id).value=remembered[id];
 function render(){
  const query=document.querySelector('#query').value, category=document.querySelector('#category').value, budget=document.querySelector('#budget').value;
  writeFilters(mode,{query,category,budget});
  const invalid=budget!=='' && (!Number.isFinite(Number(budget))||Number(budget)<0);
  document.querySelector('#budget').setAttribute('aria-invalid',String(invalid));
  const items=filterItems({query,category,budget});document.querySelector('#result-count').textContent=invalid?'Enter a budget of zero or more.':items.length+' available sample item'+(items.length===1?'':'s')+'.';
  document.querySelector('#results').innerHTML=items.length?items.map(x=>mode==='a'?`<article class="card">${listingPhoto(x)}<div class="card-body"><p class="price">${money(x.priceCents)}</p><h2><a href="demo-detail.html?item=${x.id}&from=a">${x.title}</a></h2><small>${x.category} · Used</small><p>${esc(x.condition)}</p><span class="badge">Available — sample listing</span><a class="item-link" href="demo-detail.html?item=${x.id}&from=a">View ${x.title}</a></div></article>`:`<details class="row"><summary><span><strong>${x.title}</strong><small>${x.category} · Available — sample listing</small></span><span class="price">${money(x.priceCents)}</span><span class="expand-label">View details</span></summary>${detail(x)}</details>`).join(''):'<div class="panel"><h2>No matching items</h2><p>Try a broader search or clear your filters to see all available sample listings.</p><button type="button" data-reset-filters>Clear all filters</button></div>';
 }
 for(const id of ['query','category','budget'])document.querySelector('#'+id).addEventListener('input',render);
 function resetFilters(){
  for(const id of ['query','category','budget'])document.querySelector('#'+id).value='';
  render();
  document.querySelector('#query').focus();
 }
 document.querySelector('#reset').addEventListener('click',resetFilters);
 document.querySelector('#results').addEventListener('click',event=>{
  if(event.target.closest('[data-reset-filters]'))resetFilters();
 });
 render();
}else if(mode==='detail'){
 const id=new URLSearchParams(location.search).get('item');
 main.innerHTML=`<a class="back" href="demo-a.html">Back to cards</a><h1>Item details</h1><section class="panel">${detail(fixtures.find(x=>x.id===id))}</section>`;
}else{
 main.innerHTML=`<section class="intro"><p class="eyebrow">Your browser only</p><h1>Inquiry history</h1><p>Review your saved reference, original listing price, and any buyer details you entered. Both versions share this history. No seller has been contacted.</p></section><div class="actions"><button id="refresh">Refresh history</button><button id="clear">Clear demo inquiries</button></div><div id="clear-prompt" class="notice" hidden><p>Remove all demo inquiries stored by this prototype in this browser? Unrelated browser data will remain.</p><button id="confirm-clear">Yes, clear demo inquiries</button> <button id="keep">Keep history</button></div><p id="history-status" role="status"></p><div id="history-list"></div>`;
 const render=()=>{
  const list=document.querySelector('#history-list');list.replaceChildren();
  try{const records=readHistory(window.localStorage);document.querySelector('#history-status').textContent=records.length+' saved demo inquir'+(records.length===1?'y.':'ies.');
  list.innerHTML=records.map(x=>`<article class="panel history-record"><h2>${esc(x.title)}</h2><p class="reference">${esc(x.reference)}</p>${facts(x)}${x.details ? buyerDetails(x.details) : '<p class="hint">No buyer details were saved for this inquiry.</p>'}${status}<p>Saved in this browser only. No reservation or agreed pickup.</p></article>`).join('');
  }catch{document.querySelector('#history-status').textContent='History cannot be read. No data was overwritten. Allow browser storage or explicitly clear this demo history to reset unreadable data.';}
 };
 document.querySelector('#refresh').addEventListener('click',render);
 document.querySelector('#clear').addEventListener('click',()=>{document.querySelector('#clear-prompt').hidden=false;document.querySelector('#keep').focus();});
 document.querySelector('#keep').addEventListener('click',()=>{document.querySelector('#clear-prompt').hidden=true;document.querySelector('#clear').focus();});
 document.querySelector('#confirm-clear').addEventListener('click',()=>{try{clearHistory(window.localStorage);document.querySelector('#clear-prompt').hidden=true;render();document.querySelector('#clear').focus();}catch{document.querySelector('#history-status').textContent='History could not be cleared. Browser storage is unavailable.';}});
 window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)render();});render();
}
