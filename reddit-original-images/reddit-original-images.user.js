// ==UserScript==
// @name         Reddit Original Images
// @namespace    https://github.com/ibrahimnneto/netoi
// @version      1.1.0
// @description  Swaps Reddit's resized / webp preview images for the original full-size i.redd.it files, and rescues deleted images from the Wayback Machine. Redirects preview links, fixes image links on Reddit, adds an image viewer and one-tap gallery downloads. Works on desktop and mobile.
// @author       netoi
// @license      Apache-2.0
// @homepageURL  https://github.com/ibrahimnneto/netoi/tree/main/reddit-original-images
// @supportURL   https://github.com/ibrahimnneto/netoi/issues
// @updateURL    https://raw.githubusercontent.com/ibrahimnneto/netoi/main/reddit-original-images/reddit-original-images.user.js
// @downloadURL  https://raw.githubusercontent.com/ibrahimnneto/netoi/main/reddit-original-images/reddit-original-images.user.js
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA2NCA2NCc+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSdnJyB4MT0nMCcgeTE9JzAnIHgyPScxJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjZmY4YTRjJy8+PHN0b3Agb2Zmc2V0PScuNTUnIHN0b3AtY29sb3I9JyNmZjQ1MDAnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNlODMzNmQnLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0nNjQnIGhlaWdodD0nNjQnIHJ4PScxOCcgZmlsbD0ndXJsKCNnKScvPjxnIHRyYW5zZm9ybT0ndHJhbnNsYXRlKDEyIDEyKSBzY2FsZSgxLjY2NjcpJyBmaWxsPSdub25lJyBzdHJva2U9JyNmZmYnIHN0cm9rZS13aWR0aD0nMi4xJyBzdHJva2UtbGluZWNhcD0ncm91bmQnIHN0cm9rZS1saW5lam9pbj0ncm91bmQnPjxwYXRoIGQ9J00yMCAxMi41VjE3YTMgMyAwIDAgMS0zIDNIN2EzIDMgMCAwIDEtMy0zVjdhMyAzIDAgMCAxIDMtM2g0LjUnLz48cGF0aCBkPSdNNC40IDE2LjRsNC4xLTQuMWExLjcgMS43IDAgMCAxIDIuNCAwbDUuNCA1LjQnLz48cGF0aCBkPSdNMTQuNiAxNS42bDEuMS0xLjFhMS43IDEuNyAwIDAgMSAyLjQgMGwxLjcgMS43Jy8+PHBhdGggZD0nTTE1IDRoNXY1Jy8+PHBhdGggZD0nTTIwIDRsLTYgNicvPjwvZz48L3N2Zz4=
// @match        *://preview.redd.it/*
// @match        *://i.redd.it/*
// @match        *://reddit.com/*
// @match        *://*.reddit.com/*
// @run-at       document-start
// @noframes
// @inject-into  content
// @connect      i.redd.it
// @connect      preview.redd.it
// @connect      archive.org
// @connect      web.archive.org
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        GM_download
// @grant        GM_setClipboard
// @grant        GM.setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM.registerMenuCommand
// ==/UserScript==

/*
 * How Reddit image URLs work (and what this script does with them)
 * ----------------------------------------------------------------
 *  preview.redd.it/<slug>-v0-<id>.<ext>?width=640&crop=smart&auto=webp&s=<sig>
 *  preview.redd.it/<id>.<ext>?width=108&format=pjpg&auto=webp&s=<sig>
 *      -> resized / re-encoded copies. The original always lives at
 *         https://i.redd.it/<id>.<ext>
 *  www.reddit.com/media?url=<encoded i.redd.it or preview URL>
 *      -> Reddit's HTML wrapper page. Opening i.redd.it directly in a tab
 *         gets a 307 to this page, so it can't be "unwrapped" by a
 *         redirect without looping. The script shows its own viewer there.
 *  external-preview.redd.it/...  -> preview of an OFF-site image (imgur etc.).
 *         The original isn't derivable from the URL, so it's left alone.
 *
 *  Deleted images: i.redd.it / preview.redd.it answer HTTP 404 with a 130x60
 *  grey placeholder PNG. When that happens the script asks the Wayback Machine
 *  for an archived copy (original first, then the largest archived preview)
 *  and redirects to / swaps in web.archive.org/web/<timestamp>id_/<url>.
 */

(function () {
  'use strict';

  const VERSION = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '1.0.0';
  const G = typeof GM === 'object' && GM ? GM : null;

  /* ═══════════════════════════════ Core URL logic (pure) ═══════════════════════════════ */
  // #region core
  const IMAGE_HOST_RE = /^(?:preview|i)\.redd\.it$/i;
  const REDDIT_HOST_RE = /(?:^|\.)reddit\.com$/i;
  const MAYBE_RE = /(?:^|[/.])(?:preview|i)\.redd\.it\/|reddit\.com\/media\?/i;
  const SLUG_RE = /^.+-v\d+-(?=[a-z\d]+\.[a-z\d]+$)/i;
  const TEXT_URL_RE = /(^|[^\w./@%-])((?:https?:)?(?:\/\/)?(?:(?:preview|i)\.redd\.it\/|(?:[\w-]+\.)?reddit\.com\/media\?)[^\s"'<>()[\]{}|\\^`]*)/gi;

  /**
   * Turn any Reddit image URL (preview, resized, webp, slugged, /media wrapper)
   * into the canonical original: https://i.redd.it/<id>.<ext>
   * Returns null when the input isn't a Reddit-hosted image URL.
   * For an already-canonical URL it returns that same URL.
   */
  function toOriginal(input, depth) {
    depth = depth || 0;
    if (input == null || depth > 3) return null;
    let s = String(input).trim().replace(/&amp;/gi, '&');
    if (!s) return null;
    if (s.startsWith('//')) s = 'https:' + s;
    else if (!/^[a-z][a-z\d+.-]*:/i.test(s)) s = 'https://' + s;
    let u;
    try { u = new URL(s); } catch (_) { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    const host = u.hostname.toLowerCase();

    if (REDDIT_HOST_RE.test(host)) {
      if (!/^\/media\/?$/i.test(u.pathname)) return null;
      let inner = u.searchParams.get('url');
      if (!inner) return null;
      if (/^https?%3a/i.test(inner)) { try { inner = decodeURIComponent(inner); } catch (_) { /* keep */ } }
      const fixed = toOriginal(inner, depth + 1);
      if (fixed) return fixed;
      return /^https?:\/\/[^/\s]+\.[^/\s]+\//i.test(inner) ? inner : null;
    }

    if (!IMAGE_HOST_RE.test(host)) return null;
    const segs = u.pathname.split('/');
    const name = (segs.pop() || '').replace(SLUG_RE, '');
    if (!/^[^./]+\.[a-z\d]{2,5}$/i.test(name)) return null;
    segs.push(name);
    return 'https://i.redd.it' + segs.join('/');
  }

  /** True for post/comment images (i.redd.it/<file>), false for avatars, awards, etc. in sub-folders. */
  function isContentImage(url) {
    return /^https:\/\/i\.redd\.it\/[^/]+$/.test(url || '');
  }

  function fileName(url) {
    return String(url).split(/[?#]/)[0].split('/').pop() || 'image';
  }

  function extLabel(url) {
    const m = /\.([a-z\d]+)$/i.exec(fileName(url));
    const e = m ? m[1].toUpperCase() : 'IMG';
    return e === 'JPEG' ? 'JPG' : e;
  }

  /** Rewrite every Reddit image URL found in free text. */
  function fixText(text) {
    let count = 0;
    const out = String(text).replace(TEXT_URL_RE, function (m, pre, url) {
      const trail = (/[.,;:!?…]+$/.exec(url) || [''])[0];
      const core = trail ? url.slice(0, -trail.length) : url;
      const fixed = toOriginal(core);
      if (!fixed || fixed === core) return m;
      count++;
      return pre + fixed + trail;
    });
    return { text: out, count: count };
  }

  function parseSrcset(value) {
    if (!value) return [];
    return String(value).split(/\s*,\s*/).map(function (part) {
      const bits = part.trim().split(/\s+/);
      const d = bits[1] || '';
      return { url: bits[0], w: /^\d+w$/.test(d) ? parseInt(d, 10) : 0 };
    }).filter(function (c) { return !!c.url; });
  }

  function widthOf(url, descriptorW) {
    if (descriptorW) return descriptorW;
    const m = /[?&]width=(\d+)/.exec(url || '');
    return m ? +m[1] : 0;
  }

  /** Reddit serves this 130x60 grey PNG (with HTTP 404) for deleted images. */
  const PLACEHOLDER = { w: 130, h: 60 };

  /** Split a web.archive.org capture URL into its timestamp and archived URL. */
  function parseWayback(url) {
    const m = /^(?:https?:)?\/\/web\.archive\.org\/web\/(\d{4,14})(?:[a-z]{2}_)?\/(.+)$/i.exec(url || '');
    if (!m) return null;
    const original = /^https?:\/\//i.test(m[2]) ? m[2] : 'https://' + m[2].replace(/^\/+/, '');
    return { ts: m[1], original: original };
  }

  /** Raw archived bytes (no Wayback toolbar or rewriting): the "id_" flag. */
  function waybackRaw(ts, original) { return 'https://web.archive.org/web/' + ts + 'id_/' + original; }
  function waybackPage(ts, original) { return 'https://web.archive.org/web/' + ts + '/' + original; }
  /** Wayback "all captures" listing for an image (originals and previews). */
  function waybackSearch(original) {
    return 'https://web.archive.org/web/*/' + String(original).replace(/^https?:\/\//, '') + '*';
  }

  /** Pick the best archived capture: any original beats previews; bigger previews beat smaller. */
  function bestCapture(caps) {
    let best = null, bestScore = -1;
    (caps || []).forEach(function (c) {
      if (!c || !c.ts || !c.original) return;
      const isOrig = /^https?:\/\/i\.redd\.it\//i.test(c.original);
      const w = isOrig ? 0 : widthOf(c.original) || 100000; // no width= on a preview = full-size source
      const score = isOrig ? 1e9 : w;
      if (score > bestScore) { best = { ts: c.ts, original: c.original, kind: isOrig ? 'original' : 'preview', width: isOrig ? 0 : w }; bestScore = score; }
    });
    if (!best) return null;
    best.raw = waybackRaw(best.ts, best.original);
    best.page = waybackPage(best.ts, best.original);
    return best;
  }

  /** Higher = better grid thumbnail. Prefers ~320px previews, avoids full originals. */
  function thumbScore(url, w) {
    if (/^(?:https?:)?\/\/i\.redd\.it\//i.test(url)) return 1;
    if (!w) return 15;
    if (w >= 200 && w <= 720) return 100 - Math.abs(w - 320) / 10;
    return w > 720 ? 20 : 10 + w / 100;
  }
  // #endregion core

  /* ═══════════════════════════════ GM compatibility layer ═══════════════════════════════ */

  function gmGet(key, def) {
    try { if (typeof GM_getValue === 'function') return Promise.resolve(GM_getValue(key, def)); } catch (_) { /* next */ }
    try { if (G && typeof G.getValue === 'function') return Promise.resolve(G.getValue(key, def)); } catch (_) { /* next */ }
    try { const v = localStorage.getItem('rpo:' + key); return Promise.resolve(v == null ? def : JSON.parse(v)); } catch (_) { return Promise.resolve(def); }
  }

  function gmSet(key, value) {
    try { if (typeof GM_setValue === 'function') { GM_setValue(key, value); return; } } catch (_) { /* next */ }
    try { if (G && typeof G.setValue === 'function') { G.setValue(key, value); return; } } catch (_) { /* next */ }
    try { localStorage.setItem('rpo:' + key, JSON.stringify(value)); } catch (_) { /* give up */ }
  }

  function gmXhrFn() {
    if (typeof GM_xmlhttpRequest === 'function') return GM_xmlhttpRequest;
    if (G && typeof G.xmlHttpRequest === 'function') return G.xmlHttpRequest.bind(G);
    return null;
  }

  function request(opts) {
    return new Promise(function (resolve, reject) {
      const fn = gmXhrFn();
      if (!fn) { reject(new Error('GM xhr unavailable')); return; }
      try {
        fn(Object.assign({ method: 'GET', timeout: 20000 }, opts, {
          onload: resolve,
          onerror: function () { reject(new Error('network')); },
          ontimeout: function () { reject(new Error('timeout')); },
          onabort: function () { reject(new Error('abort')); },
        }));
      } catch (e) { reject(e); }
    });
  }

  function header(raw, name) {
    const m = new RegExp('^' + name + ':\\s*(.+)$', 'im').exec(raw || '');
    return m ? m[1].trim() : '';
  }

  const probeCache = new Map();
  /**
   * HEAD the original. ok: true | false | null (null = couldn't tell, e.g. no GM xhr).
   * A deleted i.redd.it file answers 404 *with a placeholder PNG*, so an <img>
   * onload check is not enough; the status code is what matters.
   */
  function probe(url, timeoutMs) {
    if (probeCache.has(url)) return probeCache.get(url);
    const p = new Promise(function (resolve) {
      const done = function (r) { resolve(r); };
      const timer = setTimeout(function () { done({ ok: null, status: 0, size: 0 }); }, timeoutMs || 4000);
      request({ method: 'HEAD', url: url, headers: { Accept: 'image/avif,image/webp,image/*;q=0.9,*/*;q=0.5' } })
        .then(function (r) {
          clearTimeout(timer);
          const status = r.status | 0;
          const size = parseInt(header(r.responseHeaders, 'content-length'), 10) || 0;
          const gone = /\/removed\.(?:png|jpg)/i.test(r.finalUrl || '');
          // Only a definite "not found" counts as missing; 0 / 403 / 5xx mean "couldn't tell".
          const ok = gone || status === 404 || status === 410 ? false : status >= 200 && status < 400 ? true : null;
          done({ ok: ok, status: gone ? 404 : status, size: size });
        })
        .catch(function () { clearTimeout(timer); done({ ok: null, status: 0, size: 0 }); });
    });
    probeCache.set(url, p);
    return p;
  }

  /* ── Wayback Machine lookup ── */

  function jsonGet(url, timeoutMs) {
    if (!gmXhrFn()) {
      // archive.org's availability API sends Access-Control-Allow-Origin: *, so plain fetch works too
      return fetch(url, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
    }
    return request({ url: url, timeout: timeoutMs, headers: { Accept: 'application/json' } }).then(function (r) {
      if (r.status !== 200) throw new Error('http ' + r.status);
      const body = r.responseText != null ? r.responseText : r.response;
      return typeof body === 'string' ? JSON.parse(body) : body;
    });
  }

  /** archive.org availability API (fast). timestamp=19960101 asks for the EARLIEST capture: before any deletion. */
  function availLookup(target) {
    const q = 'https://archive.org/wayback/available?timestamp=19960101&url=' + encodeURIComponent(target);
    return jsonGet(q, 9000).then(function (j) {
      const c = j && j.archived_snapshots && j.archived_snapshots.closest;
      if (!c || c.available === false || String(c.status) !== '200') return [];
      const p = parseWayback(c.url);
      return p ? [{ ts: p.ts, original: p.original }] : [];
    });
  }

  /** CDX index: only HTTP 200 image captures; prefix mode finds every archived preview size. */
  function cdxLookup(target, prefix) {
    const q = 'https://web.archive.org/cdx/search/cdx?url=' + encodeURIComponent(target) + (prefix ? '&matchType=prefix' : '') +
      '&output=json&fl=timestamp,original&filter=statuscode:200&filter=mimetype:image/.*&collapse=urlkey&limit=' + (prefix ? 150 : 3);
    return jsonGet(q, 12000).then(function (rows) {
      if (!Array.isArray(rows) || rows.length < 2) return [];
      return rows.slice(1).map(function (r) { return { ts: r[0], original: /^https?:/i.test(r[1]) ? r[1] : 'https://' + r[1] }; });
    });
  }

  const archiveCache = new Map();   // original → Promise<result>
  const archiveFound = new Map();   // original → result (only hits), for instant reuse
  const archiveQueue = [];
  let archiveActive = 0;
  function pumpArchive() {
    while (archiveActive < 2 && archiveQueue.length) {
      archiveActive++;
      archiveQueue.shift()().then(function () { archiveActive--; pumpArchive(); });
    }
  }

  /**
   * Find an archived copy of a Reddit image.
   * Resolves { raw, page, ts, kind: 'original'|'preview', width } on a hit,
   * { none: true } when the archive has nothing, { error: true } when it couldn't be reached.
   * Returns as soon as an archived ORIGINAL turns up; otherwise waits for the preview search.
   */
  function findArchived(original, knownPreviews, urgent) {
    if (archiveCache.has(original)) return archiveCache.get(original);
    const run = function () {
      return new Promise(function (resolve) {
        const name = original.replace(/^https:\/\/i\.redd\.it\//, '');
        const caps = [];
        let pending = 0, failed = 0, total = 0, settled = false;
        const finish = function (res) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (res.raw) archiveFound.set(original, res);
          resolve(res);
        };
        const fallback = function () { return bestCapture(caps) || (failed === total ? { error: true } : { none: true }); };
        const track = function (promise, isOriginal) {
          pending++; total++;
          promise.then(function (list) {
            list.forEach(function (c) { caps.push(c); });
            if (isOriginal && list.length) finish(bestCapture(list));
          }, function () { failed++; }).then(function () { if (--pending === 0) finish(fallback()); });
        };
        track(availLookup(original), true);
        track(cdxLookup(original.replace(/^https:\/\//, ''), false), true);
        track(cdxLookup('preview.redd.it/' + name, true), false);
        (knownPreviews || []).forEach(function (p) {
          // slugged previews ("title-v0-<id>.jpg") can't be found from the id alone, so search their exact name too
          const m = /^https?:\/\/preview\.redd\.it\/([^?#]+)/i.exec(p || '');
          if (m && m[1] !== name) track(cdxLookup('preview.redd.it/' + m[1], true), false);
        });
        const timer = setTimeout(function () { finish(bestCapture(caps) || { error: true }); }, 15000);
      });
    };
    const p = urgent ? run() : new Promise(function (resolve) {
      archiveQueue.push(function () { const q = run(); q.then(resolve); return q; });
      pumpArchive();
    });
    archiveCache.set(original, p);
    p.then(function (res) { if (res.error) archiveCache.delete(original); }); // let a later attempt retry
    return p;
  }

  function fmtArchiveDate(ts) {
    const d = new Date(Date.UTC(+ts.slice(0, 4), (+ts.slice(4, 6) || 1) - 1, +ts.slice(6, 8) || 1));
    try { return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }); } catch (_) { return ts.slice(0, 4); }
  }

  /** Load an archived image into an <img>; if the page's CSP blocks web.archive.org, retry as a blob. */
  function loadArchivedInto(img, res) {
    return new Promise(function (resolve) {
      const done = function (ok) { img.removeEventListener('load', onLoad); img.removeEventListener('error', onErr); resolve(ok); };
      const onLoad = function () { done(true); };
      const onErr = function () {
        img.removeEventListener('error', onErr);
        request({ url: res.raw, responseType: 'blob', timeout: 60000 }).then(function (r) {
          if (r.status === 200 && r.response) { img.addEventListener('error', function () { done(false); }, { once: true }); img.src = URL.createObjectURL(r.response); }
          else done(false);
        }, function () { done(false); });
      };
      img.addEventListener('load', onLoad);
      img.addEventListener('error', onErr);
      if (img.hasAttribute('srcset')) img.setAttribute('srcset', res.raw);
      img.src = res.raw;
    });
  }

  function isPlaceholder(img) {
    return img.naturalWidth === PLACEHOLDER.w && img.naturalHeight === PLACEHOLDER.h;
  }

  function saveBlob(blob, name) {
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    (document.body || document.documentElement).appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(href); }, 60000);
  }

  /** Download with the best API available: GM_download → GM xhr blob → fetch blob → new tab. */
  async function downloadFile(url, name, quiet) {
    if (typeof GM_download === 'function') {
      const ok = await new Promise(function (resolve) {
        try {
          GM_download({
            url: url, name: name, saveAs: false,
            onload: function () { resolve(true); },
            onerror: function () { resolve(false); },
            ontimeout: function () { resolve(false); },
          });
        } catch (_) { resolve(false); }
      });
      if (ok) return true;
    }
    try {
      const r = await request({ url: url, responseType: 'blob', timeout: 120000, headers: { Accept: 'image/*,*/*;q=0.8' } });
      if (r.status >= 200 && r.status < 300 && r.response) { saveBlob(r.response, name); return true; }
    } catch (_) { /* next */ }
    try {
      const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
      if (res.ok) { saveBlob(await res.blob(), name); return true; }
    } catch (_) { /* next */ }
    if (!quiet) window.open(url, '_blank', 'noopener');
    return false;
  }

  async function copyText(text) {
    try { if (typeof GM_setClipboard === 'function') { GM_setClipboard(text, 'text'); return true; } } catch (_) { /* next */ }
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (_) { /* next */ }
    try { if (G && typeof G.setClipboard === 'function') { await G.setClipboard(text); return true; } } catch (_) { /* next */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.documentElement.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) { return false; }
  }

  function registerMenus(items) {
    const reg = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand
      : (G && typeof G.registerMenuCommand === 'function' ? G.registerMenuCommand.bind(G) : null);
    if (!reg) return false;
    try { items.forEach(function (it) { reg(it[0], it[1]); }); return true; } catch (_) { return false; }
  }

  /* ═══════════════════════════════ Settings ═══════════════════════════════ */

  const DEFAULTS = { redirect: true, links: true, hd: false, copy: true, viewer: true, archive: true, fab: 'auto', fabSide: 'right', fabY: 0.68 };
  let S = Object.assign({}, DEFAULTS);

  async function loadSettings() {
    try {
      let raw = await gmGet('settings', null);
      if (typeof raw === 'string') raw = JSON.parse(raw);
      if (raw && typeof raw === 'object') S = Object.assign({}, DEFAULTS, raw);
    } catch (_) { /* defaults */ }
  }

  function saveSettings() { gmSet('settings', JSON.stringify(S)); }

  /* ═══════════════════════════════ Small DOM helpers ═══════════════════════════════ */

  function h(tag, props) {
    const el = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        const v = props[k];
        if (v == null || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : String(v));
      });
    }
    for (let i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }

  function append(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(typeof kid === 'object' ? kid : document.createTextNode(String(kid)));
  }

  const ICONS = {
    fab: [['path', 'M20 12.5V17a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h4.5'], ['path', 'M4.4 16.4l4.1-4.1a1.7 1.7 0 0 1 2.4 0l5.4 5.4'], ['path', 'M14.6 15.6l1.1-1.1a1.7 1.7 0 0 1 2.4 0l1.7 1.7'], ['path', 'M15 4h5v5'], ['path', 'M20 4l-6 6']],
    image: [['path', 'M7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5z'], ['path', 'M9 10.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z'], ['path', 'M20.3 15.3l-4.2-4.2a1.6 1.6 0 0 0-2.2 0L5 20']],
    download: [['path', 'M12 4v11'], ['path', 'M7.5 10.5L12 15l4.5-4.5'], ['path', 'M5 19.5h14']],
    link: [['path', 'M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.1 1.1'], ['path', 'M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1']],
    copy: [['path', 'M10 8h8.5A1.5 1.5 0 0 1 20 9.5V18a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z'], ['path', 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2']],
    external: [['path', 'M14 4h6v6'], ['path', 'M20 4l-9 9'], ['path', 'M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4']],
    close: [['path', 'M6.5 6.5l11 11'], ['path', 'M17.5 6.5l-11 11']],
    left: [['path', 'M14.5 5.5L8 12l6.5 6.5']],
    right: [['path', 'M9.5 5.5L16 12l-6.5 6.5']],
    zoomIn: [['path', 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z'], ['path', 'M20 20l-4-4'], ['path', 'M11 8v6'], ['path', 'M8 11h6']],
    zoomOut: [['path', 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z'], ['path', 'M20 20l-4-4'], ['path', 'M8 11h6']],
    check: [['path', 'M5 12.5l4.5 4.5L19 7.5']],
    alert: [['path', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'], ['path', 'M12 7.5v5.5'], ['path', 'M12 16.5h.01']],
    sparkle: [['path', 'M12 3.5l1.9 4.6 4.6 1.9-4.6 1.9L12 16.5l-1.9-4.6L5.5 10l4.6-1.9z'], ['path', 'M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z']],
    paste: [['path', 'M9 3.5h6v3H9z'], ['path', 'M15 5h1.5A2.5 2.5 0 0 1 19 7.5v11a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5v-11A2.5 2.5 0 0 1 7.5 5H9']],
    archive: [['path', 'M4.5 4.5h15a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z'], ['path', 'M5.5 9v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9'], ['path', 'M10 13h4']],
    trash: [['path', 'M4.5 7h15'], ['path', 'M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2'], ['path', 'M6.5 7l.8 11.2A2 2 0 0 0 9.3 20h5.4a2 2 0 0 0 2-1.8L17.5 7']],
  };

  function icon(name, size) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    const px = String(size || 20);
    [['viewBox', '0 0 24 24'], ['width', px], ['height', px], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '2'],
      ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true'], ['focusable', 'false']]
      .forEach(function (a) { svg.setAttribute(a[0], a[1]); });
    (ICONS[name] || []).forEach(function (spec) {
      const p = document.createElementNS(NS, spec[0]);
      p.setAttribute('d', spec[1]);
      svg.appendChild(p);
    });
    return svg;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function debounce(fn, wait, maxWait) {
    let t = 0, first = 0;
    return function () {
      const now = Date.now();
      if (!first) first = now;
      clearTimeout(t);
      const run = function () { first = 0; fn(); };
      if (now - first >= maxWait) run(); else t = setTimeout(run, wait);
    };
  }

  function fmtBytes(n) {
    if (!n) return '';
    const u = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i ? n.toFixed(n < 10 ? 1 : 0) : n) + ' ' + u[i];
  }

  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function whenRoot(fn) {
    if (document.documentElement) { fn(); return; }
    const mo = new MutationObserver(function () {
      if (document.documentElement) { mo.disconnect(); fn(); }
    });
    mo.observe(document, { childList: true });
  }

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  function isMediaPage() {
    return REDDIT_HOST_RE.test(location.hostname) && /^\/media\/?$/i.test(location.pathname);
  }

  function isNarrow() { return window.matchMedia('(max-width: 600px)').matches; }

  let lockCount = 0, prevOverflow = '';
  function lockScroll(on) {
    const de = document.documentElement;
    if (!de) return;
    if (on) {
      if (lockCount++ === 0) { prevOverflow = de.style.overflow; de.style.overflow = 'hidden'; }
    } else if (lockCount > 0 && --lockCount === 0) {
      de.style.overflow = prevOverflow;
    }
  }

  /* ═══════════════════════════════ Styles ═══════════════════════════════ */

  const CSS = `
:host{all:initial;--accent:#ff4500;--accent-2:#ff7a3d;--grad:linear-gradient(135deg,#ff8a4c 0%,#ff4500 52%,#e8336d 100%);
--bg:rgba(255,255,255,.88);--bg-solid:#fff;--surface:#f2f3f5;--surface-2:#e4e6ea;--text:#121318;--muted:#626875;--border:rgba(18,19,24,.09);
--shadow:0 28px 70px -18px rgba(18,19,24,.38),0 0 0 1px rgba(18,19,24,.07);
--font:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
:host([data-theme="dark"]){--bg:rgba(25,26,31,.9);--bg-solid:#1d1e24;--surface:#26282f;--surface-2:#363944;--text:#f3f4f6;--muted:#9ba1ad;--border:rgba(255,255,255,.08);
--shadow:0 28px 70px -18px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.07)}
*,*::before,*::after{box-sizing:border-box}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible,[tabindex]:focus-visible,textarea:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
svg{display:block;flex:none}
[hidden]{display:none!important}

/* ── floating button ── */
.fab{position:fixed;z-index:2;width:48px;height:48px;border-radius:16px;display:grid;place-items:center;color:#fff;background:var(--grad);
box-shadow:0 12px 26px -8px rgba(255,69,0,.6),0 2px 6px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.3);touch-action:none;user-select:none;-webkit-user-select:none;
transition:transform .2s cubic-bezier(.3,.9,.3,1.3),box-shadow .2s,opacity .2s;animation:fab-in .35s cubic-bezier(.3,.9,.3,1.3)}
.fab:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 16px 30px -8px rgba(255,69,0,.7),0 2px 6px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.3)}
.fab:active{transform:scale(.94)}
.fab.drag{transition:none;transform:scale(1.08);cursor:grabbing;opacity:.92}
.fab .badge{position:absolute;top:-7px;right:-7px;min-width:21px;height:21px;padding:0 6px;border-radius:11px;background:#fff;color:#d63a00;
font:800 11px/21px var(--font);text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.28)}
.fab.left .badge{right:auto;left:-7px}
.fab.under{opacity:0;transform:scale(.7);pointer-events:none}

/* ── toasts ── */
.toasts{position:fixed;z-index:20;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-direction:column;
align-items:center;gap:8px;pointer-events:none;width:max-content;max-width:calc(100vw - 24px)}
.toast{display:flex;align-items:center;gap:10px;padding:10px 16px 10px 10px;border-radius:15px;background:rgba(22,23,28,.94);color:#fff;
font:500 13.5px/1.35 var(--font);box-shadow:0 16px 40px -10px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.07);
-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:toast-in .32s cubic-bezier(.2,.9,.3,1.2);max-width:min(460px,calc(100vw - 24px));pointer-events:auto}
.toast .ta{flex:none;margin:-2px -6px -2px 4px;padding:6px 11px;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-weight:650;font-size:12.5px;text-decoration:none;white-space:nowrap;transition:background .15s}
.toast .ta:hover{background:rgba(255,255,255,.26)}
.toast.arch .ti{background:linear-gradient(135deg,#f5b544,#d9822b)}
.toast.out{animation:toast-out .2s ease-in forwards}
.toast .ti{width:24px;height:24px;border-radius:8px;display:grid;place-items:center;flex:none;background:var(--grad)}
.toast.err .ti{background:#e5484d}
.toast .tspin{width:13px;height:13px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:spin .7s linear infinite}

/* ── panel ── */
.scrim{position:fixed;z-index:3;inset:0;background:rgba(8,9,12,0);transition:background .25s}
.scrim.on{background:rgba(8,9,12,.08)}
.panel{position:fixed;z-index:4;right:16px;bottom:16px;width:404px;max-height:min(700px,calc(100vh - 32px));display:flex;flex-direction:column;
color:var(--text);font:14px/1.45 var(--font);background:var(--bg);-webkit-backdrop-filter:saturate(1.6) blur(24px);backdrop-filter:saturate(1.6) blur(24px);
border-radius:22px;box-shadow:var(--shadow);overflow:hidden;transform-origin:bottom right;animation:pop-in .3s cubic-bezier(.2,.9,.3,1.12)}
.panel.left{right:auto;left:16px;transform-origin:bottom left}
.panel.out{animation:pop-out .18s ease-in forwards}
.grab{display:none}
.hd{display:flex;align-items:center;gap:12px;padding:16px 14px 12px 16px}
.logo{width:40px;height:40px;border-radius:13px;flex:none;display:grid;place-items:center;color:#fff;background:var(--grad);
box-shadow:0 8px 18px -6px rgba(255,69,0,.6),inset 0 1px 0 rgba(255,255,255,.3)}
.ttl{flex:1;min-width:0;display:flex;flex-direction:column}
.ttl b{font-weight:700;font-size:15.5px;letter-spacing:-.012em}
.ttl span{color:var(--muted);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ib{width:36px;height:36px;border-radius:11px;flex:none;display:grid;place-items:center;color:var(--muted);transition:background .15s,color .15s;text-decoration:none}
.ib:hover{background:var(--surface);color:var(--text)}
.tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);margin:0 16px 14px;padding:4px;background:var(--surface);border-radius:13px}
.tab{position:relative;z-index:1;height:32px;border-radius:9px;font-weight:600;font-size:13px;color:var(--muted);transition:color .2s}
.tab[aria-selected="true"]{color:var(--text)}
.tabs .ind{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px) / 3);border-radius:9px;background:var(--bg-solid);
box-shadow:0 1px 3px rgba(0,0,0,.12),0 0 0 .5px var(--border);transition:transform .3s cubic-bezier(.3,.9,.3,1)}
.body{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:0 16px 16px;scrollbar-width:thin}
.bar{display:flex;gap:8px;margin-bottom:12px}
.btn{flex:1;height:38px;padding:0 14px;border-radius:12px;background:var(--surface);font-weight:600;font-size:13px;display:inline-flex;align-items:center;
justify-content:center;gap:7px;transition:background .15s,transform .1s,opacity .15s;white-space:nowrap;text-decoration:none;color:var(--text)}
.btn:hover{background:var(--surface-2)}
.btn:active{transform:scale(.98)}
.btn.pri{background:var(--grad);color:#fff;box-shadow:0 8px 18px -8px rgba(255,69,0,.7)}
.btn.pri:hover{filter:brightness(1.06)}
.btn:disabled{opacity:.45;pointer-events:none}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tile{position:relative;aspect-ratio:1/1;border-radius:13px;overflow:hidden;background:var(--surface);cursor:zoom-in;isolation:isolate;outline-offset:2px}
.tile::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px var(--border);pointer-events:none}
.tile img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.tile img.ld{opacity:1}
.tile:hover img{transform:scale(1.06)}
.tag{position:absolute;left:6px;top:6px;padding:2px 6px;border-radius:6px;font:800 9.5px/14px var(--font);letter-spacing:.05em;color:#fff;
background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.tag.arch{background:rgba(201,118,22,.9)}
.acts{position:absolute;right:6px;bottom:6px;display:flex;gap:5px;opacity:0;transform:translateY(5px);transition:opacity .18s,transform .18s}
.tile:hover .acts,.tile:focus-within .acts{opacity:1;transform:none}
.acts button{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;color:#fff;background:rgba(10,10,14,.58);
-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .15s}
.acts button:hover{background:rgba(10,10,14,.8)}
@media (hover:none){.acts{opacity:1;transform:none}}
.empty{text-align:center;padding:26px 10px 18px;color:var(--muted);font-size:13px}
.empty .eic{width:58px;height:58px;margin:0 auto 14px;border-radius:19px;display:grid;place-items:center;background:var(--surface);color:var(--accent)}
.empty b{display:block;color:var(--text);font-size:15px;margin-bottom:4px}
.empty p{margin:0 auto;max-width:280px}
.lbl{display:block;font-weight:600;font-size:13px;margin:2px 0 8px}
.hint{color:var(--muted);font-size:12px;margin:0 0 10px}
textarea{display:block;width:100%;min-height:96px;resize:vertical;border-radius:13px;border:1px solid var(--border);background:var(--surface);color:var(--text);
font:12.5px/1.5 var(--mono);padding:10px 12px;outline:none;transition:border-color .15s,box-shadow .15s}
textarea::placeholder{color:var(--muted);opacity:.8}
textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,69,0,.18)}
.row{display:flex;gap:8px;margin:10px 0 14px}
.res{display:flex;flex-direction:column;gap:8px}
.ri{display:flex;align-items:center;gap:10px;padding:8px 6px 8px 10px;border-radius:13px;background:var(--surface);animation:fade .25s}
.ri .st{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;flex:none;color:#fff;background:var(--grad)}
.ri.same .st{background:#30a46c}
.ri.bad .st{background:#e5484d}
.ri .u{flex:1;min-width:0}
.ri .u code{display:block;font:12px/1.45 var(--mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ri .u small{display:block;color:var(--muted);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ri .ib{width:34px;height:34px}
.set{display:flex;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid var(--border);cursor:pointer}
.set.static{cursor:default}
.set .tx{flex:1;min-width:0}
.set .tx b{display:block;font-weight:600;font-size:13.5px}
.set .tx span{display:block;color:var(--muted);font-size:12px;margin-top:2px;line-height:1.4}
.sw{position:relative;width:44px;height:26px;flex:none}
.sw input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer;z-index:1}
.sw i{position:absolute;inset:0;border-radius:13px;background:var(--surface-2);transition:background .2s}
.sw i::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);
transition:transform .25s cubic-bezier(.3,.9,.3,1.25)}
.sw input:checked+i{background:var(--grad)}
.sw input:checked+i::after{transform:translateX(18px)}
.sw input:focus-visible+i{outline:2px solid var(--accent-2);outline-offset:2px}
.seg{display:flex;padding:3px;background:var(--surface);border-radius:11px;gap:2px;flex:none}
.seg button{height:28px;padding:0 10px;border-radius:8px;font-size:12px;font-weight:600;color:var(--muted);transition:background .15s,color .15s}
.seg button[aria-pressed="true"]{background:var(--bg-solid);color:var(--text);box-shadow:0 1px 3px rgba(0,0,0,.14)}
.foot{margin-top:14px;padding:12px 14px;border-radius:13px;background:var(--surface);color:var(--muted);font-size:12px;line-height:1.55}
.foot b{color:var(--text)}
.foot kbd{font:650 11px var(--font);padding:1px 5px;border-radius:5px;background:var(--bg-solid);border:1px solid var(--border);color:var(--text)}
@media (max-width:600px){
  .scrim.on{background:rgba(8,9,12,.42)}
  .panel,.panel.left{left:0;right:0;bottom:0;width:auto;max-height:88vh;border-radius:24px 24px 0 0;padding-bottom:env(safe-area-inset-bottom);
    transform-origin:bottom center;animation:sheet-in .36s cubic-bezier(.2,.9,.25,1)}
  .panel.out{animation:sheet-out .22s ease-in forwards}
  .panel.dragging{transition:none;animation:none}
  .grab{display:block;width:40px;height:5px;border-radius:3px;background:var(--surface-2);margin:8px auto -6px;flex:none}
  .hd{touch-action:none}
}

/* ── viewer ── */
.vw{position:fixed;z-index:10;inset:0;background:#0a0b0e;color:#fff;font:14px/1.4 var(--font);animation:fade .2s ease-out;touch-action:manipulation;outline:none}
.vw.out{animation:fade-out .16s ease-in forwards}
.vw-stage{position:absolute;inset:0;overflow:auto;display:flex;overscroll-behavior:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.vw-stage::-webkit-scrollbar{display:none}
.vw:not(.actual) .vw-stage{touch-action:pinch-zoom}
.vw-img{margin:auto;display:block;max-width:100%;max-height:100%;object-fit:contain;cursor:zoom-in;opacity:0;transition:opacity .3s;user-select:none;-webkit-user-select:none}
.vw-img.ld{opacity:1}
.vw-img.alpha{background:repeating-conic-gradient(#1a1c21 0 25%,#24272d 0 50%) 0 0/22px 22px}
.vw.actual .vw-img{max-width:none;max-height:none;cursor:zoom-out}
.vw.actual.panning .vw-img{cursor:grabbing}
.vw.nozoom .vw-img{cursor:default}
.vw-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:12px;
padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 40px max(16px,env(safe-area-inset-left));
background:linear-gradient(rgba(0,0,0,.68),rgba(0,0,0,.3) 55%,transparent);pointer-events:none;transition:opacity .25s,transform .25s}
.vw-top>*{pointer-events:auto}
.vw-meta{flex:1;min-width:0}
.vw-meta b{display:block;font-weight:650;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vw-meta span{display:block;font-size:12px;color:rgba(255,255,255,.72);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vw-chip{display:inline-flex;align-items:center;gap:5px;margin-top:5px;padding:3px 9px 3px 6px;border-radius:8px;max-width:100%;
background:rgba(245,170,60,.18);color:#ffd08a;font:650 11.5px/1.3 var(--font);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .15s}
.vw-chip:hover{background:rgba(245,170,60,.3)}
.vw-acts{display:flex;gap:6px;flex:none}
.vb{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.11);
-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background .15s,transform .1s;text-decoration:none}
.vb:hover{background:rgba(255,255,255,.22)}
.vb:active{transform:scale(.93)}
.vb.pri{background:var(--grad);box-shadow:0 8px 18px -8px rgba(255,69,0,.8)}
.vw-nav{position:absolute;top:50%;width:48px;height:48px;margin-top:-24px;border-radius:50%;display:grid;place-items:center;color:#fff;
background:rgba(22,23,28,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:opacity .25s,background .15s}
.vw-nav:hover{background:rgba(255,255,255,.2)}
.vw-nav.prev{left:max(14px,env(safe-area-inset-left))}
.vw-nav.next{right:max(14px,env(safe-area-inset-right))}
.vw-nav:disabled{opacity:0;pointer-events:none}
.vw-count{position:absolute;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 13px;border-radius:20px;
background:rgba(22,23,28,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);font:650 12.5px var(--font);font-variant-numeric:tabular-nums;
transition:opacity .25s;pointer-events:none}
.vw.bare .vw-top,.vw.bare .vw-nav,.vw.bare .vw-count{opacity:0;pointer-events:none}
.vw.bare .vw-top{transform:translateY(-10px)}
.vw.bare .vw-top>*{pointer-events:none}
.vw-spin{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;border:3px solid rgba(255,255,255,.14);
border-top-color:#ff6a2b;animation:spin .8s linear infinite;pointer-events:none}
.vw-err{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(88vw,370px);text-align:center;padding:26px 22px 22px;border-radius:22px;
background:rgba(30,31,37,.92);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.07);animation:pop-in .28s}
.vw-err .eic{width:52px;height:52px;margin:0 auto;border-radius:17px;display:grid;place-items:center;background:rgba(229,72,77,.16);color:#ff6369}
.vw-err b{display:block;font-size:16px;margin:12px 0 6px}
.vw-err p{margin:0 0 16px;color:rgba(255,255,255,.72);font-size:13px;line-height:1.5}
.vw-err .btn{display:inline-flex;width:auto;background:rgba(255,255,255,.12);color:#fff}
.vw-err .btn:hover{background:rgba(255,255,255,.2)}
@media (max-width:600px){
  .vb{width:38px;height:38px;border-radius:11px}
  .vw-acts{gap:5px}
  .vw-top{gap:8px}
  .vw-nav{width:40px;height:40px;margin-top:-20px;background:rgba(22,23,28,.4)}
  .vb.opt{display:none}
}

@keyframes fade{from{opacity:0}}
@keyframes fade-out{to{opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fab-in{from{opacity:0;transform:scale(.6)}}
@keyframes pop-in{from{opacity:0;transform:translateY(12px) scale(.96)}}
@keyframes pop-out{to{opacity:0;transform:translateY(8px) scale(.97)}}
@keyframes sheet-in{from{transform:translateY(100%)}}
@keyframes sheet-out{to{transform:translateY(100%)}}
@keyframes toast-in{from{opacity:0;transform:translateY(12px) scale(.95)}}
@keyframes toast-out{to{opacity:0;transform:translateY(6px) scale(.97)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;

  /* ═══════════════════════════════ UI root (shadow DOM) ═══════════════════════════════ */

  let ui = null;
  function getUI() {
    if (ui && ui.host.isConnected) return ui;
    if (!ui) {
      const host = document.createElement('rpo-ui');
      ['position:fixed', 'top:0', 'left:0', 'width:0', 'height:0', 'overflow:visible', 'z-index:2147483647', 'display:block', 'contain:none']
        .forEach(function (d) { const i = d.indexOf(':'); host.style.setProperty(d.slice(0, i), d.slice(i + 1), 'important'); });
      const root = host.attachShadow({ mode: 'open' });
      let adopted = false;
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(CSS);
        root.adoptedStyleSheets = [sheet];
        adopted = root.adoptedStyleSheets.length === 1;
      } catch (_) { adopted = false; }
      if (!adopted) root.appendChild(h('style', { text: CSS }));
      ui = { host: host, root: root };
    }
    if (document.documentElement) document.documentElement.appendChild(ui.host);
    else whenRoot(function () { document.documentElement.appendChild(ui.host); });
    applyTheme();
    return ui;
  }

  function isDark() {
    const de = document.documentElement;
    const body = document.body;
    if (de && de.classList.contains('theme-dark')) return true;
    if (de && de.classList.contains('theme-light')) return false;
    if (body && /\bres-nightmode\b/.test(body.className)) return true;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme() { if (ui) ui.host.setAttribute('data-theme', isDark() ? 'dark' : 'light'); }

  function iconBtn(name, label, onclick, cls) {
    return h('button', { class: cls || 'ib', type: 'button', title: label, 'aria-label': label, onclick: onclick }, icon(name, 18));
  }

  /* ── toasts ── */
  function toast(msg, opts) {
    opts = opts || {};
    const root = getUI().root;
    let wrap = root.querySelector('.toasts');
    if (!wrap) { wrap = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' }); root.appendChild(wrap); }
    const type = opts.type || 'ok';
    const ic = type === 'busy' ? h('span', { class: 'tspin' }) : icon(type === 'err' ? 'alert' : type === 'info' ? 'sparkle' : type === 'arch' ? 'archive' : 'check', 15);
    const text = h('span', null, msg);
    const action = opts.action ? h('a', { class: 'ta', href: opts.action.href, target: '_blank', rel: 'noopener noreferrer' }, opts.action.label) : null;
    const el = h('div', { class: 'toast ' + type }, h('span', { class: 'ti' }, ic), text, action);
    wrap.appendChild(el);
    while (wrap.children.length > 3) wrap.firstElementChild.remove();
    let timer = 0;
    const api = {
      el: el,
      update: function (m) { text.textContent = m; },
      close: function () {
        clearTimeout(timer);
        if (!el.isConnected) return;
        el.classList.add('out');
        setTimeout(function () { el.remove(); }, 220);
      },
    };
    const ms = opts.ms != null ? opts.ms : (type === 'busy' ? 0 : opts.action ? 9000 : type === 'err' ? 5200 : 2400);
    if (ms) timer = setTimeout(api.close, ms);
    return api;
  }

  /* ── shared actions ── */
  async function copyLink(url) {
    const ok = await copyText(url);
    toast(ok ? 'Original link copied' : 'Couldn’t access the clipboard', { type: ok ? 'ok' : 'err' });
  }

  async function copyLinks(list) {
    const ok = await copyText(list.map(bestUrl).join('\n'));
    toast(ok ? 'Copied ' + plural(list.length, 'link') : 'Couldn’t access the clipboard', { type: ok ? 'ok' : 'err' });
  }

  function bestUrl(item) { return item.archived ? item.archived.raw : item.url; }

  async function downloadOne(item) {
    const t = toast('Downloading ' + item.name + '…', { type: 'busy' });
    const ok = await downloadFile(bestUrl(item), item.name, false);
    t.close();
    toast(ok ? 'Saved ' + item.name : 'Opened in a new tab — save it from there', { type: ok ? 'ok' : 'info' });
  }

  let bulkBusy = false;
  async function downloadAll(list) {
    if (bulkBusy || !list.length) return;
    bulkBusy = true;
    const t = toast('Downloading 1 of ' + list.length + '…', { type: 'busy' });
    let ok = 0;
    for (let i = 0; i < list.length; i++) {
      t.update('Downloading ' + (i + 1) + ' of ' + list.length + '…');
      if (await downloadFile(bestUrl(list[i]), list[i].name, true)) ok++;
      await sleep(250);
    }
    t.close();
    bulkBusy = false;
    toast(ok === list.length ? 'Downloaded ' + plural(ok, 'image') : 'Downloaded ' + ok + ' of ' + list.length + ' images', { type: ok === list.length ? 'ok' : 'err' });
  }

  function itemFor(url) { return { url: url, name: fileName(url), ext: extLabel(url), thumb: null, archived: archiveFound.get(url) || null, previews: [] }; }

  /* ═══════════════════════════════ Viewer / lightbox ═══════════════════════════════ */

  let V = null;

  function openViewer(list, index, opts) {
    opts = opts || {};
    closeViewer(true);
    const root = getUI().root;
    const st = { list: list, i: index, actual: false, token: 0, standalone: !!opts.standalone, swallow: false };

    const img = h('img', { class: 'vw-img', alt: '', decoding: 'async' });
    const stage = h('div', { class: 'vw-stage' }, img);
    const spin = h('div', { class: 'vw-spin' });
    const nameEl = h('b');
    const infoEl = h('span');
    const chip = h('a', { class: 'vw-chip', target: '_blank', rel: 'noopener noreferrer', hidden: true, title: 'Open this capture on the Wayback Machine' });
    const zoomBtn = h('button', { class: 'vb', type: 'button', title: 'Actual size (Z)', 'aria-label': 'Toggle actual size', onclick: function () { setActual(!st.actual); } }, icon('zoomIn', 20));
    const copyBtn = h('button', { class: 'vb', type: 'button', title: 'Copy original link (C)', 'aria-label': 'Copy original link', onclick: function () { copyCur(); } }, icon('link', 20));
    const dlBtn = h('button', { class: 'vb pri', type: 'button', title: 'Download original (D)', 'aria-label': 'Download original', onclick: function () { downloadOne(cur()); } }, icon('download', 20));
    const openA = st.standalone ? null : h('a', { class: 'vb opt', href: '#', target: '_blank', rel: 'noopener noreferrer', title: 'Open original in a new tab', 'aria-label': 'Open original in a new tab' }, icon('external', 20));
    const closeBtn = h('button', { class: 'vb', type: 'button', title: st.standalone ? 'Close viewer and show Reddit’s page (Esc)' : 'Close (Esc)', 'aria-label': 'Close viewer', onclick: function () { closeViewer(); } }, icon('close', 20));
    const prev = h('button', { class: 'vw-nav prev', type: 'button', title: 'Previous (←)', 'aria-label': 'Previous image', onclick: function () { go(-1); } }, icon('left', 22));
    const next = h('button', { class: 'vw-nav next', type: 'button', title: 'Next (→)', 'aria-label': 'Next image', onclick: function () { go(1); } }, icon('right', 22));
    const count = h('div', { class: 'vw-count' });
    const err = h('div', { class: 'vw-err', hidden: true });

    const wrap = h('div', { class: 'vw', role: 'dialog', tabindex: '-1', 'aria-modal': 'true', 'aria-label': 'Original image viewer' },
      stage, spin,
      h('div', { class: 'vw-top' }, h('div', { class: 'vw-meta' }, nameEl, infoEl, chip), h('div', { class: 'vw-acts' }, zoomBtn, copyBtn, openA, dlBtn, closeBtn)),
      prev, next, count, err);

    function cur() { return st.list[st.i]; }

    function copyCur() {
      const it = cur();
      if (!it.archived) { copyLink(it.url); return; }
      copyText(it.archived.raw).then(function (ok) {
        toast(ok ? 'Archived copy’s link copied' : 'Couldn’t access the clipboard', { type: ok ? 'arch' : 'err' });
      });
    }

    function updateInfo() {
      const it = cur();
      const parts = [];
      if (img.naturalWidth && img.classList.contains('ld')) parts.push(img.naturalWidth + ' × ' + img.naturalHeight);
      parts.push(it.ext);
      if (it.size) parts.push(fmtBytes(it.size));
      if (!img.classList.contains('ld')) parts.push('loading…');
      infoEl.textContent = parts.join(' · ');
    }

    function zoomable() {
      return img.naturalWidth > stage.clientWidth + 1 || img.naturalHeight > stage.clientHeight + 1;
    }

    function setActual(on, cx, cy) {
      if (on && !zoomable()) return;
      const r = img.getBoundingClientRect();
      const px = cx == null ? r.left + r.width / 2 : cx;
      const py = cy == null ? r.top + r.height / 2 : cy;
      const fx = r.width ? (px - r.left) / r.width : 0.5;
      const fy = r.height ? (py - r.top) / r.height : 0.5;
      st.actual = on;
      wrap.classList.toggle('actual', on);
      zoomBtn.replaceChildren(icon(on ? 'zoomOut' : 'zoomIn', 20));
      zoomBtn.title = on ? 'Fit to screen (Z)' : 'Actual size (Z)';
      if (on) {
        stage.scrollLeft = fx * img.naturalWidth - px;
        stage.scrollTop = fy * img.naturalHeight - py;
      }
    }

    function showErr(title, msg, action) {
      err.replaceChildren(
        h('div', { class: 'eic' }, icon('alert', 26)),
        h('b', null, title),
        h('p', null, msg),
        action
          ? h('a', { class: 'btn', href: action.href, target: '_blank', rel: 'noopener noreferrer' }, icon(action.icon || 'external', 16), action.label)
          : st.standalone
            ? h('button', { class: 'btn', type: 'button', onclick: function () { closeViewer(); } }, 'Show Reddit’s page')
            : h('a', { class: 'btn', href: cur().url, target: '_blank', rel: 'noopener noreferrer' }, icon('external', 16), 'Try opening it'));
      err.hidden = false;
    }

    function show(i) {
      st.i = Math.max(0, Math.min(st.list.length - 1, i));
      const it = cur();
      const token = ++st.token;
      let rescuing = false;
      st.actual = false;
      wrap.classList.remove('actual', 'nozoom');
      zoomBtn.replaceChildren(icon('zoomIn', 20));
      img.classList.remove('ld', 'alpha');
      spin.hidden = false;
      err.hidden = true;
      nameEl.textContent = it.name;
      if (openA) openA.href = bestUrl(it);
      if (it.archived) {
        chip.replaceChildren(icon('archive', 13), 'Wayback Machine · ' + fmtArchiveDate(it.archived.ts) + (it.archived.kind === 'preview' ? ' · preview size' : ''));
        chip.href = it.archived.page;
        chip.hidden = false;
      } else chip.hidden = true;
      updateInfo();

      // The original is gone (404) or won't load: find an archived copy and go there.
      const rescue = function (status) {
        if (rescuing || token !== st.token) return;
        rescuing = true;
        const search = { href: waybackSearch(it.url), label: 'Search the Wayback Machine', icon: 'archive' };
        if (!S.archive) {
          spin.hidden = true;
          showErr('Image not available', (status ? 'Reddit answers HTTP ' + status + ' for this file — it was most likely deleted.' : 'This image won’t load.') + ' Turn on “Rescue deleted images” to look for archived copies automatically.', search);
          return;
        }
        spin.hidden = false;
        img.classList.remove('ld');
        infoEl.textContent = 'Deleted from Reddit · looking for an archived copy…';
        findArchived(it.url, it.previews, true).then(function (res) {
          if (token !== st.token) return;
          if (res.raw) {
            it.archived = res;
            if (st.standalone) {
              toast('Opening the archived copy from ' + fmtArchiveDate(res.ts) + '…', { type: 'busy' });
              location.replace(res.raw);
              return;
            }
            show(st.i);
            return;
          }
          spin.hidden = true;
          if (res.error) showErr('Image deleted', 'The Wayback Machine didn’t answer, so no archived copy could be checked. Try again in a moment.', search);
          else showErr('Image deleted and not archived', 'Reddit no longer has this file and the Wayback Machine has no copy of it.', search);
        });
      };

      img.onload = function () {
        if (token !== st.token) return;
        if (!it.archived && isPlaceholder(img)) {
          // Reddit's grey "deleted" graphic: confirm with the status code when we can, then rescue
          probe(it.url).then(function (p) { if (p.ok !== true) rescue(p.status); else reveal(); });
          return;
        }
        reveal();
      };
      img.onerror = function () {
        if (token !== st.token) return;
        if (!it.archived) { rescue(0); return; }
        if (!it.archivedBlob) {
          // a page CSP may block web.archive.org images: fetch the bytes and show them as a blob instead
          request({ url: it.archived.raw, responseType: 'blob', timeout: 60000 }).then(function (r) {
            if (token !== st.token) return;
            if (r.status === 200 && r.response) { it.archivedBlob = URL.createObjectURL(r.response); img.src = it.archivedBlob; }
            else failArchived();
          }, function () { if (token === st.token) failArchived(); });
          return;
        }
        failArchived();
      };
      const failArchived = function () {
        spin.hidden = true;
        showErr('Couldn’t load the archived copy', 'The Wayback Machine has this image, but it didn’t load here. Open it there instead.', { href: it.archived.page, label: 'Open on the Wayback Machine', icon: 'archive' });
      };
      const reveal = function () {
        spin.hidden = true;
        img.classList.add('ld');
        if (/PNG|GIF|WEBP/.test(it.ext)) img.classList.add('alpha');
        wrap.classList.toggle('nozoom', !zoomable());
        updateInfo();
        if (st.standalone) document.title = it.name + ' (' + img.naturalWidth + '×' + img.naturalHeight + ')';
      };
      img.src = it.archivedBlob || bestUrl(it);
      if (!it.archived) {
        probe(it.url).then(function (p) {
          if (token !== st.token) return;
          if (p.size && p.ok !== false) it.size = p.size; // a 404's size is the placeholder's
          if (!rescuing) updateInfo();
          if (p.ok === false) rescue(p.status);
        });
      }
      const many = st.list.length > 1;
      prev.hidden = next.hidden = count.hidden = !many;
      prev.disabled = st.i === 0;
      next.disabled = st.i === st.list.length - 1;
      count.textContent = (st.i + 1) + ' / ' + st.list.length;
      const n = st.list[st.i + 1];
      if (n) { const pre = new Image(); pre.decoding = 'async'; pre.src = bestUrl(n); }
    }

    function go(d) {
      const ni = st.i + d;
      if (ni < 0 || ni >= st.list.length) return;
      show(ni);
    }

    // pointer handling: swipe (touch), drag-to-pan (mouse, actual size), tap/click
    let down = null;
    stage.addEventListener('pointerdown', function (e) {
      down = { x: e.clientX, y: e.clientY, sl: stage.scrollLeft, st: stage.scrollTop, type: e.pointerType, moved: false };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved && Math.hypot(dx, dy) > 5) down.moved = true;
      if (down.type === 'mouse' && st.actual && down.moved && (e.buttons & 1)) {
        wrap.classList.add('panning');
        stage.scrollLeft = down.sl - dx;
        stage.scrollTop = down.st - dy;
      }
    });
    const endPointer = function (e) {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      wrap.classList.remove('panning');
      if (down.moved) st.swallow = true;
      if (!st.actual && down.type !== 'mouse' && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
      st.lastType = down.type;
      down = null;
    };
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', function () { down = null; wrap.classList.remove('panning'); });
    stage.addEventListener('click', function (e) {
      if (st.swallow) { st.swallow = false; return; }
      if (e.target === img) { setActual(!st.actual, e.clientX, e.clientY); return; }
      if (!st.standalone && st.lastType === 'mouse') closeViewer();
      else wrap.classList.toggle('bare');
    });
    stage.addEventListener('dragstart', function (e) { if (st.actual) e.preventDefault(); });

    const onResize = function () { if (img.classList.contains('ld')) wrap.classList.toggle('nozoom', !zoomable()); };
    window.addEventListener('resize', onResize);

    root.appendChild(wrap);
    lockScroll(true);
    V = {
      el: wrap, st: st, standalone: st.standalone,
      key: function (e) {
        const k = e.key;
        if (k === 'Escape') closeViewer();
        else if (k === 'ArrowRight') go(1);
        else if (k === 'ArrowLeft') go(-1);
        else if (k === 'd' || k === 'D') downloadOne(cur());
        else if (k === 'c' || k === 'C') copyCur();
        else if (k === 'z' || k === 'Z') setActual(!st.actual);
        else if (k === '+' || k === '=') setActual(true);
        else if (k === '-') setActual(false);
        else return false;
        return true;
      },
      cleanup: function () { window.removeEventListener('resize', onResize); st.token++; },
    };
    show(index);
    wrap.focus({ preventScroll: true });
    return V;
  }

  function closeViewer(instant) {
    if (!V) return;
    const v = V;
    V = null;
    v.cleanup();
    lockScroll(false);
    if (instant) v.el.remove();
    else { v.el.classList.add('out'); setTimeout(function () { v.el.remove(); }, 170); }
  }

  /* ═══════════════════════════════ Page scanning ═══════════════════════════════ */

  const state = { items: [] };
  const SCAN_SEL = 'img,source[srcset],a[href*="redd.it/"],a[href*="/media?"],[content-href*="redd.it/"],[data-url*="redd.it/"]';

  function collectImages() {
    const found = new Map();
    const add = function (raw, thumb, w) {
      if (!raw || !MAYBE_RE.test(raw)) return;
      const url = toOriginal(raw);
      if (!url || !isContentImage(url)) return;
      let it = found.get(url);
      if (!it) { it = itemFor(url); it.score = -1; found.set(url, it); }
      const pm = /^(?:https?:)?\/\/preview\.redd\.it\/[^?#]+/i.exec(raw);
      if (pm) {
        const pv = pm[0].replace(/^\/\//, 'https://');
        if (it.previews.indexOf(pv) === -1 && it.previews.length < 3) it.previews.push(pv);
      }
      if (thumb) {
        const abs = thumb.startsWith('//') ? 'https:' + thumb : thumb;
        const sc = thumbScore(abs, w);
        if (sc > it.score) { it.thumb = abs; it.score = sc; }
      }
    };
    const visit = function (el) {
      const tag = el.localName;
      if (tag === 'img' || tag === 'source') {
        ['src', 'data-src', 'data-lazy-src', 'data-rpo-src'].forEach(function (a) {
          const v = el.getAttribute(a);
          if (v) add(v, v, widthOf(v));
        });
        const ro = el.getAttribute('data-rpo-orig');
        if (ro) add(ro, null, 0);
        ['srcset', 'data-srcset', 'data-lazy-srcset', 'data-rpo-srcset'].forEach(function (a) {
          const v = el.getAttribute(a);
          if (v && MAYBE_RE.test(v)) parseSrcset(v).forEach(function (c) { add(c.url, c.url, widthOf(c.url, c.w)); });
        });
      } else if (tag === 'a') {
        const v = el.getAttribute('href');
        add(v, /preview\.redd\.it\//i.test(v || '') ? v : null, widthOf(v));
      }
      const ch = el.getAttribute('content-href');
      if (ch) add(ch, null, 0);
      const du = el.getAttribute('data-url');
      if (du) add(du, null, 0);
    };
    const walk = function (root) {
      root.querySelectorAll(SCAN_SEL).forEach(visit);
      root.querySelectorAll('*').forEach(function (el) {
        if (el.shadowRoot && (!ui || el !== ui.host)) walk(el.shadowRoot);
      });
    };
    if (document.documentElement) walk(document);
    return Array.from(found.values());
  }

  function runScan() {
    if (!P.el && (S.fab === 'hidden' || isMediaPage())) { updateFab(); return; }
    const items = collectImages();
    const old = state.items;
    const changed = items.length !== old.length || items.some(function (it, i) { return it.url !== old[i].url || it.thumb !== old[i].thumb; });
    state.items = items;
    updateFab();
    if (changed && P.el) { updateCount(); if (P.tab === 'images') renderTab(); }
  }
  const scheduleScan = debounce(runScan, 600, 2500);

  /* ═══════════════════════════════ Floating button ═══════════════════════════════ */

  let fab = null, fabBadge = null, suppressFabClick = false;

  function positionFab() {
    if (!fab) return;
    const y = Math.max(8, Math.min(window.innerHeight - 56, S.fabY * window.innerHeight - 24));
    fab.style.top = y + 'px';
    fab.style.left = S.fabSide === 'left' ? '14px' : 'auto';
    fab.style.right = S.fabSide === 'left' ? 'auto' : '14px';
    fab.classList.toggle('left', S.fabSide === 'left');
  }

  function createFab() {
    fabBadge = h('span', { class: 'badge', hidden: true });
    fab = h('button', { class: 'fab', type: 'button', title: 'Original images (drag to move)', 'aria-label': 'Open Original Images panel' }, icon('fab', 24), fabBadge);
    let drag = null;
    fab.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      drag = { x: e.clientX, y: e.clientY, moved: false };
      try { fab.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    });
    fab.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) { drag.moved = true; fab.classList.add('drag'); }
      if (drag.moved) {
        fab.style.left = Math.max(4, Math.min(window.innerWidth - 52, e.clientX - 24)) + 'px';
        fab.style.right = 'auto';
        fab.style.top = Math.max(4, Math.min(window.innerHeight - 52, e.clientY - 24)) + 'px';
      }
    });
    const end = function (e) {
      if (!drag) return;
      if (drag.moved) {
        suppressFabClick = true;
        setTimeout(function () { suppressFabClick = false; }, 350);
        S.fabSide = e.clientX < window.innerWidth / 2 ? 'left' : 'right';
        S.fabY = Math.max(0.06, Math.min(0.94, e.clientY / window.innerHeight));
        saveSettings();
        fab.classList.remove('drag');
        positionFab();
      }
      drag = null;
    };
    fab.addEventListener('pointerup', end);
    fab.addEventListener('pointercancel', end);
    fab.addEventListener('click', function () {
      if (suppressFabClick) return;
      if (P.el) closePanel(); else openPanel();
    });
    getUI().root.appendChild(fab);
    positionFab();
  }

  function updateFab() {
    const n = state.items.length;
    const show = !isMediaPage() && (S.fab === 'always' || (S.fab === 'auto' && n > 0));
    if (!show) { if (fab) { fab.remove(); fab = null; } return; }
    if (!fab || !fab.isConnected) createFab();
    fab.classList.toggle('under', !!P.el);
    fabBadge.textContent = n > 99 ? '99+' : String(n);
    fabBadge.hidden = !n;
    fab.setAttribute('aria-label', 'Open Original Images panel — ' + plural(n, 'image') + ' found');
  }

  /* ═══════════════════════════════ Panel ═══════════════════════════════ */

  const TABS = [['images', 'Images'], ['fix', 'Fix a link'], ['settings', 'Settings']];
  const P = { el: null, scrim: null, body: null, tab: 'images', tiles: new Map(), countEl: null, tabBtns: [], ind: null, locked: false, fixText: '' };

  function openPanel(tab) {
    if (tab) P.tab = tab;
    if (P.el) { renderTab(); return; }
    const root = getUI().root;
    applyTheme();
    state.items = collectImages();
    updateFab();

    const scrim = h('div', { class: 'scrim', onclick: function () { closePanel(); } });
    const countEl = h('span');
    const ind = h('span', { class: 'ind' });
    const tabBtns = TABS.map(function (t) {
      return h('button', { class: 'tab', type: 'button', role: 'tab', 'data-tab': t[0], onclick: function () { P.tab = t[0]; renderTab(); } }, t[1]);
    });
    const hd = h('div', { class: 'hd' },
      h('div', { class: 'logo' }, icon('fab', 22)),
      h('div', { class: 'ttl' }, h('b', null, 'Original Images'), countEl),
      iconBtn('close', 'Close', function () { closePanel(); }));
    const body = h('div', { class: 'body' });
    const panel = h('div', { class: 'panel' + (S.fabSide === 'left' ? ' left' : ''), role: 'dialog', 'aria-label': 'Original Images' },
      h('div', { class: 'grab' }), hd, h('div', { class: 'tabs', role: 'tablist' }, ind, tabBtns), body);
    root.appendChild(scrim);
    root.appendChild(panel);
    Object.assign(P, { el: panel, scrim: scrim, body: body, countEl: countEl, tabBtns: tabBtns, ind: ind });
    P.tiles.clear();
    if (isNarrow()) { lockScroll(true); P.locked = true; }
    enableSheetDrag(panel, hd);
    updateCount();
    renderTab();
    updateFab();
    requestAnimationFrame(function () { scrim.classList.add('on'); });
  }

  function closePanel() {
    if (!P.el) return;
    const el = P.el, scrim = P.scrim;
    P.el = null;
    P.tiles.clear();
    updateFab();
    if (P.locked) { lockScroll(false); P.locked = false; }
    el.classList.add('out');
    scrim.classList.remove('on');
    setTimeout(function () { el.remove(); scrim.remove(); }, 230);
  }

  function enableSheetDrag(panel, handle) {
    let d = null;
    const start = function (e) {
      if (!isNarrow() || e.pointerType === 'mouse' || e.target.closest('button')) return;
      d = { y: e.clientY, dy: 0 };
      panel.classList.add('dragging');
    };
    const move = function (e) {
      if (!d) return;
      d.dy = Math.max(0, e.clientY - d.y);
      panel.style.transform = 'translateY(' + d.dy + 'px)';
    };
    const end = function () {
      if (!d) return;
      panel.classList.remove('dragging');
      const far = d.dy > 90;
      d = null;
      if (far) { panel.style.transform = ''; closePanel(); } else { panel.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1)'; panel.style.transform = ''; setTimeout(function () { panel.style.transition = ''; }, 260); }
    };
    [handle, panel.querySelector('.grab')].forEach(function (el) {
      el.addEventListener('pointerdown', start);
    });
    panel.addEventListener('pointermove', move);
    panel.addEventListener('pointerup', end);
    panel.addEventListener('pointercancel', end);
  }

  function updateCount() {
    if (!P.countEl) return;
    const n = state.items.length;
    P.countEl.textContent = n ? plural(n, 'image') + ' on this page' : 'No Reddit images on this page yet';
  }

  function renderTab() {
    if (!P.el) return;
    const idx = TABS.findIndex(function (t) { return t[0] === P.tab; });
    P.tabBtns.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === idx)); });
    P.ind.style.transform = 'translateX(' + (idx * 100) + '%)';
    if (P.tab === 'images') renderImages();
    else if (P.body.getAttribute('data-tab') !== P.tab) {
      P.tiles.clear();
      P.body.replaceChildren(P.tab === 'fix' ? renderFix() : renderSettings());
    }
    P.body.setAttribute('data-tab', P.tab);
  }

  /* ── Images tab ── */
  function renderImages() {
    const items = state.items;
    if (!items.length) {
      P.tiles.clear();
      P.body.replaceChildren(h('div', { class: 'empty' },
        h('div', { class: 'eic' }, icon('image', 28)),
        h('b', null, 'No images found yet'),
        h('p', null, 'Scroll to load more posts, or paste any Reddit image link in “Fix a link”.')));
      return;
    }
    let grid = P.body.querySelector('.grid');
    if (!grid || P.body.getAttribute('data-tab') !== 'images') {
      P.tiles.clear();
      grid = h('div', { class: 'grid' });
      P.body.replaceChildren(
        h('div', { class: 'bar' },
          h('button', { class: 'btn', type: 'button', onclick: function () { copyLinks(state.items); } }, icon('copy', 16), 'Copy all links'),
          h('button', { class: 'btn pri', type: 'button', onclick: function () { downloadAll(state.items); } }, icon('download', 16), 'Download all')),
        grid);
    }
    const seen = new Set();
    items.forEach(function (it) {
      seen.add(it.url);
      let tile = P.tiles.get(it.url);
      if (!tile) { tile = makeTile(it); P.tiles.set(it.url, tile); }
      else {
        const im = tile.querySelector('img');
        const want = it.thumb || it.url;
        if (im.getAttribute('src') !== want) im.src = want;
      }
      grid.appendChild(tile);
    });
    P.tiles.forEach(function (tile, url) { if (!seen.has(url)) { tile.remove(); P.tiles.delete(url); } });
  }

  function makeTile(it) {
    const im = h('img', { alt: it.name, loading: 'lazy', decoding: 'async' });
    const tag = h('span', { class: 'tag' }, it.ext);
    const markArchived = function (res) {
      it.archived = res;
      tag.textContent = 'ARCHIVED';
      tag.classList.add('arch');
      tag.title = 'Deleted from Reddit · archived ' + fmtArchiveDate(res.ts);
    };
    im.addEventListener('load', function () {
      if (S.archive && !im.hasAttribute('data-rescue') && isPlaceholder(im)) {
        // the thumbnail is Reddit's "deleted" graphic: show the archived copy instead
        im.setAttribute('data-rescue', '');
        findArchived(it.url, it.previews).then(function (res) {
          if (!res.raw) { im.classList.add('ld'); return; }
          markArchived(res);
          loadArchivedInto(im, res);
        });
        return;
      }
      im.classList.add('ld');
    });
    im.addEventListener('error', function () {
      if (im.hasAttribute('data-rescue')) { im.classList.add('ld'); return; }
      if (im.getAttribute('src') !== it.url) im.src = it.url;
    });
    if (it.archived) markArchived(it.archived);
    im.src = it.archived ? it.archived.raw : it.thumb || it.url;
    const openIt = function () {
      const i = state.items.findIndex(function (x) { return x.url === it.url; });
      openViewer(state.items.slice(), Math.max(0, i));
    };
    const tile = h('div', { class: 'tile', role: 'button', tabindex: '0', title: it.name, 'aria-label': 'View ' + it.name + ' full size' },
      im,
      tag,
      h('div', { class: 'acts' },
        h('button', { type: 'button', title: 'Copy original link', 'aria-label': 'Copy original link', onclick: function (e) { e.stopPropagation(); copyLink(bestUrl(it)); } }, icon('link', 16)),
        h('button', { type: 'button', title: 'Download original', 'aria-label': 'Download original', onclick: function (e) { e.stopPropagation(); downloadOne(it); } }, icon('download', 16))));
    tile.addEventListener('click', openIt);
    tile.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === tile) { e.preventDefault(); openIt(); }
    });
    return tile;
  }

  /* ── Fix-a-link tab ── */
  function renderFix() {
    const ta = h('textarea', { spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', placeholder: 'https://preview.redd.it/…?width=640&auto=webp&s=…', 'aria-label': 'Reddit image links to fix' });
    ta.value = P.fixText;
    const res = h('div', { class: 'res' });
    const copyAll = h('button', { class: 'btn pri', type: 'button', disabled: true }, icon('copy', 16), 'Copy fixed');
    let fixedList = [];

    const update = function () {
      P.fixText = ta.value;
      const tokens = Array.from(new Set(ta.value.split(/[\s<>"']+/).filter(function (t) { return /\.\w/.test(t) && t.length > 6; })));
      fixedList = [];
      res.replaceChildren();
      tokens.slice(0, 50).forEach(function (tok) {
        const clean = tok.replace(/[.,;:!?)\]]+$/, '').replace(/^[(\[]+/, '');
        const fixed = toOriginal(clean);
        let cls, msg;
        if (fixed && fixed !== clean.replace(/&amp;/g, '&')) { cls = 'ok'; msg = 'Original'; fixedList.push(fixed); }
        else if (fixed) { cls = 'same'; msg = 'Already the original'; fixedList.push(fixed); }
        else if (/external-preview\.redd\.it/i.test(clean)) { cls = 'bad'; msg = 'Preview of an off-site image — the original lives on another site'; }
        else { cls = 'bad'; msg = 'Not a Reddit image link'; }
        res.appendChild(h('div', { class: 'ri ' + cls },
          h('span', { class: 'st' }, icon(cls === 'bad' ? 'alert' : 'check', 15)),
          h('div', { class: 'u' }, h('code', null, fixed || clean), h('small', null, msg)),
          fixed ? iconBtn('copy', 'Copy', function () { copyLink(fixed); }) : null,
          fixed ? h('a', { class: 'ib', href: fixed, target: '_blank', rel: 'noopener noreferrer', title: 'Open', 'aria-label': 'Open original' }, icon('external', 18)) : null));
      });
      copyAll.disabled = !fixedList.length;
      copyAll.lastChild.textContent = fixedList.length > 1 ? 'Copy ' + fixedList.length + ' fixed' : 'Copy fixed';
    };
    ta.addEventListener('input', update);
    copyAll.addEventListener('click', function () { copyLinks(fixedList.map(itemFor)); });

    const canPaste = !!(navigator.clipboard && navigator.clipboard.readText);
    const pasteBtn = canPaste ? h('button', { class: 'btn', type: 'button', onclick: async function () {
      try { ta.value = (ta.value ? ta.value + '\n' : '') + await navigator.clipboard.readText(); update(); }
      catch (_) { toast('Clipboard is blocked here — long-press the box and paste', { type: 'err' }); ta.focus(); }
    } }, icon('paste', 16), 'Paste') : null;
    const clearBtn = h('button', { class: 'btn', type: 'button', onclick: function () { ta.value = ''; update(); ta.focus(); } }, icon('trash', 16), 'Clear');

    update();
    if (!isNarrow()) setTimeout(function () { ta.focus({ preventScroll: true }); }, 60);
    return h('div', null,
      h('label', { class: 'lbl' }, 'Paste Reddit image links'),
      h('p', { class: 'hint' }, 'Preview, webp, resized and reddit.com/media links all work — one or many.'),
      ta,
      h('div', { class: 'row' }, pasteBtn, clearBtn, copyAll),
      res);
  }

  /* ── Settings tab ── */
  function renderSettings() {
    const sw = function (key, title, desc, after) {
      const input = h('input', { type: 'checkbox', role: 'switch', 'aria-label': title });
      input.checked = !!S[key];
      input.addEventListener('change', function () {
        S[key] = input.checked;
        saveSettings();
        if (after) after(input.checked);
      });
      return h('label', { class: 'set' }, h('div', { class: 'tx' }, h('b', null, title), h('span', null, desc)), h('span', { class: 'sw' }, input, h('i')));
    };
    const segBtns = [['auto', 'Auto'], ['always', 'Always'], ['hidden', 'Hidden']].map(function (o) {
      return h('button', { type: 'button', 'aria-pressed': String(S.fab === o[0]), onclick: function () {
        S.fab = o[0];
        saveSettings();
        segBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(['auto', 'always', 'hidden'][i] === S.fab)); });
        runScan();
      } }, o[1]);
    });
    return h('div', null,
      sw('redirect', 'Redirect preview images', 'Opening a preview.redd.it link jumps straight to the original file.'),
      sw('links', 'Fix image links on Reddit', 'Preview and reddit.com/media links on the page point to the original instead.', function (on) { if (on) processRoot(document); }),
      sw('viewer', 'Image viewer on media pages', 'Replaces Reddit’s reddit.com/media wrapper with a clean full-screen viewer.'),
      sw('archive', 'Rescue deleted images', 'If an image was deleted or won’t load, jump to its archived copy on the Wayback Machine.'),
      sw('copy', 'Fix links when copying', 'Copied text has its preview links swapped for originals.'),
      sw('hd', 'Full-resolution images in posts', 'Loads originals instead of previews. Uses more data, but “Save image” saves the original.', function (on) { if (on) processRoot(document); else revertHD(); }),
      h('div', { class: 'set static' }, h('div', { class: 'tx' }, h('b', null, 'Floating button'), h('span', null, 'Auto shows it only on pages with images. Drag it to move it.')), h('div', { class: 'seg' }, segBtns)),
      h('div', { class: 'foot' },
        h('b', null, 'Reddit Original Images ' + VERSION), h('br'),
        'Open this panel anytime with ', h('kbd', null, 'Alt'), '+', h('kbd', null, 'Shift'), '+', h('kbd', null, 'O'),
        ', your userscript manager’s menu, or by adding ', h('kbd', null, '#originals'), ' to a Reddit URL.'));
  }

  /* ═══════════════════════════════ Reddit page features ═══════════════════════════════ */

  const LINK_SEL = 'a[href*="redd.it/"],a[href*="/media?"]';
  const HD_SEL = 'img[src*="preview.redd.it/"],img[srcset*="preview.redd.it/"]';

  function fixAnchor(a) {
    const href = a.getAttribute('href');
    if (!href || !MAYBE_RE.test(href)) return false;
    const fixed = toOriginal(href);
    if (!fixed || fixed === href) return false;
    const text = (a.textContent || '').trim();
    a.setAttribute('href', fixed);
    if (!a.firstElementChild && (text === href || text === href.replace(/&amp;/g, '&'))) a.textContent = fixed;
    return true;
  }

  function upgradeImg(img) {
    const src = img.getAttribute('src') || '';
    const srcset = img.getAttribute('srcset') || '';
    const cand = [src].concat(parseSrcset(srcset).map(function (c) { return c.url; }))
      .find(function (u) { return /preview\.redd\.it\//i.test(u); });
    if (!cand) return;
    const orig = toOriginal(cand);
    if (!orig || !isContentImage(orig) || /\.gif$/i.test(orig)) return;
    img.setAttribute('data-rpo-hd', '');
    if (/preview\.redd\.it\//i.test(src)) img.setAttribute('data-rpo-src', src);
    if (srcset) { img.setAttribute('data-rpo-srcset', srcset); img.setAttribute('srcset', orig); }
    img.setAttribute('src', orig);
    const pic = img.parentElement && img.parentElement.localName === 'picture' ? img.parentElement : null;
    if (pic) {
      pic.querySelectorAll('source[srcset*="preview.redd.it/"]').forEach(function (s) {
        s.setAttribute('data-rpo-srcset', s.getAttribute('srcset'));
        s.setAttribute('srcset', orig);
      });
    }
  }

  function revertHD() {
    document.querySelectorAll('img[data-rpo-hd]').forEach(function (img) {
      const s = img.getAttribute('data-rpo-src');
      const ss = img.getAttribute('data-rpo-srcset');
      if (ss) img.setAttribute('srcset', ss);
      if (s) img.setAttribute('src', s);
      ['data-rpo-hd', 'data-rpo-src', 'data-rpo-srcset'].forEach(function (a) { img.removeAttribute(a); });
    });
    document.querySelectorAll('source[data-rpo-srcset]').forEach(function (s) {
      s.setAttribute('srcset', s.getAttribute('data-rpo-srcset'));
      s.removeAttribute('data-rpo-srcset');
    });
  }

  function processRoot(root) {
    if (!root || !root.querySelectorAll) return;
    if (S.links) root.querySelectorAll(LINK_SEL).forEach(fixAnchor);
    if (S.hd) root.querySelectorAll(HD_SEL).forEach(upgradeImg);
  }

  const pending = new Set();
  let flushQueued = false;
  function queueNode(n) {
    pending.add(n);
    if (!flushQueued) { flushQueued = true; queueMicrotask(flush); }
  }
  function flush() {
    flushQueued = false;
    pending.forEach(function (n) {
      if (!n.isConnected || n.nodeType !== 1) return;
      if (S.links && n.localName === 'a' && n.matches(LINK_SEL)) fixAnchor(n);
      if (S.hd && n.localName === 'img' && n.matches(HD_SEL)) upgradeImg(n);
      if (n.firstElementChild) processRoot(n);
    });
    pending.clear();
  }

  function startObserver() {
    const mo = new MutationObserver(function (muts) {
      let relevant = false;
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === 'attributes') { queueNode(m.target); relevant = true; }
        else {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType === 1 && (!ui || n !== ui.host)) { queueNode(n); relevant = true; }
          }
        }
      }
      if (relevant) scheduleScan();
    });
    mo.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'src', 'srcset'] });
  }

  /** Last-moment fix for links React re-rendered or that live inside shadow roots. */
  function installInteractionFix() {
    const handler = function (e) {
      if (!S.links && !S.hd) return;
      const path = e.composedPath ? e.composedPath() : [e.target];
      for (let i = 0; i < path.length && i < 25; i++) {
        const n = path[i];
        if (!n || n.nodeType !== 1) continue;
        if (ui && n === ui.host) return;
        if (S.hd && n.localName === 'img' && n.matches(HD_SEL)) upgradeImg(n);
        if (S.links && n.localName === 'a') { fixAnchor(n); return; }
      }
    };
    ['pointerdown', 'mousedown', 'touchstart', 'contextmenu', 'click', 'auxclick', 'focusin', 'dragstart'].forEach(function (t) {
      window.addEventListener(t, handler, { capture: true, passive: true });
    });
  }

  /**
   * Post / comment images that come back as Reddit's "deleted" placeholder (or fail outright):
   * use the live original if it still exists, otherwise the Wayback Machine's copy.
   */
  function installImageRescue() {
    const consider = function (img, failed) {
      if (!S.archive || !img || img.localName !== 'img') return;
      if (ui && img.getRootNode() === ui.root) return;
      const state = img.getAttribute('data-rpo-archived');
      if (state === 'pending' || state === 'none') return;
      const src = img.currentSrc || img.getAttribute('src') || '';
      if (!MAYBE_RE.test(src)) return;
      if (!failed && !isPlaceholder(img)) return;
      const orig = toOriginal(src);
      if (!orig || !isContentImage(orig)) return;
      img.setAttribute('data-rpo-archived', 'pending');
      img.setAttribute('data-rpo-orig', orig); // keeps the image in the panel after its src moves to web.archive.org
      probe(orig).then(function (p) {
        if (p.ok === true) {
          if (src.split('?')[0] === orig) { img.setAttribute('data-rpo-archived', 'none'); return null; } // a genuine 130x60 image
          // only the preview is broken: the original is still on Reddit
          img.setAttribute('data-rpo-archived', 'live');
          if (img.hasAttribute('srcset')) img.setAttribute('srcset', orig);
          img.src = orig;
          return null;
        }
        return findArchived(orig, [src]);
      }).then(function (res) {
        if (!res) return;
        if (!res.raw) { img.setAttribute('data-rpo-archived', 'none'); return; }
        img.setAttribute('data-rpo-archived', res.ts);
        img.title = 'Deleted from Reddit · restored from the Wayback Machine (' + fmtArchiveDate(res.ts) + ')';
        const a = img.closest('a[href]');
        if (a && MAYBE_RE.test(a.getAttribute('href') || '')) a.setAttribute('href', res.raw);
        loadArchivedInto(img, res);
      });
    };
    // load/error don't bubble, but capturing listeners still see them
    document.addEventListener('load', function (e) { consider(e.target, false); }, true);
    document.addEventListener('error', function (e) { consider(e.target, true); }, true);
    onReady(function () {
      document.querySelectorAll('img').forEach(function (img) { if (img.complete && img.naturalWidth) consider(img, false); });
    });
  }

  function deepActive() {
    let a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    return a;
  }

  function installCopyFix() {
    document.addEventListener('copy', function (e) {
      if (!S.copy || !e.clipboardData) return;
      if (ui && e.composedPath && e.composedPath().indexOf(ui.host) !== -1) return;
      const ae = deepActive();
      let text = '', html = null, n = 0;
      if (ae && (ae.localName === 'textarea' || (ae.localName === 'input' && /^(?:text|url|search)$/i.test(ae.type || 'text')))) {
        try { text = ae.value.slice(ae.selectionStart, ae.selectionEnd); } catch (_) { return; }
      } else {
        const sel = document.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return;
        text = sel.toString();
        const box = document.createElement('div');
        for (let i = 0; i < sel.rangeCount; i++) box.appendChild(sel.getRangeAt(i).cloneContents());
        box.querySelectorAll('a[href]').forEach(function (a) { if (fixAnchor(a)) n++; });
        const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
        for (let t = tw.nextNode(); t; t = tw.nextNode()) {
          const r = fixText(t.nodeValue);
          if (r.count) { t.nodeValue = r.text; n += r.count; }
        }
        if (n) html = box.innerHTML;
      }
      const r = fixText(text);
      if (!r.count && !html) return;
      e.clipboardData.setData('text/plain', r.text);
      if (html) e.clipboardData.setData('text/html', html);
      e.preventDefault();
      const total = Math.max(r.count, n ? 1 : 0);
      toast('Copied with ' + (total === 1 ? 'the original image link' : total + ' original image links'), { type: 'ok' });
    }, true);
  }

  function installKeys() {
    window.addEventListener('keydown', function (e) {
      if (V) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (V.key(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
        return;
      }
      const ae = deepActive();
      const typing = ae && (ae.isContentEditable || /^(?:input|textarea|select)$/i.test(ae.localName));
      if (!typing && e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyO') {
        e.preventDefault();
        if (P.el) closePanel(); else openPanel();
        return;
      }
      if (P.el && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closePanel(); }
    }, true);
  }

  /* ═══════════════════════════════ Page routes ═══════════════════════════════ */

  /** preview.redd.it / i.redd.it?query opened directly → go to the original. */
  async function handleImageHost() {
    const here = location.href;
    const target = toOriginal(here);
    if (!target || target === here.split('#')[0]) return;
    if (/^i\.redd\.it$/i.test(location.hostname)) { location.replace(target); return; }
    if (!S.redirect) return;
    let slow = null;
    const slowTimer = setTimeout(function () { slow = toast('Opening the original image…', { type: 'busy' }); }, 450);
    const p = await probe(target, 3500);
    clearTimeout(slowTimer);
    if (slow) slow.close();
    if (p.ok !== false) { location.replace(target); return; }

    // The original was deleted.
    const search = { href: waybackSearch(target), label: 'Search archive' };
    if (!S.archive) {
      toast('The original isn’t available (HTTP ' + p.status + ') — showing the preview instead.', { type: 'err', ms: 7000 });
      return;
    }
    const busy = toast('The original was deleted — checking the Wayback Machine…', { type: 'busy' });
    const here0 = here.split('#')[0];
    const results = await Promise.all([findArchived(target, [here0], true), probe(here0, 3500)]);
    const res = results[0], previewLive = results[1].ok !== false;
    busy.close();
    // An archived original always wins. An archived preview only wins if it's bigger than (or replaces) the live one.
    if (res.raw && (res.kind === 'original' || !previewLive || res.width > (widthOf(here0) || 0))) {
      toast('Opening the archived copy from ' + fmtArchiveDate(res.ts) + '…', { type: 'arch', ms: 0 });
      location.replace(res.raw);
      return;
    }
    if (res.raw) toast('The original was deleted. The Wayback Machine only has a smaller copy, so you’re on the best version left.', { type: 'info', action: { href: res.page, label: 'View it' } });
    else if (res.error) toast('The original was deleted, and the Wayback Machine didn’t answer.', { type: 'err', action: search });
    else if (previewLive) toast('The original was deleted and isn’t archived — this preview is the only copy left.', { type: 'err', action: search });
    else toast('This image was deleted and isn’t in the Wayback Machine.', { type: 'err', action: search });
  }

  /** reddit.com/media?url=… → fix the inner URL and show the clean viewer. */
  function handleMediaPage() {
    const u = new URL(location.href);
    const inner = u.searchParams.get('url');
    if (!inner) return;
    const fixed = toOriginal(inner);
    if (!fixed) return;
    if (fixed !== inner) {
      u.searchParams.set('url', fixed);
      if (S.viewer) { try { history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (_) { /* ignore */ } }
      else { location.replace(u.href); return; }
    }
    if (!S.viewer) return;
    whenRoot(function () {
      if (V && V.standalone && V.st.list[0].url === fixed) return;
      openViewer([itemFor(fixed)], 0, { standalone: true });
    });
  }

  function initReddit() {
    installKeys();
    if (isMediaPage()) handleMediaPage();
    if (S.links || S.hd) whenRoot(function () { processRoot(document); });
    startObserver();
    installInteractionFix();
    installCopyFix();
    installImageRescue();

    const hasMenu = registerMenus([
      ['Open Original Images panel', function () { openPanel('images'); }],
      ['Fix a Reddit image link…', function () { openPanel('fix'); }],
      ['Settings', function () { openPanel('settings'); }],
    ]);
    if (!hasMenu && S.fab === 'hidden') { S.fab = 'auto'; } // keep the panel reachable where menus don't exist

    let lastHref = location.href;
    const onRoute = function () {
      // pages that rebuild <html> can drop our UI host: put it back while it's in use
      if (ui && !ui.host.isConnected && (V || P.el || fab) && document.documentElement) document.documentElement.appendChild(ui.host);
      if (location.href === lastHref) return;
      lastHref = location.href;
      if (isMediaPage()) handleMediaPage();
      else if (V && V.standalone) closeViewer(true);
      if (location.hash === '#originals') openFromHash();
      scheduleScan();
    };
    window.addEventListener('popstate', onRoute);
    window.addEventListener('hashchange', onRoute);
    setInterval(onRoute, 800);

    window.addEventListener('resize', debounce(function () { positionFab(); }, 120, 400));
    try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); } catch (_) { /* old Safari */ }

    onReady(function () {
      processRoot(document);
      runScan();
      if (location.hash === '#originals') openFromHash();
    });
    window.addEventListener('load', function () { scheduleScan(); }, { once: true });
  }

  function openFromHash() {
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (_) { /* ignore */ }
    openPanel();
  }

  /* ═══════════════════════════════ Boot ═══════════════════════════════ */

  loadSettings().then(function () {
    const host = location.hostname.toLowerCase();
    if (IMAGE_HOST_RE.test(host)) handleImageHost();
    else if (REDDIT_HOST_RE.test(host)) initReddit();
  });
})();
