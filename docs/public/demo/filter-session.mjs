const empty=()=>({query:'',category:'',budget:''});
const key=mode=>'campus-marketplace:filters:v1:'+mode;
export function readFilters(mode){
 try{
  const value=JSON.parse(window.sessionStorage.getItem(key(mode))??'null');
  if(!value || typeof value.query!=='string' || value.query.length>200 || !['','Calculators','Books','Home'].includes(value.category) || typeof value.budget!=='string' || value.budget.length>30 || value.budget!=='' && (!Number.isFinite(Number(value.budget)) || Number(value.budget)<0))return empty();
  return {query:value.query,category:value.category,budget:value.budget};
 }catch{return empty();}
}
export function writeFilters(mode,value){
 try{
  if(!value.query && !value.category && !value.budget)window.sessionStorage.removeItem(key(mode));
  else window.sessionStorage.setItem(key(mode),JSON.stringify({query:value.query.slice(0,200),category:value.category,budget:value.budget.slice(0,30)}));
 }catch{/* Browsing still works if session storage is unavailable. */}
}
