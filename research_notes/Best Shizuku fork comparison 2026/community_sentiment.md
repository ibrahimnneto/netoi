# Community Sentiment, Head-to-Head Comparisons and Real-World Reliability of Shizuku Forks and Alternatives (as of 3 Dec 2026)

> **Method and access notes (read first).**
> - **Reddit could not be read.** WebSearch refuses `reddit.com` ("domains are not accessible to our user agent"), and WebFetch refuses `old.reddit.com`. No Reddit quotes are included. Any Reddit sentiment in the final report must be marked unverified.
> - **XDA Forums returned HTTP 403** to direct fetches. XDA material below comes only from search-engine snippets, so it is second-hand.
> - **`gh api` and `api.github.com` were blocked** in this session. Stars, download totals and release dates come from **shields.io badges** (`img.shields.io/github/...`), which read the GitHub API live. Retrieved 3 Dec 2026.
> - **YouTube:** only titles and channel names (via oEmbed). Descriptions and comments could not be read.
> - **Most user experience evidence below comes from GitHub issue threads**, on both upstream and fork repos. They are dated and attributable, but skewed toward people with problems.
> - **"Today" is Thursday 3 Dec 2026.** Shields.io gives relative dates, converted as follows: "last Friday" ≈ 27 Nov, "last Sunday" ≈ 29 Nov, "last Monday" ≈ 30 Nov, "last Tuesday" ≈ 1 Dec, "yesterday" = 2 Dec.

## 1. Which fork do users and reviewers currently recommend, and why?

### Takeaway
There is **no consensus winner**. Recommendations split three ways:
- **Shevery** gets the most organic user praise in upstream GitHub threads, and YouTube and blog coverage favours it.
- **Shizuku-Next** (rushiranpise) is the continuation of thedjchi's fork. It is gaining fastest (stars doubled in a month) and is the build an XDA developer recommends.
- **thedjchi's fork** got the only mainstream-press endorsement (Android Authority, Sep 2026), but its maintenance is now paused, so that praise is partly stale.

Shizuku+ is recommended mainly by people who want Dhizuku and Samsung extras. Porter is recommended by those who want minimal and maintained. Stellar appears mostly in Chinese-language circles and in curated lists, not in user testimonials.

### Cited Findings

**Mainstream press**
- **Android Authority (Andy Walker, 14 Sep 2026)** recommends **thedjchi's fork** over official Shizuku. Section heading: "Shizuku is brilliant, but this fork is even better". He says its Watchdog has "already resuscitated the app on my phone more times than I can count". He praises start-on-boot, Tasker/MacroDroid start/stop intents and Stealth Mode. No device or Android version is named. — [Android Authority](https://www.androidauthority.com/how-to-restart-shizuku-3708818/)
- **That endorsement is now partly stale.** thedjchi's README now says: "I'm pausing maintenance for the time being, I simply haven't had time to work on this and it was a side project." Last release v13.7.0-thedjchi (July 2026); last commit July 2026. — [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku); shields.io badges

**Curated lists**
- **awesome-shizuku (11k stars)** says: "The official Shizuku app by RikkaApps has not been updated in over a year and is currently broken on Android 17." It also says "You should uninstall your current Shizuku version before installing any of the replacements below".
  - It lists, unranked: Porter, shevery, Shizako, thedjchi's fork ("maintenance … paused"), Shizuku Next ("continuation of thedjchi's fork"), ShizukuPlus, Stellar and Xhizuku.
  - Nightzuku is notably absent from its "Shizuku implementations" list.
  - [awesome-shizuku](https://github.com/timschneeb/awesome-shizuku)

**Shevery (user reports in upstream issue #2180)**
- JackLex07 (1 Jul 2026) recommended Shevery as an alternative to broken upstream on Android 17.
- JeffAndonuts256 (7 Jul 2026, Pixel 7) said it "works seamlessly".
- alabotski (7 Jul 2026, issue author) said Shevery "works normal" but its "last version have problems with app which should have access to shizuku".
- Source: [RikkaApps/Shizuku #2180](https://github.com/RikkaApps/Shizuku/issues/2180). Sample: 3 users.

**Shizuku+ (user report in #2180)**
- indie-dog (4 Nov 2026) said upstream "seems like it is not very actively maintained, so I suggest a fork" and reported using Shizuku+. — [RikkaApps/Shizuku #2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- A Sleep Timer issue (25 Nov 2026, Samsung Galaxy A55, One UI 9 / Android 17) said "many users have moved to the fork Shizuku+". This is the reporter's claim, not data. — [Xitee1/sleep-timer #82](https://github.com/Xitee1/sleep-timer/issues/82)

**Shizuku-Next (XDA, second-hand)**
- An XDA thread for ShizuPosed (Xposed via Shizuku), posted about mid-Nov 2026, names **rushiranpise's Shizuku-Next** as its recommended Shizuku build. It says upstream works but some privileged-API paths have known issues. It lists Shizuku-Next, Shevery and upstream as install options. Seen via search snippet only; XDA blocked direct fetch. — [XDA ShizuPosed thread](https://xdaforums.com/t/xposed-no-root-shizuposed-xposed-via-shizuku.4795160/)

**thedjchi on Android 17 (XDA, second-hand)**
- An XDA General thread, "The official Shizuku app by RikkaApps is currently broken on Android 17" (about late Sep 2026), points users to **thedjchi's v13.7.0** as "working great on A17" and advises uninstalling official first. Seen via snippet only. — [XDA thread](https://xdaforums.com/t/the-official-shizuku-app-by-rikkaapps-is-currently-broken-on-android-17.4802680/)
- In XDA's long-running "[ROOT ALTERNATIVE]" thread, commenters reportedly list Shizuku Next, Stellar, ShizukuX and others as "the best replacement for most things with not having root". They also say it is hard to tell the differences between the many forks. Snippet only. — [XDA root-alternative thread p.12](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-12), [p.17](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-17)

**Technastic "10 Best Shizuku Forks" (published 2 Nov 2026, updated 10 Nov 2026)** gives no single winner. Its quick-pick table:

| Need | Pick |
|---|---|
| Basic functionality | Original Shizuku |
| Autostart and stealth | Shizuku Next |
| Minimal and maintained | Porter |
| Advanced system controls | Shizuku+ |
| AI-assisted terminal and modules | Shevery |
| Granular permissions | Stellar |
| Modern UI and modules | Xhizuku (a Nightzuku fork) |
| Android 17 fix | Cinnazuku |
| Existing thedjchi features | thedjchi's fork |

It also says: "the best Shizuku fork is the one that works reliably with your device and the apps you use". — [Technastic](https://technastic.com/best-shizuku-forks-android/)

**Blogs and YouTube (Tech Karan, TechyNoob, others)**
- Tech Karan's blog crowns Shevery: "Forget Other Shizuku Forks, This One Is The Winner!" (28 Oct 2026). The article contains **no head-to-head**. It compares only against official Shizuku, and says the table "focuses on project features, not a guarantee that one application is more stable or secure". — [TechKaran Shevery](https://www.techkaran.com/2026/10/shevery.html)
- The same author's other posts:
  - Porter is "a promising alternative worth trying" (31 Oct 2026). — [TechKaran Porter](https://www.techkaran.com/2026/10/i-found-another-amazing-shizuku-fork.html)
  - OmniShizuku is "the Most Powerful Shizuku Fork Ever" (Nov 2026). — [TechKaran OmniShizuku](https://www.techkaran.com/2026/11/omnishizuku.html)
  - Takeaway: this creator promotes each new fork, which weakens the "winner" claims.
- TechyNoob (21 Aug 2026) tested Shevery on a Redmi Note 7 Pro (MatrixxOS, Android 16 QPR2, ADB mode). Verdict: "an interesting project for Android enthusiasts who want a modernized Shizuku experience". It warns to "expect changes and occasional compatibility issues". — [TechyNoob Shevery](https://www.techynoob.com/post.php?slug=advanced-shizuku-app)
- **YouTube titles (upload dates not retrievable):**
  - "I Tested Every Shizuku Fork: Here's The Real Winner! 🤯" (Tech Karan). Winner not retrievable. — [YouTube](https://www.youtube.com/watch?v=1-lYK6BdT-s)
  - "THIS Shizuku Fork Removes the Fear of Having to Reboot" (Doug Lynch is Explaining Android). Likely thedjchi's fork; unverified. — [YouTube](https://www.youtube.com/watch?v=Gza-gg2NewU)
  - "This Shizuku Fork is PERFECT! 🤯" (Karan Arora). — [YouTube](https://www.youtube.com/watch?v=7kJaUJz71vQ)
  - "This New Shizuku Fork Changes Everything! Shevery Review (Android 16/17 Ready)" (TechyNoob). — [YouTube](https://www.youtube.com/watch?v=xIPoiQ804HM)
  - "STOP Using Shizuku, Use THIS Instead!" (Peak Android). — [YouTube](https://www.youtube.com/watch?v=MwPoP6lJTM4)
- **Uptodown (Shevery):** 4.3★ from 6 reviews. Praise is for the Compose design. The main complaint is having to uninstall the previous Shizuku because of signature conflicts. Seen via search snippet. — [Uptodown Shevery](https://shevery.en.uptodown.com/android)
- **X/Twitter:** @Sans_Google promoted Shizuku Next's automated pairing, watchdog and batch permission management (2026). — [X post](https://x.com/Sans_Google/status/2104483331018473527)

### Inferences
- **Momentum** sits with **Shizuku-Next** (fastest star growth, daily commits, XDA developer endorsement) and **Shevery** (most organic user praise in upstream issues, heavy YouTube and blog coverage).
- **thedjchi's fork** is still the most-starred fork and the press favourite. But its paused maintenance means the community is migrating to its descendants (Shizuku-Next, Shizuku+).
- **Stellar** is cited in feature lists, not in user testimonials. English-language "I switched to Stellar and it works" reports were not found.
- **Blogger "winner" verdicts are weak evidence.** Tech Karan crowned Shevery, Porter and OmniShizuku in consecutive weeks without hands-on comparisons.

### Gaps
- No Reddit data, because access was blocked. Reddit threads in r/androidapps, r/fossdroid, r/GooglePixel, r/ShizukuforAndroid and others are likely the richest sentiment source and should be marked unverified if cited from memory.
- Full XDA thread contents (beyond snippets), Telegram groups and YouTube comments were not accessible.
- Which fork Tech Karan's "I Tested Every Shizuku Fork" video crowned is unknown.

## 2. Pain points of stock Shizuku that motivated the forks, and which fork handles each best

### Takeaway
The motivating pain points are:
- (a) **Upstream is effectively unmaintained.** Last release v13.6.0, May 2025; last commit June 2025; 530 open issues.
- (b) **Android 17 breakage.** The authorized-apps list is empty and new authorizations fail. Some devices see crashes or no UI.
- (c) **No restart after reboot**, plus Wi-Fi-dependent wireless debugging that switches off.
- (d) **Background kills by OEM battery managers.**

thedjchi's fork, and now Shizuku-Next, are the go-to for reboot and background persistence. Android 17 is handled by essentially every active fork (thedjchi 13.7.0, Shevery, Nightzuku, Shizuku+, Cinnazuku). Porter deliberately does not solve reboot persistence.

### Cited Findings

**Unmaintained upstream**
- Upstream badges (3 Dec 2026): latest release v13.6.0 (May 2025), last commit June 2025, 530 open issues. — shields.io for [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku)
- Porter's README: "The original Shizuku app was no longer actively maintained, so I started Porter to keep a minimal, stable and maintained alternative available". — [d4rken-org/porter](https://github.com/d4rken-org/porter)
- In upstream #1988 (5 Apr 2026), user jason-eu said the official project is "too big to talk to us now". He found thedjchi's devs "actually working towards fixing this issue". — [RikkaApps/Shizuku #1988](https://github.com/RikkaApps/Shizuku/issues/1988)
- No RikkaApps maintainer response is visible in #1988 or #2180. — [#1988](https://github.com/RikkaApps/Shizuku/issues/1988), [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)

**Android 17 breakage**
- **Pixel reports (17–26 Jun 2026):** about 17 users in #2180 report an empty managed-apps list on Pixel 6, 6a, 7, 8 Pro, 9, 9 Pro, 9 Pro Fold, 10, 10 Pro and 10 Pro XL.
  - Apps authorized on Android 16 keep working, but re-authorizing on 17 "just breaks" (BlueDarkUP, 19 Jun).
  - Also affected: Pixel IMS (lambdaphy) and the vvb2060/Ims tool (msilcher).
  - [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- **Non-Pixel reports (Nov 2026):**
  - OnePlus 13R on ColorOS 17: the Play Store version "doesn't run" and the GitHub version "doesn't even display the UI" (safi-ar, 4 Nov).
  - iQOO 15R on Android 17: "not working" (Arelik56, 19 Nov).
  - [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- **Root cause** (X-SCI-TECH, 14 & 20 Oct 2026): Android 17 changed `IPackageManager.getInstalledPackages` to return `PackageInfoList` instead of `ParceledListSlice`. The exception is swallowed, so the list is empty. Existing grants persist in `shizuku.json`.
  - mc-azdaja (19 Oct 2026, Xiaomi 17, HyperOS 3.0) adds that the startup binder push also fails, so client apps "stay disconnected until their activity is opened".
  - [#1988](https://github.com/RikkaApps/Shizuku/issues/1988)
- **Further upstream reports:** a crash on tapping "Start" on Android 17 QPR3 Beta 2 (#2700), and One UI 9 / Android 17 issues (#2681). Titles seen via search. — [#2700](https://github.com/RikkaApps/Shizuku/issues/2700), [#2681](https://github.com/RikkaApps/Shizuku/issues/2681)
- **Counter-evidence:** Sleep Timer's maintainer Xitee1 (25 Nov 2026) said "for me the normal Shizuku still works fine on Android 17". This is consistent with the bug affecting new authorizations and the list UI, not already-granted apps. — [sleep-timer #82](https://github.com/Xitee1/sleep-timer/issues/82)

**Which forks handle Android 17 best**
- xLexip (22 Jul 2026; developer of Adaptive Theme) tested **Shevery, Nightzuku, Shizuku+ and thedjchi/Shizuku**. "App management and listing work as expected in all four", "making the official Shizuku the only one affected". No device named. — [#2180](https://github.com/RikkaApps/Shizuku/issues/2180), [#1988](https://github.com/RikkaApps/Shizuku/issues/1988)
- thedjchi's fork was initially "not working" on Android 17 beta and stable for spookymyo (Pixel 10 Pro, 25 May), aliantonio (16 Jun) and Trina09 (20 Jun). Trina09 then reported v13.7.0-thedjchi "is working in Android 17" (2 Jul 2026). — [#1988](https://github.com/RikkaApps/Shizuku/issues/1988)
- Shizuku-Next had a closed issue about USB-debugging detection on Android 17 QPR1 (#4). — [Shizuku-Next #4](https://github.com/rushiranpise/Shizuku-Next/issues/4)
- Stellar has an open "Xiaomi Android 17 can't use it" (#112, 27 Oct 2026). — [Stellar issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)
- Cinnazuku exists specifically to fix the Android 17 package-management API change. — [Technastic](https://technastic.com/best-shizuku-forks-android/), [niait/Cinnazuku](https://github.com/niait/Cinnazuku)

**Reboot, wireless debugging and Wi-Fi**
- A Neoteo summary of Android Police's Obtainium + Shizuku setup (10 Nov 2026): "Shizuku had to be started again after the phone restarted". It also says, attributed to Android Police: "Wireless debugging can switch off after leaving the network." — [Neoteo](https://www.neoteo.com/en/how-to-set-up-obtainium-with-shizuku-on-android)
- Android Police (7 Nov 2026) notes battery settings may need changing so Android doesn't close Shizuku. Seen via search summary. — [Android Police](https://www.androidpolice.com/shizuku-obtainium-app-updates/)
- Android Authority (14 Sep 2026): stock Shizuku "struggles to stay active in the background" and "won't automatically restart after a reboot". — [Android Authority](https://www.androidauthority.com/how-to-restart-shizuku-3708818/)

**Which forks handle reboot and Wi-Fi best**
- **thedjchi's fork:** TCP mode (restart without Wi-Fi), watchdog, start/stop intents. — [Technastic](https://technastic.com/best-shizuku-forks-android/), [Android Authority](https://www.androidauthority.com/how-to-restart-shizuku-3708818/)
- **Shizuku-Next:** adds automated wireless-debugging pairing, watchdog auto-recovery and "TCP persistence". — [Technastic](https://technastic.com/best-shizuku-forks-android/), [ShizukuPlus credits table](https://github.com/thejaustin/ShizukuPlus)
- **Porter:** explicitly does **not** persist: "Porter's service stops when the device restarts. Start it again afterwards." — [Porter README](https://github.com/d4rken-org/porter)
- **Dhizuku:** survives reboot without root because it uses the Device Owner API. But setup requires removing other accounts and users, and it is not a general shell. Third-party guides. — [shizukudownload Dhizuku](https://shizukudownload.com/dhizuku/), [droidwin](https://droidwin.com/dhizuku/)

**OEM battery killers**
- Shizuku+ README advertises a "Service Doctor" covering:
  - Samsung Auto Blocker and Maximum Restrictions
  - a Samsung "Sleeping apps" watchdog freeze (#415)
  - Xiaomi/HyperOS, ColorOS/OxygenOS and TCL autostart
  - the phantom process killer
  - [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)
- Stellar has an open issue: autostart is interrupted by HyperOS 3.0 system freezing and "never succeeds" (#117, 1 Dec 2026). — [Stellar issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)

**MediaTek**
- thedjchi's 13.7.0 release notes and Stellar's README both claim to fix an upstream v13.6.0 bug that stopped Shizuku working on MediaTek devices. — [APKMirror thedjchi listing](https://www.apkmirror.com/apk/thedjchi/shizuku-thedjchi-fork/shizuku-13-7-0-thedjchi-release/shizuku-13-7-0-thedjchi-android-apk-download/) (via search snippet), [Stellar](https://github.com/roro2239/Stellar)

### Inferences
- Android 17 is the **single biggest driver** of the 2026 migration. Pixel users hit it first (June 2026 stable), then OnePlus, iQOO and Xiaomi as Android 17 / ColorOS 17 / HyperOS 3 rolled out in Oct–Nov 2026.
- For **reboot and Wi-Fi independence**, the thedjchi lineage (thedjchi, then Shizuku-Next and Shizuku+) is what users and press point to. Porter is the conscious exception, trading persistence for minimalism.

### Gaps
- No quantitative comparison of watchdog effectiveness across forks.
- Shields.io gave "July" for thedjchi's latest release; shizukudownload says 2 Jul 2026; one search snippet said 23 Aug 2026 (probably an APKMirror upload date). July 2026 is the most likely release date, but this is unresolved.

## 3. Real-world reliability: crashes, disconnections, battery, detection, OEM and Android-version problems

### Takeaway
Every active fork has a visible stream of bugs, and they are concentrated in different places:
- **Shizuku-Next** churns fast. About 312 issue numbers have been used, most closed within days. Recurring problems are post-reboot prompts, pairing regressions and repeated antivirus false positives.
- **Shevery** had a pairing regression in v14.6.5 that hit multiple users, including Samsung S25 / One UI 9.
- **Shizuku+** has the most serious single report: a data-loss incident (Secure Folder wiped on One UI 8.5) from its Dhizuku "Activate now" workaround.
- **Stellar** has many open, unanswered issues, and its maintenance cadence has slowed.

No fork has documented battery-drain measurements.

### Cited Findings

**Shizuku-Next**
- 189 issue results visible, with numbers up to #312. Most are closed within 1–3 days. Recent examples (Nov 25–Dec 2, 2026):
  - "Allow wireless debugging" prompt appears after every reboot (#310)
  - Could not start after reboot (USB, Keystore error) (#272)
  - Wireless debugging / Developer-options buttons unresponsive in 14.0.41 (#295)
  - Manual pairing gone (#281)
  - Couldn't find device while pairing (#273)
  - Samsung SM-G770F (One UI 5) System-UID start method not working (#298)
  - AccessibilityKeepAliveService crash (#284)
  - [Shizuku-Next issues](https://github.com/rushiranpise/Shizuku-Next/issues?q=is%3Aissue)
- **Battery concern, not measured:** #302 (Samsung Galaxy Z Fold 7, Android 16, 14.0.41, opened 30 Nov 2026). "Start without Wi-Fi (experimental)" retries for hours with no limit; each attempt is about 2 minutes of heavy activity. The reporter admits "I haven't measured battery on a device" and suspects WorkManager wakelocks. It was closed 2 Dec 2026 without a visible maintainer comment. — [Shizuku-Next #302](https://github.com/rushiranpise/Shizuku-Next/issues/302)

**Shevery**
- 152 issues total, 6 open.
- **Pairing regression in v14.6.5 (mid-Nov 2026):** "Pairing code is wrong" (#396, #403, #407). Also Samsung S25 One UI 9 (#401) and Lenovo Y700 Android 16 decrypt failure (#408).
- **Crashes:** `shizuku_server` silently dies when BinderSender hits an isolated UID (#384, closed 9 Nov); immediate crash installing the stealth APK (#380).
- **Dhizuku activation:** a cluster of failures (#381, #383 on Android 15 One UI 7, #412).
- Source: [Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)
- TechyNoob notes GitHub reports of connection problems on some MediaTek-based Xiaomi devices on HyperOS. — [TechyNoob](https://www.techynoob.com/post.php?slug=advanced-shizuku-app)

**Shizuku+**
- **Data loss:** #688 (18 Nov 2026, 13.7.0.r3346, One UI 8.5), "DHIZUKU WORKAROUND WIPES SECURE FOLDER!"
  - The maintainer explained that "Activate now" temporarily marks the phone as mid-setup to become Device Owner, and Samsung then removed Secure Folder.
  - Maintainer response: "Sorry to hear this !! I'll implement some warnings and see if I can adjust the process!"
  - A fix commit makes Activate now refuse when other users or profiles exist. The issue is still open; one reporter, no other confirmations.
  - Secure Folder cannot be restored from Samsung Cloud on One UI 8+.
  - [ShizukuPlus #688](https://github.com/thejaustin/ShizukuPlus/issues/688)
- **Issue volume:** 601 results (issues and PRs) on the tracker.
- **Recent Nov 2026 reports:**
  - "Dhizuku not working" (#718)
  - "Dhizuku compatibility issues with Canta … Access Denied error in apps like Hail" (#680)
  - vague "broke everything" or "not working" reports (#717, #704, #686)
  - UI bugs (#700)
  - [ShizukuPlus issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue)
- **README-credited bug reports:** Samsung One UI 8 / Android 16 Dhizuku authorization regression (#670), Pixel 9 / Android 17 wireless-ADB custom-port persistence (#668), Moto G Power Android 16 (#649). — [ShizukuPlus README](https://github.com/thejaustin/ShizukuPlus)
- **Upstream #2180** lists an open rish VerifyError on Android 17 (#659). — [shizukudownload forks](https://shizukudownload.com/forks/)
- **Release status:** the maintainer says only pre-releases exist ("Stable Release is heading your way... soon..."). — [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)

**Stellar**
- 105 issues total, 31 open. Many have no reply.
- **Service stability:**
  - "Service sometimes gets shut down" (#97)
  - must close and reopen the app repeatedly (#100)
  - status doesn't update in real time (#94)
  - Android 16 UserService handshake fails (#99)
- **OEM-specific:**
  - HyperOS 3.0 autostart never succeeds (#117, 1 Dec 2026)
  - vivo/iQOO "Z9tb+" bug (#115)
  - Xiaomi Android 17 unusable (#112)
- Source: [Stellar issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)
- **Cadence:** last release v1.1 in August 2026, last commit October 2026. — shields.io

**thedjchi's fork**
- 89 open issues; maintenance paused since mid-2026; no fixes coming. — [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku)

**Porter**
- Only 6 open issues, but still at v0.8.2-rc0 (pre-1.0). No user reliability reports were found beyond the developer's own README. — shields.io, [Porter](https://github.com/d4rken-org/porter)

### Inferences
- **Shizuku-Next and Shevery** ship fast and fix fast. Users get quick fixes but also frequent regressions: pairing broke in both within the same month.
- **Shizuku+'s Dhizuku integration** is its differentiator and also its biggest risk area on Samsung.
- **Stellar** shows signs of a slowing, mostly Chinese-language maintainer pace, with unanswered OEM-specific bugs.
- For a conservative user, the low issue count and SD Maid pedigree of Porter (d4rken) suggest stability. But it lacks reboot persistence and has little real-world evidence.

### Gaps
- No battery-drain measurements for any fork. #302 on Shizuku-Next is code-reading only.
- No systematic per-OEM test matrix exists. The OEM reports above are single anecdotes.
- Issue trackers over-represent failures. Silent satisfied users are invisible.

## 4. Compatibility: which forks work as drop-in replacements with popular Shizuku-using apps?

### Takeaway
**Shizuku-Next** and **thedjchi's fork** keep the official package name (`moe.shizuku.privileged.api`) and API, so they are the most transparent drop-ins. You must uninstall official first because of the different signing key.

Forks with their own package identity need a companion app or per-app support, and this causes real detection failures:
- **Shizuku+** needs its Compat Hub or Drop-in build. Sleep Timer did not detect it until the app added support.
- **Porter** needs its Porter Compatibility companion.
- **Stellar** uses a compat layer. SD Maid reported "Shizuku not installed", and MT Manager and NP Manager failed to authorize.

Evidence for the specific big-name apps (Swift Backup, App Ops, SystemUI Tuner, InstallWithOptions, Ice Box, Darq, LSPatch, aShell) is essentially absent.

### Cited Findings

**Shizuku-Next and thedjchi (same package name)**
- Shizuku-Next keeps Shizuku's package name and API "so compatible apps continue to work". It uses a different signing key, so uninstall official Shizuku or thedjchi's fork first. — [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next), [shizukudownload forks](https://shizukudownload.com/forks/)
- An issue titled "moe.shizuku.privileged.api" (#297, closed 29 Nov 2026) exists on Shizuku-Next; its content was not retrieved. — [Shizuku-Next issues](https://github.com/rushiranpise/Shizuku-Next/issues?q=is%3Aissue)

**Shizuku+ (own package)**
- Installs as `af.shizuku.plus.api` next to stock Shizuku.
  - The **Compat Hub** "registers that package name and forwards binder/permission requests to Shizuku+".
  - The **Drop-In build** "replaces stock Shizuku, so don't install both".
  - An optional **Dhizuku Compat** module "can't be installed next to the real Dhizuku app".
  - [ShizukuPlus README](https://github.com/thejaustin/ShizukuPlus)
- **Detection failure, Sleep Timer (25 Nov 2026):** on a Galaxy A55 with One UI 9 / Android 17, Sleep Timer showed in Shizuku+'s authorized list but "did not detect that Shizuku+ was running", because it bound only to `moe.shizuku.privileged.api`. Fixed app-side in PR #84 (closed 29 Nov 2026). — [sleep-timer #82](https://github.com/Xitee1/sleep-timer/issues/82)
- **Canta and Hail** report "Access Denied" with Shizuku+ in Dhizuku mode (#680, 14 Nov 2026). — [ShizukuPlus issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue)

**Stellar (compat layer)**
- The compat layer is on by default. But Shizuku apps must declare `ShizukuProvider`, the layer "automatically rejects requests from Shizuku Manager", and rish and Sui support were removed. — [Stellar README](https://github.com/roro2239/Stellar)
- **Reported failures:**
  - "SD Maid 2/SE says Shizuku is not installed" (#89, closed 23 Aug 2026)
  - "MT Manager can't request Shell" (#93, open, 4 comments)
  - NP Manager authorization fails (#111, open)
  - [Stellar issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)

**Porter (companion app)**
- Apps with native Porter support need only Porter. Shizuku-only apps need the bundled **Porter Compatibility** companion, which takes Shizuku's identity, so it cannot coexist with the original. — [Porter README](https://github.com/d4rken-org/porter), [TechKaran Porter](https://www.techkaran.com/2026/10/i-found-another-amazing-shizuku-fork.html)
- App developers are starting to add native Porter support, e.g. universal-installer PR #145. — [universal-installer PR #145](https://github.com/pass-with-high-score/universal-installer/pull/145)

**Shevery**
- Different app ID and signature, so uninstall official Shizuku Manager first. — [TechKaran](https://www.techkaran.com/2026/10/shevery.html), [TechyNoob](https://www.techynoob.com/post.php?slug=advanced-shizuku-app)
- One user (alabotski, 7 Jul 2026) reported "problems with app which should have access" in the then-latest version. — [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- No "app X doesn't detect Shevery" issues are visible on the current issue page. — [Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)

**Nightzuku**
- Per shizukudownload, it can be installed next to official Shizuku. — [shizukudownload forks](https://shizukudownload.com/forks/)
- Its license reportedly forbids derived works from using the Shizuku name or stub application ID. Seen via search snippet. — [Nightzuku](https://github.com/kerneldroid/Nightzuku)

**App-side adoption signals**
- xLexip added Shevery, Nightzuku, Shizuku+ and thedjchi support to his app Adaptive Theme (Jul 2026). — [#1988](https://github.com/RikkaApps/Shizuku/issues/1988)

**Obtainium**
- The Android Police self-hosted updater article (7 Nov 2026) uses stock Shizuku. No fork-specific Obtainium problems were found. — [Android Police](https://www.androidpolice.com/shizuku-obtainium-app-updates/)

### Inferences
- If the priority is "everything I already use just keeps working", the community-documented safest choice is a **same-package fork** (Shizuku-Next, or thedjchi if frozen is acceptable).
- Own-package forks (Shizuku+, Stellar, Porter) depend on compat shims. Real detection failures have been reported for each of Shizuku+ and Stellar.

### Gaps
- No user reports found, for any fork, on: App Ops (Rikka), Canta (outside Dhizuku mode), Hail (outside Dhizuku mode), SystemUI Tuner, aShell / aShell You, Swift Backup, InstallWithOptions, Ice Box, Darq or LSPatch. Reddit, where such reports usually live, was inaccessible.
- The contents of Shizuku-Next #297 ("moe.shizuku.privileged.api") were not retrieved.

## 5. Trust and security debates

### Takeaway
No fork is closed source. All the main ones are on GitHub under Apache-2.0, MPL-2.0 or GPL-3.0.

The visible trust friction is:
- (a) **Antivirus and Play Protect false positives**, especially recurring on Shizuku-Next, with one on Shevery.
- (b) **Lookalike and duplicate repos and promotional mirrors**: several "Shizuku-Next" and "Stellar" copies, and APK sites.
- (c) **Shizuku's privilege model itself** being abused by malware (RedHook).
- (d) **Bank and payment apps flagging Shizuku or debugging settings.**

There is little explicit debate about anonymous maintainers. Several forks (Shizuku+, Shevery, Stellar) have pseudonymous maintainers, and third-party reviewers note the maintainer is "not named".

### Cited Findings

**Antivirus false positives**
- **Shizuku-Next 14.0.34 (11 Nov 2026):** flagged as adware by 7–8 VirusTotal engines and by Google Play Protect. Bitdefender "explicitly warns about v14.0.34". Users on Pixel 8 and realme GT 8 Pro (ColorOS 17) downgraded to 14.0.33.
  - The maintainer said: "The app itself does not contain a virus", and "One of the build configuration flags was incorrect, which likely contributed to the false detection. This has been corrected." Closed 12 Nov.
  - Earlier and later similar issues: #74 "Malware detected", #148, #245 "Threat detected again?"
  - Apps that check Play Protect status stopped working with 14.0.34 (theAeon).
  - [Shizuku-Next #208](https://github.com/rushiranpise/Shizuku-Next/issues/208), [#245](https://github.com/rushiranpise/Shizuku-Next/issues/245), [#74](https://github.com/rushiranpise/Shizuku-Next/issues/74)
- One fork's README offers an explanation: official Shizuku is on the Play Store, and a same package name with a different signature makes Play Protect flag variants. This is plausible but unverified. — search result for [symbuzzer/fork-Shizuku](https://github.com/symbuzzer/fork-Shizuku)
- **Shevery:** VirusTotal detection issue (#409, 26 Nov 2026, labelled invalid by the maintainer). — [Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)

**Bank and payment apps**
- Shizuku+ #733 (2 Dec 2026): "my bank app can see my debugging settings". — [ShizukuPlus issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue)
- Upstream #2112: Paytm showed "Malicious application detected" while official Shizuku was installed. — [RikkaApps/Shizuku #2112](https://github.com/RikkaApps/Shizuku/issues/2112)
- Stealth modes in thedjchi, Shizuku-Next and Shevery exist partly to answer this. — [Android Authority](https://www.androidauthority.com/how-to-restart-shizuku-3708818/), [Technastic](https://technastic.com/best-shizuku-forks-android/)

**Malware abuse of the Shizuku model**
- Pradeo reports a RedHook malware variant (analysed July 2026) that "reused Shizuku's code" to gain privileges. Pradeo: "Shizuku is not a vulnerability. It is a feature used exactly as designed." — [Pradeo](https://pradeo.com/en/blog/shizuku-the-legitimate-tool-that-gives-malware-access-to-android/)

**Lookalikes and mirrors**
- Duplicate "Shizuku-Next" repos exist (S88S/Shizuku-Next, reindex-ot/Shizuku-Next with 0 stars and no releases), alongside the real rushiranpise repo. — [XDA/ShizuPosed snippet](https://xdaforums.com/t/xposed-no-root-shizuposed-xposed-via-shizuku.4795160/), [S88S](https://github.com/S88S/Shizuku-Next), [reindex-ot](https://github.com/reindex-ot/Shizuku-Next); shields.io
- Copies of Shizuku+ (akane599/ShizukuPlus) and many Stellar clones ("Another Shizuku impl") exist. — [akane599/ShizukuPlus](https://github.com/akane599/ShizukuPlus), [search results listing Stellar clones](https://github.com/flyhong666/Stellar)
- In upstream #2180, user tripbaxup (21 Aug 2026) posted a link to a release on their own repo (tripbaxup/shizuku-android17) with no description. Treat it with caution. — [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)
- shizukudownload.com advises: "Download a fork only from its own project's GitHub Releases page, never from a mirror or a third-party download site." Note this site is itself an unofficial download site. — [shizukudownload forks](https://shizukudownload.com/forks/)
- Shevery promo posts use shortened download links, and Tech Karan's pages carry third-party ad links. — [TechKaran](https://www.techkaran.com/2026/10/shevery.html)

**Maintainer identity and provenance**
- Technastic lists the maintainer as "Not named" for Shizuku+, Shevery, Stellar and Shizako. — [Technastic](https://technastic.com/best-shizuku-forks-android/)
- Shizuku+ is "not affiliated with the original RikkaApps team or thedjchi". — search summary of [Appteka listing](https://appteka.store/app/294r343985)
- thedjchi's releases are built with GitHub Actions with attestations. — [shizukudownload forks](https://shizukudownload.com/forks/)
- Porter comes from d4rken (SD Maid SE developer), which gives it the clearest real-world identity. — [Porter](https://github.com/d4rken-org/porter)

**Shevery's AI features**
- Shevery's built-in "Comput" AI command helper depends on configured external AI providers. Reviewers caution that "Biometric protection doesn't make commands or modules inherently safe". — [TechKaran Shevery](https://www.techkaran.com/2026/10/shevery.html)
- No telemetry controversy was found for any fork.

**License discrepancy**
- Shevery's license is reported as Apache-2.0 by awesome-shizuku and TechKaran, but listed as GPL-3.0 in Shizuku+'s credits table. — [awesome-shizuku](https://github.com/timschneeb/awesome-shizuku), [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)

### Inferences
- The practical trust risk is **supply chain**: wrong repo, mirror APKs, or a bad build tripping AV. Hidden malice in the main forks is not the documented issue.
- Shizuku-Next's repeated AV flags are the most visible trust wart, even if they are false positives.
- Porter has the most accountable maintainer identity.

### Gaps
- No independent code audit or reproducible-build verification was found for any fork.
- No telemetry analysis was found.
- The Reddit and Telegram trust discussions were not accessible.

## 6. Direct "X vs Y" comparisons

### Takeaway
**True hands-on head-to-heads are almost non-existent.** The only user test found is xLexip's four-fork Android 17 test (July 2026), which says all four worked. The rest are feature-table roundups that explicitly did not install the apps (shizukudownload.com) or offer opinion-based quick picks (Technastic). No Stellar vs Shizuku+ or Nightzuku vs Shizuku head-to-head with real testing was found.

### Cited Findings

**xLexip four-fork Android 17 test (22 Jul 2026)**
- Shevery vs Nightzuku vs Shizuku+ vs thedjchi: listing and management work "in all four", and official Shizuku is "the only one affected". This is the closest thing to a hands-on comparison. — [#2180](https://github.com/RikkaApps/Shizuku/issues/2180)

**shizukudownload.com fork comparison (data checked 4 Nov 2026)**
- Compares thedjchi (6,701★), Shizuku+ (1,683★), Shizuku-Next (1,407★) and Nightzuku (330★) on package, signing and Android 17 claims. It states: "We have not installed these forks; the capabilities below are what each project states on GitHub."
- No single verdict: official Shizuku for "the official app", Nightzuku if you want coexistence.
- [shizukudownload forks](https://shizukudownload.com/forks/)

**Technastic roundup (Nov 2026)**
- Positions Porter as minimal and stable "unlike feature-heavy forks", and Shizuku Next, Shevery, Shizuku+ and Stellar as going "well beyond basic ADB access". — [Technastic](https://technastic.com/best-shizuku-forks-android/)

**Tech Karan blog tables**
- Porter vs Shizuku: the main difference is that Shizuku-app compatibility is "Via companion" in Porter and "Native" in Shizuku. Porter also stops on restart. — [TechKaran Porter](https://www.techkaran.com/2026/10/i-found-another-amazing-shizuku-fork.html)
- Shevery vs official: features only. — [TechKaran Shevery](https://www.techkaran.com/2026/10/shevery.html)

**XDA root-alternative thread (snippet)**
- Users list Shizuku Next, Stellar, ShizukuX and others, and note it's hard to tell the differences. — [XDA p.12](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-12)

**Dhizuku vs Shizuku (third-party guides)**
- Dhizuku survives reboots without root via Device Owner but needs account removal and covers only device-policy tasks. Shizuku can be used to activate Dhizuku without a PC. Sui is root-only (Zygisk) and not a no-root option. — [shizukudownload Dhizuku](https://shizukudownload.com/dhizuku/), [shizukuhub alternatives](https://shizukuhub.com/shizuku-alternatives/), [droidwin](https://droidwin.com/dhizuku/)

**Stellar vs Shizuku (API-level, from Stellar's docs)**
- The API design is "highly similar". The package differs (`roro.stellar.manager` vs `moe.shizuku.privileged.api`). Stellar adds a multi-permission model and follow-service startup. Migration mostly means renaming classes. — search summary of [Stellar-API](https://github.com/roro2239/Stellar-API)

### Inferences
- The final report should present **the comparison as conditional**: by need and by device or Android version. Community sources do not support crowning a single universal winner.

### Gaps
- No real-device benchmark comparing reboot persistence, battery or stability across forks.
- The Tech Karan "I Tested Every Shizuku Fork" video verdict was not retrievable.
- No Chinese-community (Coolapk, Bilibili) Stellar comparisons were retrievable.

## 7. Popularity indicators

### Takeaway
By cumulative GitHub numbers:
- **Upstream Shizuku** still dwarfs everything (35k★, 5.8M asset downloads).
- **thedjchi** is the largest fork (7.2k★, 753k).
- **Shizuku-Next** is the clear #2 fork and fastest-growing (2.8k★, 563k downloads, stars roughly doubled in one month).
- Then **Shevery** (1.8k★, 213k), followed by **Shizuku+** and **Stellar** (about 2k★ each, but only 60–65k downloads).
- **Nightzuku** and **Porter** are niche (under 400★, 20–27k).

Download totals are inflated by release frequency and in-app updaters, so treat them as rough.

### Cited Findings
All figures were retrieved 3 Dec 2026 via shields.io badges (live GitHub API). "Downloads" means total GitHub release-asset downloads across all releases. It excludes Play Store, F-Droid and APK mirrors.

| Project | Stars | Total GH downloads | Latest release (date) | Latest-release downloads | Open issues | Last commit |
|---|---|---|---|---|---|---|
| [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) (upstream) | 35k | 5.8M | v13.6.0 (May 2025) | 4.1M | 530 | June 2025 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | 7.2k | 753k | v13.7.0-thedjchi (July 2026) | 410k | 89 | July 2026 (paused) |
| [rushiranpise/Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) | 2.8k | 563k | v14.0.42-next (~30 Nov 2026) | 31k | 11 | 2 Dec 2026 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | 1.8k | 213k | v15.0.r1102 (~27 Nov 2026) | 15k | 6 | ~27 Nov 2026 |
| [thejaustin/ShizukuPlus](https://github.com/thejaustin/ShizukuPlus) | 2.0k | 65k | v13.7.0.r3460 pre-release (~29 Nov 2026) | 3.3k | 53 | ~30 Nov 2026 |
| [roro2239/Stellar](https://github.com/roro2239/Stellar) | 2.0k | 60k | v1.1 (101000) (Aug 2026) | 29k | 31 | Oct 2026 |
| [d4rken-org/porter](https://github.com/d4rken-org/porter) | 369 | 27k | v0.8.2-rc0 (Nov 2026) | 11k | 6 | ~1 Dec 2026 |
| [kerneldroid/Nightzuku](https://github.com/kerneldroid/Nightzuku) | 379 | 20k | v13.7.1-r65 (~30 Nov 2026) | 300 | 0 | ~30 Nov 2026 |
| [cr1437/Shizako](https://github.com/cr1437/Shizako) | 182 | 7.4k | Nov 2026 | – | – | – |
| [xeonleonreal/Xhizuku](https://github.com/xeonleonreal/Xhizuku) (Nightzuku fork) | 50 | 3.3k | Oct 2026 | – | – | – |
| [DarkmoonOnDiscord/Cinnazuku](https://github.com/DarkmoonOnDiscord/Cinnazuku) | 47 | 1.4k | Sep 2026 | – | – | – |
| [Krishna3163/OmniShizuku](https://github.com/Krishna3163/OmniShizuku) | 82 | 498 | Nov 2026 | – | – | – |
| [symbuzzer/fork-Shizuku](https://github.com/symbuzzer/fork-Shizuku) | 88 | 5.5k | v1.4.1 (Sep 2026) | – | – | – |
| [RikkaApps/Sui](https://github.com/RikkaApps/Sui) (root/Zygisk) | 4.4k | 462k | Sep 2023 | – | – | – |
| [XiaoTong6666/Sui](https://github.com/XiaoTong6666/Sui) (maintained Sui fork) | 858 | 2.6k | nightly (Feb 2026) | – | – | – |
| [iamr0s/Dhizuku](https://github.com/iamr0s/Dhizuku) (Device Owner) | 4.5k | 221k | v2.13.1 (~27 Nov 2026) | 11k | 2 | ~1 Dec 2026 |
| [timschneeb/awesome-shizuku](https://github.com/timschneeb/awesome-shizuku) (curated list) | 11k | – | – | – | – | – |

**Star growth over one month** (shizukudownload snapshot of 4 Nov 2026 vs shields.io on 3 Dec 2026):

| Fork | 4 Nov 2026 | 3 Dec 2026 | Change |
|---|---|---|---|
| Shizuku-Next | 1,407 | ~2.8k | about doubled |
| Shizuku+ | 1,683 | ~2.0k | about +19% |
| thedjchi | 6,701 | ~7.2k | about +7% |
| Nightzuku | 330 | 379 | about +15% |

[shizukudownload forks](https://shizukudownload.com/forks/); shields.io

**Other indicators**
- **Issue volume as an engagement proxy:**
  - Shizuku+: 601 issue/PR results
  - Shizuku-Next: about 312 issue numbers used
  - Shevery: 152
  - Stellar: 105
  - [ShizukuPlus issues](https://github.com/thejaustin/ShizukuPlus/issues?q=is%3Aissue), [Shizuku-Next issues](https://github.com/rushiranpise/Shizuku-Next/issues?q=is%3Aissue), [Shevery issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue), [Stellar issues](https://github.com/roro2239/Stellar/issues?q=is%3Aissue)
- **Commit counts (README pages):** Shizuku+ 3,461 commits; Stellar 309 commits on main. — [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus), [Stellar](https://github.com/roro2239/Stellar)
- **Forks of forks:** thedjchi has 245 GitHub forks, Shizuku+ 108, Stellar 82. — [thedjchi](https://github.com/thedjchi/Shizuku), [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus), [Stellar](https://github.com/roro2239/Stellar)
- **Lineage:** Shizuku+'s credits table names thedjchi, Nightzuku, Shizuku-Next, Shevery, Stellar, pascua28's fork, ShizukuExt-SystemUID, Dhizuku and Sui as upstream influences. This shows the forks borrow heavily from each other. — [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)

### Inferences
- **Downloads per release vary widely.** Shevery (v15.0.r1102) and Shizuku+ (r3460) ship very frequent builds, often several APK variants each. Shizuku-Next and Shevery have in-app updaters. Cumulative downloads therefore overstate unique users for these.
- **"Latest-release downloads" is a fairer snapshot of active installs,** but it is skewed by release age. Stellar's August release has had 3+ months to accrue 29k. Shizuku+'s release is only days old.
- On momentum, **Shizuku-Next** currently leads the fork field, with **Shevery** second. **Stellar's** download momentum has stalled since August.

### Gaps
- Telegram group or channel member counts were not retrieved; channel names were not identified in accessible sources.
- Play Store and F-Droid install counts for upstream are not included.
- APK-mirror download counts (APKMirror, Uptodown) for forks were not retrieved.
- Unique-user counts are unknowable from GitHub asset downloads.
