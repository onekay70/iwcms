import {escapeHtml} from './post-editor.js';
import {PostInputError, readPostForm} from './posts.js';
import {GUEST_ID, listReviewEntries, reviewEntry} from './guestbook.js';

const PATH = '/command-center?tab=guestbook';
const LABELS = {pending:'Menunggu semakan', approved:'Diluluskan', rejected:'Ditolak atau disembunyikan'};
const PAGE_SIZE = 30;
const formatDate = new Intl.DateTimeFormat('ms-MY',{
 timeZone:'Asia/Kuala_Lumpur',dateStyle:'medium',timeStyle:'short',
});

function notice(message, error = false) {
 return message ? `<p class="notice${error ? ' error' : ''}" role="${error ? 'alert' : 'status'}">${escapeHtml(message)}</p>` : '';
}

function reviewList(entries, status, page, message) {
 const tabs = Object.entries(LABELS).map(([key,label]) =>
  `<a href="${PATH}&amp;status=${key}"${key === status ? ' aria-current="page"' : ''}>${label}</a>`).join('');
 const rows = entries.slice(0,PAGE_SIZE).map(entry => `<li class="post-row">
  <div>
   <strong>${escapeHtml(entry.name)}</strong>
   <small>${formatDate.format(new Date(entry.created_at))} MYT</small>
   <p>${escapeHtml(entry.message)}</p>
  </div>
  <form class="actions" method="post" action="${PATH}&amp;status=${status}&amp;page=${page}" enctype="multipart/form-data">
   <input type="hidden" name="id" value="${escapeHtml(entry.id)}">
   <input type="hidden" name="revision" value="${entry.revision}">
   ${status !== 'approved' ? '<button class="primary" name="action" value="approved">Luluskan</button>' : ''}
   ${status !== 'rejected' ? `<button name="action" value="rejected">${status === 'approved' ? 'Sembunyikan' : 'Tolak'}</button>` : ''}
  </form>
 </li>`).join('');
 return `<section class="panel" aria-labelledby="guestbook-title">
  <h2 id="guestbook-title">Buku Tetamu</h2>
  <nav aria-label="Status catatan">${tabs}</nav>
  ${notice(message)}
  ${rows ? `<ul class="posts">${rows}</ul>` : '<p>Tiada catatan pada halaman ini.</p>'}
  <div class="actions">
   ${page > 1 ? `<a class="button" href="${PATH}&amp;status=${status}&amp;page=${page-1}">Sebelumnya</a>` : ''}
   ${entries.length > PAGE_SIZE ? `<a class="button" href="${PATH}&amp;status=${status}&amp;page=${page+1}">Seterusnya</a>` : ''}
  </div>
 </section>`;
}

export async function guestbookEditor({request,env}) {
 const db = env.TRUGATE_DB;
 const params = new URL(request.url).searchParams;
 const requested = params.get('status');
 const status = Object.hasOwn(LABELS,requested) ? requested : 'pending';
 const requestedPage = Number(params.get('page'));
 const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
 try {
  if (!db) return {status:503,body:notice('Sambungkan binding TRUGATE_DB untuk menyemak catatan.',true)};
  if (request.method !== 'POST') {
   const entries = await listReviewEntries(db,status,PAGE_SIZE+1,(page-1)*PAGE_SIZE);
   const saved = params.get('saved');
   const message = saved === 'approved' ? 'Catatan diluluskan dan kini boleh dibaca pelawat.' :
    saved === 'rejected' ? 'Catatan disembunyikan daripada pelawat.' : '';
   return {body:reviewList(entries,status,page,message)};
  }
  const form = await readPostForm(request);
  const id = form.get('id');
  const revision = Number(form.get('revision'));
  const action = form.get('action');
  if (typeof id !== 'string' || !GUEST_ID.test(id) || !Number.isSafeInteger(revision) || revision < 1 ||
      (action !== 'approved' && action !== 'rejected')) {
   throw new PostInputError('Tindakan semakan tidak sah.');
  }
  if (!await reviewEntry(db,id,revision,action)) {
   return {status:409,body:notice('Status catatan sudah berubah. Buka semula senarai untuk menyemak.',true)};
  }
  return new Response(null,{status:303,headers:{
   Location:PATH+'&status='+status+'&page='+page+'&saved='+action,
   'Cache-Control':'private, no-store',
  }});
 } catch (error) {
  if (error instanceof PostInputError) return {status:400,body:notice(error.message,true)};
  console.error('Gagal mengakses semakan Buku Tetamu',error);
  return {status:503,body:notice('Semakan tidak tersedia. Semak binding D1 dan migrasi 0004.',true)};
 }
}
