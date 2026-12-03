# Shizuku Landscape and Upstream Status (as of 3 December 2026)

Method note for the report writer: GitHub REST API access (`gh api`, `api.github.com`) was blocked in this research environment. Commit, tag, and contributor data below come from **blobless `git clone`s of each public repo, run on 2026-12-03**, so they are first-hand. "Latest tag" dates are the tag's commit date from `git for-each-ref`. They usually match the GitHub Release date but are not guaranteed to, because GitHub Release objects could not be queried. Star counts come from GitHub web pages fetched on 2026-12-03 (repo pages, the forks list, and search results). "STALE" marks anything whose last activity is before 2026-06-03, i.e. more than 6 months old.

## Q1. What is the current status of upstream Shizuku (RikkaApps/Shizuku)?

### Takeaway
The upstream Shizuku app has had no release since **v13.6.0 (25 May 2025)** and no commit on `master` since **18 June 2025**: zero commits in all of 2026. It has 530 open issues and 31 open PRs. It is broken in visible ways on Android 17, and Android 17 fix PRs (from July 2026 onward) have no maintainer response. The community widely calls it unmaintained or abandoned. One small sign of life: maintainer vvb2060 committed to the separate **Shizuku-API** library repo in November 2026. That means the client API (which every fork depends on) is not fully dead, even though the manager app is.

### Cited Findings
**Repo vitals (fetched 2026-12-03)**
- 35.4k stars, 3.9k forks, **530 open issues, 31 open PRs**, 1,091 commits. The README has no deprecation or maintenance notice. The license is Apache-2.0, but the name "Shizuku", the app ID `moe.shizuku.privileged.api`, the `moe.shizuku.manager.permission.*` permissions, and the launcher icon are reserved for the official app. — [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku)
- GitHub search shows RikkaApps/Shizuku as "last updated Jun 18, 2025". — [GitHub search](https://github.com/search?q=shizuku+in%3Aname&type=repositories&s=stars&o=desc)

**Release and commit activity (git clone, 2026-12-03)**
- Latest tag **v13.6.0, 2025-05-25**. Earlier tags: v13.5.4 (2024-03-10), v13.5.3 (2023-11-25). — [RikkaApps/Shizuku tags](https://github.com/RikkaApps/Shizuku/tags)
- Last `master` commit: **b844bc4, 2025-06-18, vvb2060, "fixup! Clarify license"**. **28 commits in 2025, 0 in 2026.** The 2025 commits were a May 2025 burst by vvb2060 (Fix UB, Stop service, Add WRITE_SECURE_SETTINGS permission, Fix switch_cgroup, Remove start.sh, AGP 8.10, Enable LTO) plus Weblate translation commits. `master` is the only branch. — [RikkaApps/Shizuku commits](https://github.com/RikkaApps/Shizuku/commits/master)
- **Shizuku-API (the client library) is the exception:** 8 commits between 2026-11-10 and 2026-11-19, including vvb2060's "update AGP 9.5.0", "rish: fix release build", and "server-shared: revert 'Pass Application instead of Context to UserService'", plus outside contributions merged (e.g. #429 on 2026-11-19). The previous commit was 2025-05-29. 2.9k stars. — [RikkaApps/Shizuku-API commits](https://github.com/RikkaApps/Shizuku-API/commits/master); [GitHub search](https://github.com/search?q=shizuku+in%3Aname&type=repositories&s=stars&o=desc)

**Android 17 breakage**
- Issue **#2180 "Android 17"**, opened 2026-06-17 (Pixel 10 Pro XL, Shizuku 13.6.0, root mode), is still open with ~25 👍 and ~38 comments. Symptoms:
  - Shizuku lists **zero authorized apps**.
  - Re-authorizing apps fails, even though previously authorized apps sometimes keep working.
  - Pixel IMS lost its authorization.
  - On a OnePlus 13R with ColorOS 17, the Play Store build doesn't run and the GitHub build shows no UI.

  **No comment from RikkaW, vvb2060, or Rikka.** Users there recommend Shevery, Shizuku+, Nightzuku, and thedjchi as working on Android 17. Latest comment: 2026-11-19 (iQOO 15r). — [Issue #2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- **PR #2233 "Fix unable to get app list on Android 17"** (ipcjs, opened 2026-07-05) is still open and unmerged. On 2026-07-09 the author asked RikkaW whether the project is still maintained, then pinged vvb2060 on 2026-07-14. Neither replied. A second fix PR, **#2721 "Fix package and user enumeration on Android 17"**, was cross-linked on 2026-11-22. — [PR #2233](https://github.com/RikkaApps/Shizuku/pull/2233)
- Root cause, as documented by a fork: Android 17 changed `IPackageManager.getInstalledPackages(...)` to return `PackageInfoList` instead of `ParceledListSlice<PackageInfo>`. — [RazGame/Shizuku README](https://github.com/RazGame/Shizuku); [niait/Cinnazuku](https://github.com/niait/Cinnazuku)
- An XDA thread titled "The official Shizuku app by RikkaApps is currently broken on Android 17" points users to v13.7.0-thedjchi as a workaround. The page returned 403, so it was not read in full. — [XDA thread](https://xdaforums.com/t/the-official-shizuku-app-by-rikkaapps-is-currently-broken-on-android-17.4802680/)

**OEM skin issues**
- **ColorOS:** issue #2241, an Oppo A18 on Android 14 that pairs but hangs at "Waiting for service…", has no resolution. The official guide tells ColorOS users to disable "Permission monitoring" in Developer options. — [Issue #2241](https://github.com/RikkaApps/Shizuku/issues/2241); [Shizuku user manual](https://shizuku.rikka.app/guide/setup/)
- **ColorOS 17 / HyperOS:** these removed the "permission monitoring" toggles from Developer Options. There are also `MANAGE_DEBUGGING` `SecurityException` crashes on Android 17 QPR and 15+ when toggling wireless debugging. Fork HSSkyBoy patches both. — [HSSkyBoy/Shizuku README](https://github.com/HSSkyBoy/Shizuku)
- **One UI 8.5 beta (Samsung):** users report Shizuku and wired ADB stuck at "waiting for service". — [Samsung EU community](https://eu.community.samsung.com/t5/question/adb-not-working-properly/td-p/14627763)
- **Android 16 / One UI 8.5:** a fork exists only to fix a server startup crash (GentleClash/Shizuku, single commit 2026-07-11). — [GentleClash/Shizuku](https://github.com/GentleClash/Shizuku)
- **Chinese OEMs (Xiaomi, OPPO, Lenovo):** Shizuku dies when the USB mode is "File Transfer" and the screen turns off. Fork chaoscreater/Shizuku patches this. — [chaoscreater/Shizuku](https://github.com/chaoscreater/Shizuku)
- **Android 16+ Local Network Protection:** Shizuku+ asks for the new Local Network Protection permission so wireless-debugging discovery and pairing keep working. Upstream predates this change. — [p.codekk.com mirror of ShizukuPlus README](https://p.codekk.com/detail/6a11a2825b02fc5c75bba109)

**Play Store**
- The Play Store page (`moe.shizuku.privileged.api`) could not be fetched; only the title "Shizuku - Apps on Google Play" was returned. It is therefore still listed.
- A third-party aggregator says the Play listing shows **13.6.0.r1086**, "updated January 17, 2026". r1086 matches the v13.6.0 "Bump version" commit 2650830, so this is the same 2025 code. Treat the date as unverified. — [Play listing](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api); [apkvision](https://apkvision.org/app/tools/shizuku-132146/)

**Community perception**
- Porter's author: "The original Shizuku app was no longer actively maintained." — [d4rken-org/porter](https://github.com/d4rken-org/porter)
- Japanese review (2026-10-03) says upstream is "in an abandoned state". — [note.com "There are too many Shizuku forks!"](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)
- F-Droid forum (2026-07-01) still calls vanilla the most stable and compatible, but its "maintenance level might somewhat a bit rare". — [F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- shizukudownload.com (checked 2026-11-04) lists v13.6.0 (May 2025) as the last release and #2180 as still open. — [shizukudownload.com/forks](https://shizukudownload.com/forks/)

**Platform-level risk for every Shizuku variant**
- After **CVE-2026-0073**, an adbd wireless-debugging authentication bypass fixed in the 2026-05-01 patch (CVSS 8.8 per one vendor; affects Android 14–16), an ADB maintainer proposed that adbd listen only on `wlan0`. That would remove the 127.0.0.1 loopback path that Shizuku and its forks, Termux, and LADB use to self-start without a PC.
- Reporting (Gigazine, 2026-07-29; Helentech) describes this as a proposal, not a shipped change. Its status as of December 2026 is unconfirmed. — [NVD CVE-2026-0073](https://nvd.nist.gov/vuln/detail/CVE-2026-0073); [Gigazine](https://gigazine.net/gsc_news/en/20260729-adb-may-restrict/); [drweb.de](https://www.drweb.de/android-adb-sperre-shizuku/); [Android Authority (403, cited via search)](https://androidauthority.com/google-android-on-device-adb-changes-discussion-3691371)

### Inferences
- In practice, upstream is **dormant/abandoned as an app**: 17+ months without a release, no `master` commits in 2026, and silence on the Android 17 issue and PRs. It is not formally archived, and the Nov 2026 Shizuku-API commits by vvb2060 show at least one maintainer still has access and some interest. A revival is possible but there is no evidence of one.
- On Android 17, the official build cannot be relied on, because of the authorized-app enumeration failure. This is the single biggest driver of fork adoption in H2 2026.
- The Shizuku-API protocol remains the de facto standard. Most forks keep it, so client apps are not yet fragmenting at the API level, only at the package-name/detection level (see Q3).

### Gaps
- No official RikkaApps statement on maintenance status was found.
- The current Play Store version and update date could not be verified first-hand.
- No authoritative HyperOS-specific bug report on upstream was found. HyperOS appears only in fork READMEs.
- Whether Google shipped the ADB loopback restriction (Android 17 QPR or later) is unconfirmed.

## Q2. Which notable forks and Shizuku-inspired or compatible apps exist? (master catalog)

### Takeaway
The field is large: ~3.9k direct GitHub forks of upstream, plus forks-of-forks. In practice it clusters into four lineages:
1. **thedjchi lineage:** thedjchi, then Shizuku-Next, Porter, the Shizuku+ family (ShizukuX, ShizukuTendCF, mirrors), and many small personal builds.
2. **Fresh "baseline import" forks** with no upstream git history: Nightzuku (→ Xhizuku), Shevery, Shizako, Cinnazuku, Stellar.
3. **Direct upstream patch-forks:** HSSkyBoy (from yangFenTuoZi), RazGame, GentleClash.
4. **Different mechanisms:** Sui (root, plus its active XiaoTong6666 fork), Dhizuku (Device Owner), and AxManager (an independent Shizuku-serving manager).

By activity and stars, the clearly active leaders in Dec 2026 are Shizuku-Next, Shizuku+, Shevery, Stellar, Porter, Nightzuku, and Dhizuku. thedjchi, the 2025–mid-2026 community default, is **paused**.

### Cited Findings
**Master table.** All data is from git clones and GitHub pages, 2026-12-03, unless noted. The basis column shows git lineage: "RikkaApps hist." means full upstream history, "→thedjchi" means built on thedjchi's commits, and "import" means a code import without upstream history.

| # | Project (repo) | Maintainer | Stars | Latest tag / version (date) | Last commit | Basis | One-line differentiator |
|---|---|---|---|---|---|---|---|
| 0 | **Shizuku (upstream)** [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) | RikkaW / vvb2060 | 35.4k | v13.6.0 (2025-05-25) | 2025-06-18 **STALE** | original | Reference app; broken app list on Android 17 |
| 1 | **thedjchi fork** [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | thedjchi (+ "Alex") | 7.2k | v13.7.0-thedjchi (2026-07-02) | 2026-07-14 ("indicate maintenance pause") | RikkaApps hist. | Boot auto-start that waits for Wi-Fi, TCP mode, watchdog, automation intents, stealth mode, TV/VR, MediaTek fix. **Maintenance paused** |
| 2 | **Shizuku-Next** [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) | Rushi Ranpise | 2.8k | v14.0.42-next (2026-11-30) | 2026-12-02 (895 commits in 2026) | →thedjchi | Same package as official (different signing key). Code-free automated pairing, Samsung FOTA system-UID start, no-Wi-Fi start, firewall, ADB modules, shell, file browser |
| 3 | **Shizuku+ (ShizukuPlus)** [thejaustin/ShizukuPlus](https://github.com/thejaustin/ShizukuPlus) | thejaustin | 2.0k | 13.7.0.r3460 (2026-11-29) | 2026-12-01 (2,180 commits in 2026) | →thedjchi | Root/ADB/Dhizuku unification, "Plus API" suite, per-app API scopes, One UI 8+ theming fix, Compat Hub plus a drop-in build |
| 4 | **Shevery** [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | HmnDev-Tech (identities: Landon Moran, Hmn-Dev, hamondev) | 1.8k | 15.0.r1102 (2026-11-27); 14.6.5 (2026-11-15) | 2026-12-02 | import (history starts 2026-05-15) | Compose M3 Expressive UI, "Comput" AI shell agent, Device Owner and Dhizuku provider, stealth APK, TCP/watchdog, Tasker module, biometric lock |
| 5 | **Stellar** [roro2239/Stellar](https://github.com/roro2239/Stellar) | RORO (roro2239), 晚晴, yangFenTuoZi | ~2.0k | v1.1 (101000) (2026-08-22) | 2026-10-18 | import (history starts 2025-11-12, yangFenTuoZi) | Own Stellar-API plus an optional Shizuku compat layer, tiered permissions, root→shell downgrade, dual-process guard. MPL-2.0, Chinese-first docs |
| 6 | **Porter** [d4rken-org/porter](https://github.com/d4rken-org/porter) | d4rken / Matthias Urhahn (SD Maid SE) | 369 | v0.8.2-rc0 (2026-11-09) | 2026-12-01 | →thedjchi | Minimal and "maintained". Own app ID `eu.darken.porter` plus a "Porter Compatibility" companion for Shizuku-only apps |
| 7 | **Nightzuku** [kerneldroid/Nightzuku](https://github.com/kerneldroid/Nightzuku) | kerneldroid (sole author) | 379 (330 on 2026-11-04) | v13.7.1-r65 (2026-11-30) | 2026-12-02 | import (2026-05-05 "import Shizuku baseline") | M3 Expressive, Android 16/17 SDK 37 work, ADB ZIP modules, module catalog, "nightdog" watchdog. Coexists with official |
| 8 | **Dhizuku** [iamr0s/Dhizuku](https://github.com/iamr0s/Dhizuku) | iamr0s; most 2025–26 commits by Syuugo | 4.5k | v2.13.1 (2026-11-27) | 2026-12-02 | independent | Shares **Device Owner** privileges (Dhizuku API), not ADB/shell. Different mechanism |
| 9 | **Sui** [RikkaApps/Sui](https://github.com/RikkaApps/Sui) | RikkaApps | 4.4k | v13.5.1 (2023-09-15) | 2023-09-30 **STALE** | independent (RikkaApps) | Magisk/Zygisk root module exposing the Shizuku API through a "superuser" interface; no manager app needed |
| 10 | **Sui (XiaoTong fork)** [XiaoTong6666/Sui](https://github.com/XiaoTong6666/Sui); KSU repo [KernelSU-Modules-Repo/zygisk-sui](https://github.com/KernelSU-Modules-Repo/zygisk-sui) | XiaoTong6666 (小潼) | 858 | 13.5.4.3 (tag 2025-11-17; KSU repo release commit 2026-10-12); nightly 2026-02-06 | 2026-12-01 | Sui hist. | **The de facto maintained Sui**. Listed in the official KernelSU modules repo |
| 11 | **AxManager** [fahrez182/AxManager](https://github.com/fahrez182/AxManager) | fahrez182 / FahrezRB | 1.6k | v3.0.0 (2026-10-29) | 2026-11-01 | independent codebase (history starts 2025-08-17) | App/system manager with its own API and plugins. Can "serve" Shizuku clients via "AX-Permission Intercept"; AX-Stealth mode |
| 12 | **Shizako** [cr1437/Shizako](https://github.com/cr1437/Shizako) | 初然 (cr1437) | 182 | zako4 (2026-11-22) | 2026-12-02 | import (2026-09-10 "build init") | Chinese catgirl-mascot manager. ADB/root/Dhizuku start, backup/restore, installer, API audit log; claims Dhizuku-API compatibility |
| 13 | **Xhizuku** [xeonleonreal/Xhizuku](https://github.com/xeonleonreal/Xhizuku) | xeonleonreal | 50 | v4.0.0 (2026-10-19) | 2026-11-21 | fork of Nightzuku | Onboarding wizard, Magisk-style menu, XStatus CPU/GPU notification. The author admits few updates |
| 14 | **Cinnazuku** [niait/Cinnazuku](https://github.com/niait/Cinnazuku) (identical: [DarkmoonOnDiscord/Cinnazuku](https://github.com/DarkmoonOnDiscord/Cinnazuku)) | unnamed ("Builder", "dkmmm") | 47 | "Beta" (2026-09-05) | 2026-09-05 (4 commits total) | import | Android 17 `InstalledPackagesCompat`, "iOS-style blur" UI |
| 15 | **ShizukuX** [qianyumeng0228/ShizukuX](https://github.com/qianyumeng0228/ShizukuX) | qianyumeng0228, xiaoganyu | 254 | v13.7.0.k2019 (2026-11-30) | 2026-11-30 | →Shizuku+ | Chinese-localized rename of a ShizukuPlus fork. Dhizuku, "Extra API", root compat bridge, WebUI modules |
| 16 | **HSSkyBoy fork** [HSSkyBoy/Shizuku](https://github.com/HSSkyBoy/Shizuku) | HSSkyBoy, NkBe / Neko Beillc | 266 | v13.6.2 (2026-11-08) | 2026-11-08 | RikkaApps hist. via yangFenTuoZi | Conservative fixes: SDK 37, `MANAGE_DEBUGGING` fallback, ColorOS 17/HyperOS permission decoupling, dynamic mDNS host |
| 17 | **yangFenTuoZi fork** [yangFenTuoZi/Shizuku](https://github.com/yangFenTuoZi/Shizuku) | yangFenTuoZi | 381 | v13.6.0-R4 (2025-06-21) | 2025-10-02 **STALE** | RikkaApps hist. | Predecessor of HSSkyBoy; its author also started Stellar's repo |
| 18 | **RazGame fork** [RazGame/Shizuku](https://github.com/RazGame/Shizuku) | RazGame | 31 | v13.6.0.r1369-razgame-rikka-beta (2026-11-11); v13.7.0.r1367 (2026-10-30) | 2026-11-11 | RikkaApps hist. | Minimal Android 17 patches on upstream v13.6.0 (package enumeration, protected ADB settings writes) |
| 19 | **symbuzzer fork** [symbuzzer/fork-Shizuku](https://github.com/symbuzzer/fork-Shizuku) | symbuzzer (Ali Beyaz) | 88 | v1.4.1 (2026-09-29) | 2026-10-03 | →thedjchi | "New and easy-to-use Shizuku variant"; "for my own use. Use at your own risk" |
| 20 | **OneIms Lite** [asrtroh-netizen/shizuku](https://github.com/asrtroh-netizen/shizuku) | asrtroh-netizen / OneBoard | 59 | V15.5.0 (2026-09-06) | 2026-09-06 | import "based on thedjchi" | Boot Wi-Fi auto-start fix; IMS-oriented ("OneIms Lite") |
| 21 | **pascua28 fork** [pascua28/Shizuku](https://github.com/pascua28/Shizuku) | Samuel Pascua | 50 | (no own tag) | 2025-06-28 **STALE** | RikkaApps hist. | Reverse-shell fix |
| 22 | **chaoscreater fork** [chaoscreater/Shizuku](https://github.com/chaoscreater/Shizuku) | chaoscreater | 32 | (no tags) | 2026-08-11 | →thedjchi | Fixes Shizuku dying on Xiaomi/OPPO/Lenovo with USB "File Transfer" and screen off |
| 23 | **ShizukuExt-SystemUID** [timschneeb/ShizukuExt-SystemUID](https://github.com/timschneeb/ShizukuExt-SystemUID) | timschneeb (also runs awesome-shizuku) | 29 | v13.6.0 (2026-03-05) | 2026-03-05 **STALE** | →thedjchi | Launch the Shizuku server as system UID 1000 via privilege-escalation exploits |
| 24 | **GentleClash fork** [GentleClash/Shizuku](https://github.com/GentleClash/Shizuku) | GentleClash | 19 | shizuku-fix (2026-07-11) | 2026-07-11 | RikkaApps hist. | One-commit fix for a server crash on Android 16 / One UI 8.5 |
| 25 | **ShizukuTendCF** [frdminc/ShizukuTendCF](https://github.com/frdminc/ShizukuTendCF) | frdminc (Daniel JB Clark) | 18 | 13.7.0.r3480 (2026-11-29) | 2026-12-01 | →Shizuku+ | "Fleet" build: headless start/stop broadcasts, JSON fleet profiles, **built-in trusted-signer allowlist**. Self-described as historical |
| 26 | **daemon-state-broadcast** [Batestinha/shizuku-thedjchi-daemonstatebroadcast](https://github.com/Batestinha/shizuku-thedjchi-daemonstatebroadcast) | Batestinha | 18 | v13.7.0.r1365-thedjchi (2026-09-10) | 2026-09-10 | →thedjchi | Tasker broadcasts for daemon ready/stopped; Android 17 wireless ADB pairing fix |
| 27 | **Suiku-Ultra** [JACK-cp2c/Suiku-Ultra](https://github.com/JACK-cp2c/Suiku-Ultra) | 白嬴言·沭洛曦 | 17 | r1350.1.10596 (2026-05-17) | 2026-05-17 **STALE** | RikkaApps hist. | Simplified-Chinese "moe-ified" localization only |
| 28 | **Stable-Debugg-Fix** [Zoefiro/Shizuku-Stable-Debugg-Fix](https://github.com/Zoefiro/Shizuku-Stable-Debugg-Fix) | Zoefiro | 10 | 13.7.0_DebuggFix (2026-10-09) | 2026-10-09 | →thedjchi | Forces `adbEnabled=1` so pairing works where the OS/MDM hides ADB status |
| 29 | **Shizuku-XiaomiTV** [AndroidTV-Lab/Shizuku-XiaomiTV](https://github.com/AndroidTV-Lab/Shizuku-XiaomiTV) | AndroidTV-Lab | 5 | v13.7.0-thedjchi-XiaomiTV (2026-10-20) | 2026-10-20 | →thedjchi | Xiaomi TV startup-script path fix |
| 30 | **shizuku-m** [Shinarin/shizuku-m](https://github.com/Shinarin/shizuku-m) | Shinarin ("Elysia") | 6 | v13.6.0-m1 (2026-09-20) | 2026-09-20 | RikkaApps hist. | Small personal patch set |
| 31 | **shizuqu** [bugragungoz/shizuqu](https://github.com/bugragungoz/shizuqu) | bugragungoz | 2 | — | 2026-10-30 (search page) | — | "Shizuku fork for Android 17" |

Sources for the table: each linked repo (README and git history cloned 2026-12-03); stars from [Shizuku forks list](https://github.com/RikkaApps/Shizuku/forks?include=active&page=1&period=&sort_by=stargazer_counts), [thedjchi forks list](https://github.com/thedjchi/Shizuku/forks?include=active&page=1&period=&sort_by=stargazer_counts), [search "shizuku fork"](https://github.com/search?q=shizuku+fork&type=repositories&s=stars&o=desc), [search "shizuku in:name"](https://github.com/search?q=shizuku+in%3Aname&type=repositories&s=stars&o=desc), and repo-qualified GitHub searches.

**Supporting per-project facts**
- **thedjchi:** the README says "I'm pausing maintenance for the time being, I simply haven't had time to work on this and it was a side project." It names no successor. — [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku). Technastic (updated 2026-11-10) calls Shizuku-Next the continuation of thedjchi. — [Technastic](https://technastic.com/best-shizuku-forks-android/). APKMirror carries a 13.7.0-thedjchi upload. — [APKMirror](https://www.apkmirror.com/apk/thedjchi/shizuku-thedjchi-fork/shizuku-13-7-0-thedjchi-release/shizuku-13-7-0-thedjchi-android-apk-download/)
- **Shizuku-Next:**
  - Start methods: wireless debugging (Android 11+), USB/PC, root, Samsung FOTA-agent system UID (`com.sdet.fotaagent`), a custom command start (for SMTShell on old One UI), and experimental no-Wi-Fi startup on Android 11–16.
  - Claims no telemetry, analytics, or GMS, and reproducible builds.

  — [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next). Closed issue #4 concerns USB debugging detection on Android 17 QPR1. — [shizukudownload.com](https://shizukudownload.com/forks/)
- **Porter:** created because "The original Shizuku app was no longer actively maintained"; Android 7.0+; GitHub Releases only; site at porter.darken.eu. The first Porter-specific commit ("Establish Porter standalone manager and optional Shizuku compatibility") is dated 2026-09-07. — [d4rken-org/porter](https://github.com/d4rken-org/porter); [porter.darken.eu](https://porter.darken.eu/); [XDA thread](https://xdaforums.com/t/app-7-0-porter-adb-access-for-your-apps-shizuku-fork.4802826/)
- **Shizuku+:** "Fully supported through Android 17 (SDK 37)". Open issue #659 reports a rish VerifyError on Android 17. It credits Nightzuku for its `deviceId` compatibility approach. Package `af.shizuku.plus.api`. — [shizukudownload.com](https://shizukudownload.com/forks/). Mirrors with identical history that stopped in Sept 2026: [MikasaAckerrman/ShizukuPlus](https://github.com/MikasaAckerrman/ShizukuPlus) (last 2026-09-20), [KevinDoremy/ShizukuPlus](https://github.com/KevinDoremy/ShizukuPlus) (2026-09-17), [akane599/ShizukuPlus](https://github.com/akane599/ShizukuPlus) (2026-09-19). — git clones 2026-12-03
- **Shevery:**
  - Its site advertises "Comput Agent, Device Owner & Stealth APK". — [shevery.vercel.app](https://shevery.vercel.app/)
  - TechyNoob reports Shevery 14.5.0 (versionCode 45) published 2026-10-23 and targeting Android 17. Git tags show newer 14.6.x and 15.0 builds through 2026-11-27. — [TechyNoob](https://www.techynoob.com/post.php?slug=advanced-shizuku-app)
- **Nightzuku:**
  - Package `kerneldroid.nightzuku`. The README asks derived works not to use the Shizuku name or compat stub. — [p.codekk.com mirror](https://p.codekk.com/detail/6a5e51c1564c0c1097d45d3b)
  - kerneldroid also published [Nightzuku-private](https://github.com/kerneldroid/Nightzuku-private), a public archive (37 stars, single commit 2026-07-08, tag v13.7.1.r54) of a Rust+Kotlin version. — [GitHub search](https://github.com/search?q=shizuku+fork&type=repositories&s=stars&o=desc)
  - Nightzuku has an APK on Appteka at v13.7.1.r65. — [Appteka](https://appteka.store/app/2ebr344941)
- **AxManager:** serves the Shizuku app and Shizuku clients. Some older clients need the Shizuku app installed (but not running). Features: AX-Stealth Mode, an `axsh` terminal, and plugins with a WebUI API. — [AxManager FAQ](http://axmanager.app/guide/faq.html). fahrez182 also keeps a small thedjchi-based fork, [fahrez182/Shizuku-Fork](https://github.com/fahrez182/Shizuku-Fork) (3 stars, updated Jan 2026, **STALE**). — [thedjchi forks list](https://github.com/thedjchi/Shizuku/forks?include=active&page=1&period=&sort_by=stargazer_counts)
- **Dhizuku:** "A tool that can share DeviceOwner permissions to other application"; GPL-3.0. Listed in the awesome-shizuku ecosystem as a "Shizuku-inspired" alternative. — [GitHub search](https://github.com/search?q=repo%3AHmnDev-Tech%2Fshevery+repo%3ARikkaApps%2FSui+repo%3Aiamr0s%2FDhizuku+repo%3Afahrez182%2FAxManager&type=repositories); [Sazendrak's awesome-shizuku fork](https://github.com/Sazendrak/Sazendraks-awesome-shizuku-fork)
- **Sui forks:** XiaoTong6666's zygisk-sui is listed in the official KernelSU modules repo. — [modules.kernelsu.org](https://modules.kernelsu.org/module/zygisk-sui/). [Anatdx/Sui](https://github.com/Anatdx/Sui) has only 2 commits (2026-02-07) on top of upstream (**STALE**).
- **Related, but not providers:**
  - [timschneeb/awesome-shizuku](https://github.com/timschneeb/awesome-shizuku), 11.1k stars, the curated client-app list.
  - [UrkeJH/ShizukuDhizuku-list](https://github.com/UrkeJH/ShizukuDhizuku-list), 809 stars, a Chinese list.
  - [WuDi-ZhanShen/ShizukuRunner](https://github.com/WuDi-ZhanShen/ShizukuRunner), 440 stars, last updated 2022-12-06 (**STALE**).
  - [AlexeiCrystal/termux-shizuku-tools](https://github.com/AlexeiCrystal/termux-shizuku-tools), 171 stars, Termux management scripts.

  — [GitHub search](https://github.com/search?q=shizuku+in%3Aname&type=repositories&s=stars&o=desc)
- **Third-party round-ups for cross-checking:**
  - [Technastic "10 Best Shizuku Forks"](https://technastic.com/best-shizuku-forks-android/) (published 2026-11-02, updated 2026-11-10) covers upstream, thedjchi, Shizuku Next, Porter, Shizuku+, Shevery, Shizako, Stellar, Xhizuku, Cinnazuku, and RazGame.
  - [shizukudownload.com/forks](https://shizukudownload.com/forks/) (checked 2026-11-04).
  - The [note.com review](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en) (2026-10-03, Japanese).
  - The [F-Droid forum thread](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523) (2026-07-01 / 08-16).

### Inferences
- Most "notable" forks (Shizuku-Next, Porter, Shizuku+, ShizukuX, ShizukuTendCF, and nearly all small personal builds) descend from **thedjchi's** work, not directly from RikkaApps. thedjchi's pause in July 2026 is what caused the fork explosion of H2 2026.
- By activity, Shizuku-Next (895 commits in 2026, a release every few days), Shizuku+ (2,180 commits in 2026), and Shevery (1,102 commits since May 2026) are the high-velocity projects. Porter and Nightzuku are steady. Stellar slowed after Aug 2026 (last tag 2026-08-22, last commit 2026-10-18). Xhizuku and Cinnazuku are low-activity.
- Commit volumes on Shizuku+, Shevery, and Shizuku-Next (thousands of commits in months, Codex/Jules bot branches) are consistent with heavy AI-agent-driven development. This is consistent with the community perception reported in Q5.

### Gaps
- GitHub Release objects (asset names, download counts, exact publish timestamps) could not be queried. Tags are used as a proxy.
- Telegram channels for Shizuku forks were not reachable in usable form. One gitdroid channel page had no fork mentions.
- Reddit threads were not retrievable directly. Sentiment is covered by the community-sentiment researcher.
- Non-GitHub forks (Gitee, Codeberg) were not found in searches. There may be Chinese forks distributed only via QQ groups or Coolapk that this search missed.
- Stars could not be retrieved for some small repos (Xhizuku is 50 via its page; ShizukuX is 254 via search). Stars for the DarkmoonOnDiscord Cinnazuku mirror and the zygisk-sui KSU repo are unknown.

## Q3. Do they keep Shizuku API compatibility (drop-in for App Ops, Canta, Hail, SystemUI Tuner, aShell, Swift Backup, InstallWithOptions)?

### Takeaway
Shizuku client apps find Shizuku through its package name `moe.shizuku.privileged.api` and its provider/permission. "Drop-in" therefore depends mostly on whether the fork **keeps that package ID** or ships a stub/companion that claims it. The forks fall into three groups:
- **Keep the official ID (true drop-in):** thedjchi, Shizuku-Next, HSSkyBoy, RazGame, symbuzzer, Cinnazuku. They can't coexist with official Shizuku, and the different-signature ones need an uninstall first.
- **Own ID plus an optional compat stub or companion:** Porter, Shizuku+, ShizukuX, Shevery, Shizako, Stellar, AxManager.
- **Own ID, compatibility unclear:** Nightzuku, Xhizuku.

Dhizuku is not Shizuku-API compatible at all, by design. Sui is fully Shizuku-API compatible via root.

### Cited Findings
**applicationId values below were extracted from each repo's Gradle files (git clone, 2026-12-03).**

**Keep the official package ID**
- **Upstream:** `moe.shizuku.privileged.api`. — [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku)
- **thedjchi:** `moe.shizuku.privileged.api`. Its beta "stealth mode" uses a "Shizuku stub". — [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku)
  - A ShizuCallRecorder participant says thedjchi's hidden build changes the app package but keeps the same service intent package, so it still works. — [ShizuCallRecorder #155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)
- **Shizuku-Next:** keeps `moe.shizuku.privileged.api` and the API, but "Uninstall the official Shizuku or thedjchi's fork before installing Shizuku-Next" because of a different signing key. — [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)
- **Other small forks on the official ID:** HSSkyBoy, symbuzzer, OneIms Lite (asrtroh), and Cinnazuku all keep `moe.shizuku.privileged.api`. — [HSSkyBoy/Shizuku](https://github.com/HSSkyBoy/Shizuku); [symbuzzer/fork-Shizuku](https://github.com/symbuzzer/fork-Shizuku); [niait/Cinnazuku](https://github.com/niait/Cinnazuku)
  - Cinnazuku claims "100% backward-compatible IPC interfaces". — [niait/Cinnazuku](https://github.com/niait/Cinnazuku)

**Own package ID, with a compat stub or companion**
- **Porter:** `eu.darken.porter`, plus a `moe.shizuku.privileged.api` compat module. "Apps that only support Shizuku need the Porter Compatibility companion," which replaces an installed Shizuku and carries over access choices. — [d4rken-org/porter](https://github.com/d4rken-org/porter); [porter.darken.eu](https://porter.darken.eu/)
- **Shizuku+:** `af.shizuku.plus.api` coexists with stock Shizuku. The Compat Hub and the "drop-in" build register `moe.shizuku.privileged.api` and cannot be installed alongside official Shizuku. — [shizukudownload.com](https://shizukudownload.com/forks/)
  - A Dhizuku sub-app `af.shizuku.plus.dhizuku` also exists. — [thejaustin/ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)
- **ShizukuX:** `xyz.shizuku.extra.api` plus a `moe.shizuku.privileged.api` variant and `af.shizuku.x.dhizuku`. Claims "100% compatible". — [qianyumeng0228/ShizukuX](https://github.com/qianyumeng0228/ShizukuX)
- **Shevery:**
  - Main app: `com.hamondev.shevery`.
  - The repo also builds modules with applicationId `moe.shizuku.privileged.api` (the Shizuku stub) and `com.rosan.dhizuku` (**Dhizuku's own package name**), apparently to act as a Dhizuku provider.
  - Its site says it conflicts with official Shizuku, and Technastic says to uninstall the official manager first.

  — [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery); [Technastic](https://technastic.com/best-shizuku-forks-android/)
- **Stellar:**
  - Package `roro.stellar.manager`. Its own `Stellar-API` (JitPack), plus a Shizuku compat layer (`roro.stellar.shizuku`) that is on by default.
  - Shizuku apps work "without code changes" but must declare a `ShizukuProvider` in their manifest. Stellar also removes `rish` and Sui support.
  - F-Droid forum users report "some app failed to detect stellar".

  — [roro2239/Stellar](https://github.com/roro2239/Stellar); [F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- **Shizako:** `com.churan.shizako` with provider authority `com.churan.shizako.shizuku`. Claims apps built on `dev.rikka.shizuku:api` work unchanged, and adds a Dhizuku-API compat layer. Coexists with official. — [cr1437/Shizako](https://github.com/cr1437/Shizako)
- **AxManager:** `frb.axeron.manager`. Serves Shizuku clients via "AX-Permission Intercept". Some older clients need the official Shizuku app installed, though not running. — [AxManager FAQ](http://axmanager.app/guide/faq.html)

**Own package ID, compatibility unclear**
- **Nightzuku:** `kerneldroid.nightzuku`; installable alongside official Shizuku. — [shizukudownload.com](https://shizukudownload.com/forks/); [p.codekk.com](https://p.codekk.com/detail/6a5e51c1564c0c1097d45d3b)
- **Xhizuku:** `xeonleon.xhizuku`. The README says you "MUST UNINSTALL" official Shizuku. The page does not explicitly claim full API compatibility. — [xeonleonreal/Xhizuku](https://github.com/xeonleonreal/Xhizuku)

**Different mechanisms**
- **Sui:** exposes the same Shizuku API via a root (Magisk/Zygisk) module. XiaoTong's fork tells apps to keep using `rikka.shizuku.Shizuku` as the unified layer. — [Shizuku-API repo](https://github.com/RikkaApps/Shizuku-API) ("API and developer guide for Shizuku and Sui"); [modules.kernelsu.org](https://modules.kernelsu.org/module/zygisk-sui/)
- **Dhizuku:** a separate Dhizuku API for Device Owner sharing. — [iamr0s/Dhizuku](https://github.com/iamr0s/Dhizuku)

**Client-side friction**
- ShizuCallRecorder users note that Shizuku Next, Porter, and Shevery "may use different package names or intents". They requested configurable package-name detection. — [ShizuCallRecorder #155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)

### Inferences
- For a user who wants every existing Shizuku app (App Ops, Canta, Hail, SystemUI Tuner, aShell, Swift Backup, InstallWithOptions) to "just work", two kinds of fork are safest:
  - forks that keep `moe.shizuku.privileged.api`: Shizuku-Next, the paused thedjchi, and conservative patch forks like HSSkyBoy and RazGame;
  - forks that ship an explicit compat stub: Porter's companion, Shizuku+'s Compat Hub or drop-in build, and Shevery's stub.

  Standard clients are expected to work, but this was not verified per app.
- Apps that hard-code the official package or intent (e.g. call recorders started via intent) are most likely to break on own-ID forks without a stub.
- No source tested compatibility app by app for any fork against the named client apps. Compatibility claims are self-reported.

### Gaps
- No per-app compatibility matrix (App Ops, Canta, Hail, SystemUI Tuner, aShell, Swift Backup, InstallWithOptions) was found for any fork.
- Nightzuku's exact compat-stub behaviour and AxManager's internals are not documented in sources read.

## Q4. Which are true forks of the Shizuku codebase, which are reimplementations, and which use different mechanisms?

### Takeaway
Nearly every "Shizuku alternative" is code-derived from Shizuku: the module layout (api/manager/server/starter/shell) and `moe.shizuku.*` namespaces persist even in renamed projects. They differ in **git provenance**:
- **History-preserving forks:** thedjchi line, Shizuku-Next, Porter, Shizuku+ and ShizukuX/TendCF, HSSkyBoy, RazGame, and small builds. Their changes are auditable commit by commit.
- **"Baseline import" forks with squashed or no upstream history:** Nightzuku, Xhizuku, Shevery, Stellar, Shizako, Cinnazuku. Here the diff against upstream is harder to audit.
- **Independent mechanisms or codebases:** Sui (root module), Dhizuku (Device Owner), and AxManager (own codebase that emulates the Shizuku service).

### Cited Findings
- **History-preserving forks:** their first commit is "2017-05-24 Rikka Initial commit". This applies to thedjchi, Shizuku-Next, Porter, ShizukuPlus (and its mirrors), ShizukuX, ShizukuTendCF, HSSkyBoy, yangFenTuoZi, RazGame, symbuzzer, chaoscreater, timschneeb, GentleClash, Zoefiro, Batestinha, AndroidTV-Lab, Shinarin, Suiku-Ultra, and pascua28.
  - Shizuku-Next, Porter, ShizukuPlus, symbuzzer, chaoscreater, timschneeb and others include thedjchi's ~144 and "Alex"'s ~109 commits from 2025–2026. — git clones of the repos linked in the Q2 table, 2026-12-03
- **Import-based forks (history starts at a fresh commit):**
  - **Nightzuku:** 2026-05-05 "chore(repo): import Shizuku baseline" by kerneldroid. Xhizuku inherits this commit.
  - **Shevery:** 2026-05-15 "feat: implement bottom bar, Dhizuku mode, TCP/Watchdog toggles…"
  - **Stellar:** 2025-11-12 "Initial commit" by yangFenTuoZi. The README calls it "一个基于 Shizuku 的深度定制分支" (a deeply customized branch based on Shizuku) and keeps the `moe.shizuku.server` namespace.
  - **Shizako:** 2026-09-10 "build init". It bundles Shizuku-API under `api/` and keeps `moe.shizuku.manager` / `moe.shizuku.server` namespaces.
  - **Cinnazuku:** 2026-09-05 "Builder init".

  — [kerneldroid/Nightzuku](https://github.com/kerneldroid/Nightzuku); [xeonleonreal/Xhizuku](https://github.com/xeonleonreal/Xhizuku); [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery); [roro2239/Stellar](https://github.com/roro2239/Stellar); [cr1437/Shizako](https://github.com/cr1437/Shizako); [niait/Cinnazuku](https://github.com/niait/Cinnazuku)
- **Stellar** licenses its modifications under MPL-2.0. The original Shizuku code stays Apache-2.0. — [roro2239/Stellar](https://github.com/roro2239/Stellar)
- **Independent codebases and mechanisms:**
  - **AxManager:** history starts 2025-08-17 "Initial Commit" by fahrez182, with its own `frb.axeron.*` namespaces. — [fahrez182/AxManager](https://github.com/fahrez182/AxManager)
  - **Sui:** a RikkaApps project started 2021-01-03, separate from Shizuku. — [RikkaApps/Sui](https://github.com/RikkaApps/Sui)
  - **Dhizuku:** started 2023-04-10 by iamr0s. — [iamr0s/Dhizuku](https://github.com/iamr0s/Dhizuku)
- **Mechanisms:**
  - **Shizuku and its forks:** a server process started via ADB (wireless or USB) or root through `app_process`. — [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku)
  - **Sui:** a Zygisk/Magisk/KernelSU module (root only).
  - **Dhizuku:** shares Device Owner privileges with other apps. The setup procedure was not covered in the sources read.
  - **Shevery, Shizuku+, Shizako:** add Device Owner or Dhizuku modes on top of ADB/root. — [Technastic](https://technastic.com/best-shizuku-forks-android/); [cr1437/Shizako](https://github.com/cr1437/Shizako)
- **Extra start paths:**
  - Shizuku-Next adds Samsung system-UID (FOTA agent) and custom-command starts. — [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)
  - timschneeb's fork starts the server as UID 1000 via privilege-escalation exploits. — [timschneeb/ShizukuExt-SystemUID](https://github.com/timschneeb/ShizukuExt-SystemUID)

### Inferences
- "Reimplementation" in the strict sense (no Shizuku code) applies only to AxManager, among Shizuku-API-serving apps. Even AxManager's code-level independence is inferred from its git history and namespaces, not from a code audit. Stellar is often described as a reimplementation, but its own README calls it a customized branch.
- Import-based forks drop upstream history, so a reviewer cannot easily see what changed relative to Shizuku. That is a practical auditability downside, separate from any intent.

### Gaps
- No line-level code comparison was done to quantify how much original Shizuku code remains in Stellar, Shevery, Nightzuku, Shizako, or AxManager.

## Q5. What security concerns have been raised about any fork?

### Takeaway
No fork has a documented malware finding. The concerns are structural:
- (a) heavy AI or "vibe-coded" development of privileged software (Shizuku+, Shevery, others);
- (b) feature creep: AI agents, module runners, and file proxies running with ADB/shell privilege;
- (c) opaque provenance: squashed-history imports; Cinnazuku's anonymous one-commit dump mirrored under two accounts; Shizako's bot-only history plus a Play Protect warning;
- (d) design choices that weaken the permission model: ShizukuTendCF's hard-coded trusted-signer allowlist; Shevery building an APK under Dhizuku's package name; the Zoefiro ADB-check bypass.

The most rigorous community vetting so far (kitsumed's criteria) gave Porter the best marks but still has not endorsed any fork.

### Cited Findings
**Community vetting (kitsumed / ShizuCallRecorder)**
- In issue #155 (opened 2026-11-16, still open), maintainer kitsumed says "most new, popular Shizuku forks are AI-coded or fully vibe-coded, have weak security practices, and add too many features." He notes that ADB access is close to root.
- His criteria:
  - not 99% AI-generated;
  - safe defaults;
  - focused scope;
  - GitHub private vulnerability reporting;
  - CI builds with attestation and immutable releases;
  - reviewed PRs with tests.
- Review of Porter (2026-11-25): it has immutable releases, GitHub CI builds, build attestation, and private vulnerability reporting. Commit messages "seem AI-written". No final recommendation was made.
- A user (2026-11-25) uses Shevery, which "works but is vibe-coded throughout".

— [ShizuCallRecorder #155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)

**AI-development disclosures and perception**
- The F-Droid forum poster notes Shizuku+ is "Developed by human & AI (Claude)". The same post says "Still on alpha expect bug & / not working at all". — [F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- The note.com review mentions negative Reddit opinions on AI use in Shevery. It calls Shizuku+ and Shizuku-Next "unreviewed" and reports crashes and non-working features in both. — [note.com](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)
- Git evidence of bot-agent branches: `google-labs-jules[bot]` commits (21) in the Shizuku+ mirrors, and a `codex/repo-audit-fixes` branch in akane599/ShizukuPlus. — [akane599/ShizukuPlus](https://github.com/akane599/ShizukuPlus); [KevinDoremy/ShizukuPlus](https://github.com/KevinDoremy/ShizukuPlus)
- Stellar's repo contains `AGENTS.md` and `CLAUDE.md` agent-instruction files (git tree, 2026-12-03). — [roro2239/Stellar](https://github.com/roro2239/Stellar)

**Feature scope with privilege**
- **Shevery:** a "Comput" AI shell agent and Gemini integration. — [shevery.vercel.app](https://shevery.vercel.app/); [note.com](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)
- **Shizuku+:** a proxy bridge to restricted file directories. — [F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)
- **Shizuku-Next:** ADB modules, a firewall, and Wi-Fi credential export/import. Its README itself warns to install only trusted modules. — [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)
- **Nightzuku and Xhizuku:** a ZIP module runner. — [xeonleonreal/Xhizuku](https://github.com/xeonleonreal/Xhizuku)

**ShizukuTendCF trusted-signer allowlist**
- The README states: "this build ships a built-in trusted-signer allowlist — any app signed with the stayturgid-agent release certificate (SHA-256 `35bbc3d1…ff9b6a`) is **always** allowed Shizuku access." It also has auth-token provisioning and headless start/stop broadcasts. It now describes itself as a "historical fleet distribution". — [frdminc/ShizukuTendCF](https://github.com/frdminc/ShizukuTendCF)

**Shevery building under Dhizuku's package name**
- Shevery's repo builds an APK with applicationId `com.rosan.dhizuku`, which is Dhizuku's real package name, alongside a `moe.shizuku.privileged.api` stub (Gradle files, git clone 2026-12-03). — [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery)
- The project's commits come from four author identities (Landon Moran, Hmn-Dev, hamondev, HmnDev-Tech). — git clone 2026-12-03

**Shizako provenance and permissions**
- Repo history is only "build" and `github-actions[bot]` commits (first commit 2026-09-10 "build init").
- The README warns Play Protect may flag the app as "可能有害" (possibly harmful) and gives a signing SHA-256 to verify.
- It requests `QUERY_ALL_PACKAGES`, `WRITE_SECURE_SETTINGS`, device admin, and `STORAGE_PROXY`.
- It ships a prebuilt `rish_shizuku.dex` in the repo. Support runs through QQ groups.

— [cr1437/Shizako](https://github.com/cr1437/Shizako)

**Cinnazuku provenance**
- Two accounts (niait, 47 stars; DarkmoonOnDiscord) host byte-identical 4-commit repos ("Builder init", 2026-09-05).
- No individual author is named, and the niait page shows no releases. It nonetheless uses the official `moe.shizuku.privileged.api` package ID, contrary to upstream's request that derived works not use it.

— [niait/Cinnazuku](https://github.com/niait/Cinnazuku); [DarkmoonOnDiscord/Cinnazuku](https://github.com/DarkmoonOnDiscord/Cinnazuku); [RikkaApps/Shizuku README](https://github.com/RikkaApps/Shizuku)

**Policy-circumvention and exploit-oriented forks**
- **Zoefiro:** forces `adbEnabled` to 1 so pairing works on devices where "the operating system forcibly disables wireless debugging… (e.g., restricted profiles or MDM…)". — [Zoefiro/Shizuku-Stable-Debugg-Fix](https://github.com/Zoefiro/Shizuku-Stable-Debugg-Fix)
- **timschneeb:** the fork is "for use with privilege escalation exploits" (system UID 1000). — [timschneeb/ShizukuExt-SystemUID](https://github.com/timschneeb/ShizukuExt-SystemUID)

**Positive security signals**
- thedjchi builds use GitHub Actions with attestations. — [shizukudownload.com](https://shizukudownload.com/forks/)
- Porter documents APK verification in SECURITY.md. — [d4rken-org/porter](https://github.com/d4rken-org/porter)
- Shizuku+ routes security reports to GitHub private advisories (branch `docs/project-private-reporting`, 2026-12-01). — [thejaustin/ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)
- Shizuku-Next claims no telemetry and reproducible builds. — [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)
- Shevery has a SECURITY.md in-tree. — [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery)

**Ecosystem hygiene**
- Third-party "awesome Shizuku apps" repos are unvetted, and some entries look questionable. — [search summary of krishna3163/shizuku-apps-root-alternative and clones](https://github.com/krishna3163/shizuku-apps-root-alternative)

### Inferences
- **Lowest-risk profile by public evidence:** Porter (known developer, minimal scope, CI attestation, immutable releases), then conservative patch-forks with full history (HSSkyBoy, RazGame). These have small audiences and minimal review, but their changes are tiny and auditable.
- **Highest-scrutiny candidates:** anonymous or squashed-history drops (Cinnazuku, Shizako's bot-only history) and forks that alter the trust model (ShizukuTendCF's allowlist).
- Shevery's use of Dhizuku's real package name could conflict with or shadow a real Dhizuku install. Whether this is a benign compatibility provider or a risk was not established in sources.

### Gaps
- No independent security audit, VirusTotal analysis, or APK-vs-source reproducibility check was found for any fork.
- The Reddit threads criticizing Shevery's AI use were not located first-hand. They are referenced only via note.com.
- No reports of actual malicious behaviour by any fork were found.
