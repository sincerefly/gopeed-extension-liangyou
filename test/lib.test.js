import test from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from '../src/lib/resolve.js';

const course = 'https://lts33.net/elearn/servlet/elearn.Awcour?coref=TEST';
const fixture = `<title>示例课程</title><a class="icon icon-left pull-left">启航课程</a>
<ul><li class="cour"><a class="cour" href="/lesson">第一课</a>
<a href="https://media.example/a.mp3?dl=1"><img src="/images/app/jc_download.png"></a><a href="/more">更多</a></li>
<li class="cour"><a class="cour">第一课</a><a href="/audio/b.mp3">下载</a></li>
<li class="cour"><a href="javascript:;">无音频</a></li>
<li class="cour"><a href="https://media.example/a.mp3?dl=1">重复</a></li></ul>`;

test('course extracts real audio links, preserves order and query, deduplicates and normalizes names', async () => {
  let calls = 0;
  const result = await resolve(course, { ua: 'testUA' }, async (url, opts) => {
    calls++;
    assert.equal(url, course);
    assert.equal(opts.headers['User-Agent'], 'testUA');
    return { ok: true, text: async () => fixture };
  });
  assert.equal(calls, 1);
  assert.equal(result.name, '启航课程-示例课程');
  assert.deepEqual(result.files.map(f => f.name), ['第一课.mp3', '第一课 (2).mp3']);
  assert.deepEqual(result.files.map(f => f.req.url), ['https://media.example/a.mp3?dl=1', 'https://lts33.net/audio/b.mp3']);
  assert.equal(result.files[0].req.labels.liangyou, 'course');
});

test('invalid link, missing audio and HTTP failure are readable errors', async () => {
  await assert.rejects(resolve('https://evil.example/elearn/servlet/elearn.Awcour?coref=TEST', {}, () => assert.fail()), /课程链接/);
  await assert.rejects(resolve('https://lts33.net/elearn/servlet/elearn.Awcour', {}, () => assert.fail()), /课程链接/);
  await assert.rejects(resolve(course, {}, async () => ({ ok: true, text: async () => '<title>空</title>' })), /未找到/);
  await assert.rejects(resolve(course, {}, async () => ({ ok: false, status: 403 })), /403/);
});
