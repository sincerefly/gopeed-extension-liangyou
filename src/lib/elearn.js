import * as cheerio from 'cheerio/slim';
import { httpUrl, safeName, uniqueNames } from './base.js';

export function parseCourse(html, pageUrl) {
  const $ = cheerio.load(html);
  const subject = $('a.icon.icon-left.pull-left').first().text().trim();
  const title = $('title').text().trim();
  const name = safeName([subject, title].filter(Boolean).join('-'), '良友圣经学院课程');
  const files = [];
  const seen = new Set();
  $('li.cour').each((_, row) => {
    const lesson = $(row).find('a.cour').first().text().trim();
    // Locate an actual audio link instead of depending on anchor order.
    let media;
    $(row).find('a[href]').each((_, anchor) => {
      const url = httpUrl($(anchor).attr('href'), pageUrl);
      if (!media && url && /\.mp3$/i.test(url.pathname)) media = url;
    });
    if (!media || seen.has(media.href)) return;
    seen.add(media.href);
    files.push({
      name: `${safeName(lesson, `课程-${files.length + 1}`)}.mp3`,
      req: { url: media.href, labels: { liangyou: 'course' } },
    });
  });
  if (!files.length) throw new Error('未找到课程音频下载地址，请确认课程链接或网页结构');
  return { name, files: uniqueNames(files) };
}
