# Shizuku+ (ShizukuPlus by thejaustin): fork profile as of 2026-12-03

Method note: Most facts below come from the project itself: a full-history git clone of `thejaustin/ShizukuPlus` (HEAD `9dfc606`, last master commit 2026-11-30), its README, NOTICE, AI_ATTRIBUTIONS.md, SECURITY.md, `docs/feature-status.md` and `docs/compare.md` (both written by the maintainer on 2026-11-28), the GitHub releases and issues pages (fetched 2026-12-03), and the GitHub search API (stars, forks, created date). The REST endpoints for repo, releases and issues were blocked in this session, so release and issue figures come from the rendered GitHub pages. Third-party coverage is thin: one F-Droid forum post, one Japanese blog, two Technastic articles, and an XDA mention I saw only as a search snippet (the page returned 403). No Reddit thread could be retrieved. Everything is dated; items older than ~June 2026 are marked "possibly stale".

## 1. Identity: which project is "Shizuku+"? Author, license, source, lineage, disambiguation

### Takeaway
"Shizuku+" (ShizukuPlus) is `github.com/thejaustin/ShizukuPlus`, an open-source Apache-2.0 Android app by Justin Austin (`thejaustin`). The repo was created 2026-02-24. It forks **thedjchi/Shizuku**, which itself forks RikkaApps/Shizuku, but it was made as a standalone repo, not through GitHub's fork button. thedjchi's fork is a separate project; people call it "Shizuku (thedjchi's fork)", not Shizuku+. Shizuku+ in turn has its own fork, ShizukuX.

### Cited Findings
- Repo `thejaustin/ShizukuPlus`. GitHub description: "Shizuku+ brings Root/ADB/Dhizuku unification, a Plus API suite, OneUI/Android 16+ support, M3E theming, TCP connectivity, improved customization, & more." Figures as of 2026-12-03: created 2026-02-24T04:39Z, `fork: false` (not in GitHub's fork network), license Apache-2.0, 1,971 stars, 108 forks, default branch `master`, last push 2026-12-01 — [GitHub search API / repo](https://github.com/thejaustin/ShizukuPlus)
- README: "A fork of Shizuku for Android, built on thedjchi/Shizuku… This project is not affiliated with the original RikkaApps team." — [README](https://github.com/thejaustin/ShizukuPlus)
- NOTICE file: "Shizuku+ Copyright 2026 thejaustin. This product is an enhanced fork of Shizuku by RikkaApps and thedjchi/Shizuku." Upstream licenses listed: RikkaApps/Shizuku Apache-2.0, thedjchi/Shizuku Apache-2.0, Dhizuku (iamr0s) Apache-2.0 — [NOTICE](https://github.com/thejaustin/ShizukuPlus/blob/master/NOTICE)
- Maintainer: Justin Austin (@thejaustin), per AI_ATTRIBUTIONS.md. His GitHub profile calls him an Android engineer focused on Shizuku/Dhizuku tooling — [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md); [thejaustin profile](https://github.com/thejaustin)
- Lineage in git history: thejaustin's first authored commit is 2026-02-23 ("Add Shizuku+ UX improvements to app management screen"). The inherited thedjchi commits run from 2025-07-31 to 2026-02-14. Shizuku+ is based on thedjchi's **13.7.0** — [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- compare.md (2026-11-28) on thedjchi/Shizuku: "Their README says maintenance is paused; the last commit I saw after 13.7.0 (2026-07-15) only updates the README… GitHub can't compare the two, as ours isn't in their fork network." — [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- Companion library `thejaustin/ShizukuPlus-API` (MIT, created 2026-02-25, 115 stars, pushed 2026-12-01) holds the documentation and client bindings for the Plus APIs — [ShizukuPlus-API](https://github.com/thejaustin/ShizukuPlus-API); [README](https://github.com/thejaustin/ShizukuPlus)
- **Downstream fork, possible confusion:** `qianyumeng0228/ShizukuX` (Apache-2.0, created 2026-09-02, 254 stars, pushed 2026-11-30) says it is "继承自 ShizukuPlus (Apache 2.0)" ("inherited from ShizukuPlus"). compare.md calls it "a renamed continuation of an earlier copy of this project, localized for Chinese-speaking users and maintained separately" — [ShizukuX](https://github.com/qianyumeng0228/ShizukuX); [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- **Unrelated or minor repos with similar names, found by GitHub search on 2026-12-03:**
  - `GfxGamerLab/Shizuku-Plus-master` (24 stars) is a "rootless Android gaming optimizer built on Shizuku", not a Shizuku fork.
  - `AkayamiShurui42/ShizukuPlusCrimson` (3 stars, "AI version of shizuku crimson").
  - `JulzPrada92/ShizukuPlus-` (0 stars) and `ruthlessro92dev/ShizukuPlus-API` (0 stars) look like copies.
  - [GitHub search](https://github.com/search?q=shizukuplus&type=repositories)
- A third-party APK site (Appteka) hosts "Shizuku+ 13.7.0.r3453". This is not an official channel — [Appteka](https://appteka.store/app/294r343985)

### Inferences
- When people say "Shizuku+" or "ShizukuPlus" in late 2026, they almost certainly mean thejaustin's project. thedjchi's fork has no "+" branding. The only similarly named projects with real traction are derivatives (ShizukuX) or unrelated apps.
- Because the repo is not a GitHub-network fork, GitHub's "compare" and upstream-sync tools cannot be used against thedjchi or RikkaApps. Pulling in upstream fixes is a manual job.

### Gaps
- The maintainer's real-world identity and affiliation beyond the GitHub profile could not be checked independently.

## 2. Features compared with stock Shizuku

### Takeaway
Shizuku+ is the most feature-heavy fork. It keeps thedjchi's start on boot, TCP mode and Watchdog, and adds:
- a Service Doctor
- per-app API scopes and safe defaults for risky APIs
- Dhizuku (Device Owner) mode
- a Root Compatibility Hub and SU Bridge
- a terminal and a `plus` CLI
- app backup/restore
- about ten "Plus APIs", most of them experimental and off by default
- a large Material 3 Expressive UI rework

The maintainer's own status page rates many features "works with known gaps" or "unverified". Since late 2026 new features are frozen while he works on stability.

### Cited Findings
**Starting the service (README and feature-status.md, as of 2026-11-28):**
- Requirements: Android 7+, "supports up to Android 17 (SDK 37)". Start modes: root, Wireless Debugging (Android 11+ and all Android TVs), and PC/ADB (all devices). "Start on boot: Available only with Wireless Debugging or Root mode." — [README](https://github.com/thejaustin/ShizukuPlus)
- **Start on boot without root:** rated "Works with known gaps". It runs off the main thread with a 15-second discovery window and retries when Samsung firmware resets `adb_wifi_enabled`. "Cold-boot start is **not yet verified on a device** after the latest changes." Known gaps: "auto-disable USB debugging" is not re-applied if the process was killed, and a stale TCP port can be trusted by some UI paths — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Pre-release 13.7.0.r3460 (2026-11-29): "Wireless ADB returns after reboot; auto-disable USB debugging reapplies at boot; TCP mode explains the one-time `adb tcpip` step." — [Releases](https://github.com/thejaustin/ShizukuPlus/releases)
- **TCP mode / port 5555:** "Start on boot and a TCP mode that survives a restart… (stock needs a computer after every boot unless you have root; this comes from the thedjchi fork)." Commit `002941ad` frees port 5555 when migrating from stock Shizuku. Loopback probing of `127.0.0.1:5555` lets ADB work on cellular without Wi-Fi — [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md); [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md)
- **Watchdog** (rated Stable): an in-process crash listener, a periodic WorkManager backstop, and an alarm-based re-arm for when an OEM "sleeping apps" feature freezes the app. On by default for new installs. "Alarm timing under aggressive battery saving depends on the phone. Unverified on every vendor." — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- **Service Doctor** (rated "works with known gaps"): diagnoses wireless debugging and port discovery, battery optimization, Samsung Auto Blocker and Maximum Restrictions, Xiaomi/HyperOS, ColorOS/OxygenOS and TCL autostart, and the phantom process killer. Assistance levels are Off, Quiet, Balanced and Active — [README](https://github.com/thejaustin/ShizukuPlus)
- Other start and control features: a Quick Settings tile (Stable); a Tasker/MacroDroid plugin, off by default and "not tested against real automation apps"; optional restart after the app updates (off by default); an Android TV launcher ("Unverified") — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**Permissions and app management:**
- **Per-app API scopes:** limit shell, package manager, activity manager, app ops and system settings per app. Rated "works with known gaps": issue #648 (open) tracks scope bypasses reported with aShell, said to be fixed in pre-releases and awaiting re-test. An AppOps scope "may not apply" — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- **Safe defaults:** risky APIs for other apps (private data, SMS, contacts, location, screenshots, input, reboot) stay off until the user enables Developer options → Unrestricted access — [README](https://github.com/thejaustin/ShizukuPlus)
- Also included:
  - an optional quick safety check (install source, certificate, and optional VirusTotal/Pithus hash lookup with the user's own key)
  - bulk grant, revoke and hide
  - sorting and swipe actions
  - App Profiles (rated "Unverified")
  - app backup and restore, including split APKs, plus freeze/unfreeze
  - [README](https://github.com/thejaustin/ShizukuPlus); [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**Root, Dhizuku and the SU Bridge:**
- **Dhizuku Mode:** Shizuku+ becomes Device Owner without root and shares it with Dhizuku apps such as Hail and OwnDroid. While it is active, "Android blocks Secure Folder, work profiles, Private Space and Dual Messenger." There is also an experimental Profile-Owner "limited mode" — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- **Root Compatibility Hub and SU Bridge:** a Shizuku-backed `su` for non-rooted apps that support a custom root path. Common root commands are translated into framework calls. When an operation truly needs root it "fall[s] back to mocked success". "Banking and wallet apps can flag it." — [README](https://github.com/thejaustin/ShizukuPlus); [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Root mode itself is rated "Works with known gaps": there are reports of it not starting (#669) that have not been reproduced — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**Built-in shell:**
- An integrated terminal (credited as inspired by aShell You) and a `plus` CLI helper inside `rish`. A Transparent Shell Interceptor routes common `pm`, `am` and `settings` commands through native APIs. A Local ADB Proxy emulates an ADB server on port 15555; it is off by default and rated "Unverified" — [README](https://github.com/thejaustin/ShizukuPlus); [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Issue #703 "ADB Terminal inside shizuku+" (opened 2026-11-24) is still an open enhancement request — [Issues](https://github.com/thejaustin/ShizukuPlus/issues)

**Plus APIs (none exist in stock Shizuku):**
- Non-experimental: Privileged Storage Proxy, Network & DNS Governor, Deep Process Control.
- Experimental and off by default: AICore+ Automation Bridge, Intelligence Bridge, VM Manager (AVF), Device Spoofing, Window tuner, System Theming Bridge (Hex Installer/Substratum on One UI 8+), Continuity Bridge.
- [README](https://github.com/thejaustin/ShizukuPlus)
- Honesty corrections: an NPU-scheduling stub "reported success without doing anything, and it was removed" (#633). The "Per-app Plus enhancements, Enhanced DPM, 'Plus upgrade' badge" were "removed because they weren't backed by real features" (#631, #632). Hex Installer theming "is still reported as not working" (#533). AdAway integration "didn't work, so I removed it." — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**UI:**
- Material 3 Expressive design, a floating navigation bar with 2–5 tabs and four styles, AMOLED+ true black, morphing icons, a What's New timeline, an activity log, and offline help. Known bugs: Capsule nav labels get cut off (#700). Only black, white and AMOLED+ themes exist — [README](https://github.com/thejaustin/ShizukuPlus); [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Everything added can be switched off: Plus APIs in Settings → Advanced & diagnostics, experimental features in Settings → Experimental — [README](https://github.com/thejaustin/ShizukuPlus)

**Missing compared with other forks (from the maintainer's own list):**
- No stealth/package-name randomization (thedjchi has a beta version; Shizuku+ has issues #339 and #469).
- No per-app firewall (#660).
- No module system: "Won't do (for now)", needs a threat model (#363, #675). Shizuku-Next and ShizukuX both have one.
- No temporary permissions (planned, #699).
- [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md); [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**Third-party descriptions:**
- Technastic lists the same features. It notes "Pairing and starting the service are two separate steps", that access to private app data may require root, and that background operation is subject to OEM battery policies — [Technastic setup guide, 2026-11-22](https://technastic.com/shizuku-plus-features-setup-guide/)
- In Technastic's "10 Best Shizuku Forks" (published 2026-11-02, updated 2026-11-10), Shizuku+ is the fifth entry, recommended for "Advanced system controls and APIs" — [Technastic roundup](https://technastic.com/best-shizuku-forks-android/)

### Inferences
- On features, Shizuku+ is a superset of thedjchi's fork: it inherits boot/TCP/Watchdog and adds a lot on top. Its weakness is that much of the added surface is experimental, unverified or partly working, as the maintainer documents himself.
- Of the requested comparison points:
  - Present: auto-start on boot without root (via wireless debugging), Watchdog, TCP/5555 persistence, built-in shell, per-app permission management, root mode, extra APIs.
  - Least verified: cold-boot auto-start and the Watchdog across vendors.

### Gaps
- I found no independent benchmark or hands-on test of boot auto-start reliability.
- Whether Shizuku+ offers a separate "wireless debugging auto-reconnect" beyond Watchdog plus boot start: the r3453/r3460 notes mention restoring wireless debugging after reboot, but there is no detail on mid-session reconnects after Wi-Fi changes. The roadmap lists "repairing `adb_wifi_enabled` when Wi-Fi comes back" as in development.

## 3. Drop-in compatibility with the Shizuku API (moe.shizuku.privileged.api): package name and coexistence

### Takeaway
There are two builds:
- The **main build** uses its own package, `af.shizuku.plus.api`, and **coexists** with stock Shizuku. Apps that hard-code `moe.shizuku.privileged.api` need the bundled **Compat Hub** helper.
- The **Drop-In build** uses `moe.shizuku.privileged.api` and **replaces** stock Shizuku. It must not be installed alongside it.

Standard Shizuku-API apps are meant to work unchanged. There is a history of compatibility regressions that have since been fixed, and there are open issues with Dhizuku-mode apps (Canta, Hail).

### Cited Findings
- A release can carry four APKs:
  - `Shizuku+-<version>.apk` (`af.shizuku.plus.api`, "installs next to stock Shizuku")
  - `Shizuku+-Drop-In-<version>.apk` ("under stock Shizuku's package name (`moe.shizuku.privileged.api`)… It replaces stock Shizuku, so don't install both")
  - `Shizuku+-Compat-Hub-<version>.apk` (a tiny helper that "registers that package name and forwards binder/permission requests to Shizuku+")
  - `Shizuku+-Dhizuku-Compat-<version>.apk` (for apps built with an older Dhizuku library, e.g. Amarok 0.10.1; cannot be installed next to the real Dhizuku app)
  - [README](https://github.com/thejaustin/ShizukuPlus)
- Build config: `flavorDimensions = ["distribution"]`, with one flavor `applicationId = "af.shizuku.plus.api"` and another `applicationId = "moe.shizuku.privileged.api"` — [manager/build.gradle](https://github.com/thejaustin/ShizukuPlus/blob/master/manager/build.gradle)
- Timeline from commits: "Fix #242: Full API backwards compatibility with legacy apps" (2026-05-30); "Add product flavors for ShizukuPlus and drop-in Shizuku replacement" (2026-06-23). Possibly stale for detail, but still current in the README — [git history](https://github.com/thejaustin/ShizukuPlus/commits/master)
- Compatibility fixes recorded:
  - BinderContainer wire classes preserved so legacy Shizuku client apps can connect (PR #307)
  - shifted AIDL transaction codes in the legacy IPC bridge caused `NullPointerException` crashes in Swift Backup (fixed, commit `8718903d`)
  - a null `IRemoteProcess` crash in client apps on Samsung One UI 8 (#466)
  - [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md)
- Acknowledgements mention "a stock-API regression that led to removing the legacy binder proxy (#584)" and "the Cached Apps Freezer binder-delivery bug (#371)" — [README](https://github.com/thejaustin/ShizukuPlus)
- Feature status (2026-11-28), "Authorize apps (stock behavior)": "Apps built for Shizuku keep working, through the Compat Hub or the Drop-In build." Rated "works with known gaps" — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- **Specific apps:**
  - Canta: compare.md says "Use Canta with the Shizuku path". Canta's maintainer declined to support another provider (Canta #194, closed as not planned).
  - Canta and Hail with Dhizuku Mode: issue #680 (open, 2026-11-14), "Dhizuku compatibility issues with Canta… Access Denied error in apps like Hail".
  - aShell: per-app scope bypass reports (#648).
  - [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md); [Issues](https://github.com/thejaustin/ShizukuPlus/issues)
- Migrating from stock: `StockShizukuCompat` uses detached root-shell execution and an automatic daemon shutdown "to free up ServiceManager and port 5555 without user disruption" — [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md)
- An in-app setting lets the Drop-In and Plus builds share settings ("Drop-In ↔ Plus settings sharing" in the v13.7.0.r2735 stable notes, 2026-10-03) — [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735)
- Third-party confirmation of the two builds and the Compat Hub — [Technastic setup guide, 2026-11-22](https://technastic.com/shizuku-plus-features-setup-guide/)

### Inferences
- For users who want "install and forget" compatibility with App Ops, Hail, SystemUI Tuner, InstallWithOptions and similar, the Drop-In build is the closer equivalent to stock or thedjchi. The main build plus Compat Hub adds an extra moving part.
- Both stock-mode and Dhizuku-mode clients have regressed more than once (#242, #307, #371, #466, #584, #680). This compatibility layer is more fragile than stock's.

### Gaps
- I found no per-app test reports for App Ops, SystemUI Tuner or InstallWithOptions specifically.
- Whether the Drop-In build is signed with the same key across releases (which matters for in-place updates) is not documented in the sources I read.

## 4. Maintenance: release history, commit cadence, contributors, stars, issues, responsiveness

### Takeaway
Very high-velocity, effectively single-maintainer development. About 2,050 commits by thejaustin since 2026-02-23, with 464 commits in October 2026 and 282 in November 2026. There are hundreds of CI-generated pre-releases (about 580 GitHub releases inferred).

The most recent build is **pre-release 13.7.0.r3460 (2026-11-29)** and the last master commit is **2026-11-30**. The last non-pre-release "stable" is unclear: GitHub's "Latest" badge shows v13.6.0.r2551 (2026-09-13), while tag v13.7.0.r2735 is titled "Stable Release" (2026-10-03).

Issue throughput is high: 548 closed vs 53 open on 2026-12-03. The README says a stable release is coming "soon" and that the focus has moved to stability.

### Cited Findings
**Commits per month on master** (committer date, includes inherited history; thejaustin's work starts 2026-02-23):

| Month | Commits |
|---|---|
| 2025-10 | 42 |
| 2025-11 | 79 |
| 2025-12 | 41 |
| 2026-01 | 24 |
| 2026-02 | 64 |
| 2026-03 | 167 |
| 2026-04 | 156 |
| 2026-05 | 200 |
| 2026-06 | 141 |
| 2026-07 | 165 |
| 2026-08 | 188 |
| 2026-09 | 329 |
| 2026-10 | 464 |
| 2026-11 | 282 |

- Commits landed on 74 distinct days between 2026-09-01 and 2026-11-30 — [git history](https://github.com/thejaustin/ShizukuPlus/commits/master)
- Latest master commit: 2026-11-30 17:05 −0600, "Update copyright notice in NOTICE file". The repo was last pushed 2026-12-01T12:28Z — [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); GitHub search API

**Contributors** (git shortlog):
- thejaustin: 1,871 + 187 commits under two emails.
- Inherited: RikkaW/Rikka about 800, thedjchi/Alex about 215.
- Minor human contributors since 2025: Figim 31 (translations), vvb2060 15, Daniel JB Clark 11, Ryfter 11, Kevin Doremy 6, Enursha 2, a few others with 1–2.
- Bots: google-labs-jules[bot] 21, dependabot 3.
- November 2026: 285 commits by thejaustin and 3 by dependabot, i.e. no other human committers.
- [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); [README contributors](https://github.com/thejaustin/ShizukuPlus)

**AI co-development:** AI_ATTRIBUTIONS.md says the repo "is co-developed by Justin Austin… in collaboration with advanced AI coding assistants":
- Claude Code: "April 2026 – September 2026 (~500+ commits)", covering core architecture, Binder IPC refactor, Drop-In variant and Sentry.
- Google Antigravity: Android 16/17 compatibility, SU Bridge, ADB networking.
- Google Jules: binder security tokens, tests.
- [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md)

**Releases and tags:**
- The git repo has 631 tags. The GitHub releases page paginates to page 58, which suggests about 570–580 releases. All 10 releases on page 1 are pre-releases, published by CI ("github-actions") — [Releases](https://github.com/thejaustin/ShizukuPlus/releases); [releases/latest](https://github.com/thejaustin/ShizukuPlus/releases/latest)
- Version series by tag date:
  - Pre-Shizuku+ thedjchi tags, e.g. v13.5.0.r1205-thedjchi-beta (2025-11-18).
  - **v2026.1.0 / v2026.1.1** (2026-03-18): "ShizukuPlus v2026.1.0 – Security & UI Improvements".
  - **v13.6.0.rNNNN** pre-release stream (March–September 2026).
  - **v13.6.1** (2026-05-01): "AICore+ stubs, Binder Firewall, and release v13.6.1".
  - **v13.6.0.r2551** (2026-09-13): shown as GitHub "Latest"; its only change was a CI action upgrade.
  - **v14.0.0.r2663–r2668** (2026-09-24): briefly, then relabelled to 13.7.0 (the r2735 notes mention "'new in v13.7.0' label corrections (was 'new in v14')").
  - **v13.7.0.r2735 / r2737** (2026-10-03): "Shizuku+ v13.7.0.r2735 — Stable Release", about 25 bug fixes.
  - **13.7.0.rNNNN** pre-releases from 2026-09-25 to 2026-11-29: 105 tags.
  - [git tags](https://github.com/thejaustin/ShizukuPlus/tags); [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735)
- Tags per month in 2026: Feb 11, Mar 39, Apr 62, May 18, Jun 58, Jul 81, Aug 121, Sep 131, Oct 31, Nov 49 — [git tags](https://github.com/thejaustin/ShizukuPlus/tags)
- Most recent pre-releases (from the releases page):

| Version | Date | Notes |
|---|---|---|
| 13.7.0.r3460 | 2026-11-29 | boot/reconnect fixes, PR unit-test gate |
| 13.7.0.r3459 | 2026-11-28 | M3 Expressive toggles |
| 13.7.0.r3458 | 2026-11-28 | 9 dependency updates |
| 13.7.0.r3453 | 2026-11-28 | Device Owner can restore wireless debugging after reboot |
| 13.7.0.r3445 | 2026-11-24 | |
| 13.7.0.r3395 / r3392 / r3390 / r3379 | 2026-11-21 | |
| 13.7.0.r3370 | 2026-11-20 | |

  [Releases](https://github.com/thejaustin/ShizukuPlus/releases)
- **Conflict on the current stable:** GitHub's /releases/latest resolves to v13.6.0.r2551 (2026-09-13). Tag v13.7.0.r2735 (2026-10-03) is titled "Stable Release", but GitHub does not show it as Latest, so it may have been re-flagged as a pre-release or removed. The README banner says: "Stable Release is heading your way... soon... have had some more issues creep up… Pre-releases are back in the meantime… Releases have been, and will be less frequent as I'm doing more local testing." — [releases/latest](https://github.com/thejaustin/ShizukuPlus/releases/latest); [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735); [README](https://github.com/thejaustin/ShizukuPlus)
- Feature status (2026-11-28): "New features are postponed while I work on [stability]". Postponed: "New Plus APIs, module and plugin support, per-app firewall, more themes" — [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**Popularity:**
- 1,971 stars and 108 forks on 2026-12-03 (GitHub search API).
- A search-engine snapshot of the maintainer's profile showed about 1,320 stars at an earlier, undated point — [thejaustin profile via search](https://github.com/thejaustin)

**Issues:**
- 53 open, 548 closed (2026-12-03). The API `open_issues_count` of 69 also includes open PRs.
- Issue numbers reach #733 (opened 2026-12-02).
- Recent issues are labelled (type, module, area, device, flavor, priority).
- Bots send needs-info reminders and auto-label.
- [Issues](https://github.com/thejaustin/ShizukuPlus/issues); [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed); [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- **Responsiveness examples:**
  - #671 (crash opening appearance settings in r3257, tagged 2026-11-09) closed 2026-11-10.
  - #668 (cannot change wireless ADB port) closed 2026-11-10.
  - #667 and #666 (Native Pairing Unavailable loop / false positive on S22 One UI 8) closed 2026-11-03/04.
  - #687 (accent colour broken) closed 2026-11-24.
  - [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed)
- **CI:** PR checks run Spotless, Android lint, JVM unit tests and a debug build. The main build adds emulator smoke tests and an R8 release smoke test. Gitleaks/TruffleHog secret scanning, Dependabot and CODEOWNERS are in place. The maintainer admits Detekt is not run in CI and there are only about 35 test files — [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- An XDA "[ROOT ALTERNATIVE] Shizuku, Wireless ADB, Dhizuku, Non-Root Apps" thread (page 11) reportedly has a post announcing ShizukuPlus as a hobby project, noting development slowed "due to a new job", with a link to an r/MorpheApp Reddit discussion. Seen only in a search summary (page returned 403); undated, unverified — [XDA thread p.11](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-11)

### Inferences
- This is the most actively developed Shizuku fork by commit volume. Bus factor is about 1: one human, heavily AI-assisted.
- The cadence is pre-release-driven. Users who want a vetted "stable" are effectively on a September/October 2026 build, or have to follow pre-releases.
- The XDA "slowed due to a new job" remark, if accurate, probably predates the September–November 2026 surge. The git data show no slowdown through November 2026.

### Gaps
- No exact GitHub release count, asset download counts or median issue first-response time; the REST API was blocked and the page did not render asset lists.
- No way to verify why v13.7.0.r2735 "Stable" is not GitHub's Latest.

## 5. Reliability: bugs, crashes, battery, Android 14–17 and OEM compatibility, user reports

### Takeaway
Shizuku+ targets Android 7 through 17 (SDK 37). It has Android 16 Local Network Protection and Android 17 hidden-API `deviceId` handling, adapted from Nightzuku via thedjchi and added 2026-07-17.

Reliability is the project's acknowledged weak point:
- Pairing on Samsung One UI 7/8 is "where most new reports come from".
- Dhizuku mode has open bugs, including a high-priority **data-loss** bug (#688: Dhizuku workaround wiped a Secure Folder; the guard is on master but not released as of 2026-11-28).
- Many crash and UI-glitch reports were filed and fixed quickly in October–November 2026.

Independent user experience is mixed and sparse:
- F-Droid forum (2026-07): "still on alpha".
- Japanese blog (2026-10): "did not work in my environment due to errors… too many features".
- I found no battery-drain reports.

### Cited Findings
**Android versions:**
- "Android 7 or newer · supports up to Android 17 (SDK 37)". On Android 16+ the app requests Local Network Protection. On Android 17 it "handles the hidden-API `deviceId` change". [README](https://github.com/thejaustin/ShizukuPlus)
- Commit "fix: Android 17 support – local-network perms, hidden-API compat shims, mDNS-resolved pairing host" (2026-07-17). Credit goes to Nightzuku (kerneldroid) as origin and LandonMoran for on-device A17 verification. [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); [README](https://github.com/thejaustin/ShizukuPlus)
- Android 16 ART VerifyError (rish, SU Bridge, third-party Shizuku) fixed in the 2026-10-03 stable (#537, #544). [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735)
- Still open or unreproduced:
  - rish VerifyError on Galaxy S25 Ultra / Android 17 (#659)
  - Android 17 secondary-profile authorized apps not yet verified (#728, opened 2026-12-01)
  - Android 17 discovery UX (#727)
  - [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md); [Issues](https://github.com/thejaustin/ShizukuPlus/issues)
- Android 14 and 15: no version-specific problems documented, except Samsung One UI 7 / Android 15 pairing (#654, closed 2026-10-31). [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed)

**OEM skins:**
- **Samsung One UI:**
  - "Pairing is the biggest source of reports, mostly on Samsung One UI 7/8: pairing notification not detected, a false 'Native Pairing Unavailable' (the JNI fix landed on master), a loop after a restart when using TCP mode, and a custom port that may not stick. These four reports are closed, but pairing is still where most new reports come from on Samsung." [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
  - Also: Samsung "Sleeping apps" froze the Watchdog (#415, fixed); negative-padding crash on S24 Ultra (#556, fixed 2026-10-03); One UI 8 Dhizuku authorization regression (#670, open); "One ui style is not working" (#643, closed 2026-10-28). [README](https://github.com/thejaustin/ShizukuPlus); [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735); [Issues](https://github.com/thejaustin/ShizukuPlus/issues)
- **Xiaomi HyperOS/MIUI:** MIUI crash bugs (#241, #242; possibly stale, spring 2026); HyperOS status-bar overlap fixed (#529, 2026-10-03); a Xiaomi tester for A16/17 fixes (#317, #323). Service Doctor checks Xiaomi/HyperOS autostart. [README](https://github.com/thejaustin/ShizukuPlus); [tag v13.7.0.r2735](https://github.com/thejaustin/ShizukuPlus/releases/tag/v13.7.0.r2735)
- **Pixel:**
  - Pixel 9a testing for A16/17 (#317, #323).
  - Pixel 9 on A17: wireless ADB custom port not persisting (#668, closed 2026-11-10).
  - Pixel Launcher monochrome icon fix (#530).
  - Japanese blogger on a Pixel 10 / Android 17 QPR1 could not get it to run.
  - Sources: [README](https://github.com/thejaustin/ShizukuPlus); [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed); [note.com, 2026-10-03](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)
- **ColorOS/OxygenOS:** Service Doctor checks their autostart settings. I found no OEM-specific bug reports. [README](https://github.com/thejaustin/ShizukuPlus)
- **Motorola:** a Moto G Power (A16) crash was reproduced by a reporter (#649). [README](https://github.com/thejaustin/ShizukuPlus)

**Crashes and bugs:**
- 192 commits since 2026-02-23 mention "crash" in the message. [git history](https://github.com/thejaustin/ShizukuPlus/commits/master)
- Sentry crash reporting was integrated 2026-03-09, and Claude Code "resolved over 30 distinct Sentry crash classes". [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md)
- Closed crash issues in late October and November 2026: #639 "Crash immediately", #646 "Crashing", #671 "crashes when trying to open appearance settings" (r3257). [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed)
- Open issues on 2026-12-03 include:
  - #718 "Dhizuku not working" (2026-11-29)
  - #717 "Bugou tudo" (Portuguese for "it all bugged out")
  - #704, in Arabic: "The app doesn't work on my phone"
  - #686 "Error"
  - #688 "13.7.0.r3346 DHIZUKU WORKAROUND WIPES SECURE FOLDER!", labelled priority: high, type: data-loss (2026-11-18)
  - #669 "Start with root not working"
  - #700 Capsule nav bar labels cut off
  - [Issues](https://github.com/thejaustin/ShizukuPlus/issues)

**Battery:**
- There are no battery-drain issues among the visible open or closed issues. Battery-related commits are about detecting battery optimization and Battery Saver interfering with the Watchdog and boot start, for example 2026-11-20: "Doctor suggests a fix when Battery Saver is on with Watchdog or Start on Boot – Battery Saver defers the restart alarms so the service can stay stopped after a lock". [git history](https://github.com/thejaustin/ShizukuPlus/commits/master)
- The Watchdog uses WorkManager plus alarms. "Alarm timing under aggressive battery saving depends on the phone." [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)

**User anecdotes (not verified):**
- F-Droid forum, GreenMystic, 2026-07-01, testing forks on a Vivo Y100 / Android 15: ShizukuPlus is an "unofficial fork by TheJaustin… Giving additional feature like Proxy (Bridge) to restricted file DIR etc… UI Revamped… Still on alpha expect bug & / not working at all… Developed by human & AI (Claude)". The same poster concluded stock RikkaApps was the most stable and compatible. [F-Droid Forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- note.com (Japanese), 2026-10-03, Pixel 10 / Android 17 QPR1: "Too many features have been added, making it confusing… too many settings for people who just want to use Shizuku… It did not work in my environment due to errors, so it is unreviewed." The author recommended d4rken-org/porter instead. [note.com](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)
- Technastic's setup guide (2026-11-22) gives no negative findings and says it tested the app, but names no device. [Technastic](https://technastic.com/shizuku-plus-features-setup-guide/)

### Inferences
- Shizuku+ is a riskier choice than stock or thedjchi for users who want the plain service to "just work", especially on Samsung (pairing) and anyone enabling Dhizuku Mode (Secure Folder / work profile conflicts and data-loss risk). Fixes ship within days, but often only as pre-releases.
- There is no evidence of systemic battery drain. That is absence of reports, not proof.

### Gaps
- I could not retrieve any Reddit or Telegram user discussion. The Reddit criticism of AI-written code that the note.com author mentions was about Shevery, not Shizuku+.
- There are no quantitative crash-rate figures; Sentry data is private.
- There are no ColorOS/OxygenOS-specific user reports.

## 6. Distribution channels

### Takeaway
The only official channel is GitHub Releases, with up to four APK variants per release. Releases are mostly pre-releases built by CI. I found no F-Droid, IzzyOnDroid or Google Play listing. Obtainium/ObtainX can track the GitHub releases, but users must allow pre-releases to get current builds. The app also checks for updates itself.

### Cited Findings
- "Get the latest release from GitHub Releases… New builds go out as pre-releases first (labelled Pre-release on GitHub); stable releases follow." [README](https://github.com/thejaustin/ShizukuPlus)
- Releases are published by "github-actions". Recent releases show "Assets 6", while the older Latest (r2551) shows 4. [Releases](https://github.com/thejaustin/ShizukuPlus/releases); [releases/latest](https://github.com/thejaustin/ShizukuPlus/releases/latest)
- The README, docs and FORK_MIGRATION.md never mention F-Droid, IzzyOnDroid or Obtainium. Web searches on 2026-12-03 found no IzzyOnDroid, F-Droid or Play listing for `af.shizuku.plus.api`. [README](https://github.com/thejaustin/ShizukuPlus)
- Issue #672 "ObtainX (Same build (Different labels))" (open, 2026-11-09) shows users track it with ObtainX, an Obtainium fork. Issue #673, an option to check for updates periodically, was closed 2026-11-16. [Issues](https://github.com/thejaustin/ShizukuPlus/issues); [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed)
- Unofficial mirror: Appteka hosts "Shizuku+ 13.7.0.r3453". [Appteka](https://appteka.store/app/294r343985)
- Crowdin translation project, and README in English and Simplified Chinese. [README](https://github.com/thejaustin/ShizukuPlus)

### Inferences
- With hundreds of pre-releases (several a day at times), an Obtainium user tracking pre-releases will get very frequent updates. One that tracks only stable will be on a September–October 2026 build.

### Gaps
- The signing-certificate fingerprint is not published in the README; Canta publishes one, which compare.md cites as better practice.
- No download counts; the asset lists did not render.

## 7. Security and trust concerns

### Takeaway
It is open source (Apache-2.0) with a documented privacy policy, opt-in crash reporting, safe defaults for risky APIs, secret scanning, and unusually candid self-assessment documents.

Trust flags for a comparison:
1. Heavy AI co-development (Claude Code, Antigravity, Jules), disclosed in AI_ATTRIBUTIONS.md and noted by users.
2. A very large privileged attack surface: SU Bridge with mocked `su` success, Device Owner mode, Device Spoofing, storage proxy, "Samsung UID 1000" escalation credited in the README.
3. A single maintainer.
4. No build provenance attestation or reproducible builds, unlike thedjchi.
5. An open data-loss bug in Dhizuku Mode.
6. Banking-app and Play Protect detection reports.

### Cited Findings
- Privacy (README): "Nothing leaves your device except update checks, a public app-compatibility list from this repo and, only if you opt in, crash reports (with addresses and other apps' commands stripped) and the safety check's VirusTotal or Pithus hash lookups. Backups never carry your ADB key or the list of apps you allowed…" [README](https://github.com/thejaustin/ShizukuPlus); details in [docs/PRIVACY.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/PRIVACY.md)
- Sentry crash reporting has been in the app since 2026-03-09 ("chore: set Sentry DSN for crash reporting"). The README now calls it opt-in, and Technastic (2026-11-22) confirms "crash reporting is opt-in". [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); [Technastic](https://technastic.com/shizuku-plus-features-setup-guide/)
- SECURITY.md: private vulnerability reporting via GitHub. Only the "latest stable release" and the "latest debug / prerelease" are supported. "Shizuku+ provides access to ADB-level and/or root-level privileges, so security issues may have a high impact." [SECURITY.md](https://github.com/thejaustin/ShizukuPlus/blob/master/SECURITY.md)
- AI co-development disclosure, already cited above. An F-Droid forum user flagged it: "Developed by human & AI (Claude)". [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md); [F-Droid Forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- The README's upstream table credits "pascua28/Shizuku – Samsung UID 1000 system execution exploit" and "native Samsung System UID 1000 escalation integration". [README](https://github.com/thejaustin/ShizukuPlus)
- The SU Bridge falls back to "mocked success" for root-only operations. Magisk/BusyBox mocking is off by default. "Banking and wallet apps can flag it." [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Open issue #733 "my bank app can see my debugging settings" (2026-12-02). Closed issue #653 "Google Play Protect notification" (closed 2026-11-01). [Issues](https://github.com/thejaustin/ShizukuPlus/issues); [Closed issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue%20state%3Aclosed)
- Dhizuku Mode data-loss: "activation could wipe an existing Secure Folder (#688); a guard that refuses to activate when another user or profile exists is on master and is not yet in a release" (as of 2026-11-28). [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- Hardening and process:
  - binder security tokens (Jules)
  - a "security hardening pass + Android 17 ADB fix" commit (2026-09-18)
  - Gitleaks/TruffleHog and GitGuardian workflows, Dependabot, CODEOWNERS
  - [AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md); [git history](https://github.com/thejaustin/ShizukuPlus/commits/master); [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- Self-reported gaps compared with thedjchi: "Build provenance attestation in CI (artifact attestation). We don't do that yet." "Reproducible builds are claimed in their README… we don't claim it." The module/plugin system is refused until there is a threat model, and the maintainer wants a threat model for ShizukuX's Wi-Fi password viewer. [docs/compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)
- Earlier self-promotional over-claims were removed: the NPU stub that "reported success without doing anything", and the "Plus upgrade" badge and similar features "not backed by real features". [docs/feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)
- A third party credited for "proactive security research and stability patches" (#239). [README](https://github.com/thejaustin/ShizukuPlus)

### Inferences
- I found no evidence of malicious behaviour. The trust concerns are about provenance, surface area and code-review depth: a fast-moving, AI-heavy codebase that grants ADB/root-level power, plus features that deliberately fake or bypass system checks (mocked `su`, Device Spoofing, UID-1000 escalation).
- Conservative users may prefer stock, thedjchi or Porter. Power users get more features at a higher risk.
- The candid feature-status.md and compare.md documents count in the project's favour on transparency.

### Gaps
- No independent security audit or code review was found.
- When Sentry reporting became opt-in rather than default-on: commit history from March 2026 sets a DSN, and I did not verify the consent default in the early builds.
- APK signing-key continuity is not documented.
