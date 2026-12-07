import {listPublicPosts} from '../../server/posts.js';
import {readSiteSettings} from '../../server/site-settings.js';

export async function onRequest({request, env}) {
 const headers = {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'};
 if (request.method !== 'GET' && request.method !== 'HEAD') {
  return new Response(null, {status: 405, headers: {...headers, Allow: 'GET, HEAD'}});
 }
 const respond = (data, status = 200) => request.method === 'HEAD'
  ? new Response(null, {status, headers})
  : Response.json(data, {status, headers});
 const settings = env.TRUGATE_DB ? await readSiteSettings(env.TRUGATE_DB).catch(error => {
  console.error('Gagal membaca tetapan laman', error);
  return null;
 }) : null;
 if (env.POSTS_SOURCE !== 'd1') return respond({source: 'legacy', settings});
 try {
  return respond({source: 'd1', posts: await listPublicPosts(env.TRUGATE_DB), settings});
 } catch (error) {
  console.error('Gagal membaca post diterbitkan', error);
  return respond({source: 'd1', error: 'Post tidak dapat dimuatkan.', settings}, 503);
 }
}
