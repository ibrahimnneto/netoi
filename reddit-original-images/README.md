# Reddit Original Images

A userscript that swaps Reddit's resized / webp **preview** images for the **original full-size file**.

```
https://preview.redd.it/8zmghhnb2aag1.jpeg?width=108&crop=smart&auto=webp&s=66059af9…
                                    ↓
https://i.redd.it/8zmghhnb2aag1.jpeg
```

<p>
  <img src="screenshots/panel-desktop-light.webp" width="62%" alt="Panel listing every original image on the page">
  <img src="screenshots/mobile-sheet.webp" width="30%" alt="The same panel as a bottom sheet on a phone">
</p>

## What it does

| | |
|---|---|
| **Redirects preview pages** | Open any `preview.redd.it/…` link (resized, `auto=webp`, `format=pjpg`, GIF-as-MP4, SEO-slugged `…-v0-<id>` names) and you land on the original. |
| **Rescues deleted images** | If the image was deleted (HTTP 404/410) or won't load, the script asks the Internet Archive's [Wayback Machine](https://web.archive.org/) for a copy and takes you straight to it. A full-size original is preferred, then the largest archived preview. Pages you opened directly redirect to the archived file. Inside Reddit pages, the archived copy replaces Reddit's grey "deleted" placeholder in place. If nothing is archived, you're told so, with a link to search the archive yourself. |
| **Fixes links on Reddit** | Preview and `reddit.com/media?url=…` links on new Reddit, old Reddit and mobile web point at `i.redd.it` originals, including links added while you scroll and links inside shadow DOM. Link text that showed the URL is updated too. |
| **Clean viewer for `/media` pages** | When a browser opens `i.redd.it` directly, Reddit answers with a redirect to its `reddit.com/media?url=…` wrapper page. The script replaces that page with a fast full-screen viewer: fit / actual size, drag or swipe, size and dimensions, copy link, download. If the wrapper holds a preview URL, the address bar is corrected to the original. |
| **Original Images panel** | A floating button (only on pages that have images; drag it anywhere) opens a grid of every Reddit image on the page. You can **copy all links**, **download all** (handy for galleries), or open any image in the viewer and go ←/→ through the rest. |
| **Fix a link** | Paste one or many links (preview, webp, `/media` wrappers) and get the originals back, each with its own copy button. |
| **Fixes copied text** | Copy a comment containing preview links and what lands on your clipboard has the originals instead (both plain text and rich text). |
| **Full-res images in posts** *(off by default)* | Loads originals inline instead of previews, so the browser's "Save image" saves the real file. It uses more data, which is why it's opt-in. Avatars, awards and GIFs are left alone. |

<img src="screenshots/viewer-archived.webp" width="62%" alt="A deleted image restored from the Wayback Machine, with its capture date">

Everything can be toggled in the panel's **Settings** tab. The panel follows Reddit's light/dark theme, and on phones it becomes a swipe-to-dismiss bottom sheet.

<p>
  <img src="screenshots/panel-fix-dark.webp" width="62%" alt="Fix-a-link tab in dark mode">
  <img src="screenshots/mobile-viewer.webp" width="30%" alt="Full-screen viewer on a phone">
</p>

## Install

1. Install a userscript manager:
   - **Desktop** (Chrome, Edge, Firefox, Opera, Safari): [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
   - **Android**: Firefox with Tampermonkey or Violentmonkey.
   - **iPhone / iPad**: Safari with the [Userscripts](https://github.com/quoid/userscripts) app (or Tampermonkey for Safari).
2. Open the raw script, and your manager will offer to install it:
   **[reddit-original-images.user.js](https://raw.githubusercontent.com/ibrahimnneto/netoi/main/reddit-original-images/reddit-original-images.user.js)**

> **Chrome + Tampermonkey:** if scripts don't run, open `chrome://extensions` → Tampermonkey → *Details* and turn on **Allow User Scripts** (on older Chrome versions, turn on **Developer mode** instead).

### Opening the panel

- Tap the floating button (it shows how many images it found).
- Or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd>.
- Or use your userscript manager's menu.
- Or add `#originals` to any Reddit URL (useful on iOS, where managers may not have a menu).

### Viewer shortcuts

<kbd>←</kbd> <kbd>→</kbd> previous / next · <kbd>Z</kbd> fit ↔ actual size · <kbd>D</kbd> download · <kbd>C</kbd> copy link · <kbd>Esc</kbd> close.
On touch screens: swipe to change images, tap the image to zoom, and tap the background to hide the controls.

## How Reddit image URLs work

| URL | What it is | What the script does |
|---|---|---|
| `preview.redd.it/<id>.<ext>?width=…&auto=webp&s=…` | Resized / re-encoded copy | → `i.redd.it/<id>.<ext>` |
| `preview.redd.it/<title-slug>-v0-<id>.<ext>?…` | Same, with an SEO slug | Slug dropped → `i.redd.it/<id>.<ext>` |
| `www.reddit.com/media?url=<encoded URL>` | Reddit's HTML wrapper | Unwrapped (links) / clean viewer (page) |
| `i.redd.it/<id>.<ext>` | **The original** | Kept |
| `external-preview.redd.it/…` | Preview of an *off-site* image (Imgur etc.) | Left alone: the original's address isn't in the URL |

Three details shaped the design:

- **`i.redd.it` opened in a tab redirects back to `/media`.** Reddit sends browsers that ask for HTML (every normal tab navigation) to the wrapper page. A plain "unwrap /media" redirect would loop forever, so on `/media` pages the script shows its own viewer instead.
- **Deleted images return a 130×60 grey placeholder with HTTP 404.** An image-load check would wrongly see that as success. So the script checks the HTTP status (one quick `HEAD` request) before redirecting, and it recognises the placeholder's exact size on images already in a page.
- **Archive lookups are built for speed and accuracy.** The script asks two Wayback Machine services in parallel:
  - the [availability API](https://archive.org/help/wayback_api.php), asking for the *earliest* capture, which is the one most likely made before the deletion;
  - the CDX index, restricted to HTTP-200 image captures so an archived 404 is never picked. This index is also what finds archived *previews*.

  The first archived original wins immediately. The script redirects to `web.archive.org/web/<timestamp>id_/<url>`, the raw file without the Wayback toolbar. If a page's security policy blocks archive images, they're fetched and shown as a blob instead.

## Privacy

The script only runs on `reddit.com`, `preview.redd.it` and `i.redd.it`. It contacts `i.redd.it` / `preview.redd.it` to check or download images. It contacts `archive.org` / `web.archive.org` only when an image turns out to be deleted, sending just that image's address. You can turn this off with **Rescue deleted images**. It has no analytics. Settings stay in your userscript manager.

## Development

```sh
npm install                      # Playwright (tests only)
npx playwright install chromium  # if you don't already have it
npm test                         # URL unit tests + browser end-to-end tests
SHOTS=./shots npm test           # …and save screenshots
```

The end-to-end tests load the script into Chromium with a GM-API shim and mock every Reddit and Wayback Machine host. A dead proxy blocks real network access, so the tests are deterministic. The mocks reproduce real behaviour:
- Reddit's `307` from `i.redd.it` to `/media`;
- the 130×60 404 placeholder for deleted files;
- the availability API's response format;
- these archive cases: original archived, only previews archived, nothing archived, and the archive being down.

Mobile tests emulate an iPhone, including touch swipes.

The script is written to degrade gracefully. If a manager lacks `GM_download`, it falls back to a blob download and then to a new tab. Without GM storage it falls back to `localStorage`. Without menu commands the floating button stays available. The automated tests run in Chromium. Other managers and browsers haven't been tested by machine.
