(() => {
 'use strict';
 const root=document.querySelector('#pocket-index');
 const initial=Number(new URL(location.href).searchParams.get('post'));
 let pending=Number.isSafeInteger(initial)&&initial>0?initial:null;
 let loading=false;
 const index=ITrugatePostIndex.mount(root,{pocket:true,onRetry:load,onSelection:id=>{
  document.body.classList.toggle('pocket-reading',id!==null);
  const url=new URL(location.href);
  if(id)url.searchParams.set('post',String(id));else url.searchParams.delete('post');
  try {history.replaceState(null,'',url);} catch {}
 }});
 async function load() {
  if(loading)return;
  loading=true;
  index.setPosts([],'loading');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),12000);
  try {
   const response=await fetch('/api/posts?view=shelf',{cache:'no-store',signal:controller.signal});
   if(!response.ok)throw Error('Post index unavailable');
   const data=await response.json();
   if(data.source==='legacy'){index.setPosts([],'legacy');return;}
   const posts=data.source==='d1'?ITrugatePostIndex.validPosts(data.posts):null;
   if(!posts)throw Error('Invalid post index');
   index.setPosts(posts);
   if(pending) {
    const id=pending;pending=null;
    if(posts.some(post=>post.id===id))index.open(id,{focus:false});
    else {
     const status=root.querySelector('.pi-status');
     status.textContent='Post #'+id+' tidak tersedia. '+status.textContent;
    }
   }
  } catch {index.setPosts([],'error');}
  finally {clearTimeout(timeout);loading=false;}
 }
 load();
})();
