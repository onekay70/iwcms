import {PostInputError, readPostForm} from './posts.js';

const PATH = '/command-center?tab=settings';
const DEFAULTS = {ss: true, idle: 15, type: 'stars'};
const EFFECTS = {
 stars: 'Angkasa bintang + logo',
 logo: 'Logo melantun',
 clock: 'Jam digital',
};

export async function readSiteSettings(db) {
 const row = await db.prepare('SELECT ss, idle, type FROM trugate_site_settings WHERE id = 1').first();
 return row ? {ss: row.ss === 1, idle: row.idle, type: row.type} : null;
}

function settingsPanel(settings, notice = '', isError = false) {
 return `<section class="panel" aria-labelledby="settings-title">
  <h2 id="settings-title">Screensaver monitor</h2>
  ${notice ? `<p class="notice${isError ? ' error' : ''}" role="${isError ? 'alert' : 'status'}">${notice}</p>` : ''}
  <form class="editor" method="post" action="${PATH}" enctype="multipart/form-data">
   <label class="check-field"><input name="ss" type="checkbox" value="1"${settings.ss ? ' checked' : ''}> Aktifkan screensaver</label>
   <div class="fields">
    <label>Masa tunggu (saat)<input name="idle" type="number" min="3" max="3600" step="1" value="${settings.idle}" required></label>
    <label>Jenis screensaver<select name="type">
     ${Object.entries(EFFECTS).map(([key, label]) => `<option value="${key}"${settings.type === key ? ' selected' : ''}>${label}</option>`).join('')}
    </select></label>
   </div>
   <div><button type="submit" class="primary">Simpan tetapan</button></div>
  </form>
 </section>`;
}

export async function settingsEditor({request, env}) {
 const db = env.TRUGATE_DB;
 if (!db) return {status: 503, body: '<p class="notice error" role="alert">Sambungkan D1 dengan binding TRUGATE_DB untuk menyimpan tetapan.</p>'};
 try {
  if (request.method !== 'POST') {
   const current = await readSiteSettings(db);
   const saved = new URL(request.url).searchParams.get('saved') === '1';
   const message = current
    ? saved ? 'Tetapan disimpan untuk semua pelawat.' : ''
    : 'Nilai lalai dipaparkan. Simpan untuk guna tetapan ini pada semua pelawat.';
   return {body: settingsPanel(current ?? DEFAULTS, message)};
  }

  const body = await readPostForm(request);
  const enabled = body.get('ss');
  const idleInput = body.get('idle');
  const type = body.get('type');
  const idle = Number(idleInput);
  if ((enabled !== null && enabled !== '1') || typeof idleInput !== 'string' ||
      !/^\d+$/.test(idleInput) || !Number.isInteger(idle) || idle < 3 || idle > 3600 ||
      !Object.hasOwn(EFFECTS, type)) {
   throw new PostInputError('Pilih jenis screensaver dan masa tunggu antara 3 hingga 3600 saat.');
  }
  await db.prepare(`INSERT INTO trugate_site_settings (id, ss, idle, type) VALUES (1, ?, ?, ?)
   ON CONFLICT(id) DO UPDATE SET ss = excluded.ss, idle = excluded.idle, type = excluded.type`)
   .bind(enabled === '1' ? 1 : 0, idle, type).run();
  return new Response(null, {
   status: 303,
   headers: {Location: PATH + '&saved=1', 'Cache-Control': 'private, no-store'},
  });
 } catch (error) {
  if (error instanceof PostInputError) {
   const current = await readSiteSettings(db).catch(() => null);
   return {status: 400, body: settingsPanel(current ?? DEFAULTS, 'Pilih jenis screensaver dan masa tunggu antara 3 hingga 3600 saat.', true)};
  }
  console.error('Gagal mengakses tetapan laman', error);
  return {status: 503, body: '<p class="notice error" role="alert">Tetapan tidak dapat diakses. Semak binding D1 dan migrasi 0002.</p>'};
 }
}
