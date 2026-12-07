import {GUEST_ID, listPublicEntries, submitEntry} from '../../server/guestbook.js';

const MAX_BODY = 2048;
const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};

async function readEntry(request) {
 if (Number(request.headers.get('Content-Length')) > MAX_BODY || !request.body) return null;
 const reader = request.body.getReader();
 const bytes = new Uint8Array(MAX_BODY);
 let length = 0;
 while (true) {
  const {done, value} = await reader.read();
  if (done) break;
  if (length + value.length > MAX_BODY) {
   await reader.cancel();
   return null;
  }
  bytes.set(value, length);
  length += value.length;
 }
 try {
  const entry = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(bytes.subarray(0,length)));
  const {id, name, message} = entry ?? {};
  if (typeof id !== 'string' || !GUEST_ID.test(id) || typeof name !== 'string' ||
      typeof message !== 'string' || !name.trim() || !message.trim() ||
      name.trim().length > 40 || message.trim().length > 240 || /\u0000/.test(name+message)) return null;
  return {id,name:name.trim(),message:message.trim()};
 } catch {
  return null;
 }
}

export async function onRequest({request,env}) {
 const respond = (data, status = 200) => request.method === 'HEAD'
  ? new Response(null,{status,headers}) : Response.json(data,{status,headers});
 if (!['GET','HEAD','POST'].includes(request.method)) {
  return new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD, POST'}});
 }
 if (request.method === 'POST' && request.headers.get('Origin') !== new URL(request.url).origin) {
  return respond({error:'Asal permintaan tidak dibenarkan.'},403);
 }
 if (!env.TRUGATE_DB) return respond({error:'Buku tetamu belum tersedia.'},503);
 try {
  if (request.method !== 'POST') return respond({entries:await listPublicEntries(env.TRUGATE_DB)});
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
   return respond({error:'Format catatan tidak sah.'},415);
  }
  const entry = await readEntry(request);
  if (!entry) return respond({error:'Isi nama (maksimum 40 aksara) dan mesej (maksimum 240 aksara).'},400);
  if (!await submitEntry(env.TRUGATE_DB,entry)) {
   return respond({error:'Catatan belum dapat diterima. Cuba semula kemudian.'},409);
  }
  return respond({status:'pending'},202);
 } catch (error) {
  console.error('Gagal mengakses Buku Tetamu',error);
  return respond({error:'Buku tetamu belum tersedia. Cuba semula kemudian.'},503);
 }
}
