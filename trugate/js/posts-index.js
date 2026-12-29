// Shared, read-only article index for the room and the lightweight Pocket page.
(() => {
 'use strict';
 const collator = new Intl.Collator('ms', {numeric:true, sensitivity:'base'});
 const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase('ms').trim();
 const chronological = (a,b) => a.date.localeCompare(b.date) || a.id-b.id;
 function validPosts(rows) {
  if (!Array.isArray(rows) || rows.length > 500) return null;
  const seen = new Set(), posts = [];
  for (const row of rows) {
   if (!row || typeof row !== 'object') return null;
   const id = row.id, title = row.title, date = row.date, tag = row.tag, img = row.img;
   if (!Number.isSafeInteger(id) || id < 1 || seen.has(id) ||
    typeof title !== 'string' || !title.trim() || title.length > 160 ||
    typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    typeof tag !== 'string' || tag.length > 40 ||
    typeof img !== 'string' || img.length > 2048 ||
    !(row.text === null || typeof row.text === 'string' && row.text.length <= 100000)) return null;
   const parsed = new Date(date+'T00:00:00Z');
   if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== date) return null;
   seen.add(id);
   posts.push({id,title,date,tag:tag || 'Lain',img,text:row.text});
  }
  return posts;
 }
 function indexRows(rows) {
  // Match the room's global case numbers even while filtering by category.
  return [...rows].sort(chronological).map((row,i)=>({...row,caseNo:i+1})).reverse();
 }
 function filterRows(rows,query,tag='') {
  const clean=normalize(query);
  const exactCase=clean.match(/^(?:case\s*#?\s*|#)(\d+)$/);
  const terms=clean.split(/\s+/).filter(Boolean);
  return rows.filter(row=>{
   if (tag && row.tag !== tag) return false;
   if(exactCase)return row.caseNo===Number(exactCase[1]);
   const haystack=normalize(row.title+' '+row.tag+' '+row.date+' case #'+row.caseNo+' '+row.caseNo);
   return terms.every(term=>haystack.includes(term));
  });
 }
 function blocks(text) {
  return String(text ?? '').replace(/\r\n?/g,'\n').split(/\n{2,}/).map(s=>s.trim()).filter(Boolean)
   .map(s=>s.startsWith('## ')?{h:s.slice(3).trim()}:{p:s});
 }
 function imageSource(value,base=location.href) {
  if (!value) return '';
  if (['a','b','c'].includes(value)) return 'assets/post-art-'+value+'.svg';
  try {
   const url=new URL(value,base), origin=new URL(base).origin;
   if (url.protocol==='https:' || url.protocol==='http:' && url.origin===origin) return url.href;
   if (url.protocol==='file:' && new URL(base).protocol==='file:' && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(value)) return url.href;
  } catch {}
  return '';
 }
 const formatDate = date => new Intl.DateTimeFormat('ms-MY',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
 function element(tag,cls,text) {
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
 }
 // Identical public GET contract to the original archive, with a bounded request.
 async function fetchArticle(id,signal) {
  const response=await fetch('/api/posts?id='+id,{cache:'no-store',signal});
  if(!response.ok)throw Error('Post unavailable');
  const post=validPosts([(await response.json()).post])?.[0];
  if(!post || post.id!==id || typeof post.text!=='string')throw Error('Invalid post');
  return post;
 }
 function mount(root,{onRetry=()=>{},onSelection=()=>{},pocket=false}={}) {
  let rows=[],state='loading',active=null,request=null,trigger=null;
  const listView=element('section','pi-list-view');
  const controls=element('div','pi-controls');
  const searchLabel=element('label','pi-field');searchLabel.append(element('span','', 'Cari post'));
  const search=element('input','pi-search');search.type='search';search.placeholder='Tajuk, kategori atau Case #…';search.autocomplete='off';searchLabel.append(search);
  const tagLabel=element('label','pi-field pi-category');tagLabel.append(element('span','','Kategori'));
  const tags=element('select','pi-tags');tagLabel.append(tags);controls.append(searchLabel,tagLabel);
  const status=element('p','pi-status');status.setAttribute('role','status');
  const retry=element('button','pi-action','Cuba lagi');retry.type='button';retry.hidden=true;
  retry.addEventListener('click',onRetry);
  const list=element('ul','pi-list');
  const reader=element('section','pi-reader');reader.hidden=true;
  const toolbar=element('div','pi-reader-toolbar');
  const back=element('button','pi-action','‹ Semua post');back.type='button';
  toolbar.append(back);
  const pocketLink=element('a','pi-action','Pocket Mode ↗');
  if(!pocket)toolbar.append(pocketLink);
  const article=element('article','pi-paper');
  const meta=element('p','pi-meta');
  const title=element('h2','pi-title');title.tabIndex=-1;
  const body=element('div','pi-text');
  article.append(meta,title,body);reader.append(toolbar,article);
  listView.append(controls,status,retry,list);root.replaceChildren(listView,reader);
  function render() {
   list.replaceChildren();
   retry.hidden=state!=='error';
   search.disabled=tags.disabled=state!=='ready';
   if (state==='loading') {status.textContent='Memuatkan post…';return;}
   if (state==='error') {status.textContent='Post tidak dapat dimuatkan. Cuba lagi.';return;}
   if (state==='legacy') {status.textContent='Pocket Mode memerlukan post awam melalui pelayan. Buka bilik untuk kandungan tempatan.';return;}
   const matched=filterRows(rows,search.value,tags.value);
   status.textContent=matched.length+' / '+rows.length+' post'+(!matched.length?' · Tiada padanan.':'');
   const fragment=document.createDocumentFragment();
   for(const row of matched) {
    const li=element('li','pi-row');
    const btn=element('button','pi-post');btn.type='button';btn.dataset.id=String(row.id);
    const details=element('span','pi-post-info');
    details.append(element('span','pi-post-meta','CASE #'+row.caseNo+' · '+formatDate(row.date)),element('strong','pi-post-title',row.title));
    btn.append(details,element('span','pi-badge',row.tag),element('span','pi-chevron','›'));
    btn.lastChild.setAttribute('aria-hidden','true');li.append(btn);fragment.append(li);
   }
   list.append(fragment);
  }
  function setPosts(posts,nextState='ready') {
   rows=indexRows(posts);
   state=nextState;
   const previous=tags.value;
   tags.replaceChildren(new Option('Semua',''));
   for(const tag of [...new Set(rows.map(p=>p.tag))].sort(collator.compare))tags.add(new Option(tag,tag));
   tags.value=[...tags.options].some(o=>o.value===previous)?previous:'';
   render();
  }
  function cancelRequest() {if(request){request.abort();request=null;}}
  function showList({focus=true,notify=true}={}) {
   cancelRequest();active=null;reader.hidden=true;listView.hidden=false;
   if(notify)onSelection(null);
   if(focus) {
    const target=trigger && list.contains(trigger)?trigger:search;
    target.focus();
   }
   trigger=null;
  }
  function renderBody(post) {
   body.replaceChildren();
   for (const block of blocks(post.text)) {
    if(block.h)body.append(element('h3','',block.h));
    else body.append(element('p','',block.p));
   }
   const src=imageSource(post.img);
   if(src) {
    const img=element('img','pi-article-image');img.alt='Ilustrasi post';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.src=src;
    img.addEventListener('error',()=>img.remove(),{once:true});body.append(img);
   }
   if(!body.childElementCount)body.append(element('p','','Tiada kandungan.'));
  }
  async function open(id,{focus=true,from=undefined}={}) {
   const row=rows.find(p=>p.id===id);
   if(!row)return false;
   cancelRequest();
   if(from)trigger=from;
   active=id;listView.hidden=true;reader.hidden=false;
   title.textContent=row.title;meta.textContent='CASE #'+row.caseNo+' · '+formatDate(row.date)+' · '+row.tag;
   pocketLink.href='pocket.html?post='+id;
   body.textContent='Memuatkan post…';
   onSelection(id);
   if(focus)title.focus();
   if(typeof row.text==='string'){renderBody(row);return true;}
   const controller=new AbortController();request=controller;
   const timeout=setTimeout(()=>controller.abort(),12000);
   try {
    const post=await fetchArticle(id,controller.signal);
    if(request!==controller || active!==id)return false;
    row.text=post.text;row.img=post.img;
    title.textContent=post.title;
    meta.textContent='CASE #'+row.caseNo+' · '+formatDate(post.date)+' · '+post.tag;
    renderBody(post);
    return true;
   } catch {
    if(request!==controller || active!==id)return false;
    body.replaceChildren(element('p','','Post tidak dapat dimuatkan atau tidak lagi diterbitkan.'));
    const button=element('button','pi-action','Cuba lagi');button.type='button';
    button.addEventListener('click',()=>open(id));body.append(button);
    return false;
   } finally {
    clearTimeout(timeout);
    if(request===controller)request=null;
   }
  }
  search.addEventListener('input',render);
  tags.addEventListener('change',render);
  list.addEventListener('click',event=>{
   const button=event.target.closest('button[data-id]');
   if(button)open(Number(button.dataset.id),{from:button});
  });
  back.addEventListener('click',()=>showList());
  setPosts([], 'loading');
  return {setPosts,open,reset:()=>showList({focus:false,notify:false}),focusSearch:()=>search.focus({preventScroll:true})};
 }
 globalThis.ITrugatePostIndex={validPosts,indexRows,filterRows,blocks,imageSource,mount};
})();
