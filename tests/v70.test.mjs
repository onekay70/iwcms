import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const root=new URL('../trugate/',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const ctx={URL};runInNewContext(read('js/posts-index.js'),ctx);
const api=ctx.ITrugatePostIndex;
const row=(id,date,title,tag='Nota',text=null)=>({id,date,title,tag,img:'',text});
const posts=[row(7,'2026-12-05','Panduan SEO','Panduan'),row(8,'2026-12-05','CSS Grid','Tutorial','## Heading\r\n\r\nText'),row(3,'2026-10-01','SEO Asas','Nota')];
const plain=value=>JSON.parse(JSON.stringify(value));
test('index case numbering matches chronological room ordering, newest first',()=>{
 assert.deepEqual(plain(api.indexRows(posts).map(p=>[p.id,p.caseNo])),[[8,3],[7,2],[3,1]]);
});
test('search filters titles, tags and exact displayed case numbers without renumbering',()=>{
 const index=api.indexRows(posts);
 assert.deepEqual(plain(api.filterRows(index,'  SEO ').map(p=>p.caseNo)),[2,1]);
 assert.equal(api.filterRows(index,'SEO','Nota')[0].id,3);
 assert.equal(api.filterRows(index,'Case #2')[0].id,7);
 assert.equal(api.filterRows(index,'#3')[0].id,8);
 assert.equal(api.filterRows(index,'case #23').length,0);
 assert.equal(api.filterRows(index,'Tutorial grid')[0].id,8);
 assert.equal(api.filterRows(index,'not found').length,0);
});
test('public metadata accepts null body, rejects invalid IDs, duplicated records and invalid dates',()=>{
 assert.equal(api.validPosts(posts).length,3);
 assert.equal(api.validPosts([posts[0],posts[0]]),null);
 assert.equal(api.validPosts([{...posts[0],id:'7'}]),null);
 assert.equal(api.validPosts([{...posts[0],date:'2026-02-31'}]),null);
 assert.equal(api.validPosts([{...posts[0],text:undefined}]),null);
 assert.equal(api.validPosts([row(1,'2026-12-05','<img onerror=alert(1)>')])[0].title,'<img onerror=alert(1)>');
});
test('reader normalizes Windows, Unix and legacy line endings',()=>{
 for(const sep of ['\r\n','\n','\r'])assert.deepEqual(plain(api.blocks(['## Tajuk','','Teks','baris 2'].join(sep))),[{h:'Tajuk'},{p:'Teks\nbaris 2'}]);
});
test('image paths keep original art and valid URLs, reject active content and insecure external URLs',()=>{
 const base='https://i.trugate.net/pocket';
 assert.equal(api.imageSource('a',base),'assets/post-art-a.svg');
 assert.equal(api.imageSource('https://example.invalid/x.png',base),'https://example.invalid/x.png');
 assert.equal(api.imageSource('assets/demo.png',base),'https://i.trugate.net/assets/demo.png');
 for(const bad of ['javascript:alert(1)','data:text/html,<script>alert(1)</script>','http://example.invalid/x'])assert.equal(api.imageSource(bad,base),'');
});
test('Pocket page loads only its shared reader and launcher; no scene or audio scripts',()=>{
 const html=read('pocket.html');
 assert.deepEqual([...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]),['js/posts-index.js?v=70','js/pocket.js?v=70']);
 assert.ok(!html.includes('room.js')&&!html.includes('assets/audio'));
 assert.match(html,/href="\.\/">← Teroka bilik/);
 assert.match(read('index.html'),/href="pocket.html" aria-label="Pocket Mode"/);
});
