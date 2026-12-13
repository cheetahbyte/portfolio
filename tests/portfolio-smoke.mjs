// Run with the dev server running: node tests/portfolio-smoke.mjs
import assert from 'node:assert/strict';

const origin = process.env.TEST_ORIGIN ?? 'http://127.0.0.1:3000';
const response = await fetch(origin);
assert.equal(response.status, 200);
const html = await response.text();
const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
assert.ok(article, 'Portfolio renders on the server');
assert.match(article.replace(/<[^>]*>/g, ''), /Hi, I’m Leonhard\./);
assert.match(article, /computer science in Germany/);
for (const url of ['https://trykepler.app', 'https://github.com/cheetahbyte/keinbudget', 'mailto:mail@leob.re']) {
  assert.ok(article.includes(`href="${url}"`), `Personal note links to ${url}`);
}
const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
assert.ok(footer?.includes('href="/"'), 'Footer links home');
assert.doesNotMatch(html, /href="\/thoughts\/?"/);
for (const route of ['/legal', '/privacy-policy']) {
  assert.ok(footer.includes(`href="${route}"`), `Footer links to ${route}`);
  assert.equal((await fetch(new URL(route, origin))).status, 200, `${route} stays available`);
}
console.log('Portfolio smoke checks passed.');
