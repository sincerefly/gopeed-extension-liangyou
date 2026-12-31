import { httpUrl, request } from './base.js';
import { parseCourse } from './elearn.js';

export async function resolve(input, settings = {}, fetcher = fetch) {
  const url = httpUrl(input);
  if (!url || url.hostname !== 'lts33.net' || url.port
    || url.pathname !== '/elearn/servlet/elearn.Awcour' || !url.searchParams.get('coref')) {
    throw new Error('请输入良友圣经学院课程链接');
  }
  const html = await request(url.href, { ua: settings.ua }, fetcher);
  return parseCourse(html, url.href);
}
