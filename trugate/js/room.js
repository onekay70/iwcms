const ARTS={"a": "<svg viewBox=\"0 0 320 208\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"aga\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f6b98b\"/><stop offset=\"1\" stop-color=\"#fde7b8\"/></linearGradient></defs><rect width=\"320\" height=\"208\" fill=\"url(#aga)\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"29.120000000000005\" fill=\"#fff6d6\" opacity=\".92\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"49.92\" fill=\"#fff6d6\" opacity=\".25\"/><path d=\"M0 114.4 L57.599999999999994 74.88 L96.0 104.0 L144.0 62.4 L198.4 108.16 V208 H0Z\" fill=\"#c97a5a\" opacity=\".55\"/><path d=\"M0 128.96 C80.0 83.2 144.0 104.0 192.0 114.4 C256.0 93.60000000000001 288.0 104.0 320 104.0 V208 H0Z\" fill=\"#c97a5a\"/><path d=\"M0 166.4 C96.0 141.44 192.0 162.24 320 145.6 V208 H0Z\" fill=\"#8c9a6a\"/><circle cx=\"32\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"70\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"109\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"147\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"186\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"224\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"262\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/></svg>", "b": "<svg viewBox=\"0 0 320 208\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"agb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9ed0e8\"/><stop offset=\"1\" stop-color=\"#e9f4f2\"/></linearGradient></defs><rect width=\"320\" height=\"208\" fill=\"url(#agb)\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"29.120000000000005\" fill=\"#fff6d6\" opacity=\".92\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"49.92\" fill=\"#fff6d6\" opacity=\".25\"/><path d=\"M0 114.4 L57.599999999999994 74.88 L96.0 104.0 L144.0 62.4 L198.4 108.16 V208 H0Z\" fill=\"#5f8f6a\" opacity=\".55\"/><path d=\"M0 128.96 C80.0 83.2 144.0 104.0 192.0 114.4 C256.0 93.60000000000001 288.0 104.0 320 104.0 V208 H0Z\" fill=\"#5f8f6a\"/><path d=\"M0 166.4 C96.0 141.44 192.0 162.24 320 145.6 V208 H0Z\" fill=\"#3d6b4a\"/><circle cx=\"32\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"70\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"109\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"147\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"186\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"224\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"262\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/></svg>", "c": "<svg viewBox=\"0 0 320 208\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"agc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa8d6\"/><stop offset=\"1\" stop-color=\"#f2e6c8\"/></linearGradient></defs><rect width=\"320\" height=\"208\" fill=\"url(#agc)\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"29.120000000000005\" fill=\"#fff6d6\" opacity=\".92\"/><circle cx=\"224.0\" cy=\"72.8\" r=\"49.92\" fill=\"#fff6d6\" opacity=\".25\"/><path d=\"M0 114.4 L57.599999999999994 74.88 L96.0 104.0 L144.0 62.4 L198.4 108.16 V208 H0Z\" fill=\"#5d7fa6\" opacity=\".55\"/><path d=\"M0 128.96 C80.0 83.2 144.0 104.0 192.0 114.4 C256.0 93.60000000000001 288.0 104.0 320 104.0 V208 H0Z\" fill=\"#5d7fa6\"/><path d=\"M0 166.4 C96.0 141.44 192.0 162.24 320 145.6 V208 H0Z\" fill=\"#e8c27a\"/><circle cx=\"32\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"70\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"109\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"147\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"186\" cy=\"158\" r=\"12\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"224\" cy=\"166\" r=\"15\" fill=\"#2f5d3a\" opacity=\".85\"/><circle cx=\"262\" cy=\"150\" r=\"9\" fill=\"#2f5d3a\" opacity=\".85\"/></svg>"};
const SETTINGS_DEF={ss:true,idle:15,type:'stars'};
const $=s=>document.querySelector(s),stage=$('#stage'),screen=$('#screen'),ui=$('#ui'),hint=$('#hint'),vista=$('#vista');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SETTINGS={...SETTINGS_DEF},hasLocalSet=false;
let siteSettings=null;
function cleanSettings(s){
 const o={};
 if(s&&typeof s==='object'&&!Array.isArray(s)){
  if(typeof s.ss==='boolean')o.ss=s.ss;
  if(s.idle!==undefined&&Number.isFinite(Number(s.idle)))o.idle=Math.min(3600,Math.max(3,Math.floor(Number(s.idle))));
  if(['stars','logo','clock'].includes(s.type))o.type=s.type;
 }
 return o;
}
try{const raw=localStorage.getItem('tg_settings');if(raw){Object.assign(SETTINGS,cleanSettings(JSON.parse(raw)));hasLocalSet=true}}catch(e){}
const SLOTS=document.querySelectorAll('.slot').length;
const PAL_BOOK=[['#7b2d3a','#a8485a'],['#1f4e5f','#3a7a8f'],['#b8862f','#e3b25a'],['#3f6b3a','#6a9d5f'],['#5b3a7a','#8a64a8'],['#a84a2a','#d27a50']];
const TAGS=['Panduan','Berita','Tip','Kajian','Lain','Nota','Tutorial','Snippet'],FOLD=[['#e8cd8f','#d3ac62'],['#c9dbe6','#9fc4d8'],['#ecc7c7','#d8a3a3'],['#cfe0c0','#b6d3a0']];
function defaultPosts(){
 const T=['Panduan Bermula','Tip & Trik Web','Berita Syarikat','Memperkenalkan iTrugate','Panduan SEO asas','Reka bentuk responsif','Menulis kandungan menarik','Tip kelajuan laman','Warna & tipografi','Keselamatan laman web','Belajar HTML & CSS','Mengurus projek web','Kajian kes: portfolio','Alat produktiviti','Ringkasan tahun lepas'];
 const titles=T.concat(T.slice(3,15).map(t=>t+' (Bahagian 2)'));
 const fixed=['2026-12-05','2026-12-02','2026-11-27','2026-11-20','2026-11-12','2026-11-03','2026-10-28','2026-10-20'];
 const spec={0:`## Selamat datang\n\nIni ialah halaman pertama post anda. Gantikan teks ini dengan kandungan sebenar daripada iTrugate.\n\n## Langkah pertama\n\nSetiap post boleh ada tajuk kecil, perenggan dan gambar. Buku di rak dijana secara automatik daripada teks ini.\n\n## Senarai semak\n\nSediakan akaun, pilih tema, tulis post pertama dan kongsi dengan rakan.\n\n## Penutup\n\nTerima kasih kerana membaca. Selak halaman seterusnya untuk post lain.`,
  1:`## Reka bentuk bersih\n\nSusun kandungan dengan jarak yang selesa. Ruang kosong membantu mata berehat.\n\n## Warna\n\nPilih dua atau tiga warna utama dan kekalkan konsisten.\n\n## Kelajuan\n\nMampatkan gambar dan elakkan skrip yang tidak perlu supaya laman dimuatkan pantas.\n\n## Mudah alih\n\nRamai pengguna melayari melalui telefon. Uji laman anda pada skrin kecil.`,
  2:`## Pengumuman\n\nKami gembira mengumumkan pelancaran laman web baharu iTrugate dengan pengalaman interaktif.\n\n## Apa yang baharu\n\nDesktop maya, galeri gambar, rak buku untuk membaca post dan kotak arkib untuk post lama.\n\n## Akan datang\n\nLebih banyak post, galeri yang diperluas dan mod malam.\n\n## Hubungi kami\n\nEmel: hello@trugate.net`};
 const posts = titles.map((t,i)=>{const d=i<8?fixed[i]:new Date(Date.UTC(2026,9,15)-(i-8)*9*864e5).toISOString().slice(0,10);
  return{id:27-i,title:t,date:d,tag:TAGS[i%4],img:i%2===0?'abc'[i%3]:'',text:spec[i]||`## Pengenalan\n\nIni ialah kandungan contoh untuk "${t}". Gantikan dengan teks sebenar anda.\n\n## Isi utama\n\nSetiap post boleh mempunyai beberapa tajuk kecil dan perenggan. Buku di rak dan fail di arkib dijana secara automatik daripada teks ini.\n\n## Penutup\n\nTerima kasih kerana membaca.`}});
 return [
  {id: 30, date: '2026-12-06', title: 'Semak reka bentuk responsif', tag: 'Nota', img: '',
   text: '## Senarai semak\n\nUji 360px, 768px dan skrin lebar. Semak teks yang panjang, butang yang bersentuhan dan elemen yang terkeluar dari skrin.\n\n## Navigasi\n\nCuba Tab dan Enter. Pastikan fokus boleh dilihat dan setiap popup boleh ditutup.'},
  {id: 29, date: '2026-12-06', title: 'Bina kad dengan gradien CSS', tag: 'Tutorial', img: '',
   text: '## Pilih dua warna\n\nBuka Penjana CSS dalam Alatan Web. Pilih warna mula dan akhir, kemudian laras sudut sehingga peralihan warna sesuai dengan reka bentuk.\n\n## Kemaskan kad\n\nLaras bucu dan bayang. Salin kod, tampal dalam fail CSS, kemudian tambah kelas card pada elemen yang hendak digayakan.'},
  {id: 28, date: '2026-12-06', title: 'Lebar kad yang fleksibel', tag: 'Snippet', img: '',
   text: '## CSS\n\n.card { width: min(100%, 32rem); margin-inline: auto; }\n\n## Kegunaan\n\nKad kekal selebar ruang yang ada pada telefon dan berhenti membesar pada 32rem. margin-inline memusatkan kad.'},
  ...posts,
 ];
}
let hasLocal=false;
function validPosts(a,compact=false){
 if(!Array.isArray(a)||a.length>500)return null;
 const seen=new Set(),out=[];
 for(const p of a){
  if(!p||typeof p!=='object'||Array.isArray(p))return null;
  const title=typeof p.title==='string'?p.title.trim():'';
  const date=typeof p.date==='string'?p.date:'';
  const d=new Date(date+'T00:00:00Z');
  if(!title||title.length>160||!(/^\d{4}-\d{2}-\d{2}$/.test(date))||Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==date)return null;
  const id=Number(p.id);
  if(!Number.isSafeInteger(id)||id<1||seen.has(id))return null;
  const tag=typeof p.tag==='string'&&p.tag.trim()?p.tag.trim():'Lain';
  const img=typeof p.img==='string'?p.img.trim():'';
  if(tag.length>40||img.length>2048)return null;
  if(img&&!['a','b','c'].includes(img)&&!(/^(https:\/\/|\/|\.\/|[A-Za-z0-9_-][A-Za-z0-9_./-]*$)/.test(img)))return null;
  const body=typeof p.text==='string'?p.text:String(p.text??'');
  if(body.length>100000)return null;
  seen.add(id);out.push({id,title,date,tag,img,text:compact && p.text===null ? null : body});
 }
 return out;

}
function parseContent(j){
 if(Array.isArray(j))return{posts:validPosts(j)};
 if(j&&typeof j==='object'&&!Array.isArray(j))return{posts:validPosts(j.posts),settings:cleanSettings(j.settings)};
 return{};
}
function loadPosts(){try{const raw=localStorage.getItem('tg_posts_v1');if(raw!==null){const a=validPosts(JSON.parse(raw));if(a!==null){hasLocal=true;return a}}}catch(e){}return defaultPosts()}
const usesHttp = /^https?:$/.test(location.protocol);
let legacyPosts = usesHttp ? null : loadPosts();
let postSource = usesHttp ? 'loading' : 'legacy';
let POSTS = usesHttp ? [] : legacyPosts;
let postLoadState=usesHttp?'loading':'ready', postLoading=false;
let quickPosts=null, desktopPosts=null;
function syncPostIndexes() {
 for(const index of [quickPosts,desktopPosts])if(index)index.setPosts(POSTS,postLoadState);
}
function createPostIndex(root) {
 const index=ITrugatePostIndex.mount(root,{onRetry:()=>loadRoomContent()});
 index.setPosts(POSTS,postLoadState);
 return index;
}
const byDate=(a,b)=>b.date.localeCompare(a.date)||b.id-a.id;
function caseNo(){const s=[...POSTS].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id),m={};s.forEach((p,i)=>m[p.id]=i+1);return m}
let activeReading=null;
let shelfCategory = '', archiveCategory = '';
const categoryPosts = (tag = '') => POSTS.filter(post => !tag || post.tag === tag);
const computeShelf = (tag = '') => categoryPosts(tag).sort(byDate).slice(0,SLOTS);
function archList(tag = '') {
 const shelf = new Set(computeShelf(tag).map(post => post.id)), cases = caseNo();
 return categoryPosts(tag).sort(byDate).filter(post => !shelf.has(post.id)).map(post => ({...post, no: cases[post.id]}));
}
const shelfSelect = $('#shelf-category');
function renderShelfCategories() {
 const tags = [...new Set(POSTS.map(post => post.tag))].sort((a,b) => a.localeCompare(b, 'ms'));
 shelfSelect.innerHTML = '<option value="">Semua</option>'+tags.map(tag => `<option value="${esc(tag)}">${esc(tag)}</option>`).join('');
 shelfSelect.value = shelfCategory;
 const shown = computeShelf(shelfCategory).length;
 $('#shelf-count').textContent = postSource==='loading'?'Memuatkan…':`${shown} / ${categoryPosts(shelfCategory).length} buku`;
}
const fmtD=d=>{const x=new Date(d+'T00:00:00');return isNaN(x)?d:x.toLocaleDateString('ms-MY',{day:'numeric',month:'short',year:'numeric'})};
function blocks(t){return String(t).replace(/\r\n?/g,"\n").split(/\n{2,}/).map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith('## ')?{h:s.slice(3).trim()}:{p:s})}
let artInstance = 0;
function renderArt(key) {
 const suffix = ++artInstance;
 return ARTS[key].replace(/(id="|url\(#)(ag[a-c])/g, (_, prefix, id) => prefix + id + suffix);
}
function imgHTML(src){if(!src)return'';if(Object.hasOwn(ARTS,src))return`<div class="pimg">${renderArt(src)}</div>`;return`<div class="pimg"><img src="${esc(src)}" alt=""></div>`}
function bookPages(p){const bl=blocks(p.text),pages=[],MAX=520;let cur='',len=0;const push=()=>{if(cur){pages.push(cur);cur='';len=0}};
 if(p.img){cur+=imgHTML(p.img);len+=230}
 for(const b of bl){if(b.h){if(len+90>MAX)push();cur+=`<h2>${esc(b.h)}</h2>`;len+=90}else{let t=b.p;if(len>MAX-120)push();while(t.length){const room=Math.max(120,MAX-len);if(t.length<=room){cur+=`<p>${esc(t).replace(/\n/g,'<br>')}</p>`;len+=t.length+40;t=''}else{let cut=t.lastIndexOf(' ',room);if(cut<60)cut=room;cur+=`<p>${esc(t.slice(0,cut))}</p>`;t=t.slice(cut).trim();push()}}}}
 push();if(!pages.length)pages.push('<p>(Kosong)</p>');return pages}
function renderShelf(){const sh=computeShelf(shelfCategory);document.querySelectorAll('.slot').forEach(g=>{const i=+g.dataset.i,x=+g.dataset.x,b=+g.dataset.b,h=+g.dataset.h,w=22,p=sh[i];g.classList.remove('out');g.classList.toggle('fbook',!!p);g.setAttribute('tabindex',p?'0':'-1');if(p){g.setAttribute('role','button');g.setAttribute('aria-label',p.title)}else{g.removeAttribute('role');g.removeAttribute('aria-label')}
 if(!p){delete g.dataset.book;g.innerHTML=`<rect x="${x}" y="${b-h*.8}" width="${w}" height="${h*.8}" fill="#7b6a58"/><rect x="${x}" y="${b-h*.8+7}" width="${w}" height="2" fill="#f3e4b8" opacity=".6"/>`;return}
 const c=PAL_BOOK[p.id%PAL_BOOK.length],avail=h-27;
 const chars=Array.from(p.title);
 const fs=clamp((avail/Math.max(chars.length,1)-.23)/.58,5.2,7.6);
 const cap=Math.max(3,Math.floor(avail/(fs*.58+.23)));
 const t=chars.length>cap ? chars.slice(0,cap-1).join('').trimEnd()+'…' : p.title;
 // Constrain longer labels even when the installed serif fallback is wider.
 const labelLength=Math.min(avail,Math.min(cap,chars.length)*(fs*.58+.23));
 const fit=chars.length>5 ? 'textLength="'+labelLength.toFixed(2)+'" lengthAdjust="spacingAndGlyphs"' : '';
 g.dataset.book=i;g.innerHTML=`<title>${esc(p.title)}</title>
 <rect class="touch-pad" pointer-events="none" x="${x-8}" y="${b-h-3}" width="${w+16}" height="${h+6}" fill="transparent"/>
 <rect x="${x}" y="${b-h}" width="${w}" height="${h}" fill="#25181b"/>
 <rect class="lighting" x="${x-1.8}" y="${b-h+.4}" width="${w+3.6}" height="${h}" fill="url(#spine-contact)"/>
 <g class="book-spine" pointer-events="none">
 <path class="spine-edge" d="M${x} ${b-h}l-4 -5v${h}l4 5Z" fill="${c[1]}"/>
 <path class="spine-edge" d="M${x} ${b-h}h${w}l-4 -5h-${w}Z" fill="#ead7b4"/>
 <path class="spine-edge" d="M${x-2.7} ${b-h-3.3}h${w}m-20.6 1.7h${w}" stroke="#977248" stroke-width=".4" opacity=".6"/>
 <rect x="${x}" y="${b-h}" width="${w}" height="${h}" rx="1.5" fill="${c[0]}"/>
 <rect x="${x}" y="${b-h}" width="${w}" height="${h}" rx="1.5" fill="url(#binding-round)"/>
 <rect x="${x}" y="${b-h}" width="${w}" height="${h}" rx="1.5" fill="url(#bound-cloth)"/>
 <rect x="${x}" y="${b-h+1}" width="${w}" height="${h-2}" rx="1.5" fill="url(#linen-fleck)" opacity=".54"/>
 <path d="M${x+.7} ${b-h+5}v-3q0-1.4 1.6-1.4h3.5l-3.1 1.3ZM${x+w-.7} ${b-5}v3q0 1.4-1.5 1.4h-3.5l3.3-1.2Z" fill="#e7bc85" opacity="${.42+.085*(i%4)}"/>
 <path d="M${x+2.7} ${b-h+12}v${h-23}M${x+w-2.7} ${b-h+12}v${h-23}" stroke="#eed49e" stroke-opacity=".52" stroke-width=".43" stroke-dasharray="1.4 1.9"/>
 <path d="M${x+1.8} ${b-h+1.6}h${w-3.6}M${x+1.8} ${b-1.6}h${w-3.6}" stroke="#f6ce91" stroke-opacity=".46" stroke-width=".55"/>
 <rect x="${x}" y="${b-h+6}" width="${w}" height="2.4" fill="url(#binding-gilt)"/><rect x="${x}" y="${b-h+10}" width="${w}" height="1" fill="url(#binding-gilt)" opacity=".7"/><rect x="${x}" y="${b-9}" width="${w}" height="2.4" fill="url(#binding-gilt)"/><text ${fit} transform="translate(${x+w/2+fs*.35} ${b-h/2+1}) rotate(-90)" text-anchor="middle" font-family="Georgia,serif" font-size="${fs.toFixed(2)}" font-weight="700" fill="#fbf1d6" letter-spacing=".23">${esc(t)}</text></g>`})}
const fallbackProjects = [
 {
  title: 'iTrugate',
  type: 'Laman interaktif',
  description: 'Portfolio peribadi dalam bentuk bilik yang boleh diteroka.',
  detail: 'Monitor membuka desktop, rak menyimpan post, dan tingkap mengawal suasana luar. Bilik ini juga mempunyai bunyi ambien dan kamera yang boleh dizum.',
  stack: ['JavaScript', 'SVG', 'CSS', 'Web Audio'],
  roomDemo: true,
 },
 {
  title: 'TAW',
  type: 'Permainan',
  description: 'Permainan RPG kad dengan pembinaan dek dan pertempuran berperingkat.',
  detail: 'Mulakan dengan kad permulaan, bina dek dan kemaskan kad melalui naik taraf atau fusion. Pertempuran menyokong mod auto dan kelajuan 2×.',
  stack: ['Godot 4', 'GDScript', 'HTML5'],
 },
 {
  title: 'Deadly Wars',
  type: 'Permainan',
  description: 'RPG kad dengan penekanan pada perkembangan hero dan koleksi kad.',
  detail: 'Kad boleh diurus dalam inventori dan dipilih untuk dek. Perkembangan hero dan sesi summon menjadi sebahagian daripada aliran permainan.',
  stack: ['Godot 4', 'GDScript'],
 },
 {
  title: 'HIDUP+',
  type: 'Konsep aplikasi',
  description: 'Konsep aplikasi gaya hidup untuk senaman, pemakanan, rehat dan pengurusan stres.',
  detail: 'Skop reka bentuk meliputi peringatan tabiat, penjejakan aktiviti dan anggaran kalori. Integrasi Apple Health dan Google Health dirancang sebagai sebahagian daripada konsep.',
  stack: ['Flutter', 'Android', 'iOS'],
 },
];

let portfolioProjects = usesHttp ? null : fallbackProjects;

function portfolioLink(value, text) {
 if (typeof value !== 'string' || !value.startsWith('https://')) return '';
 try {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) return '';
  return `<a class="portfolio-demo" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
 } catch {
  return '';
 }
}

function renderPortfolio() {
 return `<section class="portfolio" aria-label="Projek &amp; portfolio">
  <h2>Projek &amp; portfolio</h2>
  <div class="portfolio-list">
   ${!portfolioProjects ? '<p>Portfolio belum dapat dimuatkan.</p>' :
    !portfolioProjects.length ? '<p>Belum ada projek yang diterbitkan.</p>' : portfolioProjects.map(project => `
    <details class="portfolio-project">
     <summary>
      <span class="portfolio-summary">
       <span class="portfolio-type">${esc(project.type)}</span>
       <span class="portfolio-title">${esc(project.title)}</span>
       <span class="portfolio-description">${esc(project.description)}</span>
      </span>
     </summary>
     <div class="portfolio-detail">
      <p>${esc(project.detail)}</p>
      <ul class="portfolio-stack" aria-label="Teknologi">${project.stack.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
      <div class="portfolio-links">
       ${project.roomDemo ? '<button type="button" class="portfolio-demo">Teroka bilik</button>' : ''}
       ${portfolioLink(project.demoUrl, 'Buka demo')}
       ${portfolioLink(project.githubUrl, 'GitHub')}
      </div>
     </div>
    </details>`).join('')}
  </div>
 </section>`;
}

function appIcon(name) {
 return `<svg class="ui-glyph" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><use href="#glyph-${name}"/></svg>`;
}
const apps={about:[appIcon('about'),'About Us','<h2>Tentang iTrugate</h2><p>Gantikan teks ini dengan kandungan About Us sebenar anda.</p><ul><li>Visi &amp; misi</li><li>Sejarah</li><li>Pasukan</li></ul>'],
posts:[appIcon('posts'),'Posts','<div class="post-index" aria-label="Posts dan arkib"></div>'],
services:[appIcon('services'),'Services','<h2>Perkhidmatan</h2><ul><li>Servis 1</li><li>Servis 2</li><li>Servis 3</li></ul>'],
contact:[appIcon('contact'),'Contact','<h2>Hubungi Kami</h2><p><a href="mailto:hello@trugate.net">hello@trugate.net</a></p>'],
projects:[appIcon('projects'),'Projects',renderPortfolio],
bin:[appIcon('bin'),'Recycle Bin','<h2>Recycle Bin</h2><p>Kosong.</p>']};
let z=1,ready=false,zoomed=false,mode=null,isOff=false,h12=false,ov=null;
try{h12=localStorage.getItem('tg12')==='1'}catch(e){}
// Lighting previews never change the real clock, calendar or saved theme.
let themePref='auto';
try {
 const saved=localStorage.getItem('tgtheme');
 if (['auto','day','night'].includes(saved)) themePref=saved;
} catch {}
const lightPreview=$('#light-preview');
const previewHours={dawn:6.25,morning:8.25,daylight:13,golden:17.75,twilight:19.5,night:22};
const phaseNames={dawn:'Fajar',morning:'Pagi',daylight:'Siang',golden:'Petang',twilight:'Senja',night:'Malam'};
lightPreview.value='live';
function sceneHour(now=new Date()) {
 const h=(now.getUTCHours()+8)%24+now.getUTCMinutes()/60;
 if (Object.hasOwn(previewHours,lightPreview.value)) return previewHours[lightPreview.value];
 if (themePref==='night') return 22;
 return themePref==='day' && (h<7 || h>=19) ? 13 : h;
}
function lightPhase(h) {
 if (h<5 || h>=20) return 'night';
 if (h<7) return 'dawn';
 if (h<10) return 'morning';
 if (h<16) return 'daylight';
 return h<19 ? 'golden' : 'twilight';
}
function applyTheme(){
 const hour=sceneHour(), phase=lightPhase(hour), label=phaseNames[phase];
 const preview=lightPreview.value!=='live';
 const button=$('#theme');
 document.body.classList.toggle('night',hour>=19 || hour<7);
 document.body.dataset.phase=phase;
 button.textContent=preview ? label+' ×' : themePref==='auto'?'Ikut waktu':themePref==='day'?'Mod siang':'Mod malam';
 button.title=preview ? 'Tamatkan pratonton '+label : 'Cahaya '+label+' · Tukar mod';
 button.setAttribute('aria-label',button.textContent+' · '+button.title);
 document.dispatchEvent(new CustomEvent('roomtimechange',{detail:hour}));
}
function setTheme(v){themePref=v;try{localStorage.setItem('tgtheme',v)}catch(e){}applyTheme()}
lightPreview.addEventListener('change',applyTheme);
$('#theme').onclick=()=>{
 if (lightPreview.value!=='live') {lightPreview.value='live';applyTheme();return;}
 setTheme(themePref==='auto'?'day':themePref==='day'?'night':'auto');
};
let lampOn=true;try{lampOn=localStorage.getItem('tglamp')!=='0'}catch(e){}
function applyLamp(){document.body.classList.toggle('lampon',lampOn);$('#lamphit').setAttribute('aria-pressed',String(lampOn))}
function setLamp(on){if(on===lampOn)return;lampOn=on;try{localStorage.setItem('tglamp',lampOn?'1':'0')}catch(e){}applyLamp();globalThis.roomAudio?.effect(lampOn?'switchOn':'switchOff',motionReduced()?0:.065);toast(lampOn?'Lampu dihidupkan 💡':'Lampu dimatikan')}
$('#lamphit').addEventListener('click',()=>{if(!mode&&!ov)setLamp(!lampOn)});
applyTheme();applyLamp();
setInterval(()=>{if(!document.hidden && lightPreview.value==='live' && themePref!=='night')applyTheme()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)applyTheme()});
const monitorPower=$('#monitor-power');
const view=$('#view');
const desktopHeight=515;
const defaultDesktopWidth=860;
const bezel={x:559/1400,y:286/790,width:353/1400,height:(332*353/520)/790};
let desktopWidth=defaultDesktopWidth, monitorRevealTimer, bootTimer;
let booting=false, pendingApp=null;
stage.style.setProperty('--monitor-mask',
 `inset(${bezel.y*100}% ${(1-bezel.x-bezel.width)*100}% ${(1-bezel.y-bezel.height)*100}% ${bezel.x*100}% round .43% / .77%)`);

function fitDesktop(xScale=1,yScale=1) {
 const nextWidth=Math.max(1,Math.round(defaultDesktopWidth*xScale/yScale));
 if(nextWidth!==desktopWidth){
  desktopWidth=nextWidth;
  $('#ssc').width=desktopWidth;
 }
 ui.style.width=`${desktopWidth}px`;
 ui.style.transform=`scale(${screen.clientWidth/desktopWidth}, ${screen.clientHeight/desktopHeight})`;
 // Restore windows into view when the available desktop width changes.
 if(!zoomed)return;
 for(const windowEl of ui.querySelectorAll('.win')) {
  if(windowEl.classList.contains('max'))continue;
  const maxLeft=Math.max(8,desktopWidth-windowEl.offsetWidth-8);
  const left=parseFloat(windowEl.style.left)||0;
  if(windowEl.offsetWidth && left>maxLeft)windowEl.style.left=`${maxLeft}px`;
 }
}

const CAM={"window":[0.8767857142857143,0.29620253164556964,0.19642857142857142,0.45569620253164556,0.95],"box":[0.06785714285714285,0.11455696202531646,0.09142857142857143,0.06962025316455696,0.72],"shelf":[0.09642857142857143,0.46772151898734177,0.19,0.7759493670886076,0.95],"guestbook":[0.3171428571428571,0.7050632911392405,0.19428571428571428,0.21139240506329113,0.86]};
function projectMonitor(width,height,stageWidth,stageHeight){
 const margin=Math.min(8,width*.012,height*.012);
 const frameWidth=width-margin*2;
 const frameHeight=Math.min(height-margin*2,frameWidth/1.28);
 return {xScale:frameWidth/(stageWidth*bezel.width),yScale:frameHeight/(stageHeight*bezel.height)};
}

const roomFraming = $('#room-framing');
const roomFooter = $('#foot');
const zoomOutButton = $('#room-zoom-out'), zoomInButton = $('#room-zoom-in');
const roomZoomLabel = $('#room-zoom-value');
const roomWidth = 1400, roomHeight = 965, stageHeightUnits = 790;
const maxRoomZoom = 8;
let roomCamera;
const fitRoom = {zoom: 1, x: roomWidth / 2, y: roomHeight / 2};
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function roomViewport(width, height, stageWidth, stageHeight) {
 const top = 50;
 const bottom = height - (roomFooter.offsetHeight || 38) - 56;
 const visibleHeight = Math.max(1, bottom - top);
 const fit = Math.min(width / roomWidth, visibleHeight / roomHeight);
 return {width, height, stageWidth, top, visibleHeight, fit, originX: (width - stageWidth) / 2,
  originY: (height - stageHeight) / 2, centerX: width / 2, centerY: top + visibleHeight / 2};
}

function getRoomViewport() {
 return roomViewport(view.clientWidth, view.clientHeight, stage.clientWidth, stage.clientHeight);
}

function initialRoomCamera(bounds) {
 // Keep the desk useful in short phone landscapes. Portrait also retains
 // enough space on both sides of the display to reach the tower and clock.
 if (Math.min(bounds.width,bounds.height)<=600) {
  const upright=bounds.height>bounds.width;
  const scale=Math.min(bounds.width/(upright?704:1060),bounds.visibleHeight/(upright?460:356));
  return {zoom:clamp(scale/bounds.fit,1,maxRoomZoom),x:732,y:upright?438:427};
 }
 return bounds.width / bounds.height <= 1.5
  ? {zoom: clamp(bounds.width / (724 * bounds.fit), 1, maxRoomZoom), x: 730, y: 435}
  : fitRoom;
}

function boundedCenter(value, roomSize, visibleSize) {
 const half = visibleSize / 2;
 return clamp(value, Math.min(half, roomSize - half), Math.max(half, roomSize - half));
}

function frameRoom(bounds) {
 const {width,height,stageWidth}=bounds;
 const camera = roomCamera || initialRoomCamera(bounds);
 const sceneScale = bounds.fit * camera.zoom;
 const x = bounds.centerX - camera.x * sceneScale - bounds.originX;
 const y = bounds.centerY - camera.y * sceneScale - bounds.originY;
 stage.style.transform = `translate(${x}px,${y}px) scale(${sceneScale * roomWidth / stageWidth})`;
 document.body.classList.toggle('room-desk-close', !roomCamera && (width / height <= 1.5 || height<=600));
 const zoomLabel=Math.round(camera.zoom*100)+'%';
 if (roomZoomLabel.textContent !== zoomLabel) roomZoomLabel.textContent = zoomLabel;
 if (zoomOutButton.disabled !== (camera.zoom <= 1)) zoomOutButton.disabled = camera.zoom <= 1;
 if (zoomInButton.disabled !== (camera.zoom >= maxRoomZoom)) zoomInButton.disabled = camera.zoom >= maxRoomZoom;
 return camera;
}

// Preserve each pointer delta (including reversals at a clamped edge), but
// measure the viewport and commit the transform only once per display frame.
let dragFrame = 0, dragBounds;
function flushRoomDrag() {
 if (!dragBounds) return;
 if (dragFrame) cancelAnimationFrame(dragFrame);
 dragFrame = 0;
 const bounds = dragBounds;
 dragBounds = null;
 if (!mode && !ov) paintRoom(bounds);
}
function paintRoom(bounds) {
 globalThis.roomLens?.stop();
 if (stage.style.transition !== 'none') stage.style.transition = 'none';
 const pose=frameRoom(bounds);
 globalThis.roomAudio?.listenAt(pose);
}
function moveRoom(nextZoom, from, to = from, batch = false, viewport, animate = false) {
 if (!batch) flushRoomDrag();
 const bounds = viewport || dragBounds || getRoomViewport();
 const camera = roomCamera || initialRoomCamera(bounds);
 const zoom = clamp(nextZoom, 1, maxRoomZoom);
 const previousScale = bounds.fit * camera.zoom;
 const scale = bounds.fit * zoom;
 roomCamera = {
  zoom,
  x: boundedCenter(camera.x + (from.x - bounds.centerX) / previousScale -
   (to.x - bounds.centerX) / scale, roomWidth, bounds.width / scale),
  y: boundedCenter(camera.y + (from.y - bounds.centerY) / previousScale -
   (to.y - bounds.centerY) / scale, roomHeight, bounds.visibleHeight / scale),
 };
 if (animate) return cam(null);
 if (!batch) return paintRoom(bounds);
 if (!dragBounds) {
  dragBounds = bounds;
  roomMotion.track('camera');
  dragFrame = requestAnimationFrame(flushRoomDrag);
 }
}

const roomDialogs=Array.from(document.querySelectorAll('dialog'));
function canMoveRoom() {
 return !mode && !ov && !roomDialogs.some(dialog=>dialog.open);
}

function zoomRoomBy(factor) {
 if (!canMoveRoom()) return;
 globalThis.roomLens?.takeOver();
 stopWheelZoom();
 const bounds = getRoomViewport();
 const camera = roomCamera || initialRoomCamera(bounds);
 const center = {x: bounds.centerX, y: bounds.centerY};
 moveRoom(camera.zoom * factor, center, center, false, bounds);
}

if (typeof ResizeObserver !== 'undefined') {
 const footerObserver = new ResizeObserver(() => {
  view.style.setProperty('--room-footer-height', `${roomFooter.offsetHeight}px`);
  if (!mode && !ov) cam(null, true);
 });
 footerObserver.observe(roomFooter);
}

$('#room-zoom-in').addEventListener('click', () => zoomRoomBy(1.26));
$('#room-zoom-out').addEventListener('click', () => zoomRoomBy(1 / 1.26));
$('#room-zoom-fit').addEventListener('click', () => {
 if (!canMoveRoom()) return;
 stopWheelZoom();
 roomCamera = fitRoom;
 cam(null);
});

// Ease in logarithmic zoom so in/out steps feel balanced at any magnification.
let wheelZoomTarget = 0;
let wheelZoomAnchor;
let wheelZoomFrame = 0;
let wheelZoomTime = 0;
let wheelBounds;

function stopWheelZoom() {
 stopGlide();
 if (wheelZoomFrame) cancelAnimationFrame(wheelZoomFrame);
 wheelZoomFrame = 0;
 wheelZoomTime = 0;
 wheelBounds = null;
}

function animateWheelZoom(time) {
 if (!canMoveRoom()) {
  stopWheelZoom();
  return;
 }
 // Reuse geometry throughout wheel easing. Resize and footer changes invalidate it.
 wheelBounds ??= getRoomViewport();
 const camera = roomCamera || initialRoomCamera(wheelBounds);
 const current = Math.log(camera.zoom);
 const remaining = wheelZoomTarget - current;
 if (Math.abs(remaining) < .001) {
  moveRoom(Math.exp(wheelZoomTarget), wheelZoomAnchor, wheelZoomAnchor, false, wheelBounds);
  stopWheelZoom();
  return;
 }
 const dt = wheelZoomTime ? Math.min(time - wheelZoomTime, 56) : 16;
 wheelZoomTime = time;
 const easedStep = remaining * (1 - Math.exp(-dt / 125));
 const speedLimit = dt * .00085;
 moveRoom(Math.exp(current + clamp(easedStep, -speedLimit, speedLimit)), wheelZoomAnchor, wheelZoomAnchor, false, wheelBounds);
 roomMotion.track('camera');
 wheelZoomFrame = requestAnimationFrame(animateWheelZoom);
}

view.addEventListener('wheel', event => {
 if (!canMoveRoom() || roomFraming.contains(event.target) || !event.deltaY) return;
 event.preventDefault();
 stopGlide();
 globalThis.roomLens?.takeOver();
 const bounds = wheelBounds || getRoomViewport();
 const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1;
 const camera = roomCamera || initialRoomCamera(bounds);
 const current = Math.log(camera.zoom);
 const amount = clamp(event.deltaY * units, -140, 140) * .0009;
 const target = wheelZoomFrame ? wheelZoomTarget : current;
 // Limit queued motion so fast scrolling stops promptly when the wheel stops.
 const min = Math.max(0, current - .22);
 const max = Math.min(Math.log(maxRoomZoom), current + .22);
 wheelZoomTarget = clamp(target - amount, min, max);
 wheelZoomAnchor = {x: event.clientX, y: event.clientY};
 if (motionReduced()) {
  stopWheelZoom();
  moveRoom(Math.exp(wheelZoomTarget), wheelZoomAnchor, wheelZoomAnchor, false, bounds);
 } else if (!wheelZoomFrame && Math.abs(wheelZoomTarget - current) > .0001) {
  wheelBounds = bounds;
  wheelZoomFrame = requestAnimationFrame(animateWheelZoom);
 }
}, {passive: false});

const roomPointers = new Map();
// Pointer velocity is measured over a short time window, never per frame.
// Integrate an exponential exactly so the stopping distance is refresh-rate independent.
const glideToggle = $('#camera-glide');
let glideFrame = 0, glideSamples = [], pinched = false;
function stopGlide() {
 if (glideFrame) cancelAnimationFrame(glideFrame);
 glideFrame = 0;
 glideSamples.length = 0;
}
function sampleDrag(point, time) {
 if (pinched || !glideToggle.checked || motionReduced() || !Number.isFinite(time)) return;
 glideSamples.push({...point, time});
 while (glideSamples.length && time-glideSamples[0].time > 85) glideSamples.shift();
}
function startGlide(time) {
 const first=glideSamples[0], last=glideSamples[glideSamples.length-1];
 stopGlide();
 if (!first || pinched || !glideToggle.checked || motionReduced() || !canMoveRoom() ||
     !Number.isFinite(time) || time-last.time>55 || last.time-first.time<10) return;
 const dt=last.time-first.time;
 const vx=(last.x-first.x)/dt, vy=(last.y-first.y)/dt, speed=Math.hypot(vx,vy);
 if (speed<.16) return;
 const bounds=getRoomViewport();
 const decay=108, reach=Math.min(152,bounds.width*.19,bounds.visibleHeight*.24);
 const gain=Math.min(1,reach/(speed*decay))*Math.exp(-Math.max(0,time-last.time)/36);
 const began=performance.now();
 let previous=1;
 function drift(now) {
  glideFrame=0;
  if (document.hidden || !canMoveRoom() || roomPointers.size || motionReduced() || !glideToggle.checked) return;
  const remaining=Math.exp(-Math.max(0,now-began)/decay);
  const step=(previous-remaining)*decay*gain;
  previous=remaining;
  const before=roomCamera;
  moveRoom(before.zoom,{x:0,y:0},{x:vx*step,y:vy*step},false,bounds);
  if (before.x===roomCamera.x && before.y===roomCamera.y && step>0) return;
  roomMotion.track('camera');
  if (remaining*speed*decay*gain>.38) glideFrame=requestAnimationFrame(drift);
 }
 glideFrame=requestAnimationFrame(drift);
}
document.addEventListener('pointerdown',stopGlide,true);
document.addEventListener('keydown',stopGlide,true);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)abandonRoomGesture();
});

let draggingRoom = false;
let suppressRoomClick = false;
const pointerPoint = event => ({x: event.clientX, y: event.clientY});
const midpoint = (a, b) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// A double tap belongs to the camera only when both taps hit bare scenery.
let tapCandidate=null, lastTap=null, zoomBookmark=null;
function emptyRoomAt(target) {
 return !target?.closest?.('button,a,input,select,textarea,dialog,[role="button"],[role="slider"],#screen,#room-framing,.fbook,.fbox,[tabindex="0"]');
}
function finishTap(event) {
 const tap=tapCandidate;
 tapCandidate=null;
 if (!tap || draggingRoom || pinched || event.type!=='pointerup' ||
     event.pointerId!==tap.id || event.timeStamp-tap.time>280 ||
     distance(pointerPoint(event),tap)>10 || !canMoveRoom()) {
  lastTap=null;
  return;
 }
 const first=lastTap;
 lastTap=tap;
 if (!first || tap.time-first.time>350 || distance(first,tap)>28) return;
 lastTap=null;
 suppressRoomClick=true;
 stopWheelZoom();
 globalThis.roomLens?.takeOver();
 const bounds=getRoomViewport();
 const before=roomCamera||initialRoomCamera(bounds);
 if(zoomBookmark && roomCamera===zoomBookmark.result) {
  roomCamera=zoomBookmark.previous;
  zoomBookmark=null;
  cam(null);
 } else if(before.zoom>maxRoomZoom*.84){
  roomCamera=fitRoom;
  zoomBookmark=null;
  cam(null);
 } else {
  const previous=roomCamera;
  const target={x:bounds.centerX,y:bounds.centerY};
  moveRoom(before.zoom*1.85,tap,target,false,bounds,true);
  zoomBookmark={previous,result:roomCamera};
 }
}
function abandonRoomGesture() {
 stopWheelZoom();
 flushRoomDrag();
 if (roomPointers.size) suppressRoomClick=true;
 roomPointers.clear();
 draggingRoom=pinched=false;
 tapCandidate=lastTap=null;
}

view.addEventListener('pointerdown', event => {
 if (!canMoveRoom() || roomFraming.contains(event.target) || event.button !== 0 || roomPointers.size >= 2) return;
 stopWheelZoom();
 if (event.pointerType==='touch') {
  document.body.classList.add('used-touch');
  if (!roomPointers.size && event.isPrimary!==false && emptyRoomAt(event.target)) {
   tapCandidate={...pointerPoint(event),time:event.timeStamp,id:event.pointerId};
  } else tapCandidate=lastTap=null;
 } else tapCandidate=lastTap=null;
 if (!roomPointers.size) {
  suppressRoomClick=false;
  pinched=false;
  sampleDrag(pointerPoint(event),event.timeStamp);
 }
 roomPointers.set(event.pointerId, pointerPoint(event));
 if (roomPointers.size === 2) {
  pinched=true;
  globalThis.roomLens?.takeOver();
  draggingRoom = true;
  for (const id of roomPointers.keys()) view.setPointerCapture(id);
 }
});
view.addEventListener('pointermove', event => {
 const previous = roomPointers.get(event.pointerId);
 if (!previous || !canMoveRoom()) return;
 const next = pointerPoint(event);
 const threshold=event.pointerType==='touch'?9:6;
 if (!draggingRoom && distance(previous,next)<threshold) return;
 if (!draggingRoom) {
  globalThis.roomLens?.takeOver();
  draggingRoom = true;
  view.setPointerCapture(event.pointerId);
 }
 roomPointers.set(event.pointerId, next);
 const camera = roomCamera || initialRoomCamera(dragBounds || getRoomViewport());
 if (roomPointers.size === 2) {
  const other = [...roomPointers].find(([id]) => id !== event.pointerId)[1];
  const ratio = distance(next, other) / Math.max(1, distance(previous, other));
  moveRoom(camera.zoom * ratio, midpoint(previous, other), midpoint(next, other), true);
 } else {
  sampleDrag(next,event.timeStamp);
  moveRoom(camera.zoom, previous, next, true);
 }
});
function releaseRoomPointer(event) {
 if (!roomPointers.delete(event.pointerId)) return;
 finishTap(event);
 flushRoomDrag();
 if (draggingRoom) suppressRoomClick = true;
 if (!roomPointers.size) {
  if (draggingRoom && event.type==='pointerup') startGlide(event.timeStamp);
  else stopGlide();
  draggingRoom=false;
 }
}
// A room drag can cross the footer or other text outside the stage.
addEventListener('selectstart', event => {
 if (roomPointers.size && canMoveRoom()) event.preventDefault();
}, true);
addEventListener('pointerup', releaseRoomPointer);
addEventListener('pointercancel', releaseRoomPointer);
view.addEventListener('click', event => {
 if (!suppressRoomClick || !event.detail) return;
 suppressRoomClick = false;
 event.preventDefault();
 event.stopImmediatePropagation();
}, true);
addEventListener('blur', () => {
 abandonRoomGesture();
 suppressRoomClick=false;
});

stage.addEventListener('focusin', event => {
 if (mode || ov || !event.target.matches(':focus-visible')) return;
 const rect = event.target.getBoundingClientRect();
 const bounds = getRoomViewport();
 const x = (rect.left + rect.right) / 2, y = (rect.top + rect.bottom) / 2;
 if (x >= 12 && x <= bounds.width - 12 && y >= bounds.top && y <= bounds.top + bounds.visibleHeight) return;
 const camera = roomCamera || initialRoomCamera(bounds);
 moveRoom(camera.zoom, {x, y}, {x: bounds.centerX, y: bounds.centerY});
});

function cam(m, instant, arrived) {
 stopGlide();
 wheelBounds = null;
 flushRoomDrag();
 const position = () => positionCamera(m, instant);
 if (globalThis.roomLens) roomLens.move(m, instant, position, arrived);
 else { position(); arrived?.(); }
}

function positionCamera(m,instant){
 const W=stage.clientWidth,H=stage.clientHeight;
 const vw=view.clientWidth||innerWidth,vh=view.clientHeight||innerHeight;
 stage.style.transition=instant?'none':'';
 const bounds=roomViewport(vw,vh,W,H);
 if(!m){const pose=frameRoom(bounds);fitDesktop();return pose}
 document.body.classList.remove('room-desk-close');
 const bx=(vw-W)/2,by=(vh-H)/2;
 if(m==='screen'){
  const {xScale,yScale}=projectMonitor(vw,vh,W,H);
  const x=vw/2-W*(bezel.x+bezel.width/2)*xScale-bx;
  const y=vh/2-H*(bezel.y+bezel.height/2)*yScale-by;
  stage.style.transform=`translate(${x}px,${y}px) scale(${xScale},${yScale})`;
  fitDesktop(xScale,yScale);
  return {x:(bezel.x+bezel.width/2)*roomWidth,y:(bezel.y+bezel.height/2)*stageHeightUnits,zoom:xScale*W/(roomWidth*bounds.fit)};
 }
 const [fx,fy,fw,fh,fl=.96]=CAM[m],scale=Math.min(vw*fl/(W*fw),vh*fl/(H*fh));
 stage.style.transform=`translate(${vw/2-W*fx*scale-bx}px,${vh/2-H*fy*scale-by}px) scale(${scale})`;
 fitDesktop();
 return {x:fx*roomWidth,y:fy*stageHeightUnits,zoom:scale*W/(roomWidth*bounds.fit)};
}
function setMode(m){cancelReading();if(m)stopWheelZoom();mode=m;document.body.classList.toggle('shelfview',m==='shelf');document.body.classList.toggle('zm',!!m);document.body.classList.toggle('monitor-view',m==='screen');document.body.classList.toggle('guestbook-view',m==='guestbook')}
function setHint(){hint.textContent=isOff?'PC dimatikan. Klik monitor untuk hidupkan semula':mode==='screen'?'Butang pada bezel atau Esc untuk kembali ke bilik':mode==='window'?'Nikmati pemandangan… (Esc untuk kembali)':mode==='box'?'Pilih fail case untuk dibuka (Esc untuk kembali)':mode==='shelf'&&!ov?'Pilih buku untuk dibaca, atau kotak arkib di atas (Esc untuk kembali)':ov==='book'?'Klik halaman atau guna ← → untuk selak (Esc tutup)':mode==='guestbook'?'Membuka buku…':ov==='gal'?'Guna ← → untuk lihat gambar (Esc tutup)':ov==='cc'?'Command Center · Esc untuk tutup':'Teroka ruang kerja iTrugate'}
function zoom(on,instant){
 const wasZoomed=zoomed;
 zoomed=on;
 if (!on) pendingApp=null;
 clearTimeout(monitorRevealTimer);
 document.body.classList.remove('monitor-settled');
 setMode(on?'screen':null);
 cam(mode,instant,on ? ()=>{
  monitorRevealTimer=setTimeout(()=>{
   if(zoomed){document.body.classList.add('monitor-settled');openPendingApp();}
  },0);
 } : null);
 screen.classList.toggle('zoomed',on);
 ui.inert=!on||!ready;
 monitorPower.setAttribute('tabindex',on?'0':'-1');
 if(on)monitorPower.removeAttribute('aria-hidden');
 else {
  if(wasZoomed)screen.focus({preventScroll:true});
  monitorPower.setAttribute('aria-hidden','true');
 }
 $('#back').style.display='none';
 setHint();
 if(on) monitorPower.focus({preventScroll:true});
 else hidePops();
}

// Display spill follows the foremost visible window. Update only on state changes.
function updatePanelLight() {
 let source='desktop', top=-1;
 if (ssOn) source='saver';
 else for (const [key,state] of Object.entries(W_)) {
  const zIndex=Number(state.w.style.zIndex)||0;
  if (!state.min && state.w.classList.contains('open') && zIndex>top) {
   source=key;
   top=zIndex;
  }
 }
 if (stage.dataset.display!==source) stage.dataset.display=source;
}
function showMonitorPower(on){
 screen.setAttribute('aria-label',on?'Monitor desktop':'Hidupkan monitor desktop');
 screen.classList.toggle('on',on);
 screen.classList.toggle('off',!on);
 if(!on)screen.classList.remove('waking');
 $('#pwr').style.opacity=on?1:0;
 $('#mglow').classList.toggle('on',on);
 document.body.classList.toggle('room-powered',on);
 globalThis.roomAudio?.updateFan();
}

function powerOn(duration=650){
 clearTimeout(bootTimer);
 isOff=false;
 ready=false;
 booting=true;
 ui.inert=true;
 showMonitorPower(true);
 $('#bt').textContent='Menghidupkan monitor…';
 const boot=$('#boot');
 boot.hidden=false;
 boot.style.opacity=1;
 bootTimer=setTimeout(()=>{
  booting=false;
  ready=true;
  ui.inert=!zoomed;
  boot.hidden=true;
  globalThis.roomAudio?.boot();
  lastAct=Date.now();
  if (zoomed && pendingApp) openPendingApp();
  setHint();
 },duration);
}

function powerOff(){
 clearTimeout(bootTimer);
 booting=false;
 ready=false;
 isOff=true;
 ui.inert=true;
 $('#boot').hidden=true;
 stopSS();
 showMonitorPower(false);
 if(zoomed)zoom(false);
 else {hidePops();setHint();}
}

function returnFromMonitor(){
 if(zoomed)zoom(false);
}
monitorPower.addEventListener('click',returnFromMonitor);
function openWin() {
 if (mode || ov) return;
 setMode('window');

 $('#back').style.display = 'block';
 setHint();
 cam('window',false,() => {
  if (mode !== 'window') return;
  vista.inert = false;
  vista.classList.add('show');
  $('#window-opening').focus({preventScroll: true});
 });
}

function closeWin() {
 if (vista.contains(document.activeElement)) $('#winhit').focus({preventScroll: true});
 vista.inert = true;
 vista.classList.remove('show');
 setMode(null);
 cam(null);
 $('#back').style.display = 'none';
 setHint();
}
function openShelf() {
 if (mode || ov) return;
 renderShelfCategories();
 setMode('shelf');
 cam('shelf');
 $('#back').style.display = 'block';
 setHint();
}

function resetShelfFilter() {
 if (!shelfCategory) return;
 shelfCategory = '';
 renderShelf();
}

function closeShelf() {
 resetShelfFilter();
 setMode(null);
 cam(null);
 $('#back').style.display = 'none';
 setHint();
}

let archiveHideTimer;
function openBox() {
 if ((mode && mode !== 'shelf') || ov) return;
 archiveCategory = mode === 'shelf' ? shelfCategory : '';
 aq = '';
 $('#asq').value = '';
 $('#archive-category').textContent = archiveCategory;
 setMode('box');
 clearTimeout(archiveHideTimer);
 $('#back').style.display = 'block';
 ai = -1;
 renderStack();
 $('#adet').innerHTML = '<div class="ahint">Pilih fail untuk dibaca.</div>';
 setHint();
 cam('box',false,() => {
  if (mode !== 'box') return;
  $('#arch').classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => {
   if (mode==='box' && $('#arch').classList.contains('show')) $('#arch').classList.add('in');
  }));
 });
}

function closeBox() {
 $('#arch').classList.remove('in');
 archiveHideTimer=setTimeout(() => $('#arch').classList.remove('show'), motionReduced()?0:330);
 resetShelfFilter();
 setMode(null);
 cam(null);
 $('#back').style.display = 'none';
 setHint();
}

shelfSelect.addEventListener('change', () => {
 cancelReading();
 shelfCategory = shelfSelect.value;
 renderShelf();
 const shown = computeShelf(shelfCategory).length;
 $('#shelf-count').textContent = postSource==='loading'?'Memuatkan…':`${shown} / ${categoryPosts(shelfCategory).length} buku`;
});
$('#shelf-archive').addEventListener('click', openBox);
function goBack(){if(mode==='window')closeWin();else if(mode==='box')closeBox();else if(mode==='shelf')closeShelf();else if(mode==='guestbook')closeGuestCamera();else zoom(false)}
// Resize may interrupt a two-finger gesture. The saved room pose stays in
// SVG units. Re-project that pose without applying old pointer deltas.
addEventListener('resize',()=>{
 abandonRoomGesture();
 cam(mode,true);
 if(ov==='book')reflowBook();
});
cam(null,true);
$('#winhit').addEventListener('click',openWin);$('#fbox').addEventListener('click',openBox);$('#shelfhit').addEventListener('click',openShelf);
function enterMonitor(){
 if(mode||ov)return;
 if(isOff)powerOn();
 if(ready||booting)zoom(true);
}
screen.addEventListener('click',enterMonitor);
screen.addEventListener('keydown',event=>{if(event.target===screen&&(event.key==='Enter'||event.key===' ')){event.preventDefault();enterMonitor()}});
$('#back').onclick=goBack;
function openPendingApp() {
 if (!ready || !zoomed || !pendingApp || !document.body.classList.contains('monitor-settled')) return;
 const app=pendingApp;
 pendingApp=null;
 openApp(app);
}
const postsDialog=$('#posts-index');
const footerPosts=$('#quick-posts-open');
footerPosts.addEventListener('click',()=>{
 if(mode || ov || postsDialog.open)return;
 if(!quickPosts)quickPosts=createPostIndex($('#quick-posts-mount'));
 postsDialog.showModal();
 if(innerWidth>650 && !matchMedia('(pointer:coarse)').matches)quickPosts.focusSearch();
});
postsDialog.addEventListener('close',()=>{
 quickPosts?.reset();
 footerPosts.focus({preventScroll:true});
});
document.querySelectorAll('#foot nav [data-a]').forEach(a=>a.addEventListener('click',()=>{
 if(mode || ov || isOff)return;
 pendingApp=a.dataset.a;
 enterMonitor();
}));
const ss=$('#ss'),ssc=$('#ssc'),sx=ssc.getContext('2d');let ssOn=false,ssRaf=0,lastAct=Date.now(),ssT0=0,lastMX=-1,lastMY=-1;
const SSTARS=[];
function prepareStars(){
 if (SSTARS.length) return;
 const count=roomMotion.limited ? 120 : 260;
 for(let i=0;i<count;i++)SSTARS.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.98+.02});
}
const LG={x:120,y:90,vx:1.3,vy:1,h:200};
let ssLast=0,ssNext=0;
function startSS(){if(ssOn||ov||(mode && mode!=='screen')||!(siteSettings??SETTINGS).ss||!ready||isOff||matchMedia('(prefers-reduced-motion: reduce)').matches)return;prepareStars();ssOn=true;updatePanelLight();screen.classList.remove('waking');screen.classList.add('resting');ss.classList.add('show');ssT0=performance.now();ssLast=ssNext=0;ssRaf=requestAnimationFrame(loopSS)}
function stopSS(wake=false){
 if(!ssOn)return;
 ssOn=false;
 updatePanelLight();
 ss.classList.remove('show');
 screen.classList.remove('resting');
 cancelAnimationFrame(ssRaf);
 if (wake && !document.hidden && !isOff && !motionReduced()) screen.classList.add('waking');
}
screen.addEventListener('animationend',e=>{if(e.animationName==='wake-glass')screen.classList.remove('waking')});
function act(e){if(e&&e.type==='mousemove'){if(lastMX>=0&&Math.abs(e.clientX-lastMX)+Math.abs(e.clientY-lastMY)<3)return;lastMX=e.clientX;lastMY=e.clientY}lastAct=Date.now();if(ssOn)stopSS(true)}
['mousemove','mousedown','keydown','touchstart','wheel'].forEach(ev=>addEventListener(ev,act,{passive:true}));
setInterval(()=>{const settings=siteSettings??SETTINGS;if(!document.hidden&&!ssOn&&settings.ss&&ready&&!isOff&&Date.now()-lastAct>settings.idle*1000)startSS()},1000);document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSS()}else{lastAct=Date.now();lastMX=lastMY=-1}});
const screensaverTimeZone = 'Asia/Kuala_Lumpur';
const screensaverTimeOptions = {
 timeZone: screensaverTimeZone, hour:'2-digit', minute:'2-digit', second:'2-digit',
};
const screensaverTime24 = new Intl.DateTimeFormat('en-GB', {...screensaverTimeOptions, hourCycle:'h23'});
const screensaverTime12 = new Intl.DateTimeFormat('en-US', {...screensaverTimeOptions, hour12:true});
const screensaverDate = new Intl.DateTimeFormat('ms-MY', {
 timeZone: screensaverTimeZone, weekday:'long', day:'numeric', month:'long', year:'numeric',
});
function loopSS(now){
 if(!ssOn)return;
 ssRaf=requestAnimationFrame(loopSS);
 if(now<ssNext-1)return;
 const interval=1000/(zoomed?30:20);
 const step=ssLast?clamp((now-ssLast)*.06,0,5):1;
 ssLast=now;
 ssNext=now+interval-Math.min(interval/2,ssNext?now-ssNext:0);
 const W=ssc.width,H=ssc.height,t=(performance.now()-ssT0)/1000,c=sx,type=(siteSettings??SETTINGS).type;
 c.fillStyle='rgba(2,4,12,'+(1-.65**step)+')';c.fillRect(0,0,W,H);
 for(const s of SSTARS){s.z-=(type==='logo'?.0012:.0035)*step;if(s.z<=.01){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1}const k=1/s.z,px=W/2+s.x*k*W*.12,py=H/2+s.y*k*H*.12;if(px<0||px>W||py<0||py>H){s.z=1;continue}c.globalAlpha=Math.min(1,(1-s.z)*1.4+.1);c.fillStyle='#cfe6ff';c.beginPath();c.arc(px,py,(1-s.z)*1.9+.3,0,6.283);c.fill()}c.globalAlpha=1;
 c.textAlign='center';c.textBaseline='middle';
 if(type==='stars'){const a=.65+.35*Math.sin(t*1.6),ox=Math.sin(t*.25)*60,oy=Math.cos(t*.2)*30;c.save();c.shadowColor='rgba(80,180,255,'+a+')';c.shadowBlur=26;c.fillStyle='rgba(235,245,255,'+(.75+.25*a)+')';c.font='300 54px Segoe UI,system-ui,sans-serif';c.fillText('iTrugate',W/2+ox,H/2+oy);c.restore()}
 else if(type==='logo'){c.font='700 38px Segoe UI,system-ui,sans-serif';const w=c.measureText('iTrugate').width+30,h=60;LG.x+=LG.vx*step;LG.y+=LG.vy*step;let hit=false;if(LG.x<0||LG.x+w>W){LG.vx*=-1;hit=true}if(LG.y<0||LG.y+h>H){LG.vy*=-1;hit=true}if(hit)LG.h=(LG.h+47)%360;LG.x=Math.max(0,Math.min(W-w,LG.x));LG.y=Math.max(0,Math.min(H-h,LG.y));c.save();c.shadowColor=`hsl(${LG.h} 90% 60%)`;c.shadowBlur=22;c.fillStyle=`hsl(${LG.h} 90% 68%)`;c.fillText('iTrugate',LG.x+w/2,LG.y+h/2);c.restore()}
 else{const d=new Date(),ox=Math.sin(t*.2)*40,oy=Math.cos(t*.17)*24;c.save();c.shadowColor='rgba(80,180,255,.6)';c.shadowBlur=22;c.fillStyle='#eaf4ff';c.font='200 96px Segoe UI,system-ui,sans-serif';c.fillText((h12?screensaverTime12:screensaverTime24).format(d),W/2+ox,H/2-6+oy);c.shadowBlur=0;c.fillStyle='rgba(200,220,255,.7)';c.font='300 22px Segoe UI,system-ui,sans-serif';c.fillText(screensaverDate.format(d)+' · MYT',W/2+ox,H/2+58+oy);c.restore()}
 c.fillStyle='rgba(180,200,230,.35)';c.font='14px Segoe UI,system-ui,sans-serif';c.fillText('Gerakkan tetikus atau sentuh skrin',W/2,H-24);
}
let ai=-1,aq='';
function filt(){const q=aq.trim().toLowerCase();return archList(archiveCategory).filter(a=>!q||a.title.toLowerCase().includes(q)||String(a.no)===q||('case #'+a.no).includes(q)||a.tag.toLowerCase().includes(q))}
function renderStack(){const L=filt();$('#acnt').textContent=postSource==='loading'?'Memuatkan…':L.length+' fail';
 $('#astack').innerHTML=L.map((a,i)=>{const f=FOLD[a.no%4];return`<button type="button" class="fold ${a.no===ai?'on':''}" data-no="${a.no}" aria-pressed="${a.no===ai}" style="--tx:${(i%3)*33.333}%;--fc:${f[0]};--fc2:${f[1]}"><span class="tab">CASE #${a.no}</span><span class="bd">${esc(a.title)}</span></button>`}).join('')||'<div class="ahint">Tiada fail dijumpai</div>';
}
$('#astack').addEventListener('click',event=>{
 const item=event.target.closest('.fold');
 if(item)showCase(+item.dataset.no);
});
async function showCase(no){
 cancelReading();
 const L=filt(),i=L.findIndex(a=>a.no===no);
 if(i<0)return;
 ai=no;
 let a=L[i];document.querySelectorAll('.fold').forEach(f=>{const selected=+f.dataset.no===no;f.classList.toggle('on',selected);f.setAttribute('aria-pressed',String(selected))});
 if(a.text===null){
  const post=await readArticle(a,$('#adet'));
  if(!post || mode!=='box' || ai!==no)return;
  a={...post,no};
 }
 const body=blocks(a.text).map(b=>b.h?`<h3>${esc(b.h)}</h3>`:`<p>${esc(b.p).replace(/\n/g,'<br>')}</p>`).join('');
 $('#adet').innerHTML=`<div class="dos"><div class="paperwrap"><div class="cv">CASE #${a.no}<small>iTrugate · ARKIB</small></div><div class="paper"><div class="clip"></div><div class="stamp">ARKIB</div><div class="meta">Case #${a.no} · ${fmtD(a.date)}</div><h2>${esc(a.title)}</h2><div class="tags"><span>${esc(a.tag)}</span><span>ARKIB</span></div><br>${body}${imgHTML(a.img)}</div></div><div class="dnav"><button id="ap" ${i<=0?'disabled':''}>‹ Case #${i>0?L[i-1].no:'-'}</button><button id="an" ${i>=L.length-1?'disabled':''}>Case #${i<L.length-1?L[i+1].no:'-'} ›</button></div></div>`;
 $('#ap').onclick=()=>showCase(L[i-1].no);$('#an').onclick=()=>showCase(L[i+1].no)}
$('#asq').oninput=e=>{
 cancelReading();
 aq=e.target.value;
 ai=-1;
 renderStack();
 $('#adet').innerHTML='<div class="ahint">Pilih fail untuk dibaca.</div>';
};$('#aclose').onclick=closeBox;
function refreshAll(){renderShelf();if(mode==='shelf')renderShelfCategories();if(mode==='box')renderStack()}
let gi=0;
const GALLERY = Array.from(document.querySelectorAll('image[data-frame]'))
 .sort((a,b) => Number(a.dataset.frame) - Number(b.dataset.frame))
 .map(image => ({title:image.dataset.title, desc:image.dataset.caption, src:image.getAttribute('href'), full:image.dataset.full}));
const gHTML = item => `<img src="${esc(item.src)}" alt="${esc(item.title)}">`;
function renderGal(){
 const g=GALLERY[gi], frame=$('#gimg');
 frame.innerHTML=gHTML(g);
 // Keep the thumbnail visible until the selected high resolution image is ready.
 const preview=frame.firstElementChild;
 if(g.full) {
  const full=new Image();
  full.alt=g.title;
  full.decoding='async';
  full.onload=()=>{if(frame.firstElementChild===preview && ov==='gal') preview.replaceWith(full);};
  full.src=g.full;
 }
 $('#gcap').innerHTML=`<b>${esc(g.title)} <small>${gi+1}/${GALLERY.length}</small></b><span>${esc(g.desc)}</span>`;document.querySelectorAll('.gth').forEach((t,i)=>t.classList.toggle('on',i===gi))}
function prepareGallery() {
 if ($('#gthumbs').childElementCount) return;
 $('#gthumbs').innerHTML=GALLERY.map((g,i)=>`<button type="button" class="gth" data-i="${i}">${gHTML(g)}</button>`).join('');
 document.querySelectorAll('.gth').forEach(t=>t.onclick=()=>{gi=+t.dataset.i;renderGal()});
}
let galleryTrigger;
function openGal(i) {
 if (mode || ov) return;
 galleryTrigger = document.querySelector(`.fhit[data-g="${i}"]`);
 ov='gal';
 roomBackground(true);
 prepareGallery();
 gi=i%GALLERY.length;
 renderGal();
 const gallery = $('#gal');
 gallery.classList.add('show');
 $('#gclose').focus({preventScroll:true});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if (ov==='gal') gallery.classList.add('in')}));
 setHint();
}
function closeGal() {
 const gallery = $('#gal');
 gallery.classList.remove('in');
 setTimeout(()=>{if(ov!=='gal')gallery.classList.remove('show')},350);
 ov=null;
 roomBackground(false);
 galleryTrigger?.focus({preventScroll:true});
 setHint();
}
$('#gal').addEventListener('keydown', event => {
 if (event.key !== 'Tab') return;
 const first = $('#gclose'), last = $('#gthumbs').lastElementChild;
 if (event.shiftKey && event.target===first || !event.shiftKey && event.target===last) {
  event.preventDefault();
  (event.shiftKey ? last : first).focus();
 }
});
const gStep=d=>{gi=(gi+d+GALLERY.length)%GALLERY.length;renderGal()};
$('#gprev').onclick=()=>gStep(-1);$('#gnext').onclick=()=>gStep(1);$('#gclose').onclick=closeGal;
$('#gal').addEventListener('click',e=>{if(e.target.id==='gal')closeGal()});
document.querySelectorAll('.fhit[data-g]').forEach(f=>f.addEventListener('click',()=>openGal(+f.dataset.g)));
let CB=null,bk_k=0,bk_N=0,bk_g=null,bk_busy=false,bk_trigger=null;
// Face 0 is the cover, 1 the title, 2 the first content page. Keep this
// address even in a spread. On rotation the DOM and its scroll offsets survive.
let singlePage=false, compactBook=false, currentFace=0;
let reflowFrame=0;
let pageMotion=null, swipeStart=null, swallowPageClick=false, carryMotion;
const reader=$('#bv'), bookElement=$('#bk');
const bookImageAt=i=>bookLeaves[Math.floor(i/2)]?.children[i%2];
const bookEnd=()=>2*bk_N-1;
function stopPageMotion(){
 if (!pageMotion) return;
 const {sheet,animation}=pageMotion;
 pageMotion=null;
 animation.onfinish=null;
 animation.cancel();
 sheet.classList.remove('page-turning');
}
function positionLeaves(){
 for (const leaf of bookLeaves) {
  const j=+leaf.dataset.j;
  clearTimeout(leaf.stackTimer);
  leaf.classList.toggle('fl',j<bk_k);
  leaf.style.zIndex=j<bk_k ? j+1 : bk_N-j;
 }
}
function sizeBook(){
 const portrait=innerHeight>innerWidth;
 const previous=singlePage;
 compactBook=Math.min(innerWidth,innerHeight)<=600 || (portrait && innerWidth<=920);
 singlePage=compactBook && portrait;
 if(bookLeaves.length && previous!==singlePage){
  // A different page layout is not a request to animate every old leaf.
  reader.classList.add('reader-reflow');
  cancelAnimationFrame(reflowFrame);
  reflowFrame=requestAnimationFrame(()=>{
   reflowFrame=requestAnimationFrame(()=>reader.classList.remove('reader-reflow'));
  });
 }
 reader.classList.toggle('reader-small',compactBook);
 reader.classList.toggle('reader-single',singlePage);
 let usable=innerWidth*.94, H=Math.min(innerHeight*.74,640), W;
 if (compactBook) {
  const safe=typeof getComputedStyle==='function' ? getComputedStyle(reader) : {};
  const top=parseFloat(safe.paddingTop)||12, bottom=parseFloat(safe.paddingBottom)||80;
  usable=Math.min(usable,innerWidth-(parseFloat(safe.paddingLeft)||9)-(parseFloat(safe.paddingRight)||9));
  const space=Math.max(115,innerHeight-top-bottom);
  H=Math.min(space,singlePage?Math.min(880,usable*1.67):630);
  W=Math.min(usable/(singlePage?1:2),H*(singlePage ? .91 : 1.02));
  if (!singlePage) H=Math.min(H,W*1.42);
  reader.style.setProperty('--reading-offset',((top-bottom)/2)+'px');
 } else {
  W=Math.min(usable/2,H*.72);
  H=W/.72;
  reader.style.setProperty('--reading-offset','0px');
 }
 bookElement.style.setProperty('--pw',W+'px');
 bookElement.style.setProperty('--ph',H+'px');
 if (bookLeaves.length && previous!==singlePage) {
  settlePaper();
  positionLeaves();
  updBook();
 }
 return [W,H];
}
function reflowBook(){
 swipeStart=null;
 stopPageMotion();
 carryMotion?.finish?.();
 sizeBook();
}
function faceLabel(i) {
 if (i===0) return 'Kulit depan';
 if (i===1) return 'Judul';
 if (i===bookEnd()) return 'Kulit belakang';
 if (i===bookEnd()-1) return 'Tamat';
 return 'Halaman '+(i-1)+' / '+CB.pages.length;
}
function slideFace(index,quiet=false) {
 if (index<0 || index>bookEnd() || index===currentFace) return;
 stopPageMotion();
 const previous=currentFace, forward=index>previous;
 const sheet=bookImageAt(forward?previous:index);
 const edge=previous===0 || previous===bookEnd();
 const toCover=index===0 || index===bookEnd();
 if (!quiet && !(bk_busy && motionReduced()))
  globalThis.roomAudio?.effect(edge?'cover':toCover?'close':'page');
 currentFace=index;
 bk_k=Math.floor((index+1)/2);
 updBook();
 if (motionReduced() || !sheet?.animate || document.hidden) return;
 // One real face pivots over the new page. No cloned text or interactive controls.
 const frames=[
  {transform:'translateX(0) rotateY(0deg)',opacity:1},
  {transform:'translateX(-2%) rotateY(-28deg)',offset:.32,opacity:1},
  {transform:'translateX(-7%) rotateY(-68deg)',offset:.78,opacity:.94},
  {transform:'translateX(-11%) rotateY(-89deg)',opacity:0}
 ];
 sheet.classList.add('page-turning');
 const animation=sheet.animate(frames,{duration:edge||toCover?390:325,
  direction:forward?'normal':'reverse',easing:'cubic-bezier(.25,.54,.35,1)',fill:'both'});
 pageMotion={animation,sheet};
 animation.onfinish=()=>{if(pageMotion?.animation===animation)stopPageMotion();};
 roomMotion.track('reading',400);
}
function stepFace(by){
 let next=currentFace+by;
 // Odd page counts use a blank recto to keep the final spread aligned.
 if(CB.pages.length%2 && next===bookEnd()-2) next+=by;
 slideFace(next);
}
function rememberFace(index){
 if(index<0 || index>bookEnd())return;
 if(CB.pages.length%2 && index===bookEnd()-2) index=bookEnd()-1;
 currentFace=index;
}
function bookAction(target) {
 return target?.closest?.('a,button,input,textarea,select,[contenteditable="true"]');
}
bookElement.addEventListener('pointerdown',event=>{
 if(event.pointerType==='touch' && event.isPrimary===false){
  swipeStart=null;swallowPageClick=true;return;
 }
 swallowPageClick=false;
 if (event.pointerType!=='touch' || bk_busy || guestDialog.open || bookAction(event.target)) {
  swipeStart=null;
  return;
 }
 const f=event.target.closest?.('.face');
 if (f && !singlePage) rememberFace(2*Number(f.parentNode.dataset.j)+(f.classList.contains('b')?1:0));
 swipeStart={id:event.pointerId,x:event.clientX,y:event.clientY,t:event.timeStamp};
});
bookElement.addEventListener('pointermove',event=>{
 if(!swipeStart || swipeStart.id!==event.pointerId)return;
 const dx=Math.abs(event.clientX-swipeStart.x),dy=Math.abs(event.clientY-swipeStart.y);
 if(Math.max(dx,dy)>9)swallowPageClick=true;
 if(dy>13 && dy>dx)swipeStart=null;
 else if(dx>9 && dx>dy && !bookElement.hasPointerCapture?.(event.pointerId))
  bookElement.setPointerCapture?.(event.pointerId);
},{passive:true});
bookElement.addEventListener('pointercancel',()=>{
 swipeStart=null;swallowPageClick=true;
});
bookElement.addEventListener('pointerup',event=>{
 if (!swipeStart || swipeStart.id!==event.pointerId) return;
 const {x,y,t}=swipeStart;
 swipeStart=null;
 const dx=event.clientX-x, dy=event.clientY-y;
 if(Math.hypot(dx,dy)>9)swallowPageClick=true;
 if (bk_busy || ov!=='book' || event.timeStamp-t>850 || Math.abs(dx)<Math.min(65,innerWidth*.116) ||
     Math.abs(dx)<1.65*Math.abs(dy) || guestDialog.open) return;
 if(dx<0)bNext();else bPrev();
});
bookElement.addEventListener('click',event=>{
 if (event.detail && swallowPageClick && !bookAction(event.target)){
  event.preventDefault();
  event.stopImmediatePropagation();
 }
 swallowPageClick=false;
},true);
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)return;
 stopPageMotion();
 swipeStart=null;
});
let visibleFaces=[],bookLeaves=[];
function buildBook(){const B=CB,faces=[];
 faces.push(`<div class="cov"><div><div class="t">${esc(B.title)}</div>${B.sub ? `<div class="s">${esc(B.sub)}</div>` : ''}</div><div class="e">T</div><div class="f">iTrugate</div></div>`);
 faces.push(`<div class="pg"><div class="tp"><h1>${esc(B.title)}</h1>${B.sub ? `<p><small>${esc(B.sub)}</small></p>` : ''}<p><small>iTrugate</small></p></div></div>`);
 B.pages.forEach((p,k)=>faces.push(`<div class="pg">${p}<div class="pn">${k+1}</div></div>`));
 if(faces.length%2===1)faces.push(`<div class="pg"></div>`);
 faces.push(`<div class="pg"><div class="tp"><h2>Tamat</h2><p><small>Terima kasih kerana membaca<br>iTrugate</small></p></div></div>`);
 faces.push(`<div class="cov back"><div class="e">T</div></div>`);
 const N=faces.length/2;bk_N=N;let h='';
 for(let j=0;j<N;j++)h+=`<div class="leaf" data-j="${j}"><div class="face f" inert>${faces[2*j]}</div><div class="face b" inert>${faces[2*j+1]}</div></div>`;
 $('#bkin').innerHTML=h;const bkEl=$('#bk');bkEl.style.setProperty('--c1',B.c[0]);bkEl.style.setProperty('--c2',B.c[1]);bkEl.classList.remove('open','end');bk_k=0;currentFace=0;swallowPageClick=false;
 visibleFaces=[];
 bookLeaves=Array.from($('#bkin').children);
 bookLeaves.forEach(l=>{const j=+l.dataset.j;l.style.zIndex=N-j;l.addEventListener('click',event=>{
  if(bk_busy||event.target.closest('a,button,input,textarea,select'))return;
  if (singlePage) {
   if(window.getSelection?.()?.toString())return;
   const rect=bookElement.getBoundingClientRect();
   if(event.clientX<rect.left+rect.width*.35)bPrev();else bNext();
  } else if(j===bk_k)bNext();else if(j===bk_k-1)bPrev();
 })});
 if(B.guest){
  renderGuestEntries();
  $('#guest-sign-open').addEventListener('click',()=>{
   $('#guest-sign-status').textContent='';
   guestDialog.showModal();
  });
 }
 updBook()
}
function updBook(){
 const b=bookElement;
 b.classList.toggle('open',bk_k>0&&bk_k<bk_N);
 b.classList.toggle('end',bk_k===bk_N);
 const n=CB.pages.length;
 let t=faceLabel(currentFace);
 if(!singlePage && bk_k>0 && bk_k<bk_N){
  const a=2*bk_k-2,c=2*bk_k-1;
  t=a>=1&&c<=n ? 'Halaman '+a+'–'+c+' / '+n : c<=n ? 'Halaman '+c+' / '+n :
   a>=1&&a<=n ? 'Halaman '+a+' / '+n : 'Tamat';
 }
 $('#bpos').textContent=t;
 $('#bprev').disabled=singlePage ? currentFace===0 : bk_k===0;
 $('#bnext').disabled=singlePage ? currentFace===bookEnd() : bk_k===bk_N;
 const next=singlePage ? [bookImageAt(currentFace)] :
  [bookLeaves[bk_k]?.firstElementChild,bookLeaves[bk_k-1]?.children[1]].filter(Boolean);
 for(const face of visibleFaces)if(!next.includes(face))face.inert=true;
 for(const face of next)if(face)face.inert=false;
 visibleFaces=next;
}
function flip(j, to, closing = false) {
 const leaf = bookLeaves[j];
 const paper = j > 0 && j < bk_N-1;
 // Batch flips on close only make a single impact. Skip automatic flips
 // when the user has opted out of the opening animation.
 if (!closing && !(bk_busy && motionReduced())) {
  const opening = j===0 ? to : !to;
  globalThis.roomAudio?.effect(paper ? 'page' : (opening ? 'cover' : 'close'));
 }
 clearTimeout(leaf.stackTimer);
 leaf.style.zIndex = 1000;
 if (paper) turnPaper(leaf, to, closing || motionReduced());
 leaf.classList.toggle('fl',to);
 leaf.stackTimer = bookDelay(() => {
  leaf.style.zIndex = to ? j+1 : bk_N-j;
 }, 680);
}
function bNext(){
 if (!bookLeaves.length) return;
 if (singlePage) {stepFace(1);return;}
 if (bk_k>=bk_N) return;
 flip(bk_k++,true);
 rememberFace(bk_k===bk_N?bookEnd():Math.max(2,2*bk_k-1));
 updBook();
}
function bPrev(){
 if (!bookLeaves.length) return;
 if (singlePage) {stepFace(-1);return;}
 if (!bk_k) return;
 flip(--bk_k,false);
 rememberFace(2*bk_k);
 updBook();
}
// Project the same closed cover from its shelf spine or tabletop pose.
async function carryBook(anchor, book, returning = false) {
 const flyer = $('#flyer');
 const instant = motionReduced() || !flyer.animate;
 if (book.guest) {
  globalThis.roomAudio?.effect(returning ? 'desk' : 'notebook', returning && !instant ? .88 : 0);
 } else {
  globalThis.roomAudio?.effect(returning ? 'return' : 'shelf', returning && !instant ? .64 : 0);
 }
 if (instant) return;
 const visibleAnchor=anchor.querySelector?.('.book-spine')||anchor;
 const rect=visibleAnchor.getBoundingClientRect();
 const [width,height] = sizeBook();
 const scale = book.guest ? rect.width / width : rect.height / height;
 const depth = book.guest ? width * .05 : rect.width / Math.max(.01,scale);
 const dx = rect.left + rect.width/2 - innerWidth/2;
 const offsetY=parseFloat(reader.style.getPropertyValue('--reading-offset'))||0;
 const dy = rect.top + rect.height/2 - innerHeight/2-offsetY;
 const tilt = book.guest ? Math.acos(Math.min(1, rect.height / (height*scale))) * 180/Math.PI : 0;
 const pose = (x,y,size,pitch,yaw,roll) =>
  `translate(${x}px,${y}px) scale(${size}) perspective(1600px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
 const near = book.guest ? -10 : 88;
 const cover = $('#bkin .cov').cloneNode(true);
 const spine = document.createElement('div');
 spine.className = 'carry-spine';
 spine.textContent = book.title;
 const pages = document.createElement('div');
 pages.className = 'carry-pages';
 flyer.replaceChildren(cover,spine,pages);
 Object.assign(flyer.style,{display:'block',width:width+'px',height:height+'px',
  left:(innerWidth-width)/2+'px',top:((innerHeight-height)/2+offsetY)+'px',fontSize:width/22+'px'});
 flyer.style.setProperty('--depth',depth+'px');
 flyer.style.setProperty('--c1',book.c[0]);
 flyer.style.setProperty('--c2',book.c[1]);
 const frames = [
  {offset:0,transform:pose(dx,dy,scale,tilt,near,0)},
  {offset:.29,transform:pose(dx+(book.guest?0:rect.width*.72),dy+(book.guest?-24:5),scale*1.13,tilt*.85,book.guest?-5:76,book.guest?-3:2)},
  {offset:.68,transform:pose(dx*.42,dy*.45-22,scale+(1-scale)*.52,tilt*.30,book.guest?-9:37,-4)},
  {offset:1,transform:pose(0,0,1,0,0,0)}
 ];
 const animation = carryMotion=flyer.animate(frames,{duration:book.guest?930:1050,
  easing:'cubic-bezier(.38,.06,.21,1)',direction:returning?'reverse':'normal',fill:'both'});
 try { await animation.finished; } finally {
  carryMotion=null; flyer.style.display='none'; animation.cancel(); flyer.replaceChildren();
 }
}
const roomMotionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const motionReduced = () => roomMotionPreference.matches;
const bookDelay = (fn, duration) => setTimeout(fn, motionReduced() ? 0 : duration);
const guestStorageKey = 'tg_guestbook_v1';
const guestTitle = 'Buku tetamu';
const guestDialog = $('#guest-sign');
const guestForm = $('#guest-sign-form');
let guestCameraTimer;
let guestEntries = [];
let guestLoadState = usesHttp ? 'loading' : 'ready';
let guestRequest;
let guestSubmitting = false;

if (!usesHttp) {
 try {
  const saved = JSON.parse(localStorage.getItem(guestStorageKey) || '[]');
  if (Array.isArray(saved)) {
   guestEntries = saved.filter(entry => typeof entry?.name === 'string' && entry.name.length <= 40 &&
    typeof entry.message === 'string' && entry.message.length <= 240).slice(0, 20);
  }
 } catch {}
}

function renderGuestEntries() {
 const list = $('#guest-messages');
 if (!list) return;
 if (guestLoadState === 'loading') {
  list.textContent = 'Memuatkan catatan…';
 } else if (guestLoadState === 'error') {
  list.textContent = 'Catatan belum dapat dimuatkan. Buka semula buku untuk cuba lagi.';
 } else {
  list.innerHTML = guestEntries.length ? guestEntries.map(entry =>
   `<div class="guest-entry"><strong>${esc(entry.name)}</strong><p>${esc(entry.message)}</p></div>`).join('') :
   '<p>Belum ada catatan.</p>';
 }
}

async function loadGuestEntries() {
 guestLoadState = 'loading';
 renderGuestEntries();
 try {
  const response = await fetch('/api/guestbook',{cache:'no-store'});
  if (!response.ok) throw new Error('Buku tetamu tidak tersedia');
  const data = await response.json();
  if (!Array.isArray(data.entries)) throw new Error('Respons buku tetamu tidak sah');
  guestEntries = data.entries;
  guestLoadState = 'ready';
 } catch {
  guestLoadState = 'error';
 }
 renderGuestEntries();
}

guestForm.addEventListener('submit', async event => {
 event.preventDefault();
 if (guestSubmitting) return;
 const name = $('#guest-name').value.trim(), message = $('#guest-message').value.trim();
 const feedback = $('#guest-sign-status');
 if (!name || !message || name.length > 40 || message.length > 240) {
  feedback.textContent = 'Isi nama dan mesej yang sah.';
  return;
 }
 const submit = guestForm.querySelector('[type="submit"]');
 guestSubmitting = true;
 submit.disabled = true;
 feedback.textContent = 'Menghantar catatan…';
 try {
  if (usesHttp) {
   if (guestRequest?.name !== name || guestRequest?.message !== message) {
    guestRequest = {id:crypto.randomUUID(),name,message};
   }
   const response = await fetch('/api/guestbook',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(guestRequest),
   });
   const result = await response.json();
   if (response.status !== 202 || result.status !== 'pending') {
    feedback.textContent = typeof result.error === 'string' ? result.error : 'Catatan belum dihantar.';
    return;
   }
   guestRequest = null;
  } else {
   const next = [{name,message}, ...guestEntries].slice(0,20);
   localStorage.setItem(guestStorageKey,JSON.stringify(next));
   guestEntries = next;
   renderGuestEntries();
  }
  const status = $('#guest-page-status');
  if (status) status.textContent = usesHttp ? 'Catatan diterima dan sedang menunggu semakan.' : 'Catatan disimpan pada pelayar ini.';
  guestForm.reset();
  guestDialog.close();
 } catch {
  feedback.textContent = 'Catatan belum dapat disahkan. Cuba hantar semula.';
 } finally {
  guestSubmitting = false;
  submit.disabled = false;
 }
});

function guestBook(trigger, contact = false) {
 if (mode || ov || bk_busy) return;
 setMode('guestbook');
 if (usesHttp) loadGuestEntries();

 $('#back').style.display = 'block';
 setHint();
 cam('guestbook',false,()=>{
  guestCameraTimer = bookDelay(() => {
   if (mode !== 'guestbook') return;
   const draft = {
    title: guestTitle,
    c: ['#694852','#322738'],
    pages: [
     '<section class="guest-chapter"><h2>Hubungi</h2><p>Untuk pertanyaan atau maklum balas, hantar emel kepada kami.</p><p><a href="mailto:hello@trugate.net">hello@trugate.net</a></p></section>',
     `<section class="guest-chapter"><h2>Catatan tetamu</h2><p>${usesHttp ? 'Catatan akan dipaparkan selepas diluluskan.' : 'Catatan disimpan pada pelayar ini.'}</p><button type="button" id="guest-sign-open">Tulis catatan</button><p id="guest-page-status" role="status"></p><div id="guest-messages"></div></section>`,
    ],
    guest: true,
   };
   showBook(draft, $('#guestbookhit'), trigger, contact ? 1 : 2);
  }, 0);
 });
}

function closeGuestCamera() {
 clearTimeout(guestCameraTimer);
 setMode(null);
 cam(null);
 $('#back').style.display = 'none';
 setHint();
}

function roomBackground(inert) {
 for (const selector of ['#view','#foot','#theme','#back','#shelf-controls']) $(selector).inert = inert;
}

const waitBook = ms => new Promise(resolve => bookDelay(resolve, ms));
async function showBook(content, anchor, restoreTarget = anchor, initialSpread = 1) {
 CB=content; ov='book'; bk_busy=true; bk_g=anchor; bk_trigger=restoreTarget;
 const layer=$('#bv');
 layer.classList.add('show');
 layer.focus({preventScroll:true});
 roomBackground(true);
 sizeBook();
 buildBook();
 anchor.classList.add('out');
 layer.classList.add('dim');
 setHint();
 await carryBook(anchor,content);
 $('#bk').classList.add('vis');
 await waitBook(70);
 const startFace=initialSpread===2 && content.guest ? 3 : 2;
 if(singlePage){
  slideFace(startFace);
  await waitBook(410);
 }else{
  for (let n=0; n<initialSpread; n++) {
   if(singlePage){slideFace(startFace,true);break;}
   bNext();
   await waitBook(710);
  }
 }
 if(singlePage && currentFace!==startFace)slideFace(startFace,true);
 else if(!singlePage)rememberFace(startFace);
 $('#bctl').classList.add('show');
 $('#bctl').inert=false;
 $('#bnext').focus({preventScroll:true});
 bk_busy=false;
}
function cancelReading() {
 if (!activeReading) return;
 activeReading.abort();
 activeReading=null;
}
async function readArticle(entry,status) {
 const controller=new AbortController();
 activeReading=controller;
 status.textContent='Memuatkan post…';
 const timeout=setTimeout(()=>controller.abort(),12000);
 try {
  const response=await fetch('/api/posts?id='+entry.id,{cache:'no-store',signal:controller.signal});
  if(!response.ok)throw new Error();
  const data=await response.json();
  if(controller!==activeReading)return null;
  const post=validPosts([data.post])?.[0];
  if(post?.id!==entry.id || typeof data.post.text!=='string')throw new Error();
  const original=POSTS.find(item=>item.id===entry.id);
  if(original)original.text=post.text;
  return post;
 } catch {
  if(controller===activeReading)status.textContent='Post tidak dapat dimuatkan. Pilih semula untuk cuba lagi.';
  return null;
 } finally {
  clearTimeout(timeout);
  if(controller===activeReading)activeReading=null;
 }
}
async function openBook(index, anchor) {
 if ((mode && mode !== 'shelf') || ov || bk_busy) return;
 cancelReading();
 let post = computeShelf(shelfCategory)[index];
 if (!post) return;
 const count=$('#shelf-count');
 const total=categoryPosts(shelfCategory).length;
 if(post.text===null){
  const loaded=await readArticle(post,count);
  if(!loaded || mode!=='shelf' || ov || bk_busy || computeShelf(shelfCategory)[index]?.id!==post.id)return;
  post=loaded;
 }
 count.textContent=Math.min(SLOTS,total)+' / '+total+' buku';
 const cases = caseNo();
 showBook({title:post.title,sub:`Case #${cases[post.id]} · ${fmtD(post.date)}`,
  c:PAL_BOOK[post.id%PAL_BOOK.length],pages:bookPages(post)}, anchor);
}

async function closeBook() {
 if (ov!=='book' || bk_busy || guestDialog.open) return;
 bk_busy=true;
 const controls=$('#bctl');
 controls.classList.remove('show');
 controls.inert=true;
 $('#bv').focus({preventScroll:true});
 swipeStart=null;
 stopPageMotion();
 if (bk_k && bk_k<bk_N) globalThis.roomAudio?.effect('close');
 if(singlePage){
  slideFace(0,true);
  await waitBook(410);
 }else{
  for (let j=bk_k-1;j>=0;j--) flip(j,false,true);
  bk_k=currentFace=0;
  updBook();
  await waitBook(1000);
 }
 stopPageMotion();
 $('#bk').classList.remove('vis');
 $('#bv').classList.remove('dim');
 await carryBook(bk_g,CB,true);
 bk_g.classList.remove('out');
 $('#bv').classList.remove('show');
 settlePaper();
 $('#bkin').replaceChildren();
 for(const leaf of bookLeaves)clearTimeout(leaf.stackTimer);
 bookLeaves=[];visibleFaces=[];CB=null;
 bk_g=null;
 roomBackground(false);
 ov=null; bk_busy=false;
 if (mode==='guestbook') closeGuestCamera();
 bk_trigger?.focus({preventScroll:true});
 bk_trigger=null;
 setHint();
}
$('#guestbookhit').addEventListener('click', event => guestBook(event.currentTarget));
$('#contact-book').addEventListener('click', event => guestBook(event.currentTarget, true));

$('#bnext').onclick=bNext;$('#bprev').onclick=bPrev;$('#bclose').onclick=closeBook;
$('#stage svg').addEventListener('click',e=>{const g=e.target.closest('.fbook');if(g&&g.dataset.book!==undefined&&mode==='shelf')openBook(+g.dataset.book,g)});
$('#bv').addEventListener('click',e=>{if(e.target.id==='bv')closeBook()});
$('#room-art').addEventListener('keydown',event=>{
 if ((event.key!=='Enter' && event.key!==' ') || event.repeat) return;
 const target=event.target.closest('.fbook,#fbox,#winhit,#mughit,#guestbookhit,#monitor-power,#toolhit');
 if(!target)return;
 event.preventDefault();
 if(target.id==='fbox')openBox();
 else if(target.id==='winhit')openWin();
 else if(target.id==='mughit')openCC();
 else if(target.id==='guestbookhit')guestBook(target);
 else if(target.id==='monitor-power')returnFromMonitor();
 else if(target.id==='toolhit')openTools();
 else if(mode==='shelf')openBook(+target.dataset.book,target);
});
$('#fbox').setAttribute('tabindex','0');
$('#fbox').setAttribute('role','button');
$('#fbox').setAttribute('aria-label','Buka kotak arkib');

let ccTimer, ccTrigger, cupTimer;

function openCC() {
 if (mode || ov) return;
 clearTimeout(ccTimer);
 ccTrigger = $('#mughit');
 ov = 'cc';
 const cc = $('#cc');
 $('#coffee-model').classList.remove('landed');
 $('#coffee-model').classList.add('lifting');
 globalThis.roomAudio?.effect('lift');
 cupTimer = bookDelay(() => {
  if (ov !== 'cc') return;
  cc.classList.add('show');
  requestAnimationFrame(() => {
   if (ov !== 'cc') return;
   cc.classList.add('in');
   $('#cc-sign-in').focus();
  });
 }, 420);
 setHint();
}

function closeCC() {
 clearTimeout(cupTimer);
 $('#coffee-model').classList.remove('lifting');
 if (motionReduced()) globalThis.roomAudio?.effect('cup');
 const cc = $('#cc');
 cc.classList.remove('in');
 ccTimer = setTimeout(() => cc.classList.remove('show'), 500);
 $('#cclogin').reset();
 $('#ccmsg').textContent = '';
 ov = null;
 ccTrigger?.focus({preventScroll:true});
 setHint();
}

// Restore the hover ripple after the landing sequence finishes.
$('#coffee-model').addEventListener('animationend',event=>{
 if (event.animationName==='coffee-wave') event.currentTarget.classList.remove('landed');
});
// A reversed lift may finish early. Use the actual contact frame.
$('#lifted-cup').addEventListener('transitionend', event => {
 if (event.target === event.currentTarget && event.propertyName === 'transform' &&
     !$('#coffee-model').classList.contains('lifting')) {
  $('#coffee-model').classList.add('landed');
  globalThis.roomAudio?.effect('cup');
 }
});
$('#ccx').onclick = closeCC;
$('#mughit').addEventListener('click', () => openCC());
$('#cclogin').addEventListener('submit', event => {
 event.preventDefault();
 if (location.protocol === 'file:' || event.currentTarget.dataset.accessReady !== 'true') {
  $('#ccmsg').textContent = 'Log masuk tersedia selepas Cloudflare Access dikonfigurasi.';
  return;
 }
 location.assign('/command-center');
});

function toast(t){hint.textContent=t;setTimeout(setHint,2400)}
async function loadRoomContent(){
 if(postLoading)return;
 postLoading=true;
 postLoadState='loading';
 syncPostIndexes();
 let publicPosts = null;
 try {
  const response = await fetch('/api/posts?view=shelf',{cache:'no-store'});
  if (response.status === 404 || (response.ok && !response.headers.get('Content-Type')?.includes('application/json'))) {
   postSource = 'legacy';
   portfolioProjects = fallbackProjects;
  } else {
   const data = await response.json();
   if (Object.hasOwn(data,'projects')) {
    portfolioProjects = Array.isArray(data.projects) ? data.projects : null;
   } else if (response.ok) {
    portfolioProjects = fallbackProjects;
   }
   if(typeof data.settings?.ss==='boolean' && Number.isInteger(data.settings.idle) &&
      data.settings.idle>=3 && data.settings.idle<=3600 && ['stars','logo','clock'].includes(data.settings.type)){
    siteSettings=cleanSettings(data.settings);
    lastAct=Date.now();
    stopSS();
   }
   if(response.ok && data.source==='legacy')postSource='legacy';
   else if(response.ok && data.source==='d1'){postSource='d1';publicPosts=validPosts(data.posts,data.compact===true);}
  }
 } catch {
  // An unavailable API must not expose a local draft or an old static export.
 }
 if(postSource==='loading')postSource='d1';
 if(postSource==='legacy'){
  legacyPosts=loadPosts();
  const legacy=await fetch('content.json',{cache:'no-store'})
   .then(response=>response.ok?response.json():null).then(parseContent).catch(()=>({}));
  if(legacy.posts&&!hasLocal)legacyPosts=legacy.posts;
  if(legacy.settings&&!hasLocalSet)Object.assign(SETTINGS,legacy.settings);
 }
 if(postSource==='legacy'){POSTS=legacyPosts;postLoadState='ready';}
 else if(publicPosts!==null){POSTS=publicPosts;postLoadState='ready';}
 else postLoadState='error';
 postLoading=false;
 if (W_.projects) W_.projects.w.querySelector('.body').innerHTML = renderPortfolio();
 refreshAll();
 syncPostIndexes();
}
if(usesHttp)loadRoomContent();
addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(postsDialog.open||document.querySelector('.room-panel[open]')||$('#tools').open||guestDialog.open||$('#pc-settings').open||$('#audio-room').open||$('#glass-settings').open||$('#explore-panel').open||$('#personal-corner').open)return;if(ov==='cc')closeCC();else if(ov==='book')closeBook();else if(ov==='gal')closeGal();else if(mode)goBack();return}
 if(ov==='book'&&!bk_busy&&!guestDialog.open&&!e.target?.closest?.('input,textarea,select')){
  if(e.key==='ArrowRight')bNext();
  if(e.key==='ArrowLeft')bPrev();
 }
 if(ov==='gal'&&e.key==='ArrowRight')gStep(1);if(ov==='gal'&&e.key==='ArrowLeft')gStep(-1)});
// Only sound the keys represented on the desk. Navigation and dialogs
// already give feedback for their own actions.
const roomKeys = new Map(Array.from(document.querySelectorAll('.kc[data-code]'), key => [key.dataset.code,key]));
const pressedKeys = new Set();
addEventListener('keydown',event=>{
 const key = roomKeys.get(event.code);
 if (!key || event.repeat || event.isComposing || ov || event.target?.closest?.('input,textarea,select,[contenteditable]')) return;
 key.classList.add('press');
 if (!canMoveRoom() || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey ||
     /^(Tab|Alt|Meta|Control|Arrow)/.test(event.code) ||
     ((event.code==='Space'||event.code==='Enter') && event.target?.closest?.('button,a,[role="button"],#screen'))) return;
 pressedKeys.add(event.code);
 globalThis.roomAudio?.effect(/^(Space|Backspace|Enter|Shift)/.test(event.code) ? 'space' : 'key');
});
addEventListener('keyup',event=>{
 roomKeys.get(event.code)?.classList.remove('press');
 if (pressedKeys.delete(event.code) && canMoveRoom()) globalThis.roomAudio?.effect('release');
});
function clearRoomKeys() {
 pressedKeys.clear();
 for (const key of roomKeys.values()) key.classList.remove('press');
}
addEventListener('blur',clearRoomKeys);
document.addEventListener('visibilitychange',clearRoomKeys);
addEventListener('mousedown',e=>{const m=$(e.button===2?'#mR':'#mL');if(m)m.classList.add('press')});
addEventListener('mouseup',()=>document.querySelectorAll('.mb.press').forEach(m=>m.classList.remove('press')));
const wins=$('#wins'),tbapps=$('#tbapps'),W_={};
function createDesktopApp(k) {
 const [ic,t,content] = apps[k];
 const h = typeof content === 'function' ? content() : content;
 const i = Object.keys(apps).indexOf(k);
 const w=document.createElement('div');w.className='win';w.dataset.app=k;w.style.left=(110+i*22)+'px';w.style.top=(k==='projects'?36:24+i*18)+'px';
 w.innerHTML=`<div class="tbar"><span>${ic}&nbsp;<b>${t} — iTrugate</b></span><div class="ctl"><button type="button" class="mn" aria-label="Minimakan">—</button><button type="button" class="mx" aria-label="Maksimumkan atau pulihkan">▢</button><button type="button" class="x" aria-label="Tutup aplikasi">✕</button></div></div><div class="body">${h}</div>`;wins.appendChild(w);
 const b=document.createElement('button');b.type='button';b.className='tb';b.innerHTML=ic;b.setAttribute('aria-label',t);b.style.display='none';b.style.order=i;tbapps.appendChild(b);
 W_[k]={w,b,min:false};
 if(k==='posts')desktopPosts=createPostIndex(w.querySelector('.post-index'));
 b.onclick=e=>{e.stopPropagation();hidePops();const s=W_[k];if(s.min)restore(k);else if(+w.style.zIndex===z+10)minimize(k);else focus(k)};
 w.querySelector('.x').onclick=e=>{e.stopPropagation();if(k==='posts')desktopPosts?.reset();w.classList.remove('open','max','minz');w.querySelector('.mx').textContent='▢';b.style.display='none';W_[k].min=false;refresh()};
 w.querySelector('.mn').onclick=e=>{e.stopPropagation();minimize(k)};
 const tog=e=>{e&&e.stopPropagation();w.classList.toggle('max');w.querySelector('.mx').textContent=w.classList.contains('max')?'❐':'▢'};
 w.querySelector('.mx').onclick=tog;w.querySelector('.tbar').ondblclick=e=>{if(!e.target.closest('.ctl'))tog()};
 w.addEventListener('mousedown',()=>focus(k));
 w.querySelector('.tbar').onmousedown=e=>{if(e.target.closest('.ctl')||w.classList.contains('max'))return;const rect=screen.getBoundingClientRect(),scaleX=rect.width/desktopWidth,scaleY=rect.height/desktopHeight,sx0=e.clientX,sy0=e.clientY,ox=w.offsetLeft,oy=w.offsetTop;
  w.style.transition='none';
  let raf=0, x=ox, y=oy;
  const paint=()=>{
   raf=0;
   const maxX=desktopWidth-w.offsetWidth, maxY=desktopHeight-w.offsetHeight-64;
   w.style.left=Math.max(0,Math.min(maxX,x))+'px';
   w.style.top=Math.max(0,Math.min(maxY,y))+'px';
  };
  const mv=ev=>{
   x=ox+(ev.clientX-sx0)/scaleX;
   y=oy+(ev.clientY-sy0)/scaleY;
   if (!raf) raf=requestAnimationFrame(paint);
  };
  const up=()=>{
   if (raf) {cancelAnimationFrame(raf);paint();}
   w.style.transition='';
   removeEventListener('mousemove',mv);
   removeEventListener('mouseup',up);
   removeEventListener('blur',up);
  };
  addEventListener('mousemove',mv);
  addEventListener('mouseup',up);
  addEventListener('blur',up);
 };
 if (k==='projects') w.addEventListener('click', event => {
  if (!event.target.closest('button.portfolio-demo')) return;
  event.stopPropagation();
  returnFromMonitor();
 });
 return W_[k];
}
function focus(k){W_[k].w.style.zIndex=++z+10;refresh()}
function minimize(k){const s=W_[k];s.min=true;s.w.classList.add('minz');refresh()}
function restore(k){const s=W_[k];s.min=false;s.w.classList.remove('minz');focus(k)}
function openApp(k){hidePops();const s=W_[k] || createDesktopApp(k);s.w.classList.add('open');s.b.style.display='grid';
 const maxLeft=Math.max(8,desktopWidth-s.w.offsetWidth-8);
 if(parseFloat(s.w.style.left)>maxLeft)s.w.style.left=`${maxLeft}px`;if(s.min)restore(k);else focus(k)}
function refresh(){updatePanelLight();Object.values(W_).forEach(s=>{s.b.classList.toggle('act',s.w.classList.contains('open')&&!s.min);s.b.classList.toggle('min',s.min)})}
document.querySelectorAll('.icon').forEach(icon=>icon.addEventListener('click',event=>{
 if(!zoomed)return;
 event.stopPropagation();
 openApp(icon.dataset.a);
}));
const pops=['#start','#search','#cal'];
function hidePops(){pops.forEach(p=>$(p).classList.remove('show'));['#bstart','#bsearch','#clk'].forEach(b=>{$(b).classList.remove('on');$(b).setAttribute('aria-expanded','false')})}
function toggle(p,b){if(!zoomed)return;const was=$(p).classList.contains('show');hidePops();if(!was){$(p).classList.add('show');$(b).classList.add('on');$(b).setAttribute('aria-expanded','true')}}
$('#bstart').onclick=e=>{e.stopPropagation();prepareStartMenu();toggle('#start','#bstart')};
$('#bsearch').onclick=e=>{e.stopPropagation();toggle('#search','#bsearch');if($('#search').classList.contains('show')){$('#sq').value='';renderRes('');$('#sq').focus()}};
$('#clk').onclick=e=>{e.stopPropagation();toggle('#cal','#clk');drawCal();tick()};
pops.forEach(p=>$(p).addEventListener('click',e=>e.stopPropagation()));
$('#desk').addEventListener('click',()=>{hidePops();document.querySelectorAll('.icon').forEach(x=>x.classList.remove('sel'))});
function prepareStartMenu() {
 if ($('#sgrid').childElementCount) return;
 $('#sgrid').innerHTML=Object.entries(apps).map(([k,[ic,t]])=>`<button type="button" class="app" data-k="${k}"><span class="g" aria-hidden="true">${ic}</span>${t}</button>`).join('');
 document.querySelectorAll('.app').forEach(a=>a.onclick=()=>openApp(a.dataset.k));
}
let hl=0,cur=[];
function renderRes(q){q=q.trim().toLowerCase();cur=Object.entries(apps).filter(([k,[ic,t]])=>!q||t.toLowerCase().includes(q)||k.includes(q));hl=0;
 $('#sres').innerHTML=cur.length?cur.map(([k,[ic,t]],i)=>`<button type="button" class="row ${i==0?'hl':''}" data-k="${k}"><span class="g" aria-hidden="true">${ic}</span><span>${t}<small>${q?'Padanan':'Cadangan'}</small></span></button>`).join(''):'<div class="row">Tiada hasil</div>';
 document.querySelectorAll('#sres .row[data-k]').forEach(r=>r.onclick=()=>openApp(r.dataset.k))}
$('#sq').oninput=e=>renderRes(e.target.value);
$('#sq').onkeydown=e=>{if(e.key==='Enter'&&cur[hl])openApp(cur[hl][0]);if(cur.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();hl=(hl+(e.key==='ArrowDown'?1:-1)+cur.length)%cur.length;document.querySelectorAll('#sres .row').forEach((r,i)=>r.classList.toggle('hl',i==hl))}};
$('#restart').onclick=()=>location.reload();
$('#shut').onclick=powerOff;
// Calendar arithmetic uses local noon on the Malaysian calendar date.
function calendarToday(){
 const myt=new Date(Date.now()+8*3600000);
 return new Date(myt.getUTCFullYear(),myt.getUTCMonth(),myt.getUTCDate(),12);
}
let cm=calendarToday();cm.setDate(1);
const MS=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
const p2=n=>String(n).padStart(2,'0');
const desktopDate=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur'});
function fmt(d){
 const h=(d.getUTCHours()+8)%24;
 const suffix=h12?(h<12?' AM':' PM'):'';
 return `${p2(h12?(h%12||12):h)}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}${suffix}`;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
function tick(){
 const d=new Date(),time=fmt(d);
 globalThis.updateDeskClock?.(d,h12);
 $('#clk').innerHTML=time+'<br>'+desktopDate.format(d);
 $('#cbig').textContent=time;
}
function setFmt(v){h12=v;try{localStorage.setItem('tg12',v?'1':'0')}catch(e){}$('#f12').classList.toggle('on',v);$('#f24').classList.toggle('on',!v);tick()}
$('#f12').onclick=()=>setFmt(true);$('#f24').onclick=()=>setFmt(false);
function drawCal(){const n=calendarToday(),y=cm.getFullYear(),m=cm.getMonth(),f=new Date(y,m,1).getDay(),dm=new Date(y,m+1,0).getDate(),dp=new Date(y,m,0).getDate();
 $('#cdt').textContent=n.toLocaleDateString('ms-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('#cmon').textContent=MS[m]+' '+y;
 let h=['Ah','Is','Se','Ra','Kh','Ju','Sa'].map(d=>`<span class="h">${d}</span>`).join('');
 for(let i=f-1;i>=0;i--)h+=`<span class="o">${dp-i}</span>`;
 for(let d=1;d<=dm;d++)h+=`<span class="${d==n.getDate()&&m==n.getMonth()&&y==n.getFullYear()?'t':''}">${d}</span>`;
 let tot=f+dm;for(let d=1;tot%7&&d<8;d++,tot++)h+=`<span class="o">${d}</span>`;$('#cgrid').innerHTML=h}
$('#cprev').onclick=()=>{cm.setMonth(cm.getMonth()-1);drawCal()};$('#cnext').onclick=()=>{cm.setMonth(cm.getMonth()+1);drawCal()};
renderShelf();setFmt(h12);setInterval(()=>{if(!document.hidden)tick()},1000);setHint();powerOn(motionReduced()?0:1100);

const toolsDialog = $('#tools');
function openTools(event) {
 if (ov || mode || toolsDialog.open) return;
 if (event?.currentTarget !== $('#open-tools')) {
  globalThis.roomAudio?.effect('key');
  globalThis.roomAudio?.effect('release',.085);
 }
 toolsDialog.showModal();
}
$('#toolhit').addEventListener('click',openTools);
$('#open-tools').addEventListener('click',openTools);
$('#url-form').addEventListener('submit',event=>{
 event.preventDefault();
 const output=$('#url-output'), status=$('#url-status');
 const value=$('#url-input').value;
 try{
  output.value=event.submitter?.value==='decode'?decodeURIComponent(value):encodeURIComponent(value);
  status.textContent='';
 }catch{
  output.value='';
  status.textContent='Pengekodan URL tidak sah.';
 }
});
