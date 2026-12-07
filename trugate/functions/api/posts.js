import {listPublicPosts} from '../../server/posts.js';

export async function onRequest({request, env}) {
 const headers = {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'};
 if (request.method !== 'GET' && request.method !== 'HEAD') {
  return new Response(null, {status: 405, headers: {...headers, Allow: 'GET, HEAD'}});
 }
 const respond = (data, status = 200) => request.method === 'HEAD'
  ? new Response(null, {status, headers})
  : Response.json(data, {status, headers});
 if (env.POSTS_SOURCE !== 'd1') return respond({source: 'legacy'});
 try {
  return respond({source: 'd1', posts: await listPublicPosts(env.TRUGATE_DB)});
 } catch (error) {
  console.error('Gagal membaca post diterbitkan', error);
  return respond({source: 'd1', error: 'Post tidak dapat dimuatkan.'}, 503);
 }
}
