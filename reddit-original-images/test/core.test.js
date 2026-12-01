'use strict';
// Unit tests for the pure URL logic. Run: node --test test/
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'reddit-original-images.user.js'), 'utf8');
const core = src.slice(src.indexOf('// #region core'), src.indexOf('// #endregion core'));
assert.ok(core.length > 200, 'core region not found');
// eslint-disable-next-line no-new-func
const { toOriginal, fixText, isContentImage, fileName, extLabel, parseSrcset, widthOf, thumbScore, parseWayback, waybackRaw, waybackSearch, bestCapture } =
  new Function(core + '\nreturn { toOriginal, fixText, isContentImage, fileName, extLabel, parseSrcset, widthOf, thumbScore, parseWayback, waybackRaw, waybackSearch, bestCapture };')();

test('the example from the request', () => {
  assert.equal(
    toOriginal('https://preview.redd.it/8zmghhnb2aag1.jpeg?width=108&crop=smart&auto=webp&s=66059af9ff29ad65026cdbcdca278765999be43b'),
    'https://i.redd.it/8zmghhnb2aag1.jpeg');
});

test('preview variants: webp, pjpg, png, gif-as-mp4, no query', () => {
  const cases = {
    'https://preview.redd.it/abc123def4561.jpg?width=640&format=pjpg&auto=webp&s=x': 'https://i.redd.it/abc123def4561.jpg',
    'https://preview.redd.it/abc123def4561.png?width=1080&format=png&auto=webp&s=x': 'https://i.redd.it/abc123def4561.png',
    'https://preview.redd.it/abc123def4561.gif?format=mp4&s=x': 'https://i.redd.it/abc123def4561.gif',
    'https://preview.redd.it/abc123def4561.gif?width=640&format=png8&s=x': 'https://i.redd.it/abc123def4561.gif',
    'https://preview.redd.it/abc123def4561.webp?width=320&s=x': 'https://i.redd.it/abc123def4561.webp',
    'https://preview.redd.it/abc123def4561.jpeg': 'https://i.redd.it/abc123def4561.jpeg',
    'http://preview.redd.it/abc123def4561.jpeg?width=1': 'https://i.redd.it/abc123def4561.jpeg',
    '//preview.redd.it/abc123def4561.jpeg?width=1': 'https://i.redd.it/abc123def4561.jpeg',
    'preview.redd.it/abc123def4561.jpeg?width=1': 'https://i.redd.it/abc123def4561.jpeg',
    'https://preview.redd.it/abc123def4561.jpg?width=640&amp;crop=smart&amp;auto=webp&amp;s=x': 'https://i.redd.it/abc123def4561.jpg',
    '  https://preview.redd.it/abc123def4561.jpg?width=640#frag  ': 'https://i.redd.it/abc123def4561.jpg',
  };
  for (const [input, want] of Object.entries(cases)) assert.equal(toOriginal(input), want, input);
});

test('SEO-slugged preview names ("…-v0-<id>")', () => {
  assert.equal(
    toOriginal('https://preview.redd.it/what-is-this-weird-bug-v0-3k5e8y9z1abc1.jpeg?width=1080&crop=smart&auto=webp&s=x'),
    'https://i.redd.it/3k5e8y9z1abc1.jpeg');
  assert.equal(
    toOriginal('https://preview.redd.it/%E2%80%A6and-then-v0-ab12cd34ef56g.png?width=320&format=png&auto=webp&s=x'),
    'https://i.redd.it/ab12cd34ef56g.png');
  assert.equal(toOriginal('https://preview.redd.it/a-v2-b-v0-zz9.jpg?width=1'), 'https://i.redd.it/zz9.jpg');
});

test('reddit.com/media wrapper, any subdomain, encoded or not', () => {
  const inner = encodeURIComponent('https://preview.redd.it/abc.jpg?width=640&auto=webp&s=x');
  for (const host of ['www.reddit.com', 'old.reddit.com', 'reddit.com', 'sh.reddit.com', 'new.reddit.com']) {
    assert.equal(toOriginal(`https://${host}/media?url=${inner}`), 'https://i.redd.it/abc.jpg', host);
  }
  assert.equal(toOriginal('https://www.reddit.com/media?url=https%3A%2F%2Fi.redd.it%2Fq1w2e3.png'), 'https://i.redd.it/q1w2e3.png');
  assert.equal(toOriginal('https://www.reddit.com/media?url=https://preview.redd.it/abc.jpg?width=640&s=x'), 'https://i.redd.it/abc.jpg');
  assert.equal(toOriginal('https://www.reddit.com/media?url=https%253A%252F%252Fi.redd.it%252Fabc.jpg'), 'https://i.redd.it/abc.jpg');
  assert.equal(toOriginal('https://www.reddit.com/media?url=https%3A%2F%2Fi.imgur.com%2Fxyz.jpg'), 'https://i.imgur.com/xyz.jpg');
  assert.equal(toOriginal('https://www.reddit.com/media'), null);
  assert.equal(toOriginal('https://www.reddit.com/media?url=hello'), null);
});

test('canonical originals come back unchanged; queries are stripped', () => {
  assert.equal(toOriginal('https://i.redd.it/abc.jpg'), 'https://i.redd.it/abc.jpg');
  assert.equal(toOriginal('https://i.redd.it/abc.jpg?s=1'), 'https://i.redd.it/abc.jpg');
});

test('sub-folder assets keep their path but are not "content" images', () => {
  const avatar = toOriginal('https://preview.redd.it/snoovatar/avatars/nftv2_bmZ0_rare_0a2a4ee8-63ff-4ca5.png?width=50&s=x');
  assert.equal(avatar, 'https://i.redd.it/snoovatar/avatars/nftv2_bmZ0_rare_0a2a4ee8-63ff-4ca5.png');
  assert.equal(isContentImage(avatar), false);
  assert.equal(isContentImage('https://i.redd.it/abc.jpg'), true);
});

test('things that must NOT be rewritten', () => {
  for (const s of [
    'https://external-preview.redd.it/abc.jpg?auto=webp&s=x', // off-site preview: original not derivable
    'https://www.reddit.com/r/pics/comments/abc/title/',
    'https://www.reddit.com/gallery/abc',
    'https://v.redd.it/abc123',
    'https://styles.redditmedia.com/t5_2qh0u/styles/communityIcon_x.png',
    'https://preview.redd.it/',
    'https://preview.redd.it/noext',
    'https://notpreview.redd.it.evil.com/abc.jpg',
    'javascript:alert(1)',
    '/r/pics',
    '',
    null,
  ]) assert.equal(toOriginal(s), null, String(s));
});

test('fixText rewrites every URL in prose, markdown and HTML-escaped text', () => {
  const r = fixText(
    'see https://preview.redd.it/aaa.jpeg?width=108&crop=smart&auto=webp&s=1. and ' +
    '[pic](https://preview.redd.it/nice-cat-v0-bbb.png?width=640&format=png&auto=webp&s=2) ' +
    'plus https://www.reddit.com/media?url=https%3A%2F%2Fpreview.redd.it%2Fccc.jpg%3Fwidth%3D640 ' +
    'and preview.redd.it/ddd.gif?format=mp4&amp;s=3, done');
  assert.equal(r.text,
    'see https://i.redd.it/aaa.jpeg. and [pic](https://i.redd.it/bbb.png) ' +
    'plus https://i.redd.it/ccc.jpg and https://i.redd.it/ddd.gif, done');
  assert.equal(r.count, 4);
});

test('fixText leaves originals, off-site previews and look-alikes alone', () => {
  const s = 'https://i.redd.it/abc.jpg https://external-preview.redd.it/x.jpg?s=1 https://xpreview.redd.it/y.jpg email@preview.redd.it/z.jpg';
  const r = fixText(s);
  assert.equal(r.text, s);
  assert.equal(r.count, 0);
});

test('helpers', () => {
  assert.equal(fileName('https://i.redd.it/abc.jpeg'), 'abc.jpeg');
  assert.equal(extLabel('https://i.redd.it/abc.jpeg'), 'JPG');
  assert.equal(extLabel('https://i.redd.it/abc.gif'), 'GIF');
  assert.deepEqual(parseSrcset('https://a/x.jpg?width=108 108w, https://a/x.jpg?width=216 216w,https://a/y.jpg 2x'),
    [{ url: 'https://a/x.jpg?width=108', w: 108 }, { url: 'https://a/x.jpg?width=216', w: 216 }, { url: 'https://a/y.jpg', w: 0 }]);
  assert.equal(widthOf('https://preview.redd.it/a.jpg?width=640&s=1'), 640);
  assert.equal(widthOf('https://preview.redd.it/a.jpg', 320), 320);
  assert.ok(thumbScore('https://preview.redd.it/a.jpg?width=320', 320) > thumbScore('https://preview.redd.it/a.jpg?width=108', 108));
  assert.ok(thumbScore('https://preview.redd.it/a.jpg?width=320', 320) > thumbScore('https://preview.redd.it/a.jpg?width=3024', 3024));
  assert.ok(thumbScore('https://preview.redd.it/a.jpg?width=3024', 3024) > thumbScore('https://i.redd.it/a.jpg', 0));
});

test('Wayback URL helpers', () => {
  // shape returned by archive.org/wayback/available (checked against the live API)
  assert.deepEqual(parseWayback('http://web.archive.org/web/20230305120000/https://i.redd.it/abc.jpg'),
    { ts: '20230305120000', original: 'https://i.redd.it/abc.jpg' });
  assert.deepEqual(parseWayback('https://web.archive.org/web/20230305120000id_/https://preview.redd.it/abc.jpg?width=960&s=1'),
    { ts: '20230305120000', original: 'https://preview.redd.it/abc.jpg?width=960&s=1' });
  assert.deepEqual(parseWayback('http://web.archive.org/web/20080128180550/http://reddit.com:80/r/pics'),
    { ts: '20080128180550', original: 'http://reddit.com:80/r/pics' });
  assert.equal(parseWayback('https://example.com/web/2023/x'), null);
  assert.equal(waybackRaw('20230305120000', 'https://i.redd.it/abc.jpg'), 'https://web.archive.org/web/20230305120000id_/https://i.redd.it/abc.jpg');
  assert.equal(waybackSearch('https://i.redd.it/abc.jpg'), 'https://web.archive.org/web/*/i.redd.it/abc.jpg*');
});

test('bestCapture: an archived original beats any preview; bigger previews beat smaller', () => {
  const prev = (w, ts = '2022') => ({ ts, original: `https://preview.redd.it/abc.jpg?width=${w}&auto=webp&s=x` });
  const orig = { ts: '2021', original: 'https://i.redd.it/abc.jpg' };
  assert.equal(bestCapture([prev(1080), orig, prev(320)]).original, orig.original);
  assert.equal(bestCapture([prev(1080), orig]).kind, 'original');
  const b = bestCapture([prev(320), prev(960, '2023'), prev(640)]);
  assert.equal(b.kind, 'preview');
  assert.equal(b.width, 960);
  assert.equal(b.raw, 'https://web.archive.org/web/2023id_/https://preview.redd.it/abc.jpg?width=960&auto=webp&s=x');
  assert.equal(b.page, 'https://web.archive.org/web/2023/https://preview.redd.it/abc.jpg?width=960&auto=webp&s=x');
  assert.equal(bestCapture([prev(960), { ts: '1', original: 'https://preview.redd.it/abc.jpg?auto=webp&s=y' }]).width, 100000, 'no width = full-size source');
  assert.equal(bestCapture([]), null);
});
