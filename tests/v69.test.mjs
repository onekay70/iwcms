import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const root = new URL('../trugate/', import.meta.url);
const source = readFileSync(new URL('js/room-content.js',root),'utf8');
const room = readFileSync(new URL('js/room.js',root),'utf8');
const key = 'tg_personal_corner_v1';
function fixture({locks = true, initial = null, fail = false} = {}) {
 let raw = initial, chain = Promise.resolve();
 const tabs = [], lockRequests = [];
 function storage(tab) {
  return {
   getItem(k) { assert.equal(k,key); return raw; },
   setItem(k,value) {
    assert.equal(k,key);
    if (fail) throw new Error('QuotaExceeded');
    raw = value;
    for(const other of tabs) if(other !== tab) other.storageEvent({key:k});
   }
  };
 }
 const lock = {request(name, fn) {
  lockRequests.push(name);
  const job = chain.then(fn);
  chain = job.catch(()=>{});
  return job;
 }};
 function tab() {
  const els=new Map(), events={};
  class El {
   constructor(){this.listeners={};this.value='';this.innerHTML='';this.textContent='';}
   addEventListener(e,f){this.listeners[e]=f}
   setCustomValidity(v){this.validity=v} focus(){} reportValidity(){}
   reset(){for(const id of ['#personal-name','#personal-url']) $(id).value='';}
   showModal(){this.open=true}
  }
  const $=id=>{if(!els.has(id))els.set(id,new El());return els.get(id)};
  const t={storageEvent:e=>events.storage(e), $,
   async add(label,kind='collection',url='') {
    $('#personal-name').value=label;$('#personal-kind').value=kind;$('#personal-url').value=url;
    await $('#personal-form').listeners.submit({preventDefault(){}});
   },
   async action(id,kind) {
    await $('#personal-corner').listeners.click({target:{closest:()=>({dataset:{[kind+'Item']:id}})}});
   },
   async saveResource(index) {
    await $('#explore-links').listeners.click({target:{closest:()=>({dataset:{saveResource:String(index)}})}});
   }
  };
  tabs.push(t);
  runInNewContext(source,{$,URL,localStorage:storage(t),navigator:locks?{locks:lock}:{},window:{addEventListener:(e,f)=>events[e]=f},mode:null,ov:null,esc:String});
  return t;
 }
 return {tab, list:()=>JSON.parse(raw), raw:()=>raw, lockRequests};
}

test('two stale tabs retain both sequential adds; other tab refreshes',async()=>{
 const f=fixture(), a=f.tab(), b=f.tab();
 await a.add('One'); await b.add('Two','wishlist');
 assert.deepEqual(f.list().map(x=>x.name),['Two','One']);
 assert.match(a.$('#personal-wishlist').innerHTML,/Two/);
 assert.match(b.$('#personal-collection').innerHTML,/One/);
});
test('simultaneous additions serialize; same resource saved once',async()=>{
 const f=fixture(), a=f.tab(), b=f.tab();
 await Promise.all([a.add('A'),b.add('B')]);
 await Promise.all([a.saveResource(0),b.saveResource(0)]);
 assert.equal(f.list().length,3);
 assert.equal(f.list().filter(x=>x.name==='MDN Web Docs').length,1);
 assert.ok(f.lockRequests.every(k=>k===key));
});
test('edit preserves ID and a different tab’s changes',async()=>{
 const f=fixture(), a=f.tab(), b=f.tab();
 await a.add('Original'); const id=f.list()[0].id;
 await a.action(id,'edit'); await b.add('Other','wishlist'); await a.add('Edited','collection','https://example.invalid');
 assert.deepEqual(f.list().map(x=>x.name),['Edited','Other']);
 assert.equal(f.list()[0].id,id);
 assert.equal(f.list()[0].url,'https://example.invalid/');
});
test('stale edit cannot resurrect concurrently deleted item',async()=>{
 const f=fixture(), a=f.tab(), b=f.tab();
 await a.add('Original'); const id=f.list()[0].id;
 await a.action(id,'edit'); await b.action(id,'delete'); await a.add('Edited');
 assert.deepEqual(f.list(),[]);
 assert.match(a.$('#personal-status').textContent,/telah dibuang/);
});
test('legacy list restored, no-lock sequential fallback preserves other records',async()=>{
 const f=fixture({locks:false,initial:JSON.stringify([{id:'legacy',name:'Legacy',kind:'wishlist',url:''}])}), a=f.tab(), b=f.tab();
 await a.add('A'); await b.add('B');
 assert.deepEqual(f.list().map(x=>x.name),['B','A','Legacy']);
 assert.equal(f.lockRequests.length,0);
});
test('invalid scheme rejected, valid blank URL allowed',async()=>{
 const f=fixture(),a=f.tab(); await a.add('Invalid','collection','javascript:alert(1)');
 assert.equal(f.raw(),null);
 assert.match(a.$('#personal-url').validity,/http/);
 await a.add('No link');assert.equal(f.list()[0].url,'');
});
test('corrupt storage left intact, session-only mode remains usable',async()=>{
 const f=fixture({initial:'{broken'}),a=f.tab();
 await a.add('Local'); await a.add('Still local','wishlist');
 assert.equal(f.raw(),'{broken');
 assert.match(a.$('#personal-status').textContent,/sesi ini sahaja/);
 assert.match(a.$('#personal-collection').innerHTML,/Local/);
 assert.match(a.$('#personal-wishlist').innerHTML,/Still local/);
});
test('quota failure preserves existing persistent data and in-memory changes',async()=>{
 const initial=JSON.stringify([{id:'old',name:'Old',kind:'collection',url:''}]);
 const f=fixture({initial,fail:true}),a=f.tab();
 await a.add('New');await a.add('Newer');
 assert.equal(f.raw(),initial);
 assert.match(a.$('#personal-collection').innerHTML,/Old/);
 assert.match(a.$('#personal-collection').innerHTML,/Newer/);
 assert.match(a.$('#personal-status').textContent,/sesi ini sahaja/);
});
const parser = {};
runInNewContext(room.match(/function blocks\(t\)\{[^\n]+\}/)[0],parser);
for(const sep of ['\n','\r\n','\r']) {
 test('article blocks parsed with '+JSON.stringify(sep),()=>{
  const text=['## Heading','','First paragraph','line 2','','## Second','','Second paragraph'].join(sep);
  assert.deepEqual(JSON.parse(JSON.stringify(parser.blocks(text))),[{h:'Heading'},{p:'First paragraph\nline 2'},{h:'Second'},{p:'Second paragraph'}]);
 });
}
test('blank article does not create phantom headings',()=>assert.equal(parser.blocks('\r\n\r\n   ').length,0));
test('archive renders native buttons with corresponding case ID and selected state',()=>{
 const stack = {}, fld = {};
 const ctx = {filt:()=>[{no:23,title:'First <case>'},{no:11,title:'Second'}],postSource:'d1',$:id=>id==='#astack'?stack:fld,FOLD:[['a','b'],['a','b'],['a','b'],['a','b']],ai:11,esc:s=>s.replaceAll('<','&lt;').replaceAll('>','&gt;')};
 runInNewContext(room.slice(room.indexOf('function renderStack()'),room.indexOf("$('#astack').addEventListener",room.indexOf('function renderStack()'))),ctx);
 ctx.renderStack();
 assert.match(stack.innerHTML,/<button type="button" class="fold " data-no="23" aria-pressed="false"[^>]*>.*First &lt;case&gt;/);
 assert.match(stack.innerHTML,/<button type="button" class="fold on" data-no="11" aria-pressed="true"[^>]*>.*Second/);
});
