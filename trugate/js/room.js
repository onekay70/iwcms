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
function saveSettings(){try{localStorage.setItem('tg_settings',JSON.stringify(SETTINGS));hasLocalSet=true;return true}catch(e){return false}}
/* ====== EDIT: Galeri (letak src:'gambar.jpg' untuk gambar sebenar) ====== */
const GT=['Senja di Bukit','Hutan Pagi','Laut Tenang','Kabus di Lembah','Padang Emas','Tasik Senja','Lorong Hijau','Pantai Sunyi','Gunung Biru','Kampung Pagi','Sawah Padi','Langit Petang'];
const GALLERY=GT.map((t,i)=>({title:t,desc:`Contoh gambar ${i+1}. Letak URL pada "src" untuk gambar sebenar.`,art:'abc'[i%3],src:''}));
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
function validPosts(a){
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
  seen.add(id);out.push({id,title,date,tag,img,text:body});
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
let legacyPosts = loadPosts();
let postSource = usesHttp ? 'loading' : 'legacy';
let POSTS = usesHttp ? [] : legacyPosts;
function savePosts(next=POSTS){try{localStorage.setItem('tg_posts_v1',JSON.stringify(next));hasLocal=true;legacyPosts=next;POSTS=next;return true}catch(e){return false}}
const byDate=(a,b)=>b.date.localeCompare(a.date)||b.id-a.id;
function caseNo(){const s=[...POSTS].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id),m={};s.forEach((p,i)=>m[p.id]=i+1);return m}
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
 $('#shelf-count').textContent = `${shown} / ${categoryPosts(shelfCategory).length} buku`;
}
const fmtD=d=>{const x=new Date(d+'T00:00:00');return isNaN(x)?d:x.toLocaleDateString('ms-MY',{day:'numeric',month:'short',year:'numeric'})};
function blocks(t){return String(t).split(/\n{2,}/).map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith('## ')?{h:s.slice(3).trim()}:{p:s})}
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
 const c=PAL_BOOK[p.id%PAL_BOOK.length],avail=h-24;let t=p.title,fs=7.6;const cap=f=>Math.floor(avail/(f*.56));
 if(t.length>cap(fs)){fs=Math.max(5.2,avail/(t.length*.56));if(t.length>cap(fs))t=t.slice(0,Math.max(3,cap(fs)-1))+'…'}
 g.dataset.book=i;g.innerHTML=`<title>${esc(p.title)}</title><rect x="${x}" y="${b-h}" width="${w}" height="${h}" rx="1.5" fill="${c[0]}"/><rect x="${x}" y="${b-h}" width="4" height="${h}" fill="#fff" opacity=".16"/><rect x="${x}" y="${b-h+6}" width="${w}" height="2.4" fill="#f3d98a"/><rect x="${x}" y="${b-h+10}" width="${w}" height="1" fill="#f3d98a" opacity=".7"/><rect x="${x}" y="${b-9}" width="${w}" height="2.4" fill="#f3d98a"/><text transform="translate(${x+w/2+2.3} ${b-h/2+3}) rotate(-90)" text-anchor="middle" font-family="Georgia,serif" font-size="${fs.toFixed(2)}" font-weight="700" fill="#fbf1d6" letter-spacing=".3">${esc(t)}</text>`})}
const portfolioProjects = [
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

function renderPortfolio() {
 return `<section class="portfolio" aria-label="Projek &amp; portfolio">
  <h2>Projek &amp; portfolio</h2>
  <div class="portfolio-list">
   ${portfolioProjects.map(project => `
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
      ${project.roomDemo ? '<button type="button" class="portfolio-demo">Teroka bilik</button>' : ''}
     </div>
    </details>`).join('')}
  </div>
 </section>`;
}

const apps={about:['📁','About Us','<h2>Tentang iTrugate</h2><p>Gantikan teks ini dengan kandungan About Us sebenar anda.</p><ul><li>Visi &amp; misi</li><li>Sejarah</li><li>Pasukan</li></ul>'],
posts:['📰','Posts','<h2>Posts</h2><p>Post terbaru dipaparkan sebagai buku di rak. Post lama berada dalam kotak arkib.</p><p style="margin-top:10px;font-size:12px;color:#666">Urus draf melalui Penyunting setempat di footer.</p>'],
services:['🧰','Services','<h2>Perkhidmatan</h2><ul><li>Servis 1</li><li>Servis 2</li><li>Servis 3</li></ul>'],
contact:['✉️','Contact','<h2>Hubungi Kami</h2><p><a href="mailto:hello@trugate.net">hello@trugate.net</a></p>'],
projects:['💻','Projects',renderPortfolio()],
bin:['🗑️','Recycle Bin','<h2>Recycle Bin</h2><p>Kosong.</p>']};
let z=1,ready=false,zoomed=false,mode=null,activity=.05,isOff=false,h12=false,ov=null;
try{h12=localStorage.getItem('tg12')==='1'}catch(e){}
let themePref='night';try{themePref=localStorage.getItem('tgtheme')||'night'}catch(e){}
const isNightNow=()=>{const h=new Date().getHours();return h>=19||h<7};
function applyTheme(){const n=themePref==='night'||(themePref==='auto'&&isNightNow());document.body.classList.toggle('night',n);$('#theme').textContent=themePref==='auto'?'Ikut waktu':themePref==='day'?'Mod siang':'Mod malam'}
function setTheme(v){themePref=v;try{localStorage.setItem('tgtheme',v)}catch(e){}applyTheme()}
$('#theme').onclick=()=>setTheme(themePref==='auto'?'day':themePref==='day'?'night':'auto');
let lampOn=true;try{lampOn=localStorage.getItem('tglamp')!=='0'}catch(e){}
function applyLamp(){document.body.classList.toggle('lampon',lampOn);$('#lamphit').setAttribute('aria-pressed',String(lampOn))}
$('#lamphit').addEventListener('click',()=>{if(mode||ov)return;lampOn=!lampOn;try{localStorage.setItem('tglamp',lampOn?'1':'0')}catch(e){}applyLamp();toast(lampOn?'Lampu dihidupkan 💡':'Lampu dimatikan')});
applyTheme();applyLamp();setInterval(()=>{if(themePref==='auto')applyTheme()},60000);
const monitorPower=$('#monitor-power');
const view=$('#view');
const desktopHeight=515;
const defaultDesktopWidth=860;
const bezel={x:559/1400,y:286/790,width:353/1400,height:(332*353/520)/790};
let desktopWidth=defaultDesktopWidth, monitorRevealTimer, bootTimer;
let booting=false;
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
 return {width, top, visibleHeight, fit, originX: (width - stageWidth) / 2,
  originY: (height - stageHeight) / 2, centerX: width / 2, centerY: top + visibleHeight / 2};
}

function getRoomViewport() {
 return roomViewport(view.clientWidth, view.clientHeight, stage.clientWidth, stage.clientHeight);
}

function initialRoomCamera(bounds) {
 return view.clientWidth / view.clientHeight <= 1.5
  ? {zoom: clamp(bounds.width / (600 * bounds.fit), 1, maxRoomZoom), x: 719, y: 435}
  : fitRoom;
}

function boundedCenter(value, roomSize, visibleSize) {
 const half = visibleSize / 2;
 return clamp(value, Math.min(half, roomSize - half), Math.max(half, roomSize - half));
}

function frameRoom(width, height, stageWidth, stageHeight) {
 const bounds = roomViewport(width, height, stageWidth, stageHeight);
 const camera = roomCamera || initialRoomCamera(bounds);
 const sceneScale = bounds.fit * camera.zoom;
 const x = bounds.centerX - camera.x * sceneScale - bounds.originX;
 const y = bounds.centerY - camera.y * sceneScale - bounds.originY;
 stage.style.transform = `translate(${x}px,${y}px) scale(${sceneScale * roomWidth / stageWidth})`;
 document.body.classList.toggle('room-desk-close', !roomCamera && width / height <= 1.5);
 $('#room-zoom-value').textContent = `${Math.round(camera.zoom * 100)}%`;
 $('#room-zoom-out').disabled = camera.zoom <= 1;
 $('#room-zoom-in').disabled = camera.zoom >= maxRoomZoom;
}

function moveRoom(nextZoom, from, to = from) {
 const bounds = getRoomViewport();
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
 cam(null, true);
}

function canMoveRoom() {
 return !mode && !ov && !document.querySelector('dialog[open]');
}

function zoomRoomBy(factor) {
 if (!canMoveRoom()) return;
 stopWheelZoom();
 const bounds = getRoomViewport();
 const camera = roomCamera || initialRoomCamera(bounds);
 moveRoom(camera.zoom * factor, {x: bounds.centerX, y: bounds.centerY});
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

function stopWheelZoom() {
 if (wheelZoomFrame) cancelAnimationFrame(wheelZoomFrame);
 wheelZoomFrame = 0;
 wheelZoomTime = 0;
}

function animateWheelZoom(time) {
 if (!canMoveRoom()) {
  stopWheelZoom();
  return;
 }
 const camera = roomCamera || initialRoomCamera(getRoomViewport());
 const current = Math.log(camera.zoom);
 const remaining = wheelZoomTarget - current;
 if (Math.abs(remaining) < .001) {
  moveRoom(Math.exp(wheelZoomTarget), wheelZoomAnchor);
  stopWheelZoom();
  return;
 }
 const dt = wheelZoomTime ? Math.min(time - wheelZoomTime, 56) : 16;
 wheelZoomTime = time;
 const easedStep = remaining * (1 - Math.exp(-dt / 125));
 const speedLimit = dt * .00085;
 moveRoom(Math.exp(current + clamp(easedStep, -speedLimit, speedLimit)), wheelZoomAnchor);
 wheelZoomFrame = requestAnimationFrame(animateWheelZoom);
}

view.addEventListener('wheel', event => {
 if (!canMoveRoom() || roomFraming.contains(event.target) || !event.deltaY) return;
 event.preventDefault();
 const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.clientHeight : 1;
 const camera = roomCamera || initialRoomCamera(getRoomViewport());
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
  moveRoom(Math.exp(wheelZoomTarget), wheelZoomAnchor);
 } else if (!wheelZoomFrame && Math.abs(wheelZoomTarget - current) > .0001) {
  wheelZoomFrame = requestAnimationFrame(animateWheelZoom);
 }
}, {passive: false});

const roomPointers = new Map();
let draggingRoom = false;
let suppressRoomClick = false;
const pointerPoint = event => ({x: event.clientX, y: event.clientY});
const midpoint = (a, b) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

view.addEventListener('pointerdown', event => {
 if (!canMoveRoom() || roomFraming.contains(event.target) || event.button !== 0 || roomPointers.size >= 2) return;
 stopWheelZoom();
 if (!roomPointers.size) suppressRoomClick = false;
 roomPointers.set(event.pointerId, pointerPoint(event));
 if (roomPointers.size === 2) {
  draggingRoom = true;
  for (const id of roomPointers.keys()) view.setPointerCapture(id);
 }
});
view.addEventListener('pointermove', event => {
 const previous = roomPointers.get(event.pointerId);
 if (!previous || !canMoveRoom()) return;
 const next = pointerPoint(event);
 if (!draggingRoom && distance(previous, next) < 6) return;
 if (!draggingRoom) {
  draggingRoom = true;
  view.setPointerCapture(event.pointerId);
 }
 roomPointers.set(event.pointerId, next);
 const camera = roomCamera || initialRoomCamera(getRoomViewport());
 if (roomPointers.size === 2) {
  const other = [...roomPointers].find(([id]) => id !== event.pointerId)[1];
  const ratio = distance(next, other) / Math.max(1, distance(previous, other));
  moveRoom(camera.zoom * ratio, midpoint(previous, other), midpoint(next, other));
 } else {
  moveRoom(camera.zoom, previous, next);
 }
});
function releaseRoomPointer(event) {
 if (!roomPointers.delete(event.pointerId)) return;
 if (draggingRoom) suppressRoomClick = true;
 if (!roomPointers.size) draggingRoom = false;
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
 stopWheelZoom();
 roomPointers.clear();
 draggingRoom = false;
 suppressRoomClick = false;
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

function cam(m,instant){
 const W=stage.clientWidth,H=stage.clientHeight;
 const vw=view.clientWidth||innerWidth,vh=view.clientHeight||innerHeight;
 stage.style.transition=instant?'none':'';
 if(!m){frameRoom(vw,vh,W,H);fitDesktop();return}
 document.body.classList.remove('room-desk-close');
 const bx=(vw-W)/2,by=(vh-H)/2;
 if(m==='screen'){
  const {xScale,yScale}=projectMonitor(vw,vh,W,H);
  const x=vw/2-W*(bezel.x+bezel.width/2)*xScale-bx;
  const y=vh/2-H*(bezel.y+bezel.height/2)*yScale-by;
  stage.style.transform=`translate(${x}px,${y}px) scale(${xScale},${yScale})`;
  fitDesktop(xScale,yScale);
  return;
 }
 const [fx,fy,fw,fh,fl=.96]=CAM[m],scale=Math.min(vw*fl/(W*fw),vh*fl/(H*fh));
 stage.style.transform=`translate(${vw/2-W*fx*scale-bx}px,${vh/2-H*fy*scale-by}px) scale(${scale})`;
 fitDesktop();
}
function setMode(m){if(m)stopWheelZoom();mode=m;document.body.classList.toggle('shelfview',m==='shelf');document.body.classList.toggle('zm',!!m);document.body.classList.toggle('monitor-view',m==='screen');document.body.classList.toggle('guestbook-view',m==='guestbook')}
function setHint(){hint.textContent=isOff?'PC dimatikan. Klik monitor untuk hidupkan semula':mode==='screen'?'Butang pada bezel atau Esc untuk kembali ke bilik':mode==='window'?'Nikmati pemandangan… (Esc untuk kembali)':mode==='box'?'Pilih fail case untuk dibuka (Esc untuk kembali)':mode==='shelf'&&!ov?'Pilih buku untuk dibaca, atau kotak arkib di atas (Esc untuk kembali)':ov==='book'?'Klik halaman atau guna ← → untuk selak (Esc tutup)':mode==='guestbook'?'Membuka buku…':ov==='gal'?'Guna ← → untuk lihat gambar (Esc tutup)':ov==='cc'?'Command Center · Esc untuk tutup':'Teroka ruang kerja iTrugate'}
function zoom(on,instant){
 const wasZoomed=zoomed;
 zoomed=on;
 clearTimeout(monitorRevealTimer);
 document.body.classList.remove('monitor-settled');
 setMode(on?'screen':null);
 cam(mode,instant);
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
 if(on) {
  monitorPower.focus({preventScroll:true});
  monitorRevealTimer=setTimeout(()=>{
   if(zoomed)document.body.classList.add('monitor-settled');
  },instant||motionReduced()?0:1130);
 }else hidePops();
}

function showMonitorPower(on){
 screen.setAttribute('aria-label',on?'Monitor desktop':'Hidupkan monitor desktop');
 screen.classList.toggle('on',on);
 screen.classList.toggle('off',!on);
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
 cam('window');
 $('#back').style.display = 'block';
 setHint();
 setTimeout(() => {
  if (mode !== 'window') return;
  vista.inert = false;
  vista.classList.add('show');
  $('#window-opening').focus({preventScroll: true});
 }, 950);
}

function closeWin() {
 if (document.activeElement === $('#window-opening') || document.activeElement === $('#explore-open')) $('#winhit').focus({preventScroll: true});
 vista.inert = true;
 vista.classList.remove('show');
 setMode(null);
 setTimeout(() => { if (!mode) cam(null); }, 500);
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

function openBox() {
 if ((mode && mode !== 'shelf') || ov) return;
 archiveCategory = mode === 'shelf' ? shelfCategory : '';
 aq = '';
 $('#asq').value = '';
 $('#archive-category').textContent = archiveCategory;
 setMode('box');
 cam('box');
 $('#back').style.display = 'block';
 ai = -1;
 renderStack();
 $('#adet').innerHTML = '<div class="ahint">Pilih fail untuk dibaca.</div>';
 setHint();
 setTimeout(() => {
  if (mode !== 'box') return;
  $('#arch').classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => $('#arch').classList.add('in')));
 }, 1000);
}

function closeBox() {
 $('#arch').classList.remove('in');
 setTimeout(() => $('#arch').classList.remove('show'), 600);
 resetShelfFilter();
 setMode(null);
 setTimeout(() => { if (!mode) cam(null); }, 350);
 $('#back').style.display = 'none';
 setHint();
}

shelfSelect.addEventListener('change', () => {
 shelfCategory = shelfSelect.value;
 renderShelf();
 const shown = computeShelf(shelfCategory).length;
 $('#shelf-count').textContent = `${shown} / ${categoryPosts(shelfCategory).length} buku`;
});
$('#shelf-archive').addEventListener('click', openBox);
function goBack(){if(mode==='window')closeWin();else if(mode==='box')closeBox();else if(mode==='shelf')closeShelf();else if(mode==='guestbook')closeGuestCamera();else zoom(false)}
addEventListener('resize',()=>{cam(mode,true);if(ov==='book')sizeBook()});cam(null,true);
$('#winhit').addEventListener('click',openWin);$('#fbox').addEventListener('click',openBox);$('#shelfhit').addEventListener('click',openShelf);
function enterMonitor(){
 if(mode||ov)return;
 if(isOff)powerOn();
 if(ready||booting)zoom(true);
}
screen.addEventListener('click',enterMonitor);
screen.addEventListener('keydown',event=>{if(event.target===screen&&(event.key==='Enter'||event.key===' ')){event.preventDefault();enterMonitor()}});
$('#back').onclick=goBack;
document.querySelectorAll('#foot nav a').forEach(a=>a.addEventListener('click',()=>{if(mode||ov||!ready||isOff)return;zoom(true);setTimeout(()=>openApp(a.dataset.a),1300)}));
(function t(){if(document.hidden){$('#hdd').style.opacity=0;setTimeout(t,500);return}$('#hdd').style.opacity=isOff?0:(Math.random()<activity?1:.08);setTimeout(t,30+Math.random()*130)})();
setInterval(()=>{if(ready&&!isOff&&Math.random()<.3){activity=.5;setTimeout(()=>activity=.05,600+Math.random()*900)}},3000);
const ss=$('#ss'),ssc=$('#ssc'),sx=ssc.getContext('2d');let ssOn=false,ssRaf=0,lastAct=Date.now(),ssT0=0,lastMX=-1,lastMY=-1;
const SSTARS=Array.from({length:260},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.98+.02}));
const LG={x:120,y:90,vx:1.3,vy:1,h:200};
function startSS(){if(ssOn||!(siteSettings??SETTINGS).ss||!ready||isOff||matchMedia('(prefers-reduced-motion: reduce)').matches)return;ssOn=true;ss.classList.add('show');ssT0=performance.now();ssRaf=requestAnimationFrame(loopSS)}
function stopSS(){if(!ssOn)return;ssOn=false;ss.classList.remove('show');cancelAnimationFrame(ssRaf)}
function act(e){if(e&&e.type==='mousemove'){if(lastMX>=0&&Math.abs(e.clientX-lastMX)+Math.abs(e.clientY-lastMY)<3)return;lastMX=e.clientX;lastMY=e.clientY}lastAct=Date.now();if(ssOn)stopSS()}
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
function loopSS(){if(!ssOn)return;const W=ssc.width,H=ssc.height,t=(performance.now()-ssT0)/1000,c=sx,type=(siteSettings??SETTINGS).type;
 c.fillStyle='rgba(2,4,12,.35)';c.fillRect(0,0,W,H);
 for(const s of SSTARS){s.z-=type==='logo'?.0012:.0035;if(s.z<=.01){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1}const k=1/s.z,px=W/2+s.x*k*W*.12,py=H/2+s.y*k*H*.12;if(px<0||px>W||py<0||py>H){s.z=1;continue}c.globalAlpha=Math.min(1,(1-s.z)*1.4+.1);c.fillStyle='#cfe6ff';c.beginPath();c.arc(px,py,(1-s.z)*1.9+.3,0,6.283);c.fill()}c.globalAlpha=1;
 c.textAlign='center';c.textBaseline='middle';
 if(type==='stars'){const a=.65+.35*Math.sin(t*1.6),ox=Math.sin(t*.25)*60,oy=Math.cos(t*.2)*30;c.save();c.shadowColor='rgba(80,180,255,'+a+')';c.shadowBlur=26;c.fillStyle='rgba(235,245,255,'+(.75+.25*a)+')';c.font='300 54px Segoe UI,system-ui,sans-serif';c.fillText('iTrugate',W/2+ox,H/2+oy);c.restore()}
 else if(type==='logo'){c.font='700 38px Segoe UI,system-ui,sans-serif';const w=c.measureText('iTrugate').width+30,h=60;LG.x+=LG.vx;LG.y+=LG.vy;let hit=false;if(LG.x<0||LG.x+w>W){LG.vx*=-1;hit=true}if(LG.y<0||LG.y+h>H){LG.vy*=-1;hit=true}if(hit)LG.h=(LG.h+47)%360;LG.x=Math.max(0,Math.min(W-w,LG.x));LG.y=Math.max(0,Math.min(H-h,LG.y));c.save();c.shadowColor=`hsl(${LG.h} 90% 60%)`;c.shadowBlur=22;c.fillStyle=`hsl(${LG.h} 90% 68%)`;c.fillText('iTrugate',LG.x+w/2,LG.y+h/2);c.restore()}
 else{const d=new Date(),ox=Math.sin(t*.2)*40,oy=Math.cos(t*.17)*24;c.save();c.shadowColor='rgba(80,180,255,.6)';c.shadowBlur=22;c.fillStyle='#eaf4ff';c.font='200 96px Segoe UI,system-ui,sans-serif';c.fillText((h12?screensaverTime12:screensaverTime24).format(d),W/2+ox,H/2-6+oy);c.shadowBlur=0;c.fillStyle='rgba(200,220,255,.7)';c.font='300 22px Segoe UI,system-ui,sans-serif';c.fillText(screensaverDate.format(d)+' · MYT',W/2+ox,H/2+58+oy);c.restore()}
 c.fillStyle='rgba(180,200,230,.35)';c.font='14px Segoe UI,system-ui,sans-serif';c.fillText('Gerakkan tetikus untuk bangun',W/2,H-24);
 ssRaf=requestAnimationFrame(loopSS)}
let ai=-1,aq='';
function filt(){const q=aq.trim().toLowerCase();return archList(archiveCategory).filter(a=>!q||a.title.toLowerCase().includes(q)||String(a.no)===q||('case #'+a.no).includes(q)||a.tag.toLowerCase().includes(q))}
function renderStack(){const L=filt();$('#acnt').textContent=L.length+' fail';
 $('#astack').innerHTML=L.map((a,i)=>{const f=FOLD[a.no%4];return`<div class="fold ${a.no===ai?'on':''}" data-no="${a.no}" style="--tx:${(i%3)*33.5}%;--fc:${f[0]};--fc2:${f[1]};z-index:${i+1}"><div class="tab">CASE #${a.no}</div><div class="bd">${esc(a.title)}</div></div>`}).join('')||'<div class="ahint">Tiada fail dijumpai</div>';
 document.querySelectorAll('.fold').forEach(f=>f.onclick=()=>showCase(+f.dataset.no))}
function showCase(no){ai=no;const L=filt(),i=L.findIndex(a=>a.no===no);if(i<0)return;const a=L[i];document.querySelectorAll('.fold').forEach(f=>f.classList.toggle('on',+f.dataset.no===no));
 const body=blocks(a.text).map(b=>b.h?`<h3>${esc(b.h)}</h3>`:`<p>${esc(b.p).replace(/\n/g,'<br>')}</p>`).join('');
 $('#adet').innerHTML=`<div class="dos"><div class="paperwrap"><div class="cv">CASE #${a.no}<small>iTrugate · ARKIB</small></div><div class="paper"><div class="clip"></div><div class="stamp">ARKIB</div><div class="meta">Case #${a.no} · ${fmtD(a.date)}</div><h2>${esc(a.title)}</h2><div class="tags"><span>${esc(a.tag)}</span><span>ARKIB</span></div><br>${body}${imgHTML(a.img)}</div></div><div class="dnav"><button id="ap" ${i<=0?'disabled':''}>‹ Case #${i>0?L[i-1].no:'-'}</button><button id="an" ${i>=L.length-1?'disabled':''}>Case #${i<L.length-1?L[i+1].no:'-'} ›</button></div></div>`;
 $('#ap').onclick=()=>showCase(L[i-1].no);$('#an').onclick=()=>showCase(L[i+1].no)}
$('#asq').oninput=e=>{aq=e.target.value;renderStack()};$('#aclose').onclick=closeBox;
function refreshAll(){renderShelf();if(mode==='shelf')renderShelfCategories();if($('#arch').classList.contains('show'))renderStack()}
let gi=0;
const framedArt=[
 ['lake','Tasik Alpen','Siluet gunung dan pantulan tasik waktu senja.'],
 ['coast','Senja di pesisir','Matahari tenggelam di antara tebing dan ombak.'],
 ['forest','Hutan berkabus','Sungai kecil membelah hutan pinus.'],
 ['snow','Puncak bersalji','Cahaya dingin di rabung gunung.'],
 ['aurora','Aurora malam','Jalur cahaya hijau di atas lembah.'],
];
for(const [index,[scene,title,desc]] of framedArt.entries()) GALLERY[index]={scene,title,desc};
const gHTML=g=>g.scene?`<svg viewBox="0 0 240 150" role="img" aria-label="${esc(g.title)}"><use href="#art-${g.scene}"/></svg>`:g.src?`<img src="${esc(g.src)}" alt="${esc(g.title)}">`:renderArt(g.art);
function renderGal(){const g=GALLERY[gi];$('#gimg').innerHTML=gHTML(g);$('#gcap').innerHTML=`<b>${esc(g.title)}</b><span>${esc(g.desc)} · ${gi+1}/${GALLERY.length}</span>`;document.querySelectorAll('.gth').forEach((t,i)=>t.classList.toggle('on',i===gi))}
$('#gthumbs').innerHTML=GALLERY.map((g,i)=>`<div class="gth" data-i="${i}">${gHTML(g)}</div>`).join('');
document.querySelectorAll('.gth').forEach(t=>t.onclick=()=>{gi=+t.dataset.i;renderGal()});
function openGal(i){if(mode||ov)return;ov='gal';gi=i%GALLERY.length;renderGal();$('#gal').classList.add('show');requestAnimationFrame(()=>requestAnimationFrame(()=>$('#gal').classList.add('in')));setHint()}
function closeGal(){$('#gal').classList.remove('in');setTimeout(()=>$('#gal').classList.remove('show'),350);ov=null;setHint()}
const gStep=d=>{gi=(gi+d+GALLERY.length)%GALLERY.length;renderGal()};
$('#gprev').onclick=()=>gStep(-1);$('#gnext').onclick=()=>gStep(1);$('#gclose').onclick=closeGal;
$('#gal').addEventListener('click',e=>{if(e.target.id==='gal')closeGal()});
document.querySelectorAll('.fhit[data-g]').forEach(f=>f.addEventListener('click',()=>openGal(+f.dataset.g)));
let CB=null,bk_k=0,bk_N=0,bk_g=null,bk_busy=false,bk_trigger=null;
function sizeBook(){let H=Math.min(innerHeight*.74,640),W=H*.72;if(W*2>innerWidth*.94){W=innerWidth*.94/2;H=W/.72}const b=$('#bk');b.style.setProperty('--pw',W+'px');b.style.setProperty('--ph',H+'px');return[W,H]}
function buildBook(){const B=CB,faces=[];
 faces.push(`<div class="cov"><div><div class="t">${esc(B.title)}</div><div class="s">${esc(B.sub)}</div></div><div class="e">T</div><div class="f">iTrugate</div></div>`);
 faces.push(`<div class="pg"><div class="tp"><h1>${esc(B.title)}</h1><p><small>${esc(B.sub)}</small></p><p><small>iTrugate</small></p></div></div>`);
 B.pages.forEach((p,k)=>faces.push(`<div class="pg">${p}<div class="pn">${k+1}</div></div>`));
 if(faces.length%2===1)faces.push(`<div class="pg"></div>`);
 faces.push(`<div class="pg"><div class="tp"><h2>Tamat</h2><p><small>Terima kasih kerana membaca<br>iTrugate</small></p></div></div>`);
 faces.push(`<div class="cov back"><div class="e">T</div></div>`);
 const N=faces.length/2;bk_N=N;let h='';
 for(let j=0;j<N;j++)h+=`<div class="leaf" data-j="${j}"><div class="face f">${faces[2*j]}</div><div class="face b">${faces[2*j+1]}</div></div>`;
 $('#bkin').innerHTML=h;const bkEl=$('#bk');bkEl.style.setProperty('--c1',B.c[0]);bkEl.style.setProperty('--c2',B.c[1]);bkEl.classList.remove('open','end');bk_k=0;
 document.querySelectorAll('.leaf').forEach(l=>{const j=+l.dataset.j;l.style.zIndex=N-j;l.addEventListener('click',event=>{
  if(bk_busy||event.target.closest('a,button,input,textarea,select'))return;
  if(j===bk_k)bNext();else if(j===bk_k-1)bPrev();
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
function updBook(){const b=$('#bk');b.classList.toggle('open',bk_k>0&&bk_k<bk_N);b.classList.toggle('end',bk_k===bk_N);
 const n=CB.pages.length;let t;if(bk_k===0)t='Kulit depan';else if(bk_k===bk_N)t='Kulit belakang';else{const a=2*bk_k-2,c=2*bk_k-1;t=(a>=1&&a<=n&&c<=n)?`Halaman ${a}–${c} / ${n}`:(c>=1&&c<=n?`Halaman ${c} / ${n}`:(a>=1&&a<=n?`Halaman ${a} / ${n}`:'Muka depan'))}
 $('#bpos').textContent=t;$('#bprev').disabled=bk_k===0;$('#bnext').disabled=bk_k===bk_N;
 document.querySelectorAll('.leaf').forEach(leaf=>{
  const j=+leaf.dataset.j;
  leaf.querySelector('.face.f').inert=j!==bk_k;
  leaf.querySelector('.face.b').inert=j!==bk_k-1;
 });
}
function flip(j,to){const l=document.querySelector(`.leaf[data-j="${j}"]`);l.style.zIndex=1000;l.classList.toggle('fl',to);bookDelay(()=>{l.style.zIndex=to?j+1:bk_N-j},550)}
function bNext(){if(bk_k>=bk_N)return;flip(bk_k,true);bk_k++;updBook()}
function bPrev(){if(bk_k<=0)return;bk_k--;flip(bk_k,false);updBook()}
function spineEl(anchor, book) {
 const flyer = $('#flyer');
 const [front, spine] = book.c;
 flyer.style.background = `linear-gradient(90deg,${spine},${front} 30%,${front})`;
 flyer.innerHTML = book.guest ? '' : `<div class="sp"><span>${esc(book.title)}</span></div>`;
 const rect = anchor.getBoundingClientRect();
 Object.assign(flyer.style, {left: rect.left+'px', top: rect.top+'px',
  width: rect.width+'px', height: rect.height+'px', display: 'block'});
 return flyer;
}
const motionReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const bookDelay = (fn, duration) => setTimeout(fn, motionReduced() ? 0 : duration);
const guestStorageKey = 'tg_guestbook_v1';
const guestTitle = 'Buku tetamu';
const guestDialog = $('#guest-sign');
const guestForm = $('#guest-sign-form');
let guestCameraTimer;
let guestEntries = [];

try {
 const saved = JSON.parse(localStorage.getItem(guestStorageKey) || '[]');
 if (Array.isArray(saved)) {
  guestEntries = saved.filter(entry => typeof entry?.name === 'string' && entry.name.length <= 40 &&
   typeof entry.message === 'string' && entry.message.length <= 240).slice(0, 20);
 }
} catch {}

function renderGuestEntries() {
 const list = $('#guest-messages');
 if (!list) return;
 list.innerHTML = guestEntries.length ? guestEntries.map(entry =>
  `<div class="guest-entry"><strong>${esc(entry.name)}</strong><p>${esc(entry.message)}</p></div>`).join('') :
  '<p>Belum ada catatan.</p>';
}

guestForm.addEventListener('submit', event => {
 event.preventDefault();
 const name = $('#guest-name').value.trim(), message = $('#guest-message').value.trim();
 const feedback = $('#guest-sign-status');
 if (!name || !message || name.length > 40 || message.length > 240) {
  feedback.textContent = 'Isi nama dan mesej yang sah.';
  return;
 }
 const next = [{name,message}, ...guestEntries].slice(0, 20);
 try {
  localStorage.setItem(guestStorageKey, JSON.stringify(next));
 } catch {
  feedback.textContent = 'Storan pelayar tidak tersedia. Catatan belum disimpan.';
  return;
 }
 guestEntries = next;
 renderGuestEntries();
 $('#guest-page-status').textContent = 'Catatan disimpan.';
 guestForm.reset();
 guestDialog.close();
});

function guestBook(trigger, contact = false) {
 if (mode || ov || bk_busy) return;
 setMode('guestbook');
 cam('guestbook');
 $('#back').style.display = 'block';
 setHint();
 guestCameraTimer = bookDelay(() => {
  if (mode !== 'guestbook') return;
  const draft = {
   title: guestTitle,
   sub: 'iTrugate',
   c: ['#694852','#322738'],
   pages: [
    '<section class="guest-chapter"><h2>Hubungi</h2><p>Untuk pertanyaan atau maklum balas, hantar emel kepada kami.</p><p><a href="mailto:hello@trugate.net">hello@trugate.net</a></p></section>',
    '<section class="guest-chapter"><h2>Catatan tetamu</h2><p>Catatan disimpan dalam pelayar ini sahaja.</p><button type="button" id="guest-sign-open">Tulis catatan</button><p id="guest-page-status" role="status"></p><div id="guest-messages"></div></section>',
   ],
   guest: true,
  };
  showBook(draft, $('#guestbookhit'), trigger, contact ? 2 : 1);
 }, 620);
}

function closeGuestCamera() {
 clearTimeout(guestCameraTimer);
 setMode(null);
 cam(null);
 $('#back').style.display = 'none';
 setHint();
}

function bookBackground(inert) {
 for (const selector of ['#view','#foot','#theme','#back','#shelf-controls']) $(selector).inert = inert;
}

function showBook(content, anchor, restoreTarget = anchor, initialSpread = 1) {
 CB = content;
 ov = 'book';
 bk_busy = true;
 bk_g = anchor;
 bk_trigger = restoreTarget;
 const [width,height] = sizeBook();
 const flyer = spineEl(anchor, content);
 const layer = $('#bv');
 layer.classList.add('show');
 layer.focus({preventScroll:true});
 bookBackground(true);
 void layer.offsetWidth;
 layer.classList.add('dim');
 anchor.classList.add('out');
 setHint();
 requestAnimationFrame(() => requestAnimationFrame(() => {
  Object.assign(flyer.style, {left:(innerWidth-width)/2+'px',top:(innerHeight-height)/2+'px',
   width:width+'px',height:height+'px'});
  if (!content.guest) flyer.querySelector('.sp').style.opacity = 0;
 }));
 bookDelay(() => {
  buildBook();
  $('#bk').classList.add('vis');
  flyer.style.display = 'none';
  bookDelay(() => {
   for (let n=0; n<initialSpread; n++) bNext();
   $('#bctl').classList.add('show');
   $('#bctl').inert = false;
   $('#bnext').focus({preventScroll:true});
   bk_busy = false;
  },120);
 },850);
}

function openBook(index, anchor) {
 if ((mode && mode !== 'shelf') || ov || bk_busy) return;
 const post = computeShelf(shelfCategory)[index];
 if (!post) return;
 const cases = caseNo();
 showBook({title:post.title,sub:`Case #${cases[post.id]} · ${fmtD(post.date)}`,
  c:PAL_BOOK[post.id%PAL_BOOK.length],pages:bookPages(post)}, anchor);
}

function closeBook() {
 if (ov !== 'book' || bk_busy || guestDialog.open) return;
 bk_busy = true;
 const controls = $('#bctl');
 controls.classList.remove('show');
 controls.inert = true;
 $('#bv').focus({preventScroll:true});
 for (let j=0;j<bk_N;j++) if (document.querySelector(`.leaf[data-j="${j}"]`).classList.contains('fl')) flip(j,false);
 bk_k=0;
 updBook();
 const [width,height] = sizeBook();
 bookDelay(() => {
  const flyer=$('#flyer'), colors=CB.c;
  flyer.style.background=`linear-gradient(135deg,${colors[1]},${colors[0]})`;
  flyer.innerHTML=CB.guest ? '' : `<div class="sp" style="opacity:0"><span>${esc(CB.title)}</span></div>`;
  Object.assign(flyer.style,{left:(innerWidth-width)/2+'px',top:(innerHeight-height)/2+'px',
   width:width+'px',height:height+'px',display:'block'});
  $('#bk').classList.remove('vis');
  const rect=bk_g.getBoundingClientRect();
  $('#bv').classList.remove('dim');
  requestAnimationFrame(() => requestAnimationFrame(() => {
   Object.assign(flyer.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
   if (!CB.guest) flyer.querySelector('.sp').style.opacity=1;
  }));
  bookDelay(() => {
   flyer.style.display='none';
   bk_g.classList.remove('out');
   $('#bv').classList.remove('show');
   bookBackground(false);
   ov=null;
   bk_busy=false;
   if (mode === 'guestbook') closeGuestCamera();
   bk_trigger?.focus({preventScroll:true});
   setHint();
  },850);
 },1100);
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

let curTab = 'ov', ccTimer, ccTrigger;

function openCC(editor = false) {
 if (mode || ov) return;
 clearTimeout(ccTimer);
 ccTrigger = document.activeElement;
 ov = 'cc';
 const wrap = $('#ccwrap'), dash = $('#dash');
 wrap.classList.toggle('gone', editor);
 wrap.inert = editor;
 dash.classList.toggle('show', editor);
 dash.classList.toggle('in', editor);
 if (editor) dashTab(curTab);
 const cc = $('#cc');
 cc.classList.add('show');
 requestAnimationFrame(() => {
  if (ov !== 'cc') return;
  cc.classList.add('in');
  $(editor ? '#dash nav button.on' : '#cc-sign-in').focus();
 });
 setHint();
}

function closeCC() {
 const cc = $('#cc');
 cc.classList.remove('in');
 ccTimer = setTimeout(() => cc.classList.remove('show'), 500);
 $('#cclogin').reset();
 $('#ccmsg').textContent = '';
 ov = null;
 if (ccTrigger instanceof HTMLElement) ccTrigger.focus();
 setHint();
}

$('#ccx').onclick = closeCC;
$('#logout').onclick = closeCC;
$('#mughit').addEventListener('click', () => openCC());
$('#open-local-editor').addEventListener('click', () => openCC(true));
$('#cclogin').addEventListener('submit', event => {
 event.preventDefault();
 if (location.protocol === 'file:' || event.currentTarget.dataset.accessReady !== 'true') {
  $('#ccmsg').textContent = 'Log masuk tersedia selepas Cloudflare Access dikonfigurasi.';
  return;
 }
 location.assign('/command-center');
});

function toast(t){hint.textContent=t;setTimeout(setHint,2400)}
function editForm(e){const p=e==='new'?{title:'',date:new Date().toISOString().slice(0,10),tag:'Panduan',img:'',text:''}:POSTS.find(x=>x.id===e);if(!p)return'<p>Tidak dijumpai.</p>';
 return`<h3>${e==='new'?'Post baharu':'Edit post'}</h3><div class="fld"><label>Tajuk</label><input id="ftitle" value="${esc(p.title)}"></div><div class="fld"><label>Tarikh</label><input id="fdate" type="date" value="${esc(p.date)}"></div><div class="fld"><label>Tag</label><select id="ftag">${[...new Set([...TAGS,p.tag])].map(t=>`<option ${t===p.tag?'selected':''}>${esc(t)}</option>`).join('')}</select></div><div class="fld"><label>Gambar (a, b, c atau URL; kosongkan jika tiada)</label><input id="fimg" value="${esc(p.img||'')}"></div><div class="fld"><label>Kandungan (guna "## Tajuk kecil", dan baris kosong antara perenggan)</label><textarea id="ftext">${esc(p.text)}</textarea></div><div class="bar"><button class="dbtn pri" data-act="save" data-id="${e}">Simpan</button><button class="dbtn" data-act="cancel">Batal</button></div><p class="note">Rak buku memaparkan ${SLOTS} post terbaru secara automatik. Post yang lebih lama masuk ke arkib.</p>`}
function dashTab(t,edit=null){curTab=t;document.querySelectorAll('#dash nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const m=caseNo(),shelfIds=new Set(computeShelf().map(p=>p.id)),sorted=[...POSTS].sort(byDate);let h='';
 const rows=(L)=>L.map(p=>`<tr><td>#${m[p.id]}</td><td>${esc(p.title)}</td><td>${fmtD(p.date)}</td><td>${esc(p.tag)}</td><td><span class="badge ${shelfIds.has(p.id)?'rak':''}">${shelfIds.has(p.id)?'Rak':'Arkib'}</span></td><td><button data-act="edit" data-id="${p.id}">Edit</button> <button class="dng" data-act="del" data-id="${p.id}">Padam</button></td></tr>`).join('');
 if(postSource!=='legacy'&&(t==='posts'||t==='arch'))h=postSource==='loading'
  ? '<p>Memuatkan sumber post…</p>'
  : '<p>Post kini diurus dalam Command Center. Klik cawan kopi untuk log masuk.</p>';
 else if(t==='ov')h=`<h3>Ringkasan</h3><div class="stats"><div class="stat"><span>Jumlah post</span><b>${POSTS.length}</b></div><div class="stat"><span>Di rak buku</span><b>${shelfIds.size}</b></div><div class="stat"><span>Dalam arkib</span><b>${POSTS.length-shelfIds.size}</b></div><div class="stat"><span>Pelawat hari ini (contoh)</span><b>1,284</b></div></div><h3>Aktiviti terkini</h3><ul class="act"><li>✅ Post terbaru: "${esc(sorted[0]?sorted[0].title:'-')}"</li><li>📁 ${POSTS.length-shelfIds.size} fail dalam arkib</li><li>🖼️ Galeri: ${GALLERY.length} gambar</li><li>💤 Screensaver: ${(siteSettings??SETTINGS).ss?`aktif selepas ${(siteSettings??SETTINGS).idle}s`:'dimatikan'}</li></ul><p class="note">${postSource==='d1'?'Paparan ini mengira post yang telah diterbitkan. Urus post dalam Command Center.':'Eksport content.json dalam tab Tetapan untuk membuat salinan post setempat.'}</p>`;
 else if(t==='posts'){if(edit!==null)h=editForm(edit);else h=`<h3>Post (${POSTS.length})</h3><div class="bar"><button class="dbtn pri" data-act="new">+ Post baharu</button></div><table class="tbl"><tr><th>CASE</th><th>TAJUK</th><th>TARIKH</th><th>TAG</th><th>LOKASI</th><th></th></tr>${rows(sorted)}</table><p class="note">Rak buku = ${SLOTS} post terbaru (automatik). Selebihnya masuk arkib.</p>`}
 else if(t==='arch')h=`<h3>Arkib (${POSTS.length-shelfIds.size} fail)</h3><table class="tbl"><tr><th>CASE</th><th>TAJUK</th><th>TARIKH</th><th>TAG</th><th>LOKASI</th><th></th></tr>${rows(sorted.filter(p=>!shelfIds.has(p.id)))}</table><p class="note"><button class="dbtn" data-act="openarch">Buka kotak arkib</button></p>`;
 else h=`<h3>Tetapan</h3>${siteSettings?'<p class="note">Screensaver kini diurus dalam Command Center → Tetapan Laman.</p>':`<div class="card2"><h3>💤 Screensaver monitor</h3><div class="fld chk"><label><input type="checkbox" id="sson" ${SETTINGS.ss?'checked':''}> Aktifkan screensaver apabila tiada aktiviti</label></div><div class="fld"><label>Masa tunggu sebelum screensaver (saat)</label><input id="ssidle" type="number" min="3" max="3600" value="${SETTINGS.idle}"></div><div class="fld"><label>Jenis</label><select id="sstype"><option value="stars" ${SETTINGS.type==='stars'?'selected':''}>Angkasa bintang + logo</option><option value="logo" ${SETTINGS.type==='logo'?'selected':''}>Logo melantun</option><option value="clock" ${SETTINGS.type==='clock'?'selected':''}>Jam digital</option></select></div><div class="bar"><button class="dbtn pri" data-act="saveset">Simpan</button><button class="dbtn" data-act="prevss">Pratonton</button></div></div>`}<div class="card2"><h3>📦 Kandungan</h3><div class="bar"><button class="dbtn pri" data-act="export">⬇ Eksport content.json</button>${postSource==='legacy'?'<button class="dbtn" data-act="import">⬆ Import content.json</button><button class="dbtn dng" data-act="reset">Reset ke contoh</button>':''}</div><p class="note">${postSource==='d1'?'Eksport ini mengandungi salinan post lama dalam pelayar dan tetapan setempat.':'Eksport menghasilkan content.json yang mengandungi post setempat dan tetapan.'}</p></div>`;
 $('#dmain').innerHTML=h}
$('#dmain').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(postSource!=='legacy'&&['new','edit','del','save','import','reset'].includes(a))return;
 if(siteSettings&&(a==='saveset'||a==='prevss'))return;
 if(a==='new')dashTab('posts','new');
 else if(a==='edit')dashTab(curTab==='arch'?'posts':curTab,+id);
 else if(a==='cancel')dashTab('posts');
 else if(a==='del'){const p=POSTS.find(x=>x.id===+id);if(p&&confirm(`Padam "${p.title}"?`)){const next=POSTS.filter(x=>x.id!==+id);if(!savePosts(next)){toast('Gagal menyimpan. Storan pelayar mungkin penuh atau disekat.');return}refreshAll();dashTab(curTab);toast('Post dipadam')}}
 else if(a==='save'){
  const title=$('#ftitle').value.trim(),date=$('#fdate').value,tag=$('#ftag').value,img=$('#fimg').value.trim(),text=$('#ftext').value;
  if(!title||!date){toast('Tajuk dan tarikh diperlukan');return}
  const next=POSTS.map(p=>({...p}));
  if(id==='new')next.push({id:Math.max(0,...POSTS.map(p=>p.id))+1,title,date,tag,img,text});
  else{const index=next.findIndex(p=>p.id===+id);if(index<0){toast('Post tidak ditemui');return}next[index]={...next[index],title,date,tag,img,text}}
  const checked=validPosts(next);
  if(checked===null){toast('Maklumat tidak sah: semak tarikh, URL gambar dan panjang kandungan');return}
  if(!savePosts(checked)){toast('Gagal menyimpan. Storan pelayar mungkin penuh atau disekat.');return}
  refreshAll();dashTab('posts');toast('Disimpan. Rak buku & arkib dikemas kini')
 }
 else if(a==='saveset'){const prev={...SETTINGS};Object.assign(SETTINGS,cleanSettings({ss:$('#sson').checked,idle:$('#ssidle').value,type:$('#sstype').value}));if(!saveSettings()){SETTINGS=prev;toast('Gagal menyimpan tetapan. Semak storan pelayar.');return}dashTab('set');toast(`Disimpan. Screensaver ${SETTINGS.ss?'aktif selepas '+SETTINGS.idle+'s':'dimatikan'}`)}
 else if(a==='prevss'){Object.assign(SETTINGS,cleanSettings({ss:true,idle:$('#ssidle').value,type:$('#sstype').value}));closeCC();setTimeout(()=>{lastAct=Date.now();startSS()},700)}
 else if(a==='export'){const bl=new Blob([JSON.stringify({posts:legacyPosts,settings:SETTINGS},null,2)],{type:'application/json'}),url=URL.createObjectURL(bl),l=document.createElement('a');l.href=url;l.download='content.json';l.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('content.json dieksport')}
 else if(a==='import')$('#fimport').click();
 else if(a==='reset'){if(confirm('Reset semua post kepada contoh?')){if(!savePosts(defaultPosts())){toast('Gagal menyimpan. Storan pelayar mungkin penuh atau disekat.');return}refreshAll();dashTab('set');toast('Dikembalikan kepada contoh')}}
 else if(a==='openarch'){closeCC();setTimeout(openBox,650)}});
$('#fimport').addEventListener('change',e=>{
 const f=e.target.files[0];if(!f)return;
 if(f.size>5*1024*1024){toast('Fail terlalu besar (maksimum 5 MB)');e.target.value='';return}
 f.text().then(t=>{
  const c=parseContent(JSON.parse(t));
  if(c.posts===null||c.posts===undefined){toast('Fail tidak sah: semak struktur, tarikh, ID dan had kandungan');return}
  if(postSource!=='legacy')return;
  if(!savePosts(c.posts)){toast('Gagal menyimpan import. Semak ruang storan pelayar.');return}
  if(c.settings){const prev={...SETTINGS};Object.assign(SETTINGS,c.settings);if(!saveSettings()){SETTINGS=prev;toast('Post diimport tetapi tetapan gagal disimpan.');}}
  refreshAll();dashTab('posts');toast(`${c.posts.length} post diimport`)
 }).catch(()=>toast('Fail tidak sah atau rosak')).finally(()=>e.target.value='');
});
document.querySelectorAll('#dash nav button').forEach(b=>b.onclick=()=>dashTab(b.dataset.t));
async function loadRoomContent(){
 const legacyContent = fetch('content.json',{cache:'no-store'})
  .then(response=>response.ok?response.json():null).then(parseContent).catch(()=>({}));
 let publicPosts = [];
 try {
  const response = await fetch('/api/posts',{cache:'no-store'});
  if (response.status === 404 || (response.ok && !response.headers.get('Content-Type')?.includes('application/json'))) {
   postSource = 'legacy';
  } else {
   const data = await response.json();
   if(typeof data.settings?.ss==='boolean' && Number.isInteger(data.settings.idle) &&
      data.settings.idle>=3 && data.settings.idle<=3600 && ['stars','logo','clock'].includes(data.settings.type)){
    siteSettings=cleanSettings(data.settings);
    lastAct=Date.now();
    stopSS();
   }
   if(response.ok && data.source==='legacy')postSource='legacy';
   else if(response.ok && data.source==='d1')publicPosts=validPosts(data.posts)??[];
  }
 } catch {
  // An unavailable API must not expose a local draft or an old static export.
 }
 if(postSource==='loading')postSource='d1';
 const legacy = await legacyContent;
 if(legacy.posts&&!hasLocal)legacyPosts=legacy.posts;
 if(legacy.settings&&!hasLocalSet)Object.assign(SETTINGS,legacy.settings);
 POSTS=postSource==='legacy'?legacyPosts:publicPosts;
 refreshAll();
 if(ov==='cc' && $('#dash').classList.contains('show'))dashTab(curTab);
}
if(usesHttp)loadRoomContent();
addEventListener('keydown',e=>{
 if(e.key==='Escape'){if($('#tools').open||guestDialog.open||$('#pc-settings').open||$('#audio-room').open||$('#glass-settings').open||$('#explore-panel').open||$('#personal-corner').open)return;if(ov==='cc')closeCC();else if(ov==='book')closeBook();else if(ov==='gal')closeGal();else if(mode)goBack();return}
 if(ov==='book'&&!bk_busy&&!guestDialog.open&&!e.target?.closest?.('input,textarea,select')){
  if(e.key==='ArrowRight')bNext();
  if(e.key==='ArrowLeft')bPrev();
 }
 if(ov==='gal'&&e.key==='ArrowRight')gStep(1);if(ov==='gal'&&e.key==='ArrowLeft')gStep(-1)});
addEventListener('keydown',e=>{if(ov==='cc'||(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&ov))return;const k=document.querySelector(`.kc[data-code="${e.code}"]`);if(k)k.classList.add('press')});
addEventListener('keyup',e=>{const k=document.querySelector(`.kc[data-code="${e.code}"]`);if(k)k.classList.remove('press')});
addEventListener('blur',()=>document.querySelectorAll('.kc.press').forEach(k=>k.classList.remove('press')));
addEventListener('mousedown',e=>{const m=$(e.button===2?'#mR':'#mL');if(m)m.classList.add('press')});
addEventListener('mouseup',()=>document.querySelectorAll('.mb.press').forEach(m=>m.classList.remove('press')));
const wins=$('#wins'),tbapps=$('#tbapps'),W_={};
Object.entries(apps).forEach(([k,[ic,t,h]],i)=>{const w=document.createElement('div');w.className='win';w.dataset.app=k;w.style.left=(110+i*22)+'px';w.style.top=(k==='projects'?36:24+i*18)+'px';
 w.innerHTML=`<div class="tbar"><span>${ic}&nbsp;<b>${t} — iTrugate</b></span><div class="ctl"><button type="button" class="mn" aria-label="Minimakan">—</button><button type="button" class="mx" aria-label="Maksimumkan atau pulihkan">▢</button><button type="button" class="x" aria-label="Tutup aplikasi">✕</button></div></div><div class="body">${h}</div>`;wins.appendChild(w);
 const b=document.createElement('button');b.type='button';b.className='tb';b.textContent=ic;b.setAttribute('aria-label',t);b.style.display='none';tbapps.appendChild(b);
 W_[k]={w,b,min:false};
 b.onclick=e=>{e.stopPropagation();hidePops();const s=W_[k];if(s.min)restore(k);else if(+w.style.zIndex===z+10)minimize(k);else focus(k)};
 w.querySelector('.x').onclick=e=>{e.stopPropagation();w.classList.remove('open','max','minz');w.querySelector('.mx').textContent='▢';b.style.display='none';W_[k].min=false};
 w.querySelector('.mn').onclick=e=>{e.stopPropagation();minimize(k)};
 const tog=e=>{e&&e.stopPropagation();w.classList.toggle('max');w.querySelector('.mx').textContent=w.classList.contains('max')?'❐':'▢'};
 w.querySelector('.mx').onclick=tog;w.querySelector('.tbar').ondblclick=e=>{if(!e.target.closest('.ctl'))tog()};
 w.addEventListener('mousedown',()=>focus(k));
 w.querySelector('.tbar').onmousedown=e=>{if(e.target.closest('.ctl')||w.classList.contains('max'))return;const rect=screen.getBoundingClientRect(),scaleX=rect.width/desktopWidth,scaleY=rect.height/desktopHeight,sx0=e.clientX,sy0=e.clientY,ox=w.offsetLeft,oy=w.offsetTop;
  w.style.transition='none';const mv=ev=>{w.style.left=Math.max(0,Math.min(desktopWidth-w.offsetWidth,ox+(ev.clientX-sx0)/scaleX))+'px';w.style.top=Math.max(0,Math.min(desktopHeight-w.offsetHeight-64,oy+(ev.clientY-sy0)/scaleY))+'px'},up=()=>{w.style.transition='';removeEventListener('mousemove',mv);removeEventListener('mouseup',up)};addEventListener('mousemove',mv);addEventListener('mouseup',up)}});
W_.projects.w.querySelector('.portfolio-demo').addEventListener('click', event => {
 event.stopPropagation();
 returnFromMonitor();
});
function focus(k){W_[k].w.style.zIndex=++z+10;refresh()}
function minimize(k){const s=W_[k];s.min=true;s.w.classList.add('minz');refresh()}
function restore(k){const s=W_[k];s.min=false;s.w.classList.remove('minz');focus(k)}
function openApp(k){hidePops();const s=W_[k];s.w.classList.add('open');s.b.style.display='grid';
 const maxLeft=Math.max(8,desktopWidth-s.w.offsetWidth-8);
 if(parseFloat(s.w.style.left)>maxLeft)s.w.style.left=`${maxLeft}px`;if(s.min)restore(k);else focus(k);activity=.9;setTimeout(()=>activity=.05,900)}
function refresh(){Object.values(W_).forEach(s=>{s.b.classList.toggle('act',s.w.classList.contains('open')&&!s.min);s.b.classList.toggle('min',s.min)})}
document.querySelectorAll('.icon').forEach(icon=>icon.addEventListener('click',event=>{
 if(!zoomed)return;
 event.stopPropagation();
 openApp(icon.dataset.a);
}));
const pops=['#start','#search','#cal'];
function hidePops(){pops.forEach(p=>$(p).classList.remove('show'));['#bstart','#bsearch','#clk'].forEach(b=>{$(b).classList.remove('on');$(b).setAttribute('aria-expanded','false')})}
function toggle(p,b){if(!zoomed)return;const was=$(p).classList.contains('show');hidePops();if(!was){$(p).classList.add('show');$(b).classList.add('on');$(b).setAttribute('aria-expanded','true')}}
$('#bstart').onclick=e=>{e.stopPropagation();toggle('#start','#bstart')};
$('#bsearch').onclick=e=>{e.stopPropagation();toggle('#search','#bsearch');if($('#search').classList.contains('show')){$('#sq').value='';renderRes('');$('#sq').focus()}};
$('#clk').onclick=e=>{e.stopPropagation();toggle('#cal','#clk');drawCal();tick()};
pops.forEach(p=>$(p).addEventListener('click',e=>e.stopPropagation()));
$('#desk').addEventListener('click',()=>{hidePops();document.querySelectorAll('.icon').forEach(x=>x.classList.remove('sel'))});
$('#sgrid').innerHTML=Object.entries(apps).map(([k,[ic,t]])=>`<button type="button" class="app" data-k="${k}"><span class="g" aria-hidden="true">${ic}</span>${t}</button>`).join('');
document.querySelectorAll('.app').forEach(a=>a.onclick=()=>openApp(a.dataset.k));
let hl=0,cur=[];
function renderRes(q){q=q.trim().toLowerCase();cur=Object.entries(apps).filter(([k,[ic,t]])=>!q||t.toLowerCase().includes(q)||k.includes(q));hl=0;
 $('#sres').innerHTML=cur.length?cur.map(([k,[ic,t]],i)=>`<button type="button" class="row ${i==0?'hl':''}" data-k="${k}"><span class="g" aria-hidden="true">${ic}</span><span>${t}<small>${q?'Padanan':'Cadangan'}</small></span></button>`).join(''):'<div class="row">Tiada hasil</div>';
 document.querySelectorAll('#sres .row[data-k]').forEach(r=>r.onclick=()=>openApp(r.dataset.k))}
$('#sq').oninput=e=>renderRes(e.target.value);
$('#sq').onkeydown=e=>{if(e.key==='Enter'&&cur[hl])openApp(cur[hl][0]);if(cur.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();hl=(hl+(e.key==='ArrowDown'?1:-1)+cur.length)%cur.length;document.querySelectorAll('#sres .row').forEach((r,i)=>r.classList.toggle('hl',i==hl))}};
renderRes('');
$('#restart').onclick=()=>location.reload();
$('#shut').onclick=powerOff;
let cm=new Date();cm.setDate(1);
const MS=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
const p2=n=>String(n).padStart(2,'0');
function fmt(d){if(!h12)return`${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;const h=d.getHours();return`${p2(h%12||12)}:${p2(d.getMinutes())}:${p2(d.getSeconds())} ${h<12?'AM':'PM'}`}
function tick(){const d=new Date();$('#clk').innerHTML=fmt(d)+'<br>'+d.toLocaleDateString('en-GB');$('#cbig').textContent=fmt(d)}
function setFmt(v){h12=v;try{localStorage.setItem('tg12',v?'1':'0')}catch(e){}$('#f12').classList.toggle('on',v);$('#f24').classList.toggle('on',!v);tick()}
$('#f12').onclick=()=>setFmt(true);$('#f24').onclick=()=>setFmt(false);
function drawCal(){const n=new Date(),y=cm.getFullYear(),m=cm.getMonth(),f=new Date(y,m,1).getDay(),dm=new Date(y,m+1,0).getDate(),dp=new Date(y,m,0).getDate();
 $('#cdt').textContent=n.toLocaleDateString('ms-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('#cmon').textContent=MS[m]+' '+y;
 let h=['Ah','Is','Se','Ra','Kh','Ju','Sa'].map(d=>`<span class="h">${d}</span>`).join('');
 for(let i=f-1;i>=0;i--)h+=`<span class="o">${dp-i}</span>`;
 for(let d=1;d<=dm;d++)h+=`<span class="${d==n.getDate()&&m==n.getMonth()&&y==n.getFullYear()?'t':''}">${d}</span>`;
 let tot=f+dm;for(let d=1;tot%7&&d<8;d++,tot++)h+=`<span class="o">${d}</span>`;$('#cgrid').innerHTML=h}
$('#cprev').onclick=()=>{cm.setMonth(cm.getMonth()-1);drawCal()};$('#cnext').onclick=()=>{cm.setMonth(cm.getMonth()+1);drawCal()};
renderShelf();setFmt(h12);setInterval(tick,1000);setHint();powerOn(5200);

const toolsDialog = $('#tools');
function openTools() {
 if (ov || mode || toolsDialog.open) return;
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
