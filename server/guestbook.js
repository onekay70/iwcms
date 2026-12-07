export const GUEST_ID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/;

export async function listPublicEntries(db) {
 const {results} = await db.prepare(`SELECT name, message FROM trugate_guestbook
  WHERE status = 'approved' ORDER BY created_at DESC, id DESC LIMIT 20`).all();
 return results;
}

export async function submitEntry(db, {id, name, message}) {
 const inserted = await db.prepare(`INSERT INTO trugate_guestbook (id, name, message)
  SELECT ?, ?, ? WHERE
   (SELECT COUNT(*) FROM trugate_guestbook WHERE status = 'pending') < 200
  ON CONFLICT(id) DO NOTHING RETURNING id`).bind(id, name, message).first();
 if (inserted) return true;
 return Boolean(await db.prepare('SELECT id FROM trugate_guestbook WHERE id = ? AND name = ? AND message = ?')
  .bind(id, name, message).first());
}

export async function listReviewEntries(db, status, limit, offset) {
 const {results} = await db.prepare(`SELECT id, name, message, created_at, revision
  FROM trugate_guestbook WHERE status = ? ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
  .bind(status, limit, offset).all();
 return results;
}

export function reviewEntry(db, id, revision, status) {
 return db.prepare(`UPDATE trugate_guestbook SET status = ?, revision = revision + 1
  WHERE id = ? AND revision = ? AND status <> ? RETURNING id`)
  .bind(status, id, revision, status).first();
}
