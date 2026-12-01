'use strict';
// End-to-end tests in Chromium with mocked Reddit hosts (no real network).
// Run: node --test test/        Screenshots: SHOTS=dir node --test test/e2e.test.js
const test = require('node:test');
const { before, after } = test;
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright');

const SCRIPT = fs.readFileSync(path.join(__dirname, '..', 'reddit-original-images.user.js'), 'utf8');
const SHOTS = process.env.SHOTS || '';

/* ── fixtures: images drawn on a canvas so the repo carries no binaries ── */
const IMAGES = {
  aaa111bbb2221: { type: 'jpeg', pal: ['#ffb36b', '#ff6f61', '#fff1c9', '#8a3b5c', '#5b2747', '#2d1630'], seed: 3 },
  gal1aaa: { type: 'jpeg', pal: ['#7fd3ff', '#cfefff', '#ffffff', '#3b8f7a', '#276b5e', '#173f39'], seed: 11 },
  gal2bbb: { type: 'jpeg', pal: ['#1b1f4b', '#6c4bb4', '#ffd6f5', '#3d2c7a', '#2a1f58', '#140f30'], seed: 21 },
  gal3ccc: { type: 'jpeg', pal: ['#ffe29a', '#ffa99f', '#fffbe8', '#e0755f', '#b94c48', '#6b2a3a'], seed: 34 },
  cmt1xyz: { type: 'png', pal: ['#c3f0ca', '#7bd389', '#ffffff', '#3f8f5b', '#2b6b44', '#173d27'], seed: 42 },
  shadow1: { type: 'jpeg', pal: ['#f6d365', '#fda085', '#fff7e0', '#a45c40', '#6e3b2a', '#3a1f17'], seed: 55 },
  dyn1abc: { type: 'jpeg', pal: ['#a1c4fd', '#c2e9fb', '#ffffff', '#4f6d9a', '#334b70', '#1c2a40'], seed: 61 },
  gone404: { type: 'jpeg', pal: ['#999', '#666', '#ccc', '#555', '#444', '#333'], seed: 7 },
  forb403: { type: 'jpeg', pal: ['#9be15d', '#00e3ae', '#ffffff', '#2f7d5b', '#1f5a41', '#0f3324'], seed: 9 },
  dead404: { type: 'jpeg', pal: ['#f8b195', '#c06c84', '#fde2c8', '#6c5b7b', '#4b3d5c', '#2a2238'], seed: 13 },
  prev404: { type: 'jpeg', pal: ['#84fab0', '#8fd3f4', '#ffffff', '#2c7a7b', '#1d5c5d', '#0f3536'], seed: 17 },
  lost404: { type: 'jpeg', pal: ['#e0c3fc', '#8ec5fc', '#ffffff', '#5b5f97', '#3f4373', '#22254a'], seed: 19 },
  down404: { type: 'jpeg', pal: ['#fbc2eb', '#a6c1ee', '#ffffff', '#7b5ea7', '#5a447f', '#322546'], seed: 23 },
};

/* Fake Wayback Machine. Each id here is DELETED on Reddit (i.redd.it answers 404 + placeholder). */
const ARCHIVE = {
  gone404: { orig: '20230305120000' },      // original archived; preview still live
  dead404: { orig: '20210704093000' },      // preview AND original deleted; original archived
  prev404: { prev: [320, 960] },             // only previews archived
  lost404: {},                               // nothing archived
  down404: null,                             // archive unreachable (503)
};
const DEAD_PREVIEW = new Set(['dead404']);
const archiveHits = [];
const violations = [];
const ORIG = { w: 2400, h: 1600 };
const bin = {};

async function makeFixtures(browser) {
  const page = await browser.newPage();
  const out = await page.evaluate(({ IMAGES, ORIG }) => {
    function scene(w, h, pal, seed) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d');
      const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, pal[0]); sky.addColorStop(1, pal[1]);
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      g.globalAlpha = 0.9; g.fillStyle = pal[2]; g.beginPath(); g.arc(w * 0.68, h * 0.34, h * 0.11, 0, 7); g.fill(); g.globalAlpha = 1;
      let r = seed;
      for (let L = 0; L < 3; L++) {
        g.fillStyle = pal[3 + L]; g.beginPath(); g.moveTo(0, h);
        for (let i = 0; i <= 9; i++) { r = (r * 9301 + 49297) % 233280; g.lineTo((w / 9) * i, h * (0.48 + L * 0.14) + (r / 233280 - 0.5) * h * 0.2); }
        g.lineTo(w, h); g.closePath(); g.fill();
      }
      return c;
    }
    const res = {};
    for (const [id, spec] of Object.entries(IMAGES)) {
      const big = scene(ORIG.w, ORIG.h, spec.pal, spec.seed);
      const small = document.createElement('canvas'); small.width = 480; small.height = 320;
      small.getContext('2d').drawImage(big, 0, 0, 480, 320);
      res[id] = {
        orig: big.toDataURL(spec.type === 'png' ? 'image/png' : 'image/jpeg', 0.86).split(',')[1],
        prev: small.toDataURL('image/webp', 0.8).split(',')[1],
      };
    }
    // same size as Reddit's real "deleted" placeholder (measured: 130x60 grey PNG, HTTP 404)
    const ph = document.createElement('canvas'); ph.width = 130; ph.height = 60;
    const g = ph.getContext('2d'); g.fillStyle = '#ddd'; g.fillRect(0, 0, 130, 60);
    res.placeholder = ph.toDataURL('image/png').split(',')[1];
    return res;
  }, { IMAGES, ORIG });
  for (const [k, v] of Object.entries(out)) bin[k] = typeof v === 'string' ? Buffer.from(v, 'base64') : { orig: Buffer.from(v.orig, 'base64'), prev: Buffer.from(v.prev, 'base64') };
  await page.close();
}

/* ── fake pages ── */
const P = (id, ext, w, slug) => `https://preview.redd.it/${slug ? slug + '-v0-' : ''}${id}.${ext}?width=${w}&crop=smart&auto=webp&s=sig${w}`;
const srcset = (id, ext, slug) => [108, 216, 320, 640, 960].map((w) => `${P(id, ext, w, slug)} ${w}w`).join(', ');

const FEED = `<!doctype html><html class="theme-light"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>r/test</title>
<style>body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#eef0f3;color:#1a1a1b}header{position:sticky;top:0;background:#fff;border-bottom:1px solid #ddd;padding:12px 20px;font-weight:700}
main{max-width:720px;margin:0 auto;padding:16px}article{background:#fff;border-radius:16px;padding:16px;margin:0 0 16px;box-shadow:0 1px 2px rgba(0,0,0,.06)}
article img.media{width:100%;border-radius:12px;display:block}h2{margin:0 0 10px;font-size:18px}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.g img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}
.av{width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:6px}.c{font-size:14px;word-break:break-all}</style></head>
<body><header>r/test</header><main>
<article id="post"><img class="av" src="https://preview.redd.it/snoovatar/avatars/nftv2_abc_rare_1.png?width=50&s=x" alt="">u/someone
  <shreddit-post content-href="https://i.redd.it/aaa111bbb2221.jpeg" post-type="image"><h2>A sunset I took</h2>
  <img class="media" id="postimg" src="${P('aaa111bbb2221', 'jpeg', 640, 'a-sunset-i-took')}" srcset="${srcset('aaa111bbb2221', 'jpeg', 'a-sunset-i-took')}" sizes="720px" alt="post"></shreddit-post></article>
<article><h2>Gallery</h2><div class="g">
  <a href="${P('gal1aaa', 'jpg', 2400)}"><img src="${P('gal1aaa', 'jpg', 320)}" alt=""></a>
  <a href="${P('gal2bbb', 'jpg', 2400)}"><img src="${P('gal2bbb', 'jpg', 320)}" alt=""></a>
  <a href="${P('gal3ccc', 'jpg', 2400)}"><img src="${P('gal3ccc', 'jpg', 320)}" alt=""></a></div></article>
<article><h2>Comments</h2><p class="c" id="cmt">Here it is: <a id="cmtlink" href="${P('cmt1xyz', 'png', 1080)}">${P('cmt1xyz', 'png', 1080).replace(/&/g, '&amp;')}</a></p>
  <p class="c">wrapped: <a id="medialink" href="https://www.reddit.com/media?url=${encodeURIComponent(P('cmt1xyz', 'png', 640))}">view</a></p>
  <p class="c">off-site: <img src="https://external-preview.redd.it/offsite.jpg?auto=webp&s=1" width="40" alt=""></p>
  <x-card></x-card><button id="add">load more</button><div id="more"></div></article>
</main>
<script>
customElements.define('x-card', class extends HTMLElement { constructor() { super(); const r = this.attachShadow({ mode: 'open' });
  r.innerHTML = '<a id="sl" href="${P('shadow1', 'jpg', 640)}">shadow link</a> <img src="${P('shadow1', 'jpg', 320)}" width="60" alt="">'; } });
document.getElementById('add').onclick = () => { document.getElementById('more').innerHTML = '<a id="dyn" href="${P('dyn1abc', 'jpg', 960)}"><img src="${P('dyn1abc', 'jpg', 320)}" width="80" alt=""></a>'; };
</script></body></html>`;

const FEED_DELETED = `<!doctype html><html class="theme-light"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>r/deleted</title>
<style>body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#eef0f3}main{max-width:720px;margin:0 auto;padding:16px}article{background:#fff;border-radius:16px;padding:16px;margin:0 0 16px}
img{max-width:100%;border-radius:10px;display:block}</style></head><body><main>
<article><h2>Deleted post image</h2><a id="deadlink" href="${P('dead404', 'jpg', 2400)}"><img id="deadimg" src="${P('dead404', 'jpg', 640)}" alt=""></a></article>
<article><h2>Still fine</h2><img id="okimg" src="${P('gal1aaa', 'jpg', 640)}" alt=""></article>
</main></body></html>`;

const MEDIA_HTML = '<!doctype html><html><head><title>reddit media</title></head><body style="background:#000;color:#fff"><p>Reddit’s own media page</p></body></html>';

function idFrom(url) {
  const name = new URL(url).pathname.split('/').pop().replace(/^.+-v\d+-/, '');
  return name.replace(/\.\w+$/, '');
}

async function setupRoutes(ctx) {
  await ctx.route('**/*', async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    const cors = { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'content-length, content-type' };
    const json = (status, obj) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(obj), headers: cors });
    if (u.hostname === 'archive.org' && u.pathname === '/wayback/available') {
      const target = u.searchParams.get('url');
      const id = idFrom(/^https?:/.test(target) ? target : 'https://' + target);
      archiveHits.push('avail:' + id);
      if (u.searchParams.get('timestamp') !== '19960101') violations.push('availability lookup must ask for the earliest capture');
      if (ARCHIVE[id] === null) return json(503, { error: 'busy' });
      const a = ARCHIVE[id] || {};
      if (!a.orig) return json(200, { url: target, archived_snapshots: {} });
      return json(200, { url: target, archived_snapshots: { closest: { status: '200', available: true, timestamp: a.orig, url: `http://web.archive.org/web/${a.orig}/https://i.redd.it/${id}.jpg` } }, timestamp: '19960101' });
    }
    if (u.hostname === 'web.archive.org' && u.pathname === '/cdx/search/cdx') {
      const target = u.searchParams.get('url');
      const id = idFrom('https://' + target);
      archiveHits.push('cdx:' + target);
      if (u.searchParams.getAll('filter').join() !== 'statuscode:200,mimetype:image/.*') violations.push('CDX lookup must keep only HTTP 200 image captures');
      if (ARCHIVE[id] === null) return json(503, { error: 'busy' });
      const a = ARCHIVE[id] || {};
      const head = [['timestamp', 'original']];
      if (target.startsWith('i.redd.it/')) return json(200, a.orig ? head.concat([[a.orig, `https://i.redd.it/${id}.jpg`]]) : []);
      if (u.searchParams.get('matchType') === 'prefix' && a.prev) return json(200, head.concat(a.prev.map((w, i) => [`2022010100000${i}`, `https://preview.redd.it/${id}.jpg?width=${w}&auto=webp&s=x${w}`])));
      return json(200, []);
    }
    if (u.hostname === 'web.archive.org') {
      const m = /^\/web\/(\d+)id_\/(.+)$/.exec(u.pathname + u.search);
      if (m) {
        const f = bin[idFrom(m[2])];
        return route.fulfill({ status: 200, contentType: 'image/jpeg', body: m[2].includes('i.redd.it') ? f.orig : f.prev, headers: cors });
      }
    }
    if (u.hostname === 'preview.redd.it') {
      const f = bin[idFrom(req.url())];
      if (DEAD_PREVIEW.has(idFrom(req.url()))) return route.fulfill({ status: 404, contentType: 'image/png', body: bin.placeholder, headers: cors });
      if (!f || u.pathname.includes('snoovatar')) return route.fulfill({ status: 200, contentType: 'image/png', body: bin.placeholder, headers: cors });
      return route.fulfill({ status: 200, contentType: 'image/webp', body: f.prev, headers: cors });
    }
    if (u.hostname === 'i.redd.it') {
      if (req.isNavigationRequest()) {
        // Real i.redd.it answers browser navigations (Accept: text/html) with a 307 to the /media wrapper.
        // Playwright only routes the FIRST url of a redirect chain, so emulate that hop with an HTML redirect.
        const to = 'https://www.reddit.com/media?url=' + encodeURIComponent(u.origin + u.pathname);
        return route.fulfill({ status: 200, contentType: 'text/html', body: `<script>location.replace(${JSON.stringify(to)})</script>` });
      }
      const id = idFrom(req.url());
      const f = bin[id];
      if (!f || id in ARCHIVE) return route.fulfill({ status: 404, contentType: 'image/png', body: bin.placeholder, headers: cors });
      if (id === 'forb403' && req.method() === 'HEAD') return route.fulfill({ status: 403, body: '', headers: cors });
      const png = /\.png$/i.test(u.pathname);
      return route.fulfill({ status: 200, contentType: png ? 'image/png' : 'image/jpeg', body: f.orig, headers: cors });
    }
    if (u.hostname === 'external-preview.redd.it') return route.fulfill({ status: 200, contentType: 'image/png', body: bin.placeholder });
    if (/(^|\.)reddit\.com$/.test(u.hostname)) {
      if (u.pathname === '/media') return route.fulfill({ status: 200, contentType: 'text/html', body: MEDIA_HTML });
      if (u.pathname.startsWith('/r/deleted')) return route.fulfill({ status: 200, contentType: 'text/html', body: FEED_DELETED });
      if (u.pathname.startsWith('/r/test')) {
        const body = u.searchParams.has('dark') ? FEED.replace('class="theme-light"', 'class="theme-dark"').replace('background:#eef0f3;color:#1a1a1b', 'background:#0e1113;color:#e8eaed').replace(/background:#fff;/g, 'background:#181c1f;') : FEED;
        return route.fulfill({ status: 200, contentType: 'text/html', body });
      }
    }
    return route.fulfill({ status: 404, body: 'blocked in tests' });
  });
}

function shim(settings) {
  return `(() => {
    const store = ${JSON.stringify(settings ? { settings: JSON.stringify(settings) } : {})};
    window.__gm = { store, downloads: [], clip: [], menus: [], xhr: [] };
    window.GM_info = { script: { version: '1.0.0-test' } };
    window.GM_getValue = (k, d) => (k in store ? store[k] : d);
    window.GM_setValue = (k, v) => { store[k] = v; };
    window.GM_setClipboard = (t) => { window.__gm.clip.push(t); };
    window.GM_registerMenuCommand = (n, fn) => { window.__gm.menus.push([n, fn]); };
    window.GM_download = (o) => { window.__gm.downloads.push(o.name); setTimeout(() => o.onload && o.onload(), 5); };
    window.GM_xmlhttpRequest = (o) => {
      window.__gm.xhr.push([o.method, o.url]);
      fetch(o.url, { method: o.method || 'GET', headers: o.headers || {} }).then(async (r) => {
        const hdrs = [...r.headers].map(([k, v]) => k + ': ' + v).join('\\r\\n');
        const response = o.responseType === 'blob' ? await r.blob() : await r.text();
        o.onload && o.onload({ status: r.status, finalUrl: r.url, responseHeaders: hdrs, response, responseText: typeof response === 'string' ? response : undefined });
      }).catch((e) => o.onerror && o.onerror(e));
    };
  })();`;
}

let browser;
async function newPage(opts = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: SHOTS ? 2 : 1 }, opts.device || {}, opts.ctx || {}));
  await setupRoutes(ctx);
  await ctx.addInitScript({ content: shim(opts.settings) + '\n' + SCRIPT });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => { if (/PROXY|TUNNEL/i.test(r.failure()?.errorText || '')) errors.push('unmocked request: ' + r.url()); });
  page.errors = errors;
  return page;
}

const shot = async (page, name) => {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(500); // let entrance animations settle
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
};
const waitImg = (page) => page.waitForFunction(() => {
  const r = document.querySelector('rpo-ui')?.shadowRoot; const i = r && r.querySelector('.vw-img');
  return i && i.classList.contains('ld') && i.naturalWidth > 0;
});

// Dead proxy: every request must be answered by the mocks above; anything that escapes fails loudly.
before(async () => { browser = await chromium.launch({ proxy: { server: 'http://127.0.0.1:9' } }); await makeFixtures(browser); });
after(async () => { await browser.close(); });

test('opening a preview URL lands on the original, via Reddit’s /media redirect, in the clean viewer', async () => {
  const page = await newPage();
  await page.goto(P('aaa111bbb2221', 'jpeg', 108, 'a-sunset-i-took'));
  await page.waitForURL(/www\.reddit\.com\/media\?url=/);
  assert.equal(new URL(page.url()).searchParams.get('url'), 'https://i.redd.it/aaa111bbb2221.jpeg');
  await waitImg(page);
  const info = await page.evaluate(() => {
    const r = document.querySelector('rpo-ui').shadowRoot;
    return { src: r.querySelector('.vw-img').src, nw: r.querySelector('.vw-img').naturalWidth, name: r.querySelector('.vw-meta b').textContent, meta: r.querySelector('.vw-meta span').textContent };
  });
  assert.equal(info.src, 'https://i.redd.it/aaa111bbb2221.jpeg');
  assert.equal(info.nw, ORIG.w);
  assert.equal(info.name, 'aaa111bbb2221.jpeg');
  assert.match(info.meta, /2400 × 1600 · JPG · \d/);
  await shot(page, 'viewer-desktop');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('a /media page that wraps a preview is rewritten to the original without reloading', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/media?url=' + encodeURIComponent(P('cmt1xyz', 'png', 640)));
  await waitImg(page);
  assert.equal(new URL(page.url()).searchParams.get('url'), 'https://i.redd.it/cmt1xyz.png');
  const alpha = await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw-img').classList.contains('alpha'));
  assert.ok(alpha, 'PNGs get a transparency checkerboard');
  // zoom to actual size and back
  await page.locator('.vw-img').click();
  assert.ok(await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw').classList.contains('actual')));
  await page.keyboard.press('z');
  assert.ok(!(await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw').classList.contains('actual'))));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('rpo-ui').shadowRoot.querySelector('.vw'));
  await page.context().close();
});

test('archive rescue off: a deleted original keeps the preview and a toast explains why', async () => {
  const page = await newPage({ settings: { archive: false } });
  const url = P('gone404', 'jpg', 640);
  await page.goto(url);
  await page.locator('.toast.err').waitFor();
  assert.equal(page.url(), url);
  assert.match(await page.locator('.toast.err').innerText(), /isn’t available \(HTTP 404\)/);
  await shot(page, 'preview-missing-toast');
  await page.context().close();
});

const RAW = (ts, url) => `https://web.archive.org/web/${ts}id_/${url}`;

test('deleted original: the preview page jumps straight to the archived original', async () => {
  const page = await newPage();
  await page.goto(P('gone404', 'jpg', 640, 'my-cat'));
  await page.waitForURL(RAW('20230305120000', 'https://i.redd.it/gone404.jpg'));
  assert.equal(await page.evaluate(() => document.images[0]?.naturalWidth), ORIG.w, 'the archived full-size file is shown');
  assert.ok(archiveHits.includes('avail:gone404'));
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('only previews archived: jump to the LARGEST archived preview, but never to a smaller one', async () => {
  let page = await newPage();
  await page.goto(P('prev404', 'jpg', 320));
  await page.waitForURL(/web\.archive\.org\/web\/\d+id_\/https:\/\/preview\.redd\.it\/prev404\.jpg\?width=960&/);
  await page.context().close();

  page = await newPage();
  const big = P('prev404', 'jpg', 1080);
  await page.goto(big);
  await page.locator('.toast.info').waitFor();
  assert.equal(page.url(), big, 'a live 1080px preview beats an archived 960px one');
  assert.match(await page.locator('.toast.info').innerText(), /only has a smaller copy/);
  await page.context().close();
});

test('nothing archived / archive down: stay put and say so, with a link to search', async () => {
  let page = await newPage();
  const url = P('lost404', 'jpg', 640);
  await page.goto(url);
  await page.locator('.toast.err').waitFor();
  assert.equal(page.url(), url);
  assert.match(await page.locator('.toast.err').innerText(), /isn’t archived/);
  assert.equal(await page.locator('.toast.err a').getAttribute('href'), 'https://web.archive.org/web/*/i.redd.it/lost404.jpg*');
  await shot(page, 'not-archived-toast');
  await page.context().close();

  page = await newPage();
  await page.goto(P('down404', 'jpg', 640));
  await page.locator('.toast.err').waitFor();
  assert.match(await page.locator('.toast.err').innerText(), /didn’t answer/);
  await page.context().close();
});

test('a reddit.com/media page for a deleted image redirects to the archived copy', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/media?url=' + encodeURIComponent('https://i.redd.it/dead404.jpg'));
  await page.waitForURL(RAW('20210704093000', 'https://i.redd.it/dead404.jpg'));
  await page.context().close();
});

test('deleted images inside Reddit pages are restored from the archive in place', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/r/deleted/');
  const raw = RAW('20210704093000', 'https://i.redd.it/dead404.jpg');
  await page.waitForFunction((r) => document.querySelector('#deadimg').getAttribute('src') === r && document.querySelector('#deadimg').naturalWidth === 2400, raw);
  assert.equal(await page.getAttribute('#deadlink', 'href'), raw, 'its link points at the archived copy too');
  assert.match(await page.getAttribute('#deadimg', 'title'), /restored from the Wayback Machine \(Jul 4, 2021\)/);
  assert.match(await page.getAttribute('#okimg', 'src'), /preview\.redd\.it/, 'healthy images are untouched');

  await page.locator('.fab').click();
  await page.locator('.tag.arch').waitFor();
  assert.equal(await page.locator('.tag.arch').innerText(), 'ARCHIVED');
  await page.locator('.tile', { has: page.locator('.tag.arch') }).click();
  await waitImg(page);
  assert.equal(await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw-img').src), raw);
  assert.match(await page.locator('.vw-chip').innerText(), /Wayback Machine · Jul 4, 2021/);
  assert.equal(await page.locator('.vw-chip').getAttribute('href'), 'https://web.archive.org/web/20210704093000/https://i.redd.it/dead404.jpg');
  await shot(page, 'viewer-archived');
  await page.keyboard.press('c');
  assert.equal(await page.evaluate(() => window.__gm.clip.at(-1)), raw, 'copy gives the working archived link');
  assert.deepEqual(page.errors, []);
  assert.deepEqual(violations, []);
  await page.context().close();
});

test('an inconclusive check (HTTP 403 on HEAD) still redirects', async () => {
  const page = await newPage();
  await page.goto(P('forb403', 'jpg', 640));
  await page.waitForURL(/www\.reddit\.com\/media\?url=https%3A%2F%2Fi\.redd\.it%2Fforb403\.jpg/);
  await waitImg(page);
  assert.equal(await page.locator('.vw-err').isVisible(), false, 'no "deleted" error for a 403');
  await page.context().close();
});

test('Alt+Shift+O toggles the panel, but not while typing', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/r/test/');
  await page.locator('.fab').waitFor();
  await page.evaluate(() => { const t = document.createElement('textarea'); t.id = 'ta'; document.body.prepend(t); });
  await page.focus('#ta');
  await page.keyboard.press('Alt+Shift+KeyO');
  await page.waitForTimeout(150);
  assert.equal(await page.locator('.panel').count(), 0, 'typing in a text box is left alone');
  await page.locator('#ta').evaluate((t) => t.blur());
  await page.keyboard.press('Alt+Shift+KeyO');
  await page.locator('.panel').waitFor();
  await page.context().close();
});

test('redirect can be switched off', async () => {
  const page = await newPage({ settings: { redirect: false } });
  const url = P('gal1aaa', 'jpg', 640);
  await page.goto(url);
  await page.waitForTimeout(800);
  assert.equal(page.url(), url);
  await page.context().close();
});

test('links on Reddit pages point at originals: static, wrapped, dynamic and inside shadow DOM', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/r/test/');
  const hrefs = await page.evaluate(() => [...document.querySelectorAll('.g a')].map((a) => a.href));
  assert.deepEqual(hrefs, ['https://i.redd.it/gal1aaa.jpg', 'https://i.redd.it/gal2bbb.jpg', 'https://i.redd.it/gal3ccc.jpg']);
  assert.equal(await page.getAttribute('#cmtlink', 'href'), 'https://i.redd.it/cmt1xyz.png');
  assert.equal(await page.textContent('#cmtlink'), 'https://i.redd.it/cmt1xyz.png', 'link text that showed the URL is updated too');
  assert.equal(await page.getAttribute('#medialink', 'href'), 'https://i.redd.it/cmt1xyz.png');
  await page.click('#add');
  await page.waitForFunction(() => document.querySelector('#dyn')?.getAttribute('href') === 'https://i.redd.it/dyn1abc.jpg');
  // shadow DOM link is fixed at interaction time
  await page.locator('#sl').dispatchEvent('pointerdown');
  assert.equal(await page.evaluate(() => document.querySelector('x-card').shadowRoot.querySelector('#sl').getAttribute('href')), 'https://i.redd.it/shadow1.jpg');
  // images are NOT touched by default (saves data)
  assert.match(await page.getAttribute('#postimg', 'src'), /preview\.redd\.it/);
  assert.equal(await page.evaluate(() => window.__gm.menus.length), 3);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('floating button, panel grid, lightbox navigation, copy all and download all', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/r/test/');
  await page.locator('.fab').waitFor();
  await page.waitForFunction(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.fab .badge').textContent === '6');
  await page.locator('.fab').click();
  await page.locator('.panel .tile').first().waitFor();
  assert.equal(await page.locator('.panel .tile').count(), 6, 'avatar + off-site preview excluded');
  assert.match(await page.locator('.ttl span').innerText(), /6 images on this page/);
  await page.waitForFunction(() => [...document.querySelector('rpo-ui').shadowRoot.querySelectorAll('.tile img')].every((i) => i.classList.contains('ld')));
  const thumbs = await page.evaluate(() => [...document.querySelector('rpo-ui').shadowRoot.querySelectorAll('.tile img')].map((i) => i.getAttribute('src')));
  assert.ok(thumbs[0].includes('width=320'), 'grid uses a ~320px preview as the thumbnail, not the full original: ' + thumbs[0]);
  await shot(page, 'panel-desktop-light');

  await page.locator('.btn', { hasText: 'Copy all links' }).click();
  const clip = await page.evaluate(() => window.__gm.clip.at(-1));
  assert.deepEqual(clip.split('\n'), ['https://i.redd.it/aaa111bbb2221.jpeg', 'https://i.redd.it/gal1aaa.jpg', 'https://i.redd.it/gal2bbb.jpg',
    'https://i.redd.it/gal3ccc.jpg', 'https://i.redd.it/cmt1xyz.png', 'https://i.redd.it/shadow1.jpg']);

  await page.locator('.btn.pri', { hasText: 'Download all' }).click();
  await page.waitForFunction(() => window.__gm.downloads.length === 6, null, { timeout: 10000 });
  assert.equal(await page.evaluate(() => window.__gm.downloads[1]), 'gal1aaa.jpg');

  await page.locator('.tile').nth(1).click();
  await waitImg(page);
  assert.equal(await page.locator('.vw-count').innerText(), '2 / 6');
  await page.keyboard.press('ArrowRight');
  await waitImg(page);
  assert.equal(await page.locator('.vw-count').innerText(), '3 / 6');
  assert.equal(await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw-img').src), 'https://i.redd.it/gal2bbb.jpg');
  await shot(page, 'lightbox-desktop');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('rpo-ui').shadowRoot.querySelector('.vw'));
  assert.ok(await page.locator('.panel').isVisible(), 'panel survives closing the lightbox');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('rpo-ui').shadowRoot.querySelector('.panel'));
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('fix-a-link tab and settings tab', async () => {
  const page = await newPage({ ctx: { colorScheme: 'dark' } });
  await page.goto('https://www.reddit.com/r/test/?dark#originals');
  await page.locator('.panel').waitFor();
  assert.ok(!page.url().includes('#originals'), 'hash is cleaned up');
  assert.equal(await page.evaluate(() => document.querySelector('rpo-ui').getAttribute('data-theme')), 'dark', 'follows Reddit’s dark theme');
  assert.ok(await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.fab').classList.contains('under')), 'button tucks away while the panel is open');
  await page.locator('.tab', { hasText: 'Fix a link' }).click();
  await page.locator('textarea').fill([
    'https://preview.redd.it/8zmghhnb2aag1.jpeg?width=108&crop=smart&auto=webp&s=66059af9ff29ad65026cdbcdca278765999be43b',
    'https://preview.redd.it/cool-pic-v0-q1w2e3r4t5y6u.png?width=640&format=png&auto=webp&s=x',
    'https://i.redd.it/zzz.jpg',
    'https://external-preview.redd.it/abc.jpg?auto=webp&s=1',
  ].join('\n'));
  const rows = await page.evaluate(() => [...document.querySelector('rpo-ui').shadowRoot.querySelectorAll('.ri')].map((r) => [r.className, r.querySelector('code').textContent]));
  assert.deepEqual(rows, [
    ['ri ok', 'https://i.redd.it/8zmghhnb2aag1.jpeg'],
    ['ri ok', 'https://i.redd.it/q1w2e3r4t5y6u.png'],
    ['ri same', 'https://i.redd.it/zzz.jpg'],
    ['ri bad', 'https://external-preview.redd.it/abc.jpg?auto=webp&s=1'],
  ]);
  await shot(page, 'panel-fix-dark');
  await page.locator('.btn.pri', { hasText: 'Copy 3 fixed' }).click();
  assert.equal((await page.evaluate(() => window.__gm.clip.at(-1))).split('\n').length, 3);

  await page.locator('.tab', { hasText: 'Settings' }).click();
  await page.locator('.set', { hasText: 'Full-resolution images in posts' }).click();
  await page.waitForFunction(() => document.querySelector('#postimg').getAttribute('src') === 'https://i.redd.it/aaa111bbb2221.jpeg');
  assert.equal(JSON.parse(await page.evaluate(() => window.__gm.store.settings)).hd, true);
  await shot(page, 'panel-settings-dark');
  await page.locator('.set', { hasText: 'Full-resolution images in posts' }).click();
  await page.waitForFunction(() => /preview\.redd\.it/.test(document.querySelector('#postimg').getAttribute('src')));
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('HD mode upgrades post images (srcset too) and the panel still uses small thumbnails', async () => {
  const page = await newPage({ settings: { hd: true } });
  await page.goto('https://www.reddit.com/r/test/');
  await page.waitForFunction(() => document.querySelector('#postimg').currentSrc === 'https://i.redd.it/aaa111bbb2221.jpeg');
  assert.equal(await page.getAttribute('#postimg', 'srcset'), 'https://i.redd.it/aaa111bbb2221.jpeg');
  assert.equal(await page.getAttribute('.av', 'src'), 'https://preview.redd.it/snoovatar/avatars/nftv2_abc_rare_1.png?width=50&s=x', 'avatars untouched');
  await page.locator('.fab').click();
  await page.locator('.tile').first().waitFor();
  const t0 = await page.evaluate(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.tile img').getAttribute('src'));
  assert.match(t0, /preview\.redd\.it.*width=320/);
  await page.context().close();
});

test('copying text swaps preview links for originals (plain text and HTML)', async () => {
  const page = await newPage();
  await page.goto('https://www.reddit.com/r/test/');
  await page.evaluate(() => {
    // simulate a selection that still contains a raw preview URL (e.g. text the page re-rendered)
    const p = document.createElement('p'); p.id = 'sel';
    p.textContent = 'look https://preview.redd.it/xyz9.png?width=640&format=png&auto=webp&s=1 wow';
    document.body.appendChild(p);
  });
  const res = await page.evaluate(() => {
    const p = document.getElementById('sel');
    const r = document.createRange(); r.selectNodeContents(p);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    const dt = new DataTransfer();
    const ev = new ClipboardEvent('copy', { clipboardData: dt, bubbles: true, cancelable: true });
    p.dispatchEvent(ev);
    return { plain: dt.getData('text/plain'), html: dt.getData('text/html'), prevented: ev.defaultPrevented };
  });
  assert.equal(res.plain, 'look https://i.redd.it/xyz9.png wow');
  assert.ok(res.html.includes('https://i.redd.it/xyz9.png'));
  assert.ok(res.prevented);
  await page.context().close();
});

test('mobile: bottom sheet, touch-visible tile actions, swipe in the lightbox', async () => {
  const page = await newPage({ device: devices['iPhone 13'] });
  await page.goto('https://www.reddit.com/r/test/');
  await page.locator('.fab').waitFor();
  await page.waitForFunction(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.fab .badge').textContent === '6');
  await shot(page, 'mobile-feed-fab');
  await page.locator('.fab').tap();
  await page.locator('.tile').first().waitFor();
  await page.waitForFunction(() => [...document.querySelector('rpo-ui').shadowRoot.querySelectorAll('.tile img')].every((i) => i.classList.contains('ld')));
  await page.waitForTimeout(450);
  const box = await page.locator('.panel').boundingBox();
  assert.equal(Math.round(box.x), 0);
  assert.equal(Math.round(box.width), 390);
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('rpo-ui').shadowRoot.querySelector('.acts')).opacity), '1');
  await shot(page, 'mobile-sheet');
  await page.locator('.tile').first().tap();
  await waitImg(page);
  await page.waitForTimeout(300);
  await shot(page, 'mobile-viewer');
  const stage = await page.locator('.vw-stage').boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const y = stage.y + stage.height * 0.85;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 330, y }] });
  for (const x of [300, 240, 180, 120]) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction(() => document.querySelector('rpo-ui').shadowRoot.querySelector('.vw-count').textContent === '2 / 6');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});
