import {escapeHtml} from './post-editor.js';
import {PostInputError, readPostForm} from './posts.js';
import {getProject, listOwnerProjects, saveProject, unpublishProject} from './projects.js';

const PATH = '/command-center?tab=projects';
const UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/;
const PROJECT_ID = /^(?:seed-[1-4]|[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})$/;
const messages = {
 draft: 'Draf projek disimpan.',
 published: 'Projek diterbitkan dalam Portfolio.',
 unpublished: 'Projek ditarik balik ke draf.',
};

function notice(message, error = false) {
 return message ? `<p class="notice${error ? ' error' : ''}" role="${error ? 'alert' : 'status'}">${escapeHtml(message)}</p>` : '';
}

function projectForm(project, error, conflict = false) {
 const id = escapeHtml(project.id);
 const fields = `<input type="hidden" name="id" value="${id}">
   <input type="hidden" name="revision" value="${project.revision}">`;
 const editing = project.revision > 0;
 const published = project.status === 'published';
 return `<section class="panel" aria-labelledby="project-title">
  <h2 id="project-title">${editing ? 'Sunting projek' : 'Projek baharu'}</h2>
  ${notice(error, true)}
  <form class="editor" method="post" action="${PATH}" enctype="multipart/form-data">
   ${fields}
   <div class="fields">
    <label>Tajuk<input name="title" maxlength="120" required value="${escapeHtml(project.title)}"></label>
    <label>Jenis<input name="type" maxlength="60" required value="${escapeHtml(project.type)}"></label>
   </div>
   <label>Penerangan ringkas<textarea name="description" rows="2" maxlength="300" required>${escapeHtml(project.description)}</textarea></label>
   <label>Butiran projek<textarea name="detail" rows="5" maxlength="1800">${escapeHtml(project.detail)}</textarea></label>
   <label>Teknologi <small>Pisahkan dengan koma, contohnya Vue, Java, PostgreSQL</small>
    <input name="stack" maxlength="400" value="${escapeHtml(project.stack)}">
   </label>
   <div class="fields">
    <label>Pautan demo<input name="demo_url" type="url" maxlength="2048" placeholder="https://" value="${escapeHtml(project.demo_url)}"></label>
    <label>Pautan GitHub<input name="github_url" type="url" maxlength="2048" placeholder="https://" value="${escapeHtml(project.github_url)}"></label>
   </div>
   <div class="actions">
    ${conflict ? `<a class="button primary" href="${PATH}&amp;edit=${id}">Muat semula versi terkini</a>` : `
     ${published ? '' : '<button class="primary" name="action" value="draft">Simpan draf</button>'}
     <button class="${published ? 'primary' : ''}" name="action" value="published">${published ? 'Terbitkan perubahan' : 'Terbitkan'}</button>`}
    <a class="button" href="${PATH}">Kembali ke senarai</a>
   </div>
  </form>
  ${published && !conflict ? `<details>
   <summary>Tarik balik ke draf</summary>
   <p>Portfolio awam akan berhenti memaparkan projek ini. Suntingan dalam borang yang belum disimpan tidak disertakan.</p>
   <form method="post" action="${PATH}" enctype="multipart/form-data">
    ${fields}<button name="action" value="unpublish">Sahkan tarik balik</button>
   </form>
  </details>` : ''}
 </section>`;
}

function listing(projects, message) {
 const rows = projects.map(project => `<li class="post-row">
  <div><a href="${PATH}&amp;edit=${escapeHtml(project.id)}">${escapeHtml(project.title)}</a><small>${escapeHtml(project.type)}</small></div>
  <span class="badge ${project.status}">${project.status === 'published' ? 'Diterbitkan' : 'Draf'}</span>
 </li>`).join('');
 return `<section class="panel" aria-labelledby="projects-title">
  <div class="section-head"><h2 id="projects-title">Pengurusan Projek</h2><a class="button primary" href="${PATH}&amp;new=1">Projek baharu</a></div>
  ${notice(message)}
  ${rows ? `<ul class="posts">${rows}</ul>` : '<p>Belum ada projek dalam D1.</p>'}
 </section>`;
}

function validLink(value) {
 if (!value) return true;
 if (value.length > 2048 || !value.startsWith('https://')) return false;
 try {
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password;
 } catch {
  return false;
 }
}

export async function projectEditor({request, env}) {
 const db = env.TRUGATE_DB;
 const params = new URL(request.url).searchParams;
 try {
  if (!db) return {status: 503, body: notice('Sambungkan binding TRUGATE_DB untuk mengurus projek.', true)};
  if (request.method !== 'POST') {
   if (params.has('new')) return {body: projectForm({id: crypto.randomUUID(), revision: 0})};
   if (params.has('edit')) {
    const id = params.get('edit');
    const project = PROJECT_ID.test(id) && await getProject(db, id);
    return project ? {body: projectForm(project)} : {status: 404, body: notice('Projek tidak dijumpai.', true)};
   }
   const saved = params.get('saved');
   return {body: listing(await listOwnerProjects(db), Object.hasOwn(messages,saved) ? messages[saved] : '')};
  }
  const form = await readPostForm(request);
  const field = key => typeof form.get(key) === 'string' ? form.get(key).trim() : '';
  const id = field('id');
  const revisionInput = field('revision');
  const revision = Number(revisionInput);
  const action = field('action');
  if (!PROJECT_ID.test(id) || !/^\d+$/.test(revisionInput) || !Number.isSafeInteger(revision) ||
      (revision === 0 && (!UUID.test(id) || action === 'unpublish')) ||
      !['draft','published','unpublish'].includes(action)) {
   throw new PostInputError('Borang projek tidak sah.');
  }
  const current = revision > 0 ? await getProject(db, id) : null;
  if (revision > 0 && !current) return {status:404, body:notice('Projek tidak dijumpai.', true)};
  const project = {id, revision, status: current?.status, title: field('title'), type: field('type'),
   description: field('description'), detail: field('detail'), stack: field('stack'),
   demo_url: field('demo_url'), github_url: field('github_url')};

  if (action !== 'unpublish') {
   if (!project.title || project.title.length > 120 || !project.type || project.type.length > 60 ||
       !project.description || project.description.length > 300 || project.detail.length > 1800 ||
       project.stack.length > 400) {
    return {status:400, body:projectForm(project, 'Semak tajuk, jenis, penerangan dan had aksara.')};
   }
   if (!validLink(project.demo_url) || !validLink(project.github_url)) {
    return {status:400, body:projectForm(project, 'Gunakan pautan HTTPS yang sah tanpa nama pengguna atau kata laluan.')};
   }
  }
  const result = action === 'unpublish'
   ? await unpublishProject(db, id, revision)
   : await saveProject(db, project, revision, action);
  if (!result) return {status: 409, body:projectForm(action === 'unpublish' ? current : project,
   'Projek ini telah disimpan atau diubah di tempat lain. Buka versi terkini sebelum meneruskan.', true)};
  const saved = action === 'unpublish' ? 'unpublished' : action;
  return new Response(null, {status:303, headers:{Location:PATH+'&saved='+saved,'Cache-Control':'private, no-store'}});
 } catch (error) {
  if (error instanceof PostInputError) return {status:400, body:notice(error.message,true)};
  console.error('Gagal mengakses Pengurusan Projek', error);
  return {status:503, body:notice('Projek tidak dapat diakses. Semak binding D1 dan migrasi 0003.',true)};
 }
}
