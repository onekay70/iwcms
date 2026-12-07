import {listPublicPosts} from '../../server/posts.js';
import {listPublicProjects} from '../../server/projects.js';
import {readSiteSettings} from '../../server/site-settings.js';

export async function onRequest({request, env}) {
 const headers = {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'};
 if (request.method !== 'GET' && request.method !== 'HEAD') {
  return new Response(null, {status: 405, headers: {...headers, Allow: 'GET, HEAD'}});
 }
 const respond = (data, status = 200) => request.method === 'HEAD'
  ? new Response(null, {status, headers})
  : Response.json(data, {status, headers});
 const db = env.TRUGATE_DB;
 const [settings, projects] = db ? await Promise.all([
  readSiteSettings(db).catch(error => {
   console.error('Gagal membaca tetapan laman', error);
   return null;
  }),
  listPublicProjects(db).catch(error => {
   console.error('Gagal membaca portfolio', error);
   return null;
  }),
 ]) : [null, null];
 if (env.POSTS_SOURCE !== 'd1') return respond({source: 'legacy', settings, projects});
 try {
  return respond({source: 'd1', posts: await listPublicPosts(db), settings, projects});
 } catch (error) {
  console.error('Gagal membaca post diterbitkan', error);
  return respond({source: 'd1', error: 'Post tidak dapat dimuatkan.', settings, projects}, 503);
 }
}
