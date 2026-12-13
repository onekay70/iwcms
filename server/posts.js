export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
export const MAX_FORM_BYTES = MAX_IMPORT_BYTES + 64 * 1024;
const encoder = new TextEncoder();
const publicFields = 'id, title, date, tag, img, text';

export class PostInputError extends Error {}

export function cleanPost(input) {
 const title = String(input.title ?? '').trim();
 const date = String(input.date ?? '');
 const tag = String(input.tag ?? '').trim() || 'Lain';
 const img = String(input.img ?? '').trim();
 const text = String(input.text ?? '');
 const parsedDate = new Date(date + 'T00:00:00Z');
 if (!title || title.length > 160) throw new PostInputError('Tajuk diperlukan dan mesti dalam 160 aksara.');
 if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.getTime()) ||
     parsedDate.toISOString().slice(0, 10) !== date) {
  throw new PostInputError('Masukkan tarikh yang sah.');
 }
 if (tag.length > 40 || text.length > 100000) {
  throw new PostInputError('Tag terhad kepada 40 aksara dan kandungan kepada 100,000 aksara.');
 }
 if (img.length > 2048 || (img && !['a', 'b', 'c'].includes(img) &&
     !/^(https:\/\/|\/|\.\/|[A-Za-z0-9_-][A-Za-z0-9_./-]*$)/.test(img))) {
  throw new PostInputError('Gunakan gambar a, b, c, URL HTTPS atau laluan fail.');
 }
 return {title, date, tag, img, text};
}

export async function readPostForm(request) {
 if (Number(request.headers.get('Content-Length')) > MAX_FORM_BYTES) {
  throw new PostInputError('Permintaan melebihi had 5 MB bagi fail import.');
 }
 const reader = request.body?.getReader();
 if (!reader) throw new PostInputError('Borang kosong.');
 const chunks = [];
 let size = 0;
 while (true) {
  const {value, done} = await reader.read();
  if (done) break;
  size += value.byteLength;
  if (size > MAX_FORM_BYTES) {
   await reader.cancel();
   throw new PostInputError('Permintaan melebihi had 5 MB bagi fail import.');
  }
  chunks.push(value);
 }
 try {
  return await new Response(new Blob(chunks), {
   headers: {'Content-Type': request.headers.get('Content-Type') || ''},
  }).formData();
 } catch {
  throw new PostInputError('Format borang tidak sah.');
 }
}

export async function listPublicPosts(db) {
 const {results} = await db.prepare(
  `SELECT ${publicFields} FROM trugate_posts
   WHERE status = 'published' ORDER BY date DESC, id DESC`
 ).all();
 return results;
}

// Only the eight visible books need their contents on the first visit.
// Use the same ordering as the public list, including the date tie-breaker.
export async function listShelfPosts(db) {
 const {results} = await db.prepare(`
  SELECT id, title, date, tag, img,
   CASE WHEN id IN (
    SELECT id FROM trugate_posts WHERE status = 'published'
    ORDER BY date DESC, id DESC LIMIT 8
   ) THEN text END AS text
  FROM trugate_posts WHERE status = 'published' ORDER BY date DESC, id DESC
 `).all();
 return results;
}

export function getPublicPost(db, id) {
 return db.prepare(`SELECT ${publicFields} FROM trugate_posts WHERE id = ? AND status = 'published'`)
  .bind(id).first();
}

export async function listOwnerPosts(db) {
 const {results} = await db.prepare(
  'SELECT id, title, date, tag, status FROM trugate_posts ORDER BY date DESC, id DESC'
 ).all();
 return results;
}

export function getOwnerPost(db, id) {
 return db.prepare(`SELECT ${publicFields}, status, revision FROM trugate_posts WHERE id = ?`).bind(id).first();
}

export async function writePost(db, id, revision, post, action, creationKey) {
 const values = [post.title, post.date, post.tag, post.img, post.text];
 const status = action === 'publish' ? 'published' : 'draft';
 if (!id) {
  const inserted = await db.prepare(`INSERT INTO trugate_posts (title, date, tag, img, text, status, creation_key)
   SELECT ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (
    SELECT 1 FROM trugate_posts WHERE creation_key = ?
   ) RETURNING id, status`).bind(...values, status, creationKey, creationKey).first();
  return inserted || db.prepare('SELECT id, status FROM trugate_posts WHERE creation_key = ?')
   .bind(creationKey).first();
 }
 return db.prepare(`UPDATE trugate_posts
  SET title = ?, date = ?, tag = ?, img = ?, text = ?, status = ?, revision = revision + 1
  WHERE id = ? AND revision = ? AND (status = 'draft' OR ? = 'published')
  RETURNING id, status`).bind(...values, status, id, revision, status).first();
}

export function unpublishPost(db, id, revision) {
 return db.prepare(`UPDATE trugate_posts
  SET status = 'draft', revision = revision + 1
  WHERE id = ? AND revision = ? AND status = 'published'
  RETURNING id`).bind(id, revision).first();
}

export async function importLegacyPosts(db, file, status) {
 if (!(file instanceof File) || !file.size || file.size > MAX_IMPORT_BYTES) {
  throw new PostInputError('Pilih fail JSON dengan saiz maksimum 5 MB.');
 }
 let payload;
 try {
  payload = JSON.parse(await file.text());
 } catch {
  throw new PostInputError('Fail JSON tidak sah.');
 }
 const entries = Array.isArray(payload) ? payload : payload?.posts;
 if (!Array.isArray(entries) || !entries.length || entries.length > 500) {
  throw new PostInputError('Fail mesti mengandungi 1 hingga 500 post.');
 }
 const ids = new Set();
 const rows = [];
 const statements = [];
 let encodedRows = [];
 let chunkSize = 2;
 const addStatement = () => {
  statements.push(db.prepare(`INSERT INTO trugate_posts (legacy_id, title, date, tag, img, text, status)
   SELECT item.value ->> 'legacyId', item.value ->> 'title', item.value ->> 'date',
          item.value ->> 'tag', item.value ->> 'img', item.value ->> 'text', ?
   FROM json_each(?) AS item
   WHERE NOT EXISTS (
    SELECT 1 FROM trugate_posts AS existing WHERE existing.legacy_id = (item.value ->> 'legacyId')
   )`).bind(status, '[' + encodedRows.join(',') + ']'));
  encodedRows = [];
  chunkSize = 2;
 };
 for (const [index, entry] of entries.entries()) {
  try {
   const legacyId = Number(entry?.id);
   if (!Number.isSafeInteger(legacyId) || legacyId < 1 || ids.has(legacyId)) {
    throw new PostInputError('ID tiada, tidak sah atau berulang.');
   }
   const post = cleanPost(entry);
   ids.add(legacyId);
   rows.push({legacyId, ...post});
  } catch (error) {
   if (error instanceof PostInputError) throw new PostInputError(`Post ${index + 1}. ${error.message}`);
   throw error;
  }
 }
 for (const row of rows.sort((a, b) => a.legacyId - b.legacyId)) {
  const encoded = JSON.stringify(row);
  const rowSize = encoder.encode(encoded).length + 1;
  if (chunkSize + rowSize > 700000 && encodedRows.length) addStatement();
  encodedRows.push(encoded);
  chunkSize += rowSize;
 }
 if (encodedRows.length) addStatement();
 const results = await db.batch(statements);
 const imported = results.reduce((count, result) => count + result.meta.changes, 0);
 return {imported, skipped: entries.length - imported};
}
