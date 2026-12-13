import {listPublicPosts, listShelfPosts, getPublicPost} from '../../server/posts.js';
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
 const params = new URL(request.url).searchParams;
 const d1 = env.POSTS_SOURCE === 'd1';
 if (params.has('id')) {
  const id = Number(params.get('id'));
  if (!Number.isSafeInteger(id) || id < 1 || !d1) return respond({error:'Post tidak ditemui.'},404);
  try {
   const post = await getPublicPost(db,id);
   return post ? respond({post}) : respond({error:'Post tidak ditemui.'},404);
  } catch (error) {
   console.error('Gagal membaca post',error);
   return respond({error:'Post tidak dapat dimuatkan.'},503);
  }
 }
 const compact = params.get('view') === 'shelf';
 const readPosts = compact ? listShelfPosts : listPublicPosts;
 const [settings, projects, posts] = db ? await Promise.all([
  readSiteSettings(db).catch(error => {
   console.error('Gagal membaca tetapan laman', error);
   return null;
  }),
  listPublicProjects(db).catch(error => {
   console.error('Gagal membaca portfolio', error);
   return null;
  }),
  d1 ? readPosts(db).catch(error => {
   console.error('Gagal membaca post diterbitkan', error);
   return null;
  }) : null,
 ]) : [null, null, null];
 if (!d1) return respond({source:'legacy', settings, projects});
 if (!posts) return respond({source:'d1', error:'Post tidak dapat dimuatkan.', settings, projects},503);
 return respond({source:'d1', posts, settings, projects, ...(compact ? {compact:true} : {})});
}
