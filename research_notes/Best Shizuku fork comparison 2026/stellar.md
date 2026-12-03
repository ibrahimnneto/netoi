# Stellar (roro2239/Stellar): Shizuku-derived privileged-API manager, as of 2026-12-03

Method note: The GitHub REST API (`gh api`) was blocked for this repo in this session, and so was unauthenticated api.github.com. Repo facts come from three places: (a) a full-history `git clone` of https://github.com/roro2239/Stellar, giving commits, tags, authors and source code; (b) the github.com web pages for releases and issues, fetched 2026-12-03; (c) the GitHub search API, which did work, for stars and forks. "Verified" below means it was read from the repo, its code or its release/issue pages. "Anecdote" means a single user report.

## 1. Identity: which project is "Stellar", who maintains it, license, and fork vs. reimplementation

### Takeaway
The only "Stellar" in the Shizuku space is **roro2239/Stellar** (package `roro.stellar.manager`). It is an open-source, MPL-2.0, 100% Kotlin derivative of RikkaApps/Shizuku, built mainly by Chinese-speaking developers: roro2239/"RORO" and collaborator lovelmxa/"晚晴". It is not a GitHub "fork" (fork flag = false; the GitHub description reads "Another Shizuku impl"). The README calls it a "deeply customized fork" that keeps Shizuku's original code under Apache-2.0. Versions 1.0.0–1.0.8 were closed-source internal builds. The code was open-sourced on 2026-02-15.

### Cited Findings
- GitHub search API, queried 2026-12-03: `roro2239/Stellar`, description "Another Shizuku impl", **2,049 stars, 82 forks**, `fork: false`, license **MPL-2.0**, created **2025-11-12**, last push **2026-10-18** — [GitHub search API / repo](https://github.com/roro2239/Stellar)
- README: "Stellar is a deeply customized fork of Shizuku… Once the service is started via ADB wireless debugging or Root, apps can call APIs that require system-level permissions — without needing Root themselves." — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- License split, per the README: Stellar's modifications are MPL-2.0 and the original Shizuku code stays Apache-2.0. The repo ships `LICENSE` (MPL-2.0) and `LICENSES/Apache-2.0.txt` — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- Architecture claims: "100% Kotlin codebase", "Service layer rebuilt", "UserService rewritten" — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- Package/applicationId is `roro.stellar.manager`. It is not `moe.shizuku.privileged.api` — [manager/build.gradle](https://github.com/roro2239/Stellar/blob/main/manager/build.gradle)
- Release "v1.0.0~v1.0.8" (tag `v1.0.8(100089)`, published 2026-02-15) is headed "🎉 项目正式开源" ("project officially open-sourced"). It says 1.0.0–1.0.8 were previously **closed-source internal builds** whose code and commits are now public — [Releases page 2](https://github.com/roro2239/Stellar/releases?page=2)
- Commit authors from full git history (309 commits on `main` as of 2026-12-03):

  | Author | Commits | Notes |
  |---|---|---|
  | RORO (3431018930@qq.com) | 139 | Plus 4 as "shyu" and 2 as "shier" with the same email |
  | 晚晴 / lovelmxa | 69 + 28 + 5 | Across three identities |
  | yangFenTuoZi | 28 | Wrote the initial commits on 2025-11-12, e.g. "refactor: 彻底移除 UserService", "去除 Bugly" |
  | ItosEO | 18 + 2 | |
  | copilot-swe-agent[bot] | 4 | |
  | もないや (7fMeteor) | 4 | |
  | iuuuuuuu | 2 | |
  | 洛夕 (roro2239 noreply) | 2 | |
  | TRIM5829 | 1 | |
  | wkbin | 1 | |

  That is about 11–12 distinct humans — [commit history](https://github.com/roro2239/Stellar/commits/main)
- The API client library is a separate submodule, `roro2239/Stellar-API`, published on JitPack as `com.github.roro2239:Stellar-API`. Its tags are 1.0.1, 1.0.2 and 1.0.3 — [.gitmodules / README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Stellar-API](https://github.com/roro2239/Stellar-API)
- Several third-party forks of Stellar exist: wanan9999, flyhong666, Pankajpavan5, zjkkzk, Godhelpsme, jsonza6, Zhanfg and Kimger — [wanan9999/Stellar](https://github.com/wanan9999/Stellar); [Kimger/Stellar](https://github.com/Kimger/Stellar)
- A RootlessViPER4Android PR dated 2026-11-27 lists the known Shizuku-compatible manager packages. They include `roro.stellar.manager` (Stellar), `af.shizuku.plus.api` (Shizuku+), `kerneldroid.nightzuku` (Nightzuku), `com.churan.shizako` (Shizako), `eu.darken.porter` (Porter) and `xeonleon.xhizuku` (Xhizuku) — [rawracli/RootlessViPER4Android PR #1](https://github.com/rawracli/RootlessViPER4Android/pull/1)

### Inferences
- In practice it is a heavy rewrite of Shizuku's code under a new package name, not a thin patch set. Rebasing on upstream Shizuku is unlikely, so upstream fixes would have to be ported by hand.
- No other Android app named "Stellar" relates to Shizuku. Web searches for "Stellar" mostly return the Stellar cryptocurrency network (stellar.org) and unrelated products. The name is unambiguous within Shizuku forks.

### Gaps
- The real identity behind roro2239 is unknown. The GitHub users API was blocked, and only the display name "洛夕" and a QQ email appear in commits.
- Whether yangFenTuoZi, author of the initial commits, is still involved is unclear. That account has no commits after the initial period.

## 2. Feature list vs. stock Shizuku

### Takeaway
Stellar adds several things stock Shizuku lacks:
- a granular multi-permission model
- boot auto-start without root, via boot broadcast, accessibility service, or a TCP "pre-warm" that lets the next boot start without Wi-Fi
- a dual-process watchdog daemon
- "follow-startup" companion apps
- a privilege downgrade from root to shell
- a built-in command runner with desktop shortcuts
- an MD3 UI and in-app updates
- the deprecated `newProcess()` and runtime-permission grant/revoke APIs, brought back

It **removes rish** (Shizuku's shell for Termux etc.) and **drops Sui support**.

### Cited Findings
- **Permission system:** tiered permissions `stellar` (core API) and `follow_stellar_startup` (binds an app's lifecycle to the service), plus callbacks that tell clients whether a grant is permanent or one-time — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- **Boot startup:** "apps can attempt to auto-start at boot via boot broadcasts, accessibility service, or Root; supports pre-warming for offline startup." **TCP capability:** "start or pre-warm Stellar while connected to Wi-Fi, enabling Wi-Fi-free startup on the next boot before Wi-Fi connects" — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- **Dual-process watchdog:** "an optional daemon process lets Stellar and the daemon monitor each other and restart on abnormal termination". It was added in v1.0.14 (2026-04-06) — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Releases](https://github.com/roro2239/Stellar/releases)
- **Privilege downgrade:** a root start runs `su → libchid.so 2000 → libstellar.so`, so the service runs as uid 2000 (shell) — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- **Removed:** "rish — the built-in root shell tool from Shizuku has been removed" and "Sui — API support for Zygisk-Sui has been dropped". An open request (#116, 2026-11-30) asks to be able to use Stellar "in the terminal" — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Issues](https://github.com/roro2239/Stellar/issues)
- **Re-enabled APIs:** `newProcess()`, which Shizuku deprecated, and `grantRuntimePermission()` / `revokeRuntimePermission()` — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- **MediaTek:** the README says Stellar "fixes a critical bug in upstream v13.6.0 that prevented Shizuku from running on MediaTek devices". v1.0.17 has a further MediaTek fix (PR #71) — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Releases](https://github.com/roro2239/Stellar/releases)
- **In-app updates:** these come from the GitHub API, with a Gitee mirror for mainland China. The code queries `api.github.com/repos/roro2239/Stellar/releases/latest` and `gitee.com/api/v5/repos/su-su2239/Stellar/releases/latest` — [UpdateUtils.kt](https://github.com/roro2239/Stellar/blob/main/manager/src/main/kotlin/roro/stellar/manager/util/update/UpdateUtils.kt)
- **Command runner / "terminal-lite" features, from release notes:**
  - v1.0.11 (2026-02-21): PTY process API, persistent service logs, long-press to copy logs, a Gitee update channel, and automatic port switching for boot auto-start.
  - v1.0.15 (2026-04-25): execution popup and preset commands.
  - v1.0.18 (2026-07-24): save commands as desktop icons, a "hidden background mode", redirect-based quick authorization, a quick-enable wireless-debugging button (no trip to developer options), and the boot pre-warm mode.
  - v1.0.19 (2026-07-28): follow-start commands with an execution count, and wireless-debugging start through `su` elevation.

  — [Releases](https://github.com/roro2239/Stellar/releases)
- **UI and languages:** Material Design 3 authorization UI and onboarding, landscape layout (v1.0.10), and app-list sorting and multi-select. The Japanese, Portuguese and Spanish translations were added in v1.0.18. Locale folders shipped: ar, es, fr, ja, pt-rBR, ru, zh-rCN, zh-rHK, zh-rTW — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Releases](https://github.com/roro2239/Stellar/releases)
- **Wireless debugging:** pairing and startup pages were merged in v1.0.10, and v1.0.15 added a MIUI-specific pairing tip. The manifest requests `WRITE_SECURE_SETTINGS`, `ACCESS_LOCAL_NETWORK` (Android 17), `RECEIVE_BOOT_COMPLETED`, foreground-service permissions, an AccessibilityService and `REQUEST_INSTALL_PACKAGES` — [AndroidManifest.xml](https://github.com/roro2239/Stellar/blob/main/manager/src/main/AndroidManifest.xml); [Releases](https://github.com/roro2239/Stellar/releases)
- An XDA user summarises Stellar as a Shizuku implementation "with autostart, TCP mode and a simple terminal". This was seen only as a search-result snippet, because the XDA page returned 403 to the fetcher — [XDA root-alternative thread p.17](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-17)
- Open feature requests as of 2026-12-03:
  - #108: wait for Wi-Fi on boot, plus a Quick Settings tile
  - #102: Dhizuku-style Device Owner delegation
  - #113: Miuix UI
  - #80: START/STOP intents for automation apps
  - #81: disconnect after enabling TCP/IP

  — [Issues](https://github.com/roro2239/Stellar/issues)

### Inferences
- The feature set aims at "persistence without root": boot start, pre-warm, watchdog and anti-kill. That makes it a strong fit for users on Chinese OEM ROMs.
- Losing rish is a real regression for Termux or `adb shell`-style users, compared with upstream Shizuku and with forks that keep rish.
- There is no Quick Settings tile and no automation intents yet. Both remain open requests (#108, #80).

### Gaps
- No independent test confirms the "Wi-Fi-free next-boot" TCP pre-warm across OEMs.
- No evidence was found of Dhizuku/Device-Owner unification. That is still only feature request #102.

## 3. Shizuku API drop-in compatibility and coexistence with Shizuku

### Takeaway
Stellar has a **built-in Shizuku compatibility layer, on by default**. It reports itself as Shizuku server version 13.6 and sends a Shizuku-type binder to any app that declares Shizuku's meta-data or ShizukuProvider, so most Shizuku-API apps work unchanged. However, **apps that check whether the package `moe.shizuku.privileged.api` is installed fail**, because Stellar's package is `roro.stellar.manager`. Confirmed failures: Aurora Store, MacroDroid, De1984 and SD Maid 2/SE. The maintainers' stance is that the client app must change, not Stellar. Stellar also has its own native API library (Stellar-API), which is needed for Stellar-only features.

### Cited Findings
- From the README:
  - "Stellar ships with a built-in Shizuku compatibility layer, so apps written against the Shizuku API work with Stellar without any code changes."
  - Covered APIs: `pingBinder/getVersion/getUid`, `checkSelfPermission/requestPermission`, `newProcess`, `addUserService/removeUserService`, `transactRemote`.
  - The layer is enabled by default and can be toggled in settings.
  - It "automatically rejects requests from Shizuku Manager to avoid conflicts".

  — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md)
- **Code (verified):**
  - `ShizukuApiConstants` sets `SERVER_VERSION = 13` and `SERVER_PATCH_VERSION = 6`, and uses the binder descriptor `moe.shizuku.server.IShizukuService` and the `moe.shizuku.privileged.api.intent.extra.BINDER` extra.
  - `BinderSender` sends a Shizuku binder to apps whose meta-data has `moe.shizuku.client.V3_SUPPORT=true` or that declare a ShizukuProvider.
  - It skips apps requesting `moe.shizuku.manager.permission.MANAGER`, i.e. Shizuku Manager itself.

  — [ShizukuApiConstants.kt](https://github.com/roro2239/Stellar/blob/main/server/src/main/kotlin/roro/stellar/server/shizuku/ShizukuApiConstants.kt); [BinderSender.kt](https://github.com/roro2239/Stellar/blob/main/server/src/main/kotlin/roro/stellar/server/BinderSender.kt)
- **Code (verified):** `ShizukuServiceIntercept` implements these `IShizukuService` methods:
  - getVersion, getUid, checkPermission, getSELinuxContext
  - get/setSystemProperty, newProcess, add/removeUserService
  - requestPermission, checkSelfPermission, shouldShowRequestPermissionRationale
  - attachApplication, exit, attachUserService, dispatchPackageChanged
  - isHidden (hard-coded `false`), dispatchPermissionConfirmationResult, get/updateFlagsForUid

  It throws `SecurityException("Shizuku compat layer is disabled")` when the toggle is off — [ShizukuServiceIntercept.kt](https://github.com/roro2239/Stellar/blob/main/server/src/main/kotlin/roro/stellar/server/shizuku/ShizukuServiceIntercept.kt)
- **Issue #73** (Vivo Y100 4G, Android 15, Stellar 1.0.16; closed 2026-07-10): Aurora Store doesn't offer Shizuku as an installer, and MacroDroid and De1984 keep saying "install Shizuku". On 2026-07-11 lovelmxa explained that these apps check the installed-app list for Shizuku before requesting permission. Asking the app developers to change their code "can solve this problem". Stellar made no fix — [Issue #73](https://github.com/roro2239/Stellar/issues/73)
- **Issue #89** (Xiaomi 17 Pro, Android 17, Stellar 1.1; opened 2026-08-22): SD Maid 2/SE says "Shizuku not installed" even though the logs show Stellar sent a Shizuku binder to `eu.darken.sdmse`. The collaborator replied that it is "not caused by Stellar, contact the app developer" and closed it on 2026-08-23 — [Issue #89](https://github.com/roro2239/Stellar/issues/89)
- **v1.0.15 (2026-04-25)** fixed "some versions of MT Manager, GKD, AppOps and similar apps couldn't get permissions through the Shizuku compatibility layer". The same notes warn that ColorOS/OxygenOS "may still fail with uid permission errors". **v1.0.10 (2026-02-15)** fixed the compat layer showing "denied" after the first authorization. **v1.0.18 (2026-07-24)** fixed "Shizuku-only apps misclassified as native" — [Releases](https://github.com/roro2239/Stellar/releases)
- Open compatibility issues as of 2026-12-03:
  - #93 "MT管理器无法请求Shell" (MT Manager can't request a shell), 2026-08-27, 4 comments
  - #99 "a16 UserService通道无法握手" (UserService channel handshake fails on Android 16), 2026-09-05
  - #111 "授权np管理器无效" (authorising NP Manager doesn't work), 2026-10-10

  — [Issues](https://github.com/roro2239/Stellar/issues)
- Third-party apps are adding explicit Stellar detection. RootlessViPER4Android PR #1 (2026-11-27) switched to binder-first detection because a hardcoded `moe.shizuku.privileged.api` check made forks "look not installed" — [RootlessViPER4Android PR #1](https://github.com/rawracli/RootlessViPER4Android/pull/1)
- Native Stellar API: JitPack `com.github.roro2239:Stellar-API:latest.release` plus a `StellarProvider` in the manifest. A migration guide exists ("Migrating from Shizuku") — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [INTEGRATION_GUIDE_en.md](https://github.com/roro2239/Stellar/blob/main/INTEGRATION_GUIDE_en.md)
- Small apps that natively support "Shizuku or Stellar":
  - fuck-mi-aicr-default-browser (created 2026-09)
  - EarbudsPopup2 (2026-09)
  - OneKeyPowerSave (2026-07)

  — [XiaoLeXLDW/fuck-mi-aicr-default-browser](https://github.com/XiaoLeXLDW/fuck-mi-aicr-default-browser); [WoShiYiGeManHuaJia/EarbudsPopup2](https://github.com/WoShiYiGeManHuaJia/EarbudsPopup2); [LiceCodex/OneKeyPowerSave](https://github.com/LiceCodex/OneKeyPowerSave)

### Inferences
- **Drop-in status:** this is partial drop-in. Apps that only use the binder and permission flow of the Shizuku API should work. Apps that gate on `moe.shizuku.privileged.api` being installed fail: Aurora Store, MacroDroid, De1984, SD Maid SE, and older versions of other apps. Since Stellar uses a different package name, the same "fork not detected" problem likely affects any fork that renames its package (Shizuku+, Nightzuku).
- **Coexistence:** Stellar can be installed alongside Shizuku, since the package names differ, and it deliberately refuses to serve Shizuku Manager. Because both would push binders to the same client apps, running both services at once is likely to cause confusion. That behaviour is not documented.
- Stellar's compat layer reports version 13.6. Apps needing newer upstream Shizuku API levels (if any exist after 13.6) might see differences.

### Gaps
- I found no direct reports on these specific apps with Stellar: **Canta, Hail, SystemUI Tuner, aShell, InstallWithOptions** (App Ops is covered only by the v1.0.15 fix note). aShell relies on shell execution via Shizuku `newProcess`, which the compat layer implements, but this has not been verified.
- No documented behaviour exists for running Shizuku and Stellar services at the same time.

## 4. Maintenance: release history, commit cadence, contributors, issues, responsiveness

### Takeaway
Development was very active from November 2025 to August 2026, with 13 tags and 12 GitHub releases. It has **slowed sharply since v1.1 (2026-08-22)**. No release has shipped in the 3+ months since. Only 7 commits landed afterwards, the last on **2026-10-18** (a Gradle/Kotlin upgrade). An Android 17 wireless-debugging fix was merged on 2026-09-20 but **has not been released**. Issue triage is fast for some reports (1–7 days) but bursty, and several Sep–Dec 2026 bug reports have no maintainer reply.

### Cited Findings
- Release history. Tag dates come from git; publish dates come from the releases page, which shows no year (years inferred from tag dates):

  | Release | Date | Notes |
  |---|---|---|
  | v1.0.0–1.0.8 bundle (tag `v1.0.8(100089)`) | published 2026-02-15 | open-source debut, 11 assets |
  | v1.0.9 (100099) | 2026-02-14/15 | adds the Shizuku compat-layer toggle |
  | v1.0.10 (100109) | 2026-02-15 | |
  | v1.0.11 (100119) | 2026-02-21 | |
  | v1.0.12 (100129) | tag 2026-02-26 | no GitHub release page seen |
  | v1.0.13 (100139) | 2026-03-02 | |
  | v1.0.14 (100149) | 2026-04-06 | |
  | v1.0.15 (100150) | 2026-04-25 | |
  | v1.0.16 (100160) | 2026-04-25/26 | |
  | v1.0.17 (100170) | 2026-07-10 | |
  | v1.0.18 (100180) | 2026-07-24 | |
  | v1.0.19 (100190) | 2026-07-28 | |
  | **v1.1 (101000)** | **2026-08-22** | **marked Latest**; compile/targetSdk 37, Android 17 fixes |

  — [Releases](https://github.com/roro2239/Stellar/releases); [Releases p.2](https://github.com/roro2239/Stellar/releases?page=2); [tags](https://github.com/roro2239/Stellar/tags)
- Commits per month, by author date, from git history:

  | Month | Commits |
  |---|---|
  | 2025-11 | 27 |
  | 2025-12 | 55 |
  | 2026-01 | 20 |
  | 2026-02 | 129 (open-sourcing burst) |
  | 2026-03 | 22 |
  | 2026-04 | 13 |
  | 2026-05 | 4 |
  | 2026-06 | 2 |
  | 2026-07 | 19 |
  | 2026-08 | 14 |
  | 2026-09 | 3 |
  | 2026-10 | 1 |
  | 2026-11 | 0 |
  | 2026-12 (to the 3rd) | 0 |

  Totals: 281 commits in the last 12 months, but only 43 since 2026-06-01 — [commit history](https://github.com/roro2239/Stellar/commits/main)
- Commits after v1.1:
  - 2026-08-24/25: stability fixes by lovelmxa, and PR #90 from 7fMeteor (daemon restart logic, an anti-OEM-kill APK copy, and a tokenized content-provider connection)
  - 2026-09-18: "fix Android 17 wireless-debugging permission repeated prompts / can't discover service" (PR #101 by iuuuuuuu, merged 2026-09-20)
  - 2026-09-19: CI fix
  - 2026-10-18: Gradle 9.3 / Kotlin upgrade by ItosEO, the last commit as of 2026-12-03

  — [commit cf532c0](https://github.com/roro2239/Stellar/commit/cf532c03a0ddb705c8b0f779340bbc6a92399813); [commits](https://github.com/roro2239/Stellar/commits/main)
- Release authorship has shifted. roro2239 published v1.0.10, v1.0.11 and v1.0.16. lovelmxa published v1.0.13–v1.0.15, v1.0.17, v1.0.18 and v1.1 — [Releases](https://github.com/roro2239/Stellar/releases)
- Issues on 2026-12-03: **105 issues total, 31 open (about 74 closed)**, numbered up to #117 (issues and PRs share numbering). The newest issue is #117 (2026-12-01) — [Issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)
- Response-time samples:

  | Issue | Opened | Response / outcome |
  |---|---|---|
  | #62 | 2026-05-12 | reply + close 2026-05-19 (7 days) |
  | #76 | 2026-07-15 | reply + close 2026-07-16 (1 day) |
  | #89 | 2026-08-22 | reply + close 2026-08-23 (1 day) |
  | #86 (HyperOS Android 17) | — | closed 2026-08-22 with the v1.1 fix |
  | #61–#74 | — | many closed in one batch on 2026-07-10 alongside v1.0.17 |
  | #117 | 2026-12-01 | no reply as of 2026-12-03 |
  | #109 | 2026-10-02 | no comments shown |
  | #104 | 2026-09-22 | no comments shown |
  | #98 | 2026-09-04 | no comments shown |

  — [Issue #62](https://github.com/roro2239/Stellar/issues/62); [Issue #76](https://github.com/roro2239/Stellar/issues/76); [Issue #89](https://github.com/roro2239/Stellar/issues/89); [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2); [Issue #117](https://github.com/roro2239/Stellar/issues/117)
- Contributors: about 11–12 distinct human authors in git, plus 4 commits from copilot-swe-agent[bot] (2026-03-03). The repo also contains `CLAUDE.md` and `AGENTS.md`, which suggests AI-assisted development — [commit history](https://github.com/roro2239/Stellar/commits/main)
- Community engagement on releases: the v1.1 release drew reactions from 33 people, versus 1–12 for earlier releases — [Releases](https://github.com/roro2239/Stellar/releases)

### Inferences
- The project is in a **lull or maintenance mode** going into December 2026: no release in 103 days and no commit in 46 days. An unreleased Android 17 fix sits on `main`. That is better than abandoned, but cadence has fallen from "weekly" (Feb–Jul 2026) to "near-zero" (Sep–Dec 2026). Everything older than June 2026 should be treated as possibly stale.
- The project depends on two people, roro2239 and lovelmxa. lovelmxa has been the de-facto release manager since March 2026.

### Gaps
- Exact per-release download counts were not available (no API access, and asset lists didn't render).
- Median issue response time could not be computed without API access. The figures above are samples.

## 5. Reliability and compatibility: Android versions, OEM skins, known bugs, user sentiment

### Takeaway
Stellar targets Android 7.0–17 (minSdk 24, targetSdk 37). Its bug history clusters on Chinese OEM ROMs, where background freezers kill or freeze it: HyperOS/MIUI, ColorOS/OxygenOS and vivo. There were also Android 14+ crashes, fixed in v1.0.17, and Android 17 breakage, partly fixed in v1.1. Open problems as of 2026-12-03 include boot auto-start failing on HyperOS 3 (Android 16) and "Xiaomi Android 17 can't use". The public user anecdotes I found (XDA) are few but mildly positive. No Reddit discussion was found.

### Cited Findings
- `minSdk = 24`, `compileSdk = 37`, `targetSdk = 37`, versionName "1.1" — [build.gradle](https://github.com/roro2239/Stellar/blob/main/build.gradle)
- **Android 17 / HyperOS:**
  - v1.1 (2026-08-22) fixed the authorized-app list failing to load on Android 17 and re-authorization being needed after a restart (issue #86, Xiaomi HyperOS/Pengpai OS on Android 17).
  - #112 "小米安卓17无法使用" (Xiaomi Android 17 unusable) is open (2026-10-27).
  - The Android 17 wireless-debugging re-prompt and mDNS discovery fix (PR #101) is merged but unreleased.

  — [Releases](https://github.com/roro2239/Stellar/releases); [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2); [Issues](https://github.com/roro2239/Stellar/issues); [commit cf532c0](https://github.com/roro2239/Stellar/commit/cf532c03a0ddb705c8b0f779340bbc6a92399813)
- **HyperOS 3.0 (Android 16), issue #117, 2026-12-01, open, no reply:** this is a detailed report on a Redmi K60 Ultra running Stellar 1.1.
  - About 20 s after boot, HyperOS's `GreezeManager` freezes the Stellar process and its WorkManager wakelock.
  - The ADB-start worker times out and its JobScheduler job stays frozen, so boot auto-start "never succeeds" even with autostart, accessibility and unrestricted battery all enabled.
  - Manual start works within 2 s.

  — [Issue #117](https://github.com/roro2239/Stellar/issues/117)
- **ColorOS/OxygenOS:** the v1.0.15 notes say they "may still fail with uid permission errors". A March 2026 commit, merged 2026-08-24, copies the manager APK to `/data/local/tmp/stellar_manager_safe.apk` with the comment "防杀优化…避开国内定制 OEM 查杀（fuck ColorOS）" (anti-kill optimisation to avoid being killed by Chinese OEM ROMs) — [Releases](https://github.com/roro2239/Stellar/releases); [commit 74bc497](https://github.com/roro2239/Stellar/commit/74bc4974c0db2c601dac06fe364bee7a1f4dfa83)
- **Samsung One UI:** #68 (S23 Ultra, One UI 8.5, crashes) was closed 2026-07-10. v1.0.17 (2026-07-10) fixed "crashes on Android 14+ caused by a foreground service with no service type" (PR #72), daemon malfunctions crashing apps, boot-start crashes, and reopen-after-force-stop crashes. #69 "这个版本的闪退好逆天" ("this version's crashes are outrageous") was closed the same day — [Releases](https://github.com/roro2239/Stellar/releases); [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2)
- **Watchdog/daemon:** #64 "守护进程频繁死亡" (daemon dies frequently) was closed 2026-05-23. #97 "服务有时被关闭" (service sometimes gets killed) was closed 2026-09-19 — [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2); [Issues](https://github.com/roro2239/Stellar/issues)
- **Other open bugs as of 2026-12-03:**
  - #115: vivo ("蓝厂") Z9 Turbo+
  - #109: the "open wireless debugging settings" button doesn't navigate
  - #106: root→ADB downgrade sets the wrong groups/SELinux context
  - #100: the app must be closed and reopened repeatedly to work
  - #98: no wireless-debugging option on the start screen
  - #94: status doesn't refresh live
  - #78: the app doesn't auto-enable wireless ADB/USB debugging
  - #75: an Android 10 bug

  — [Issues](https://github.com/roro2239/Stellar/issues); [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2)
- Earlier anecdote: #87 (closed 2026-08-25), where revoking ADB authorization after start made restart impossible. It was fixed in commit abba17f on 2026-08-25, after v1.1, so it is unreleased — [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2); [commits](https://github.com/roro2239/Stellar/commits/main)
- **XDA anecdotes,** seen via search snippets only because the page returned 403:
  - One user says Stellar is "what I'm currently using on an older device and it's pretty good", but that it "allowed Shizuku to run but also not run all my apps in the background".
  - Recent posts in the same thread list Stellar alongside Shizako, Dhizuku and Shevery as alternatives to upstream Shizuku.

  — [XDA root-alternative thread p.17](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-17)
- The Shizuku+ project reportedly credits Stellar as inspiration for its granular permission system and lifecycle bindings. This was seen via a search summary, not verified on the Shizuku+ README — [thejaustin/ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)

### Inferences
- On **Pixel/AOSP-like ROMs** I found no specific complaints. Most reported failures are on Chinese OEM ROMs, which reflects both the user base (mostly Chinese, with a QQ group as the official community) and those ROMs' aggressive freezers.
- **Battery:** no reports of battery drain were found. The dual-process watchdog and boot workers could add background wakeups, but that is speculative.
- On **Android 17**, users should expect rough edges until a release after v1.1 ships PR #101.

### Gaps
- **No Reddit threads** about Stellar were found in r/androidapps, r/Android, r/fossdroid or r/AndroidQuestions. English-language community discussion appears thin.
- The XDA posts could not be read in full (HTTP 403), so the anecdotes come from search snippets and should be verified.
- There is no Telegram channel. The README says "A Telegram group may be provided in the future". The QQ group could not be checked.
- No systematic per-OEM compatibility matrix exists. Pixel and One UI on Android 16/17 have no positive confirmations beyond the closed crash reports.

## 6. Distribution channels

### Takeaway
Stellar is distributed through **GitHub Releases** (3 assets per release) and a **Gitee mirror** for mainland China, with an in-app updater for both. It is **not on the Play Store** and **not on F-Droid or IzzyOnDroid** as of 2026-12-03. Obtainium should work through the GitHub Releases source, but no official Obtainium entry was found.

### Cited Findings
- Each GitHub release has 3 assets. The open-source debut release had 11 assets (APKs for 1.0.0–1.0.8). The APK filename pattern in the build script is `stellar-v${versionName}-${variant}.apk` — [Releases](https://github.com/roro2239/Stellar/releases); [manager/build.gradle](https://github.com/roro2239/Stellar/blob/main/manager/build.gradle)
- A Gitee release mirror (`su-su2239/Stellar`) is queried by the in-app updater. v1.0.11 added a "mainland China update channel (Gitee)", and the repo has a `sync-release-gitee.yml` workflow — [UpdateUtils.kt](https://github.com/roro2239/Stellar/blob/main/manager/src/main/kotlin/roro/stellar/manager/util/update/UpdateUtils.kt); [Releases](https://github.com/roro2239/Stellar/releases)
- Issue #61, "上架至应用商店" (list on app stores), was closed 2026-08-25 with no store listing visible — [Issues p.2](https://github.com/roro2239/Stellar/issues?q=is%3Aissue&page=2)
- IzzyOnDroid's package page for `roro.stellar.manager` returned **HTTP 404** on 2026-12-03, so it is not listed — [IzzyOnDroid (404)](https://apt.izzysoft.de/fdroid/index/apk/roro.stellar.manager)
- Google Play Protect blocks or warns on install, saying "may request access to sensitive data". This was reported on a OnePlus 12 with Android 16 (#62). The maintainer said this is expected because the app obtains ADB permission, and suggested appealing to Google — [Issue #62](https://github.com/roro2239/Stellar/issues/62)

### Inferences
- With GitHub Releases plus in-app updates, Obtainium (GitHub source) is the practical tracked-update route for non-Chinese users. Tag names carry the version code in parentheses (e.g. `v1.1(101000)`), so Obtainium's version extraction may need a regex.

### Gaps
- No F-Droid main-repo listing or request was found, and no Obtainium config was found.

## 7. Security and trust concerns

### Takeaway
On the positive side, Stellar is fully open source (MPL-2.0 / Apache-2.0) with visible history, and it offers a privilege downgrade from root to shell. The concerns:
- it was closed-source until 2026-02-15 (1.0.0–1.0.8)
- there are no reproducible builds, attestations or immutable releases (a user request was closed without commitment)
- the signing key is held by a small group of maintainers
- Play Protect flags it
- most contributors are pseudonymous
- development is partly AI-assisted

No malware or backdoor reports were found.

### Cited Findings
- Issue #76 (2026-07-15) asked for CI build attestations, draft-then-publish releases and GitHub Immutable Releases. lovelmxa replied on 2026-07-16 that only collaborators (all with 2FA) can access the signing key and publish, and judged tampering risk "very low". The team planned to "try GitHub Actions for the next release build". The issue was closed with no commitment to attestations or immutable releases — [Issue #76](https://github.com/roro2239/Stellar/issues/76)
- The repo has a `manager-release.yml` workflow that builds a signed release APK on tag pushes, using keystore secrets, and uploads it as a workflow artifact. Whether the published release assets actually come from CI is not shown — [.github/workflows/manager-release.yml](https://github.com/roro2239/Stellar/blob/main/.github/workflows/manager-release.yml)
- Before 2026-02-15, versions 1.0.0–1.0.8 were "closed-source internal builds" — [Releases p.2](https://github.com/roro2239/Stellar/releases?page=2)
- Privilege downgrade: a root start can drop to uid 2000 ("for improved security"). Open issue #106 reports wrong groups/SELinux context in downgrade mode — [README_en.md](https://github.com/roro2239/Stellar/blob/main/README_en.md); [Issues](https://github.com/roro2239/Stellar/issues)
- The anti-OEM-kill change writes a world-readable (chmod 644) copy of the manager APK to `/data/local/tmp` for UserService loading. It is meant to avoid ColorOS process-killing, not malware scanners — [commit 74bc497](https://github.com/roro2239/Stellar/commit/74bc4974c0db2c601dac06fe364bee7a1f4dfa83)
- Play Protect flags it as an app that "may request access to sensitive data" (#62, 2026-05) — [Issue #62](https://github.com/roro2239/Stellar/issues/62)
- AI-assisted development: 4 copilot-swe-agent[bot] commits (2026-03-03), and `CLAUDE.md` and `AGENTS.md` in the repo root — [commit history](https://github.com/roro2239/Stellar/commits/main)
- Issue #110 (closed 2026-10-09) is an unsolicited "Technical Co-founder / CTO" pitch to the author, about re-implementing Shizuku's architecture for an "AI OS Agent". It is noise, not a security issue — [Issues](https://github.com/roro2239/Stellar/issues)

### Inferences
- Trust is comparable to other small single-team Shizuku forks. The code is auditable, but users must trust that the GitHub/Gitee APKs match the source, since there are no attestations or reproducible builds. There are two update channels (GitHub, plus a Gitee mirror under a different account name, `su-su2239`), so the in-app updater's integrity rests on both accounts.
- Like any Shizuku-class tool, Stellar holds shell-level (or, before downgrade, root) privilege and grants it to client apps. The granular permission model and one-time grants are a mild security plus over upstream Shizuku.

### Gaps
- No third-party security audit or code review of Stellar was found.
- It is not confirmed whether released APKs are signed with the same key across all versions, or whether GitHub and Gitee assets are byte-identical.
