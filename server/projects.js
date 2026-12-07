const FIELDS = 'id, title, type, description, detail, stack, demo_url, github_url, room_demo';

export async function listPublicProjects(db) {
 const {results} = await db.prepare(`
  SELECT ${FIELDS} FROM trugate_projects WHERE status = 'published'
  ORDER BY substr(id, 1, 5) <> 'seed-', id
 `).all();
 return results.map(project => ({
  title: project.title,
  type: project.type,
  description: project.description,
  detail: project.detail,
  stack: project.stack.split(',').map(item => item.trim()).filter(Boolean),
  demoUrl: project.demo_url,
  githubUrl: project.github_url,
  roomDemo: project.room_demo === 1,
 }));
}

export async function listOwnerProjects(db) {
 const {results} = await db.prepare(
  'SELECT id, title, type, status FROM trugate_projects ORDER BY title COLLATE NOCASE, id'
 ).all();
 return results;
}

export function getProject(db, id) {
 return db.prepare(`SELECT ${FIELDS}, status, revision FROM trugate_projects WHERE id = ?`).bind(id).first();
}

export function saveProject(db, project, revision, status) {
 const fields = [project.title, project.type, project.description, project.detail,
  project.stack, project.demo_url, project.github_url, status];
 if (revision === 0) {
  return db.prepare(`INSERT INTO trugate_projects
   (title, type, description, detail, stack, demo_url, github_url, status, id)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING RETURNING id`)
   .bind(...fields, project.id).first();
 }
 return db.prepare(`UPDATE trugate_projects SET title = ?, type = ?, description = ?,
  detail = ?, stack = ?, demo_url = ?, github_url = ?, status = ?, revision = revision + 1
  WHERE id = ? AND revision = ? AND (status = 'draft' OR ? = 'published') RETURNING id`)
  .bind(...fields, project.id, revision, status).first();
}

export function unpublishProject(db, id, revision) {
 return db.prepare(`UPDATE trugate_projects SET status = 'draft', revision = revision + 1
  WHERE id = ? AND revision = ? AND status = 'published' RETURNING id`).bind(id, revision).first();
}
