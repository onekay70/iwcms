import {
 PostInputError, cleanPost, getOwnerPost, importLegacyPosts, listOwnerPosts, readPostForm, unpublishPost, writePost,
} from './posts.js';

const PATH = '/command-center';
const CREATION_KEY = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const INTEGER = /^[1-9][0-9]*$/;
const TAGS = ['Panduan', 'Berita', 'Tip', 'Kajian', 'Lain', 'Nota', 'Tutorial', 'Snippet'];
const DATE = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit'});
const messages = {
 draft: 'Draf disimpan.',
 published: 'Post diterbitkan.',
 unpublished: 'Post ditarik balik ke draf dan disembunyikan daripada paparan awam.',
};

export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
 '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function idOf(value) {
 const number = Number(value);
 return INTEGER.test(value) && Number.isSafeInteger(number) ? number : null;
}

function redirect(query) {
 return new Response(null, {
  status: 303,
  headers: {Location: PATH + '?' + new URLSearchParams(query), 'Cache-Control': 'private, no-store'},
 });
}

function notice(text, error = false) {
 return text ? `<p class="notice${error ? ' error' : ''}" role="${error ? 'alert' : 'status'}">${escapeHtml(text)}</p>` : '';
}

function editor(post, error, conflict = false) {
 const existing = Boolean(post.id);
 return `<section class="panel" aria-labelledby="editor-title">
  <h2 id="editor-title">${existing ? 'Sunting post' : 'Post baharu'}</h2>
  ${notice(error, true)}
  <form method="post" action="${PATH}" enctype="multipart/form-data" class="editor">
   <input type="hidden" name="id" value="${escapeHtml(post.id)}">
   <input type="hidden" name="revision" value="${escapeHtml(post.revision)}">
   <input type="hidden" name="creationKey" value="${escapeHtml(post.creationKey)}">
   <label>Tajuk<input name="title" maxlength="160" required value="${escapeHtml(post.title)}"></label>
   <div class="fields">
    <label>Tarikh<input name="date" type="date" required value="${escapeHtml(post.date)}"></label>
    <label>Tag<input name="tag" maxlength="40" list="tags" value="${escapeHtml(post.tag)}"></label>
    <datalist id="tags">${TAGS.map(tag => `<option value="${tag}">`).join('')}</datalist>
   </div>
   <label>Gambar <small>(pilihan, a, b, c, URL HTTPS atau laluan fail)</small>
    <input name="img" maxlength="2048" value="${escapeHtml(post.img)}">
   </label>
   <label>Kandungan <small>(guna ## untuk tajuk kecil)</small>
    <textarea name="text" maxlength="100000" rows="12">\n${escapeHtml(post.text)}</textarea>
   </label>
   <div class="actions">
    ${conflict ? `<a class="button primary" href="${PATH}?edit=${post.id}">Muat semula versi terkini</a>` : `
      ${post.status !== 'published' ? '<button class="primary" name="action" value="draft">Simpan draf</button>' : ''}
      <button class="${post.status === 'published' ? 'primary' : ''}" name="action" value="publish">
       ${post.status === 'published' ? 'Terbitkan perubahan' : 'Terbitkan'}
      </button>`}
    <a class="button" href="${PATH}">Kembali ke senarai</a>
   </div>
  </form>
  ${post.status === 'published' && !conflict ? `<details>
   <summary>Tarik balik ke draf</summary>
   <p>Post akan disembunyikan daripada paparan awam. Perubahan yang belum disimpan dalam borang di atas tidak akan disertakan.</p>
   <form method="post" action="${PATH}" enctype="multipart/form-data">
    <input type="hidden" name="id" value="${escapeHtml(post.id)}">
    <input type="hidden" name="revision" value="${escapeHtml(post.revision)}">
    <button type="submit" name="action" value="unpublish">Sahkan tarik balik</button>
   </form>
  </details>` : ''}
 </section>`;
}

function listing(posts, message, error, active = true, filters = {}) {
 const {query = '', status = ''} = filters;
 const term = query.toLocaleLowerCase('ms-MY');
 const matches = posts.filter(post => (!status || post.status === status) &&
  (!term || post.title.toLocaleLowerCase('ms-MY').includes(term) ||
   post.tag.toLocaleLowerCase('ms-MY').includes(term)));
 const rows = matches.map(post => `<li class="post-row">
  <div><a href="${PATH}?edit=${post.id}">${escapeHtml(post.title)}</a>
  <small>${escapeHtml(post.date)} · ${escapeHtml(post.tag)}</small></div>
  <span class="badge ${post.status}">${post.status === 'published' ? 'Diterbitkan' : 'Draf'}</span>
 </li>`).join('');
 return `<section class="panel" aria-labelledby="posts-title">
  <div class="section-head"><h2 id="posts-title">Pengurusan Post</h2><a class="button primary" href="${PATH}?new=1">Post baharu</a></div>
  ${active ? '' : notice('Paparan awam masih menggunakan sumber lama. Aktifkan POSTS_SOURCE=d1 selepas selesai menyemak post.')}
  ${notice(message)}${notice(error, true)}
  <form class="editor" method="get" action="${PATH}">
   <div class="fields">
    <label>Cari post<input name="q" type="search" maxlength="160" placeholder="Tajuk atau tag" value="${escapeHtml(query)}"></label>
    <label>Status<select name="status">
     <option value="">Semua</option>
     <option value="draft"${status === 'draft' ? ' selected' : ''}>Draf</option>
     <option value="published"${status === 'published' ? ' selected' : ''}>Diterbitkan</option>
    </select></label>
   </div>
   <div class="actions"><button type="submit">Tapis</button>
    ${query || status ? `<a class="button" href="${PATH}">Kosongkan penapis</a>` : ''}
   </div>
  </form>
  ${rows ? `<ul class="posts">${rows}</ul>` : `<p>${posts.length ? 'Tiada post yang sepadan.' : 'Belum ada post dalam D1.'}</p>`}
  <details class="import-panel"${error ? ' open' : ''}>
   <summary>Import post daripada JSON</summary>
   <div class="import-content">
    <form class="editor import-form" method="post" action="${PATH}" enctype="multipart/form-data">
     <div class="import-fields">
      <label for="import-file">
       <span>Fail JSON <small>· Maksimum 5 MB</small></span>
       <input id="import-file" type="file" name="file" accept=".json,application/json" required>
      </label>
      <label for="import-status">
       Status selepas import
       <select id="import-status" name="status" aria-describedby="import-guide">
        <option value="draft">Draf</option><option value="published">Diterbitkan</option>
       </select>
      </label>
     </div>
     <p id="import-guide" class="import-guide">Pilih Diterbitkan hanya untuk fail yang mengandungi post awam. ID yang sudah diimport akan dilangkau.</p>
     <div class="import-actions">
      <button class="primary" type="submit" name="action" value="import">Import post</button>
     </div>
    </form>
   </div>
  </details>
 </section>`;
}

export async function postEditor({request, env}) {
 const db = env.TRUGATE_DB;
 const url = new URL(request.url);
 if (!db) return {
  status: request.method === 'POST' ? 503 : 200,
  body: '<p class="notice">Sambungkan D1 dengan binding TRUGATE_DB untuk mengurus post.</p>',
 };
 try {
  if (request.method !== 'POST') {
   if (url.searchParams.has('new')) {
    const parts = Object.fromEntries(DATE.formatToParts(new Date()).map(({type, value}) => [type, value]));
    return {body: editor({date: `${parts.year}-${parts.month}-${parts.day}`, tag: 'Panduan', creationKey: crypto.randomUUID()})};
   }
   if (url.searchParams.has('edit')) {
    const id = idOf(url.searchParams.get('edit'));
    const post = id && await getOwnerPost(db, id);
    return post ? {body: editor(post)} : {status: 404, body: notice('Post tidak ditemui.', true)};
   }
   const code = url.searchParams.get('saved');
   const message = code === 'import' ?
    `${Number(url.searchParams.get('added')) || 0} post diimport, ${Number(url.searchParams.get('skipped')) || 0} dilangkau.` :
    Object.hasOwn(messages, code) ? messages[code] : '';
   const query = (url.searchParams.get('q') ?? '').trim().slice(0, 160);
   const requestedStatus = url.searchParams.get('status');
   const status = requestedStatus === 'draft' || requestedStatus === 'published' ? requestedStatus : '';
   return {body: listing(await listOwnerPosts(db), message, '', env.POSTS_SOURCE === 'd1', {query, status})};
  }
  const form = await readPostForm(request);
  const action = form.get('action');
  if (action === 'import') {
   const status = form.get('status');
   if (status !== 'draft' && status !== 'published') throw new PostInputError('Status import tidak sah.');
   const {imported, skipped} = await importLegacyPosts(db, form.get('file'), status);
   return redirect({saved: 'import', added: imported, skipped});
  }
  if (!['draft', 'publish', 'unpublish'].includes(action)) throw new PostInputError('Tindakan tidak sah.');
  const entry = key => typeof form.get(key) === 'string' ? form.get(key) : '';
  const id = idOf(entry('id'));
  const revision = idOf(entry('revision'));
  if ((entry('id') && !id) || (id && !revision)) throw new PostInputError('ID atau versi post tidak sah.');
  const creationKey = entry('creationKey');
  if (!id && action === 'unpublish') throw new PostInputError('ID post diperlukan untuk menarik balik post.');
  if (!id && !CREATION_KEY.test(creationKey)) throw new PostInputError('Borang post baharu tidak sah. Buka borang baharu.');
  const current = id ? await getOwnerPost(db, id) : null;
  if (id && !current) return {status: 404, body: notice('Post tidak ditemui.', true)};
  if (action === 'unpublish') {
   const changed = await unpublishPost(db, id, revision);
   return changed ? redirect({saved: 'unpublished'}) : {
    status: 409,
    body: editor(current, 'Status atau versi post telah berubah. Muat semula editor sebelum meneruskan.', true),
   };
  }
  const submitted = {
   id, revision, creationKey, title: entry('title'), date: entry('date'), tag: entry('tag'),
   img: entry('img'), text: entry('text'), status: current?.status,
  };
  try {
   const post = cleanPost(submitted);
   const result = await writePost(db, id, revision, post, action, creationKey);
   if (!result) return {status: 409, body: editor(submitted, 'Post telah dikemas kini di tempat lain. Salin perubahan anda sebelum memuat semula.', true)};
   return redirect({saved: result.status});
  } catch (error) {
   if (error instanceof PostInputError) return {status: 400, body: editor(submitted, error.message)};
   if (String(error).includes('TRUGATE_POST_LIMIT')) return {status: 409, body: editor(submitted, 'D1 sudah mencapai had 500 post.')};
   console.error('Gagal menyimpan post', error);
   return {status: 503, body: editor(submitted, 'Post gagal disimpan. Cuba sekali lagi.')};
  }
 } catch (error) {
  if (error instanceof PostInputError || String(error).includes('TRUGATE_POST_LIMIT')) {
   const capacity = !(error instanceof PostInputError);
   return {status: capacity ? 409 : 400, body: listing(await listOwnerPosts(db), '', capacity ? 'Import melebihi had 500 post.' : error.message, env.POSTS_SOURCE === 'd1')};
  }
  console.error('Gagal memproses Pengurusan Post', error);
  return {status: 503, body: notice('Pengurusan Post tidak dapat dimuatkan. Semak binding dan migrasi D1.', true)};
 }
}
