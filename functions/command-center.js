import cloudflareAccess from '@cloudflare/pages-plugin-cloudflare-access';

const privateHeaders = {
 'Cache-Control': 'private, no-store',
 'Content-Type': 'text/html; charset=utf-8',
 'Content-Security-Policy': "default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
 'Referrer-Policy': 'no-referrer',
 'X-Content-Type-Options': 'nosniff',
};

function denied(request, status, message) {
 return new Response(request.method === 'HEAD' ? null : message, {status, headers: privateHeaders});
}

function escapeHtml(value) {
 return value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
 })[character]);
}

export const onRequest = [
 async function verifyAccess(context) {
  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
   return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD', 'Cache-Control': 'no-store'}});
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
 function showCommandCenter({data, env, request}) {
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
  const html = `<!doctype html>
<html lang="ms">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Command Center · Trugate.net</title>
 <link rel="stylesheet" href="/css/command-center.css">
</head>
<body>
 <main>
  <p class="site">Trugate.net</p>
  <h1>Command Center</h1>
  <p>Sesi disahkan untuk <strong>${escapeHtml(identity)}</strong>.</p>
  <nav aria-label="Tindakan sesi">
   <a href="/">Kembali ke bilik</a>
   <a href="/cdn-cgi/access/logout">Log keluar</a>
  </nav>
 </main>
</body>
</html>`;
  return new Response(request.method === 'HEAD' ? null : html, {headers: privateHeaders});
 },
];
