import cloudflareAccess from '@cloudflare/pages-plugin-cloudflare-access';
import {escapeHtml, postEditor} from '../server/post-editor.js';
import {guestbookEditor} from '../server/guestbook-editor.js';
import {projectEditor} from '../server/project-editor.js';
import {settingsEditor} from '../server/site-settings.js';

const privateHeaders = {
 'Cache-Control': 'private, no-store',
 'Content-Type': 'text/html; charset=utf-8',
 'Content-Security-Policy': "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
 // Native form POSTs need their same-origin Origin header for the check below.
 'Referrer-Policy': 'same-origin',
 'X-Content-Type-Options': 'nosniff',
 'X-Trugate-Build': 'v43',
};

function denied(request, status, message) {
 return new Response(request.method === 'HEAD' ? null : message, {status, headers: privateHeaders});
}

export const onRequest = [
 async function verifyAccess(context) {
  if (!['GET', 'HEAD', 'POST'].includes(context.request.method)) {
   return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD, POST', 'Cache-Control': 'no-store'}});
  }
  const {ACCESS_TEAM_DOMAIN, ACCESS_AUD, CC_OWNER_EMAIL} = context.env;
  if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(ACCESS_TEAM_DOMAIN ?? '') ||
      !ACCESS_AUD?.trim() || !CC_OWNER_EMAIL?.trim()) {
   return denied(context.request, 503, 'Command Center belum dikonfigurasi.');
  }
  if (!context.request.headers.get('Cf-Access-Jwt-Assertion')) {
   return denied(context.request, 401, 'Sesi Cloudflare Access diperlukan.');
  }
  try {
   const response = await cloudflareAccess({domain: ACCESS_TEAM_DOMAIN, aud: ACCESS_AUD})(context);
   if (response.status === 302) return denied(context.request, 401, 'Sesi Cloudflare Access tidak sah.');
   return response;
  } catch {
   return denied(context.request, 401, 'Pengesahan sesi tidak dapat disemak.');
  }
 },
 async function showCommandCenter(context) {
  const {data, env, request} = context;
  const claims = data.cloudflareAccess?.JWT.payload;
  const now = Math.floor(Date.now() / 1000);
  if (claims?.iss !== env.ACCESS_TEAM_DOMAIN || claims.type !== 'app' ||
      !Array.isArray(claims.aud) || !claims.aud.includes(env.ACCESS_AUD) ||
      !Number.isFinite(claims.exp) || claims.exp <= now) {
   return denied(request, 401, 'Sesi Cloudflare Access tidak sah.');
  }
  const identity = claims.email;
  if (typeof identity !== 'string' || identity.toLowerCase() !== env.CC_OWNER_EMAIL.trim().toLowerCase()) {
   return denied(request, 403, 'Akses tidak dibenarkan.');
  }
  if (request.method === 'POST' && request.headers.get('Origin') !== new URL(request.url).origin) {
   return denied(request, 403, 'Asal permintaan tidak dibenarkan.');
  }
  const tab = new URL(request.url).searchParams.get('tab');
  const editors = {settings: settingsEditor, projects: projectEditor, guestbook: guestbookEditor};
  const editor = Object.hasOwn(editors, tab) ? editors[tab] : postEditor;
  const result = await editor(context);
  if (result instanceof Response) return result;
  const html = `<!doctype html>
<html lang="ms">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="referrer" content="same-origin">
 <title>Command Center · iTrugate</title>
 <link rel="icon" href="/favicon.ico?v=2" type="image/x-icon">
 <link rel="stylesheet" href="/css/command-center-v34.css">
 <link rel="stylesheet" href="/css/studio-glass.css?v=47">
</head>
<body class="studio-admin">
 <main>
  <p class="site">iTrugate</p>
  <h1>Command Center</h1>
  <p>Sesi disahkan untuk <strong><!--email_off-->${escapeHtml(identity)}<!--/email_off--></strong>.</p>
  <nav aria-label="Command Center">
   <a href="/command-center"${editor === postEditor ? ' aria-current="page"' : ''}>Pengurusan Post</a>
   <a href="/command-center?tab=projects"${editor === projectEditor ? ' aria-current="page"' : ''}>Pengurusan Projek</a>
   <a href="/command-center?tab=guestbook"${editor === guestbookEditor ? ' aria-current="page"' : ''}>Buku Tetamu</a>
   <a href="/command-center?tab=settings"${editor === settingsEditor ? ' aria-current="page"' : ''}>Tetapan Laman</a>
   <a href="/">Kembali ke bilik</a>
   <a href="/cdn-cgi/access/logout">Log keluar</a>
  </nav>
 ${result.body}
 </main>
</body>
</html>`;
  return new Response(request.method === 'HEAD' ? null : html, {status: result.status ?? 200, headers: privateHeaders});
 },
];
