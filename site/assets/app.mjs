import {match,normalize,toggle} from './model.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');
menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const filters=$('[data-filter]');
if(filters){const cards=[...document.querySelectorAll('[data-entry]')],season=$('#season'),kind=$('#kind'),query=$('#query');const params=new URLSearchParams(location.search);
for(const [k,el] of [['season',season],['kind',kind],['query',query]]){const v=params.get(k)||'';if(k==='query')el.value=v.slice(0,120);else if([...el.options].some(o=>o.value===v))el.value=v}
function render(){const visible=new Set(match(cards.map(c=>c.dataset),season.value,kind.value,query.value).map(e=>e.slug));cards.forEach(c=>c.hidden=!visible.has(c.dataset.slug));$('[data-results]').textContent=visible.size+' of '+cards.length+' observations';$('[data-empty]').hidden=visible.size!==0}
function reset(){season.value='';kind.value='';query.value='';render()}for(const el of [season,kind,query])el.addEventListener('input',render);$('[data-reset]').addEventListener('click',reset);$('[data-empty-reset]').addEventListener('click',reset);render();filters.hidden=false}
const ids=document.body.dataset.roster.split(','),key='contour-common-reading-list-v1',status=$('[data-status]'),buttons=[...document.querySelectorAll('[data-save]')],cards=[...document.querySelectorAll('[data-saved]')],clear=$('[data-clear]');let list=[],available=true;
function read(){try{const raw=localStorage.getItem(key);const value=raw===null?[]:JSON.parse(raw);list=normalize(value,ids);if(raw!==null&&JSON.stringify(value)!==JSON.stringify(list))status.textContent='Unknown or duplicate entries were ignored.'}catch{list=[];status.textContent='Saved list could not be read. A fresh local list is available.'}}
function write(){try{localStorage.setItem(key,JSON.stringify(list));available=true}catch{available=false}}
function render(){ $('[data-count]').textContent=String(list.length);buttons.forEach(b=>{const saved=list.includes(b.dataset.save);b.hidden=false;b.setAttribute('aria-pressed',String(saved));b.textContent=saved?'Remove from reading list':'Save to reading list'});cards.forEach(c=>c.hidden=!list.includes(c.dataset.saved));if(clear){clear.hidden=false;clear.disabled=!list.length;$('[data-saved-empty]').hidden=!!list.length}}
read();render();buttons.forEach(b=>b.addEventListener('click',()=>{const saved=list.includes(b.dataset.save);list=toggle(list,b.dataset.save,ids);write();render();status.textContent=(saved?'Removed from':'Added to')+' reading list.'+(available?'':' Storage unavailable; current tab only.')}));
if(clear)clear.addEventListener('click',()=>{list=[];write();render();status.textContent='Reading list cleared.'+(available?'':' Storage unavailable; current tab only.')});window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();render()}});
