# Shizuku-Next Wins a Fragmented Fork War

**Shizuku-Next (rushiranpise, v14.0.42-next) is the best overall Shizuku replacement in December 2026.** It is the only contender that does well on all three tests at once. Its features extend thedjchi's popular fork with stronger auto-start and recovery tools. It is updated faster than anything else, with about 42 tagged builds between 28 September and 30 November and a commit on 2 December. And it keeps the official package name `moe.shizuku.privileged.api`, so existing Shizuku apps find it without a stub, a companion app or a code change. The win is narrow. Shizuku-Next is essentially one developer, partly AI-assisted, shipping several builds a week; one November build was flagged as adware until a fix shipped the next day; and its long feature list is exactly what security-minded app developers distrust. **Porter**, from SD Maid SE developer Matthias Urhahn, is the runner-up and the right pick for anyone who ranks trust and minimalism above features. **Shevery** is the pick for maximum features, and **Sui, through XiaoTong6666's maintained fork,** is the pick for rooted phones. The choice matters because official Shizuku has not shipped since May 2025 and cannot authorize new apps on Android 17, so staying on it is no longer a safe default. The verdict rests on repository data, issue trackers and a few reviews. Nobody has published a hands-on head-to-head, an app-by-app compatibility test or a battery measurement, and Reddit, Telegram and full XDA threads could not be read.

## Upstream's Android 17 silence set off a fork stampede

The official app has not been formally abandoned, but it is dormant, and for users that amounts to the same thing. RikkaApps/Shizuku's last release is **v13.6.0 from 25 May 2025**, its last commit is from 18 June 2025, it has **no commits at all in 2026**, and it carries **530 open issues** ([RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku)). Android 17 turned that neglect into breakage. Google changed `IPackageManager.getInstalledPackages` to return a new `PackageInfoList` type. Official Shizuku swallows the resulting exception, so it **lists zero authorized apps and cannot authorize new ones**, although apps granted before the upgrade often keep working ([RikkaApps/Shizuku #1988](https://github.com/RikkaApps/Shizuku/issues/1988)). Issue #2180 has gathered Pixel, OnePlus (ColorOS 17), iQOO and Xiaomi reports since June 2026 without a maintainer reply. A community fix (PR #2233) has waited unmerged since July ([#2180](https://github.com/RikkaApps/Shizuku/issues/2180); [PR #2233](https://github.com/RikkaApps/Shizuku/pull/2233)). The one sign of life is eight November 2026 commits by maintainer vvb2060 to the separate Shizuku-API client library ([Shizuku-API commits](https://github.com/RikkaApps/Shizuku-API/commits/master)). That keeps alive the protocol every fork depends on, but it does nothing for the app.

The second shock came in July 2026, when thedjchi's fork, the community default for the previous year, paused maintenance ("I simply haven't had time to work on this") without naming a successor ([thedjchi/Shizuku](https://github.com/thedjchi/Shizuku)). Android Authority's September endorsement of it as "even better" than Shizuku was therefore already stale when it ran ([Android Authority](https://www.androidauthority.com/how-to-restart-shizuku-3708818/)). About 3,900 direct forks now exist, and the notable ones fall into four lineages ([forks list](https://github.com/RikkaApps/Shizuku/forks?include=active&page=1&period=&sort_by=stargazer_counts)):

| Lineage | Projects |
|---|---|
| Descendants of thedjchi's fork | Shizuku-Next, Porter, Shizuku+ |
| Fresh code imports with squashed history | Nightzuku, Shevery, Stellar |
| Small patch forks of upstream | HSSkyBoy, RazGame |
| Different mechanisms | Sui (root), Dhizuku (Device Owner), AxManager (independent codebase) |

The rivals are less independent than they look. The Android 17 fix began in Nightzuku and reached Porter and Shizuku-Next through thedjchi's v13.7.0. Shizuku+ and Shevery then adopted it ([d4rken-org/porter](https://github.com/d4rken-org/porter); [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus); [Shevery commit 04a9aeb](https://github.com/HmnDev-Tech/shevery/commit/04a9aebceb8ddc26d28005cb78b83d4e81b6dab6)). A flaw in that shared code could surface in all of them at once.

## Shizuku-Next wins by being both drop-in and alive

### It is the only drop-in fork still under heavy development

Compatibility is where Shizuku-Next pulls ahead structurally. Client apps usually find Shizuku by its package name. A fork that keeps `moe.shizuku.privileged.api` is therefore a true drop-in. Forks with their own package ID depend on a stub or companion APK that claims that name on their behalf ([ShizuCallRecorder #155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)). Shizuku-Next "keeps Shizuku's package name and API, so compatible apps continue to work." Because it is signed with a different key, switching to it means uninstalling official Shizuku or thedjchi's build once and then re-granting every app ([Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)). The own-ID alternatives have documented detection failures. Stellar is invisible to Aurora Store, MacroDroid, De1984 and SD Maid SE ([Stellar #73](https://github.com/roro2239/Stellar/issues/73); [Stellar #89](https://github.com/roro2239/Stellar/issues/89)). Sleep Timer could not see Shizuku+ until the app itself was patched ([sleep-timer #82](https://github.com/Xitee1/sleep-timer/issues/82)). Among same-package forks, **Shizuku-Next is the only one still under heavy development**: thedjchi has paused, and HSSkyBoy and RazGame are small patch sets.

### Its features extend thedjchi's persistence toolkit

Shizuku-Next can start in four ways. It supports wireless debugging with automated pairing, and on supported devices it reads the pairing code itself. It also supports USB, root, and **Samsung's FOTA-agent system UID**, which needs no wireless debugging at all ([Shizuku-Next features](https://github.com/rushiranpise/Shizuku-Next#features)). On top of those it adds start on boot, a watchdog with automatic recovery, TCP mode, USB-port recovery and **experimental start without Wi-Fi on Android 11–16** ([Shizuku-Next features](https://github.com/rushiranpise/Shizuku-Next#features)). The app also bundles a firewall, a shell, a file browser and an app installer. It can export saved Wi-Fi credentials, send Tasker intents and run in stealth mode. It supports experimental ADB modules with a WebUI and has Wear OS, TV and VR layouts. November releases added one-time grants and authentication before each grant ([Shizuku-Next releases](https://github.com/rushiranpise/Shizuku-Next/releases)). Android 17 has received targeted work. One fix (13 November) copes with Android 17 hiding the real state of the wireless-debugging setting. Another lets the service start before the first unlock ([Shizuku-Next commits](https://github.com/rushiranpise/Shizuku-Next/commits/master)). One verified oddity: the app still targets SDK 36, while Shevery, Nightzuku, Stellar and Shizuku+ target 37 ([manager/build.gradle](https://github.com/rushiranpise/Shizuku-Next/blob/master/manager/build.gradle)). That does not stop it running on Android 17, and users report it doing so.

### Nothing else in the field moves as fast

Rushi Ranpise took over on 26 September. The repo logged about **814 commits from then to 2 December**, from 13 human contributors, with releases built by CI every few days ([Shizuku-Next commits](https://github.com/rushiranpise/Shizuku-Next/commits/master); [releases](https://github.com/rushiranpise/Shizuku-Next/releases)). On 3 December all **11 open issues were feature requests**, against 178 closed ([issues](https://github.com/rushiranpise/Shizuku-Next/issues)).

The speed cuts both ways. Late November brought reports of a wireless-debugging prompt after every reboot, a failed start after a reboot, manual pairing going missing and a crash in the service that keeps the accessibility helper alive, most of them closed within one to three days ([issue list](https://github.com/rushiranpise/Shizuku-Next/issues?q=is%3Aissue)). The worst episode was **v14.0.34 (11 November), which 7–8 VirusTotal engines and Google Play Protect flagged as adware**. The maintainer traced it to a wrong build flag in a new packaging method and shipped a fix the next day. Every release since 14.0.36 has been scanned with VirusTotal, and v14.0.42 shows 0 of 66 engines flagging it ([#208](https://github.com/rushiranpise/Shizuku-Next/issues/208); [releases](https://github.com/rushiranpise/Shizuku-Next/releases)). A separate report came from someone reading the code rather than measuring a phone. It said the no-Wi-Fi start retried for hours without limit and suspected battery drain. v14.0.42 fixed this by capping forced attempts at three ([#302](https://github.com/rushiranpise/Shizuku-Next/issues/302); [commit 5c2302eb](https://github.com/rushiranpise/Shizuku-Next/commit/5c2302eb)). Device reports in these threads show it running on a Pixel 8 with Android 17 and on a realme GT 8 Pro with ColorOS 17 ([#208](https://github.com/rushiranpise/Shizuku-Next/issues/208)).

Momentum points the same way. Its GitHub stars roughly **doubled, from 1,407 to about 2,800, between 4 November and 3 December** ([shizukudownload.com](https://shizukudownload.com/forks/)). awesome-shizuku lists it as thedjchi's continuation ([awesome-shizuku](https://github.com/timschneeb/awesome-shizuku)). An XDA developer reportedly recommends it as the build to use with ShizuPosed; this was seen only in a search snippet ([XDA](https://xdaforums.com/t/xposed-no-root-shizuposed-xposed-via-shizuku.4795160/)).

### Trust is adequate, not exemplary

Releases are built and signed in GitHub Actions with build-provenance attestations, which record where and how each APK was built. The README claims no telemetry and reproducible builds, though no one has checked the reproducibility claim independently ([app.yml](https://github.com/rushiranpise/Shizuku-Next/blob/master/.github/workflows/app.yml); [README](https://github.com/rushiranpise/Shizuku-Next#privacy)). On the other side, its releases are not marked immutable (locked against changes after publishing), and no signing-certificate fingerprint is published. Git history shows 12 commits authored by Claude ([Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)). Lookalike "Shizuku-Next" repos also exist ([S88S/Shizuku-Next](https://github.com/S88S/Shizuku-Next)).

The most rigorous public vetting so far comes from the ShizuCallRecorder maintainer, and it passed over Shizuku-Next. Its stealth mode changes the package names used in intents, which breaks that app's detection. Its scope also runs against the reviewer's rule against "400 features unrelated to the main goal" ([ShizuCallRecorder #155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)).

Safe use follows directly from these facts. Download it only from rushiranpise's GitHub releases, run **v14.0.42 or later** before turning on no-Wi-Fi start, leave stealth mode off if you rely on intent-based apps such as call recorders, install only modules you trust (the README gives the same warning), and let each new build age a day or two before updating. Root users should also note an unreleased 2 December change that makes ADB fallback from root opt-in ([commits](https://github.com/rushiranpise/Shizuku-Next/commits/master)).

### Porter is the strongest case against this verdict

If trust outweighed everything, Porter would win. It comes from a named, long-established developer. Its releases are immutable. Its SECURITY.md publishes the signing-certificate fingerprints for both of its APKs. Its CI runs Android 17 emulator tests ([Porter SECURITY.md](https://github.com/d4rken-org/porter/blob/main/SECURITY.md); [Porter releases](https://github.com/d4rken-org/porter/releases)). On 2 December the ShizuCallRecorder maintainer said they are "considering recommending Porter as a replacement" ([Porter #163](https://github.com/d4rken-org/porter/issues/163)).

Porter loses the overall title on the other two tests. On features, it deliberately skips the no-Wi-Fi start trick, and its README tells users the service "stops when the device restarts". On activity, it is still pre-1.0, with five releases and none since 9 November. On how well it runs, Shizuku-only apps need a second "Porter Compatibility" APK, and there is little field evidence: about 27k downloads and six open issues ([Porter](https://github.com/d4rken-org/porter)).

## Every rival gives up at least one of the three tests

The first table holds verified figures from git clones, GitHub pages and shields.io badges, all taken on 3 December 2026. Release dates are tag dates, which closely track publish dates.

| Project | Package ID (how Shizuku apps reach it) | Latest release | Last commit | Stars | GitHub downloads | Open issues |
|---|---|---|---|---|---|---|
| [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) | `moe.shizuku.privileged.api`, own signing key (native drop-in) | v14.0.42-next, 30 Nov 2026 | 2 Dec 2026 | 2.8k | 563k | 11 |
| [Porter](https://github.com/d4rken-org/porter) | `eu.darken.porter` plus Porter Compatibility companion | v0.8.2-rc0, 9 Nov 2026 | 1 Dec 2026 | 369 | 27k | 6 |
| [Shevery](https://github.com/HmnDev-Tech/shevery) | `com.hamondev.shevery` plus Shizuku stub | 15.0.r1102, 27 Nov 2026 | 27 Nov 2026 | 1.8k | 213k | 6 |
| [Shizuku+](https://github.com/thejaustin/ShizukuPlus) | `af.shizuku.plus.api` plus Compat Hub, or a Drop-In build | 13.7.0.r3460 pre-release, 29 Nov 2026 | 30 Nov 2026 | 2.0k | 65k | 53 |
| [Nightzuku](https://github.com/kerneldroid/Nightzuku) | `kerneldroid.nightzuku` plus optional stub | r65, 30 Nov 2026 | 30 Nov 2026 | 379 | 20k | 0 |
| [Stellar](https://github.com/roro2239/Stellar) | `roro.stellar.manager` plus built-in compat layer | v1.1, 22 Aug 2026 | 18 Oct 2026 | 2.0k | 60k | 31 |
| [thedjchi](https://github.com/thedjchi/Shizuku) | `moe.shizuku.privileged.api` | v13.7.0-thedjchi, 2 Jul 2026 | 14 Jul 2026 (paused) | 7.2k | 753k | 89 |
| [Official Shizuku](https://github.com/RikkaApps/Shizuku) | `moe.shizuku.privileged.api` | v13.6.0, 25 May 2025 | 18 Jun 2025 | 35.4k | 5.8M | 530 |
| [Sui, XiaoTong6666 fork](https://github.com/XiaoTong6666/Sui) | Zygisk root module, no manager app | 13.5.4.3 (tag Nov 2025; KernelSU repo release Oct 2026) | 1 Dec 2026 | 858 | 2.6k | not retrieved |
| [Dhizuku](https://github.com/iamr0s/Dhizuku) | Own Device Owner API (not Shizuku-API) | v2.13.1, 27 Nov 2026 | 2 Dec 2026 | 4.5k | 221k | 2 |
| [AxManager](https://github.com/fahrez182/AxManager) | `frb.axeron.manager`, serves Shizuku clients by intercept | v3.0.0, 29 Oct 2026 | 1 Nov 2026 | 1.6k | not retrieved | not retrieved |

Download totals overstate users for projects with in-app updaters and very frequent releases. Shizuku-Next's total may also include releases inherited from thedjchi's era.

The second table is this report's judgment, inferred from the evidence above and in the sections that follow. These are not measurements.

| Project | Features | Update activity | How well it runs (compatibility, Android 17, OEM skins) | Trust and provenance | Verdict |
|---|---|---|---|---|---|
| Shizuku-Next | Very rich, focused on staying running | Very high | Good: one-APK drop-in, Android 17 fixes, regressions fixed fast; stealth mode can break intent-based apps | Medium: attested CI builds and VirusTotal scans; November false positive; releases not immutable | **Best overall** |
| Porter | Minimal by design | Moderate, pre-1.0 | Promising but thinly tested; needs a companion APK; open One UI companion bug | **Strongest in the field** | **Best minimal and trustworthy** |
| Shevery | Very rich | Very high | Mixed: most user praise, but Shizuku API deprecated, so a stub is required; recent regressions | Weak to medium | **Best for maximum features** |
| Shizuku+ | Broadest on paper, many features self-rated unverified | Very high, but pre-releases only | Weak to mixed: data-loss bug, Samsung pairing reports, failures in Dhizuku mode | Medium-low: heavy disclosed AI use, no attestation; candid docs | Tinkerers only |
| Nightzuku | Moderate; leaner since 30 November | High but solo and bursty | Unproven: small user base, but the deepest Android 17 research in the field | Mixed: best current provenance, poor history | Niche: running alongside official Shizuku |
| Stellar | Moderately rich; no rish | Low, stalled since August | Weak to mixed: apps that check for Shizuku's package fail; open HyperOS and Android 17 bugs | Medium-low | Not now |
| thedjchi | Rich | Paused | Works on Android 17, but no fixes are coming | Medium-good (attested CI) | Migrate to Shizuku-Next |
| Official Shizuku | Baseline | Dormant | Cannot authorize new apps on Android 17 | Longest track record | Only on Android 16 or earlier |
| Sui (XiaoTong6666) | Baseline Shizuku API via root | Moderate | Root only; Android 17 behaviour not researched | Medium | Pick for rooted phones |
| Dhizuku | Different scope (Device Owner) | High | Not a Shizuku replacement | Medium-good | Complement to a Shizuku fork |
| AxManager | Rich, with its own API and plugins | Moderate | No reliability evidence found | Unknown | Not enough evidence to judge |

### Shevery: the strongest challenger on features and goodwill

Shevery has the most organic user praise in upstream issue threads; one Pixel 7 owner said it "works seamlessly" on Android 17. It has a module ecosystem, 18 releases since late August and only six open issues ([#2180](https://github.com/RikkaApps/Shizuku/issues/2180); [Shevery releases](https://github.com/HmnDev-Tech/shevery/releases)). It falls short on two counts: it is moving away from Shizuku compatibility, and its trust record is weak.

Since version 14.6, released on 1 November, Shevery has **deprecated the Shizuku API**. The manager no longer holds Shizuku's legacy permission, which now lives only in a stub APK. That stub cannot be installed while official Shizuku is present ([commit 59a803a](https://github.com/HmnDev-Tech/shevery/commit/59a803a9a1b77f344e18d4ec163775a68eadab29); [stubs doc](https://github.com/HmnDev-Tech/shevery/blob/main/docs/stealth-and-stubs.md)). In practice, using Shevery with standard Shizuku apps means replacing Shizuku and trusting the stub.

Its fast releases, partly written by AI agents, have shipped regressions in core features. 14.6.0 caused System UI freezes and was hotfixed the same day. 14.6.5 broke pairing on a Galaxy S25 and a Lenovo Y700, and the break lasted until 15.0 ([Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue); [releases](https://github.com/HmnDev-Tech/shevery/releases)).

Trust flags pile up. The maintainer is pseudonymous and commits under four identities; one build target uses **Dhizuku's real package name, `com.rosan.dhizuku`**; an off-by-default content provider serves exploit-based "Activator" apps that gain privileges through system vulnerabilities; an AI shell sends commands to whichever third-party LLM service the user configures; and checks verifying which app is calling its privileged endpoints arrived only on 15 November ([Shevery](https://github.com/HmnDev-Tech/shevery); [connectors doc](https://github.com/HmnDev-Tech/shevery/blob/main/docs/shizuku-connectors.md); [Shevery commits](https://github.com/HmnDev-Tech/shevery/commits/main)). A user in the ShizuCallRecorder vetting thread summed it up: it "works just fine, but is vibe coded front to back" ([#155](https://github.com/kitsumed/ShizuCallRecorder/issues/155)).

### Shizuku+: the broadest feature list, by its maintainer's own account the shakiest

Shizuku+ has the broadest feature list and the weakest reliability record among the active forks, and its maintainer says so himself. It unifies root, ADB and Dhizuku (Device Owner) modes. It adds per-app API scopes, a "Service Doctor" that checks for OEM battery-killer settings, a "SU Bridge" that lets non-rooted apps run some root commands through Shizuku, and roughly ten extra "Plus APIs". Yet his own November status page rates many features "works with known gaps" or "unverified", and it postpones new features until stability improves ([feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)).

Almost every recent build is a CI pre-release. GitHub's "Latest" badge still points to a 13 September build ([releases/latest](https://github.com/thejaustin/ShizukuPlus/releases/latest)). The open problems are serious. Its Dhizuku "Activate now" workaround **wiped a Secure Folder on One UI 8.5** (#688), and as of 28 November the guard against a repeat was committed but unreleased; Canta and Hail return "Access Denied" in Dhizuku mode; and Samsung pairing generates most new bug reports ([#688](https://github.com/thejaustin/ShizukuPlus/issues/688); [issues](https://github.com/thejaustin/ShizukuPlus/issues)). A Japanese reviewer could not get it running on a Pixel 10 with Android 17 QPR1 ([note.com](https://note.com/detteeeeeeiu/n/n864f23c05242?hl=en)).

Its main build is about 2,000 commits by one developer working with Claude Code, Antigravity and Jules, all disclosed in an AI_ATTRIBUTIONS file. It has no build attestation ([AI_ATTRIBUTIONS.md](https://github.com/thejaustin/ShizukuPlus/blob/master/AI_ATTRIBUTIONS.md); [compare.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/compare.md)). Its candour is a genuine plus, and a "Drop-In" build under the official package name removes the compatibility problem. It is still a tinkerer's tool.

### Stellar: stalled

Stellar's design suits Chinese OEM ROMs. It has tiered permissions, a TCP "pre-warm" that allows a Wi-Fi-free start on the next boot, a dual-process watchdog and a root-to-shell privilege downgrade. Its roughly 2,000 stars are real ([Stellar README](https://github.com/roro2239/Stellar/blob/main/README_en.md)).

But it has **not released since v1.1 on 22 August**, and its last commit was on 18 October. An Android 17 wireless-debugging fix sits unreleased. 31 issues are open and several are unanswered, including HyperOS 3 boot start that "never succeeds" and a report that it is unusable on Xiaomi phones running Android 17 ([releases](https://github.com/roro2239/Stellar/releases); [#117](https://github.com/roro2239/Stellar/issues/117); [issues](https://github.com/roro2239/Stellar/issues)).

Its compatibility layer works for apps that talk to Shizuku's binder interface directly. It fails for apps that first check whether Shizuku's package is installed, and the maintainers' answer is that those apps must change ([#73](https://github.com/roro2239/Stellar/issues/73)). It also dropped rish (Shizuku's terminal shell) and Sui support. It was closed source until February 2026, and it declined to commit to build attestations ([#76](https://github.com/roro2239/Stellar/issues/76)).

### Nightzuku: the field's engine room, run by few

Nightzuku is where much of the field's technical work happens, but few people run it. Its single developer wrote the most thorough Android 17 audit in the field, covering 16 test builds of Android 17. It now ships the best release provenance of any fork: signing happens only in CI, releases carry Sigstore attestations and are immutable ([Android 17 audit](https://github.com/kerneldroid/Nightzuku/blob/main/docs/android17/README.md); [releases.md](https://github.com/kerneldroid/Nightzuku/blob/main/docs/releases.md)). On 30 November it also removed its module system to cut attack surface ([Nightzuku](https://github.com/kerneldroid/Nightzuku)).

Its history weighs against it. Its source was closed from July to October 2026. Builds r52 through r56 contained what the developer's own fix commit called a "termux tapi backdoor": any app with the package name `com.termux` could change other apps' authorization flags. It was removed on 16 October ([Nightzuku-private](https://github.com/kerneldroid/Nightzuku-private); [commit 508e5a0](https://github.com/kerneldroid/Nightzuku/commit/508e5a02019b0ca577ba18ceecf2c9197622d3e2)). With 379 stars and 20k total downloads, its empty issue tracker reflects a small audience rather than proven stability. Some releases were "verified in CI only" ([Nightzuku releases](https://github.com/kerneldroid/Nightzuku/releases)).

### thedjchi and official Shizuku: still working, but frozen

thedjchi's fork still works, including on Android 17 from v13.7.0 according to user reports. It also still has the largest audience of any fork, with 7.2k stars and 753k downloads. But its 89 open issues will not be fixed ([#1988](https://github.com/RikkaApps/Shizuku/issues/1988); [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku)). Shizuku-Next is the natural upgrade because it continues the same code under the same package name.

Official Shizuku remains defensible only on Android 16 or earlier, for users who need nothing beyond the basics. An F-Droid forum tester in July still found it "the most stable and having a outstanding compatibility" ([F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)).

### Sui, Dhizuku and AxManager: different mechanisms

These three projects work differently and answer different needs. **Sui** exposes the Shizuku API through a root module (Zygisk, loaded by Magisk or KernelSU) and needs no manager app. The original RikkaApps release dates from 2023, but **XiaoTong6666's fork** is maintained (last commit 1 December) and is listed in the official KernelSU modules repository ([XiaoTong6666/Sui](https://github.com/XiaoTong6666/Sui); [KernelSU modules](https://modules.kernelsu.org/module/zygisk-sui/)).

**Dhizuku** (v2.13.1, 27 November) shares Device Owner rights through its own API. It survives reboots without root. But setup requires removing accounts, and it covers only device-policy tasks, so it complements Shizuku rather than replacing it ([Dhizuku](https://github.com/iamr0s/Dhizuku); [Dhizuku guide](https://shizukudownload.com/dhizuku/)).

**AxManager** is the only genuinely independent codebase that serves Shizuku client apps, through what it calls "AX-Permission Intercept". Some older client apps still need the official Shizuku app installed, though not running. The research found no reliability reports to judge it on ([AxManager FAQ](http://axmanager.app/guide/faq.html)).

### Three small forks to avoid on trust grounds alone

**ShizukuTendCF** ships a built-in allowlist under which any app signed by one specific third-party certificate "is always allowed Shizuku access" ([ShizukuTendCF](https://github.com/frdminc/ShizukuTendCF)). **Cinnazuku**, which one roundup recommends as an Android 17 fix, is an anonymous four-commit code dump mirrored under two accounts that takes the official package name ([Cinnazuku](https://github.com/niait/Cinnazuku); [Technastic](https://technastic.com/best-shizuku-forks-android/)). **Shizako** has a commit history made only by automated builds, and its own README warns that Play Protect may flag it as possibly harmful ([Shizako](https://github.com/cr1437/Shizako)).

## Runner-ups by need: trust, features, root and OEM skins

No single fork fits every phone and every user. The table below names a pick for each common need, and the two OEM rows get more detail afterwards.

| Need | Pick | Why it wins this slot | Main caveat |
|---|---|---|---|
| Best overall, most users | **Shizuku-Next** | The only actively developed fork that is a one-APK drop-in; richest tools for staying running; fastest fixes | Fast churn; the November false positive; releases not immutable |
| Minimal and trustworthy | **Porter** | Named developer, immutable releases, published certificate fingerprints, Android 17 emulator tests | Pre-1.0; restart after reboot is often manual; Shizuku-only apps need the companion APK |
| Maximum features | **Shevery** (alternative: Shizuku+) | Device Owner and Dhizuku provider, AI shell, module catalog, firewall, stealth APK, weekly releases | Official Shizuku must be replaced by its stub; pseudonymous and AI-heavy; recent regressions |
| Rooted phone | **Sui, XiaoTong6666 fork** (alternative: Shizuku-Next in root mode) | No manager app; root survives reboots; listed in the official KernelSU repo | Android 17 behaviour not researched; the original Sui has been stale since 2023 |
| Samsung One UI | **Shizuku-Next** | Starting through Samsung's system UID avoids wireless debugging entirely | Avoid Shizuku+'s Dhizuku "Activate now" if you use Secure Folder |
| Xiaomi HyperOS, ColorOS and other Chinese ROMs | **Shizuku-Next**; Shizuku+ if the service keeps dying | A ColorOS 17 success report; Shizuku+'s Service Doctor checks HyperOS and ColorOS autostart settings | No fork is proven on HyperOS 3; Stellar's boot start is broken there |
| Keep official Shizuku installed alongside | **Nightzuku** | Own package name; serves the legacy Shizuku interface; attested builds | Only third parties claim coexistence, its own wiki does not; its stub conflicts with official Shizuku |
| Device-policy tasks that survive reboot, no root | **Dhizuku** | Device Owner status persists across reboots | Not the Shizuku API; setup requires removing accounts |
| Android 16 or older, basics only | Official Shizuku | Longest track record | No fixes coming; breaks after upgrading to Android 17 |

### Samsung: every fork has stumbled here

Shizuku-Next's start through Samsung's FOTA-agent system UID avoids wireless debugging entirely. A single One UI 5 report says that path failed on an older Galaxy (SM-G770F) ([Shizuku-Next README](https://github.com/rushiranpise/Shizuku-Next); [issues](https://github.com/rushiranpise/Shizuku-Next/issues?q=is%3Aissue)).

The alternatives all have open or recent Samsung-specific problems. Porter's companion "stops being recognized" by apps on One UI, and that report (#188) is still open ([Porter #188](https://github.com/d4rken-org/porter/issues/188)). Shizuku+'s maintainer says One UI 7 and 8 pairing produces most new bug reports, and its Dhizuku workaround cost one user a Secure Folder that cannot be restored from Samsung Cloud on One UI 8 and later ([feature-status.md](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md); [#688](https://github.com/thejaustin/ShizukuPlus/issues/688)). Shevery 14.6.5 broke pairing on a Galaxy S25 with One UI 9 until version 15.0 ([Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)). Even official Shizuku hangs at "waiting for service" on the One UI 8.5 beta ([Samsung community](https://eu.community.samsung.com/t5/question/adb-not-working-properly/td-p/14627763)). That pattern is why Shizuku-Next takes this slot despite its own single failed report: it is the only fork with a start path that bypasses Samsung's pairing quirks altogether.

### Xiaomi and other Chinese ROMs: the thinnest evidence, so a provisional pick

**Stellar** was designed for these ROMs and even copies its own APK to a separate folder so ColorOS's process killer does not stop it, yet on HyperOS 3 the system's freezer stops it about 20 seconds after boot, so its auto-start never completes, and that report has had no reply ([#117](https://github.com/roro2239/Stellar/issues/117)). **Shizuku-Next** has a ColorOS 17 success report but no HyperOS-specific work that the research could find ([#208](https://github.com/rushiranpise/Shizuku-Next/issues/208)). **Porter** fixed wireless debugging failing to open on Android 17 and on MIUI and HyperOS in v0.8.0-rc0, although its own MIUI and OPPO troubleshooting advice has "not yet been verified with Porter on physical devices" ([Porter releases](https://github.com/d4rken-org/porter/releases); [troubleshooting](https://porter.darken.eu/troubleshooting)). **Nightzuku** fixed a crash in October that hit Android 17 phones running HyperOS on MediaTek chips ([Nightzuku releases](https://github.com/kerneldroid/Nightzuku/releases)). **Shizuku+** is the only fork with built-in diagnostics for HyperOS, ColorOS, OxygenOS and TCL autostart settings and for Android's "phantom process killer", which makes it worth trying if the service keeps dying ([ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)). Shizuku-Next gets the provisional nod because it combines that ColorOS 17 report with the drop-in package name and the fastest fix cadence, not because it has proven itself on HyperOS. Two narrow patch forks target specific ROM bugs. HSSkyBoy's fork copes with ColorOS 17 and HyperOS removing the "permission monitoring" toggle. chaoscreater's fork stops Shizuku dying on Xiaomi, OPPO and Lenovo phones when USB is in "File Transfer" mode and the screen is off ([HSSkyBoy/Shizuku](https://github.com/HSSkyBoy/Shizuku); [chaoscreater/Shizuku](https://github.com/chaoscreater/Shizuku)).

## What the evidence can prove, and what it cannot

### Sources the research could not reach

Reddit refused automated access. XDA returned 403 errors, so XDA content here comes only from search snippets. Telegram, QQ and Coolapk groups could not be read. YouTube yielded video titles only. GitHub's API was blocked, so the figures come from git clones, GitHub web pages and shields.io badges.

### No one has compared the forks hands-on

Nobody, in this research or in its sources, installed the forks side by side. The closest thing to a hands-on comparison is one developer's July check that Shevery, Nightzuku, Shizuku+ and thedjchi all listed apps correctly on Android 17 ([#2180](https://github.com/RikkaApps/Shizuku/issues/2180)). That check predates both Shizuku-Next and Porter. The most-cited comparison site states outright, "We have not installed these forks" ([shizukudownload.com](https://shizukudownload.com/forks/)). Blogger verdicts are weak evidence. Tech Karan called Shevery "the winner" in October, then praised Porter and OmniShizuku within weeks ([Tech Karan](https://www.techkaran.com/2026/10/shevery.html)).

### Verified, inferred and unknown

The table below sorts each kind of claim in this report by how solid it is.

| Data point | Status | Basis |
|---|---|---|
| Release dates, commit counts, contributors | Verified | Git clones of each repo on 3 December 2026; tag dates stand in for publish dates |
| Stars, download totals, open-issue counts | Verified snapshot | GitHub pages and shields.io on 3 December 2026; download totals inflated by in-app updaters and frequent releases |
| Package IDs and drop-in mechanism | Verified from source | Gradle files and manifests in each repo |
| Specific incidents (adware flag, Secure Folder wipe, pairing regressions, Termux bypass) | Verified from issues and commits | Each rests on one or a few reporters |
| "Works on Android 17" | Partly verified | Project claims plus a handful of user reports per fork; no systematic test |
| Compatibility with App Ops, Canta, Hail, SystemUI Tuner, aShell, Swift Backup and InstallWithOptions | Inferred, not tested | No per-app test exists for any fork; Canta and Hail appear only in Shizuku+ Dhizuku-mode bug reports |
| Boot auto-start across OEMs | Unverified | Maintainers say "not guaranteed" ([Nightzuku wiki](https://github.com/kerneldroid/Nightzuku/wiki/Getting-Started)) or "not yet verified on a device" ([Shizuku+ status](https://github.com/thejaustin/ShizukuPlus/blob/master/docs/feature-status.md)) |
| Battery impact | Unknown | No measurement exists; Shizuku-Next #302 came from reading the code |
| No malicious behaviour in the main forks | Inferred from absence of reports | No security audit, check that published APKs match their source, or reproducibility verification for any fork |
| Community sentiment | Partial | GitHub issues, blogs and XDA snippets; Reddit and Telegram unread |
| Ratings and picks in this report | Author judgment | Synthesis of everything above |

## Conclusion

This ranking has a short shelf life. Shizuku-Next's structural edge, keeping the official package name, is already eroding as client apps switch to detecting Shizuku-compatible services by their binder interface instead of by package name. RootlessViPER4Android did this in late November precisely because hard-coded package checks made forks "look not installed" ([RootlessViPER4Android PR #1](https://github.com/rawracli/RootlessViPER4Android/pull/1)). As that practice spreads, forks with their own package IDs lose their main handicap, and trust becomes the deciding factor. That favours Porter, especially if it reaches 1.0 and lands on Google Play or F-Droid. A re-check in early 2027 is warranted.

The features that make Shizuku-Next win are also the ones most exposed to Google's next move. CVE-2026-0073 was a security flaw that let attackers bypass authentication in wireless debugging. After it was fixed, an Android ADB maintainer proposed that the ADB service listen only on the Wi-Fi interface. That would cut the local loopback path that Shizuku forks use to start themselves without a PC. No source confirms that the change has shipped ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-0073); [Gigazine](https://gigazine.net/gsc_news/en/20260729-adb-may-restrict/)). Porter's refusal to depend on unsupported tricks could age better than Shizuku-Next's no-Wi-Fi start. And because vvb2060 is active again in the Shizuku-API library, an upstream revival remains the wild card that would reset the whole field. The practical upshot: install Shizuku-Next now, keep a list of the apps you have granted so a later switch is cheap, and watch Porter.
