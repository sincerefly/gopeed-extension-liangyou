import { resolve } from './lib/resolve.js';

gopeed.events.onResolve(async ctx => {
  try {
    ctx.res = await resolve(ctx.req.url, gopeed.settings);
  } catch (error) {
    throw new MessageError(error.message || '良友课程解析失败');
  }
});
