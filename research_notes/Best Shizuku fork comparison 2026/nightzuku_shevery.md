# Nightzuku and Shevery: Shizuku forks, profile as of December 2026

Research date: 2026-12-03. Methods: GitHub search API (`gh api search/...`); anonymous git clones of both repos with full history back to their first commits (Nightzuku: 207 commits on `main`; Shevery: 1,102 commits on `main`); WebFetch of GitHub releases, issues, discussions and wiki pages; WebSearch for Reddit, XDA, press and mirror coverage; and direct checks of the IzzyOnDroid index, F-Droid and Google Play. The GitHub REST repo, release and issue endpoints were blocked for this session, so release and issue data comes from fetching the github.com pages, and commit data comes from the local clones. Facts labelled "per git" come from the cloned history and link to the matching commit on GitHub.

Short names used below: **NZ** = https://github.com/kerneldroid/Nightzuku and **SH** = https://github.com/HmnDev-Tech/shevery

---

## 1. Identity: which project, who maintains it, license, open or closed source, fork or reimplementation, similar names

### Takeaway
Both projects are real, active, open-source (Apache-2.0) forks of RikkaApps/Shizuku created in May 2026, and both have pseudonymous maintainers. **Nightzuku** (kerneldroid/Nightzuku, package `kerneldroid.nightzuku`) is in effect a one-person project. It was briefly closed-source between July and October 2026. **Shevery** (HmnDev-Tech/shevery, package `com.hamondev.shevery`) is larger and more feature-heavy, has several contributors, and began as "Shizuku Reforked". The two projects are closely linked: kerneldroid wrote 52 Shevery commits, and Shevery ported Nightzuku's watchdog and Android 17 compatibility code.

### Cited Findings
**Nightzuku**
- Repo `kerneldroid/Nightzuku`, described as "Shizuku fork with Material 3 Expressive and Android SDK 37 updates". As of 2026-12-03: 379 stars, 21 forks, Apache-2.0, created 2026-05-05, last push 2026-12-02, topics adb/android17/root/shizuku — [GitHub search API / repo](https://github.com/kerneldroid/Nightzuku)
- The README says Nightzuku "is based on Shizuku and runs with ADB permissions or, on rooted devices, root permissions", with dedicated UIs for phones/tablets, Android TV and Wear OS. Package ID `kerneldroid.nightzuku`; requires Android 7.1+ (build.gradle `minSdk = 25`, `targetSdk = 37`) — [NZ README](https://github.com/kerneldroid/Nightzuku#readme)
- It is a true fork. The first commit (2026-05-05) is "chore(repo): import Shizuku baseline", followed by "restore Shizuku API submodule" and "modernize Shizuku for SDK 37". Upstream history was squashed, not kept — [NZ commit 6d18ddd](https://github.com/kerneldroid/Nightzuku/commit/6d18ddd7c79b42b99ae8f3c1dc4113d4666d65f7)
- Release r40 (2026-05-19), "Android 17 API 37 Rebrand", renamed the project from Shizuku to Nightzuku "managed independently by kerneldroid", kept the client-side `rikka.shizuku` namespaces, and changed the application ID to `kerneldroid.nightzuku` — [NZ releases p.3](https://github.com/kerneldroid/Nightzuku/releases?page=3)
- Maintainer: GitHub user **kerneldroid**, a pseudonymous account with a proton.me email in commits. All 207 commits on `main` are by kerneldroid under three email identities (per git) — [NZ commits](https://github.com/kerneldroid/Nightzuku/commits/main)
- The license is Apache-2.0 plus a README restriction: "Launcher artwork may only be used to represent Nightzuku. Derived builds must use their own branding and must avoid the Shizuku name and compatibility stub ID `moe.shizuku.privileged.api`." — [NZ README](https://github.com/kerneldroid/Nightzuku#readme)
- The README credits ideas from RikkaApps/Shizuku, Razgame's fork, Porter (d4rken-org), Dimzuku, BombPerry's fork and thedjchi — [NZ README](https://github.com/kerneldroid/Nightzuku#readme)
- **Closed-source episode.** `kerneldroid/Nightzuku-private` ("Shizuku fork. Rust, Kotlin. Supporting android 17.", topic `closed-source`) was created 2026-07-08 and archived 2026-10-12. It holds only a README and `.github`. The README said the source was "temporarily closed until a sufficient community size is reached" and that the FOSS repo "is not currently updated and will stay frozen". 37 stars — [Nightzuku-private](https://github.com/kerneldroid/Nightzuku-private)
- Related kerneldroid repos: `nightzuku-api` (client API, split out 2026-11-01 and published to Maven Central with R60), `nightzuku-stub` (the `moe.shizuku.privileged.api` compatibility stub, created 2026-11-12), `nightzuku-modules` (29 stars), `NyaMux` (a Termux fork with "TAPI/Nightzuku compatibility") and `Nightzuku-web` — [GitHub search API](https://github.com/kerneldroid?tab=repositories); [NZ commit 0758f10](https://github.com/kerneldroid/Nightzuku/commit/0758f100322d97ecb113d636fd493c8a61fbceef)
- Known downstream forks: **Yozuku**, a Japanese localization that keeps package ID `kerneldroid.nightzuku` and must replace kerneldroid's build because the signatures differ — [taketake5656/Nightzuku](https://github.com/taketake5656/Nightzuku). **Xhizuku** by xeonleonreal — [Technastic, updated 2026-11-10](https://technastic.com/best-shizuku-forks-android/). A mirror fork exists at [weihu120/Nightzuku](https://github.com/weihu120/Nightzuku).

**Shevery**
- Repo `HmnDev-Tech/shevery`, described as "Modernized Android manager with Jetpack Compose, Material 3, and compatibility enhancements". As of 2026-12-03: 1,832 stars, 74 forks, Apache-2.0, created 2026-05-15, last push 2026-12-02, topics adb/android17/dhizuku/privileges/root/shizuku — [GitHub search API / repo](https://github.com/HmnDev-Tech/shevery)
- Package ID `com.hamondev.shevery` (manager/build.gradle); `minSdk = 24` (Android 7.0), `targetSdk = 37`; version string `15.0.r<commitcount>` — [SH repo](https://github.com/HmnDev-Tech/shevery)
- Origin, per git: the first commits on 2026-05-15 are "Initial release of Shizuku Reforked" and "chore: rebrand to Shizuku Reforked". A 2026-05-20 commit is "revert package to moe.shizuku … rename application to Shevery". On 2026-07-03 the package became `com.hamondev.shevery` (v13.8.0 r26) — [SH commit 8e5db59](https://github.com/HmnDev-Tech/shevery/commit/8e5db59eb36c2d0abe768db6c24467f56da855a9); [SH commit 79c92c2](https://github.com/HmnDev-Tech/shevery/commit/79c92c296feb2a5eac514cc36f19c755f117c94a); [SH commit 0eceefc](https://github.com/HmnDev-Tech/shevery/commit/0eceefce5ed5bda139689b8b6b4ea985f214abc1)
- The README's "Fork status" says "Upstream project reference: RikkaApps/Shizuku". Credits go to kerneldroid ("parts of App UI, Catalog Modules System and Android 17 support"), iamr0s/Dhizuku, RikkaApps/Shizuku, Landon Moran, DP-Hridayan/aShellYou (parts of the Comput UI) and protonpony/Shizuku-Keeper ("Autostart on boot via Wireless Debugging") — [SH README](https://github.com/HmnDev-Tech/shevery#readme)
- Maintainer: **HmnDev-Tech**, also committing as "hamondev" and "Hmn-Dev", with a Telegram channel at t.me/hmndevtech. Top committers on `main` per git: HmnDev-Tech identities about 434 commits, Landon Moran about 368, kerneldroid 52, "arys" 38, CodexofLost 35, a Chinese contributor 28, plus AI agents: "Codex <codex@openai.com>" 15, copilot-swe-agent[bot] 10, v0 6 — [SH commits](https://github.com/HmnDev-Tech/shevery/commits/main)
- Ported code from Nightzuku, per git: on 2026-10-15, "port NightDog and native starter supervisor from Nightzuku" and "port Android17Compat from Nightzuku for Android 15-17". On 2026-10-29, "rename nightdog module and references to ErrorProtect" — [SH commit b05bbe9](https://github.com/HmnDev-Tech/shevery/commit/b05bbe9aafe9ed2ed662123c4c36abc769988348); [SH commit 04a9aeb](https://github.com/HmnDev-Tech/shevery/commit/04a9aebceb8ddc26d28005cb78b83d4e81b6dab6); [SH commit 2222a7a](https://github.com/HmnDev-Tech/shevery/commit/2222a7abb97ece6117a3611457d15dac95990bd2)
- License conflict: GitHub detects Apache-2.0 and the README says "All code files in this project are licensed under Apache 2.0" ([SH README](https://github.com/HmnDev-Tech/shevery#readme)). One search-engine summary called Shevery GPL-3.0, which is probably confused with the GPL-3.0 `HaydarReiss31/shevery-modules` repo ([shevery-modules](https://github.com/HaydarReiss31/shevery-modules)).

**Name disambiguation**
- GitHub searches for "nightzuku" returned 7 repos, all from kerneldroid or tied to it. "night zuku" returned 0. "shevery" returned 27 repos: the main app, modules and spin-offs. "Shivery" returned 7 unrelated repos (games, web apps), so it is not a variant of Shevery — [GitHub search API](https://github.com/search?q=shevery&type=repositories)
- Other names that look similar: `ying-zhang/sheverying` ("Sheverying Android service manager, based on Shizuku and Shevery", created 2026-11-07, 1 star), `hahaw899/Shevery-` ("Shevery中文版"), `durgashankarakodia/Shevery-Unofficial-Fix-for-Shizuku-Conflict-` (2026-07-17), `Nikita2178/SheverynReact` (2024, unrelated) — [GitHub search API](https://github.com/search?q=shevery&type=repositories)

### Inferences
- Both projects are AI-assisted. Shevery has commits authored by Codex, Copilot and v0 and uses an AI triage bot. Nightzuku ships an `AGENTS.md` file. Neither is a hand-maintained veteran project, and both are under 7 months old.
- The two projects are not independent rivals. They share people and code: kerneldroid contributed to Shevery, and Shevery's watchdog and Android 17 layers are Nightzuku ports. A Nightzuku bug in that shared code may also exist in Shevery.

### Gaps
- The real-world identities and locations of kerneldroid and HmnDev-Tech are unknown. Both are pseudonymous.

---

## 2. Feature list compared with stock Shizuku

### Takeaway
**Nightzuku** (r65, 2026-11-30) is now a focused, security-conscious fork. It adds Material 3 Expressive phone, TV and Wear UIs, root/ADB/wireless start, start-on-boot over wireless ADB (including before the first unlock), the NightDog watchdog, granular grants, signed automation intents and a stealth build. It **removed** its ADB-modules system and LPE connectors on 2026-11-30. **Shevery** (15.0, 2026-11-27) is a broad "power-user suite". It adds Device/Profile Owner (Dhizuku-compatible), a biometric lock, the AI-assisted "Comput" shell, an ADB-module ecosystem with a catalog, a stealth APK generator, an accessibility keep-alive, USB-debugging hiding, a per-app firewall, Tasker integration, its own "Shevery API", and start-on-boot over wireless debugging.

### Cited Findings
**Nightzuku: features**
- App access controls: session-only grants, a global access pause, and configurable user/profile access. Client compatibility covers the native Nightzuku Binder API and the legacy Shizuku interface, which can be turned off in Security & Access — [NZ README](https://github.com/kerneldroid/Nightzuku#readme)
- Automation & Intents (added r65, 2026-11-30): a kernel-verified `ContentProvider` (`kerneldroid.nightzuku.control`) and replay-protected HMAC-SHA256 broadcast intents with per-app keys. The receiver is off by default and there is an audit-log UI — [NZ README](https://github.com/kerneldroid/Nightzuku#readme); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- NightDog watchdog: a heartbeat every 5 s with a 60 s stall timeout that kills and respawns `shizuku_server`. It watches the package/activity/user/appops/permissionmgr binders and rebinds them with backoff from 2 s to 60 s, up to 10 attempts. A manager-side "bounded external auto-revive" retries with a 15 s cooldown, up to 3 attempts, after OOM or an `adbd` reset — [NZ docs/nightdog.md](https://github.com/kerneldroid/Nightzuku/blob/main/docs/nightdog.md)
- Start methods: wireless debugging (Android 11+), ADB from a PC, or root. Start on boot is under Settings → Startup with a choice of Root or Wireless ADB. Wireless auto-start "depends on Wi-Fi availability, wireless debugging, and device policy" and "is not guaranteed" — [NZ wiki Getting Started](https://github.com/kerneldroid/Nightzuku/wiki/Getting-Started)
- Boot persistence work: r63 (2026-11-21) added wireless ADB boot autostart through a Wi-Fi JobScheduler job with mDNS. r64 (2026-11-29) added a Direct Boot service and a loopback port scanner for "boot before first unlock", and fixed Android TV start-on-boot. r65 added auto-switching adbd to TCP after a wireless start, and options to turn off wireless debugging after start and USB debugging on stop — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases); [NZ commit d03716d](https://github.com/kerneldroid/Nightzuku/commit/d03716d3f6f1b0666efa297e4a759261a7d04440)
- Other items: a Smart Log engine for crashes, ANRs and pairing failures (r61); TV pairing that can auto-detect the 6-digit code (r61); large command lines over 1 MiB (r63); a Device Owner offline bridge and a Rust LAN mDNS starter (r63); a start-method chooser for Root or ADB and a dual-wire native protocol (r57) — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- Stealth build with an alternate or randomized application ID (2026-11-12). Each tagged release ships a standard APK, an alternate-ID APK, a compatibility-stub APK and a provenance bundle — [NZ commit 2fc56a2](https://github.com/kerneldroid/Nightzuku/commit/2fc56a2997bda4f4a2739a7bbfa58153a87e5caa); [NZ docs/releases.md](https://github.com/kerneldroid/Nightzuku/blob/main/docs/releases.md)
- Shell: there are `rish` and `shell` modules, and guide screens were rebuilt in Nov 2026 with a one-tap rish setup and an "Open terminal" action for Termux. Issue #8 "Native in-app terminal" was closed on 2026-07-07 — [NZ repo tree](https://github.com/kerneldroid/Nightzuku); [NZ issues](https://github.com/kerneldroid/Nightzuku/issues?q=is%3Aissue)
- Removed features: "ADB Modules and LPE Connectors have been removed from the current development branch" (r65, 2026-11-30, after a non-binding community vote that ran until 2026-11-28). TAPI (a Termux API bridge) was dropped on 2026-10-13 — [NZ README](https://github.com/kerneldroid/Nightzuku#readme); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases); [NZ commit b96f817](https://github.com/kerneldroid/Nightzuku/commit/b96f8174b0ec5f1715afb71fea1b1b3d8a018a9c)
- Native parts are written in Rust: `rust/starter`, which ignores SIGPIPE/SIGHUP and uses setsid plus waitpid with crash-loop protection (R56) — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)

**Shevery: features**
- From the README's "Fork additions": a Jetpack Compose M3 Expressive UI; Device Owner management (delegation scopes, ownership transfer, DPM-assisted ADB) "inspired by and compatible with Dhizuku"; a biometric or device-credential lock with granular protected actions; the "Comput" shell/ADB console "with Gemini Explaination, Macros and Commandium AI Command create"; Android 16/17 targeting; and an ADB Modules screen (ZIP modules with `module.prop`, `action.sh`, policy-gated `service.sh`, local WebUI, Safe-mode/Full-access policies, a Module Catalog with direct install) — [SH README](https://github.com/HmnDev-Tech/shevery#readme)
- The AI provider presets include Google Gemini (`generativelanguage.googleapis.com`) and other OpenAI-compatible providers. 14.1 added Requesty and API Route presets — [SH AiProviderPresets.kt](https://github.com/HmnDev-Tech/shevery/blob/main/manager/src/main/java/moe/shizuku/manager/commandium/AiProviderPresets.kt); [SH releases p.2](https://github.com/HmnDev-Tech/shevery/releases?page=2)
- Start on boot: 13.9.0.r32 (2026-08-29) added "start-on-boot via a Wireless debugging toggle with automatic WRITE_SECURE_SETTINGS grant" and moved boot start to WorkManager. 14.0 (2026-09-23) added an "opt-in wireless ADB re-assert setting for hostile ROMs". 13.9 r39 requests a battery-optimization exemption during the wireless ADB start flow — [SH releases p.2](https://github.com/HmnDev-Tech/shevery/releases?page=2)
- ErrorProtect watchdog: a 5 s heartbeat and 60 s stall timeout, binder rebind backoff of 5/10/20/40/60 s up to 10 attempts, and a native starter supervisor capped at 5 consecutive restarts with a 60 s stable-uptime reset. It works on Phone, Wear OS and Android TV — [SH docs/errorprotect.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/errorprotect.md)
- Lab extras: an Accessibility Manager with keep-alive pinning, which re-enables killed accessibility services and auto-starts on boot; per-app USB-debugging hiding; and a per-app network firewall — [SH docs/lab-and-extras.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/lab-and-extras.md); 14.3 release notes — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- Stealth Edition: an on-device generator that rewrites the APK to a random package (`com.<8>.<8>`), recomputes DEX checksums and self-signs with a new RSA key. The standard app must be uninstalled first because they share provider authorities — [SH docs/stealth-and-stubs.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/stealth-and-stubs.md)
- Compatibility stubs for `moe.shizuku.privileged.api` and `com.rosan.dhizuku`, installed through DO/PO, the Shevery server, root or local ADB — [SH docs/stealth-and-stubs.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/stealth-and-stubs.md)
- "Shizuku Connectors" (Lab, off by default): an exported provider that lets LPE-exploit "Activator" apps fetch the server start command, plus Tasker/MacroDroid plugin intents — [SH docs/shizuku-connectors.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/shizuku-connectors.md)
- Release changes from 14.4 to 15.0: per-app Shizuku privileges (14.4); the Shevery API (14.6); a Rust rewrite of the native starter, rish and adb_pairing; a Smart Logs viewer; experimental "Autoscale"; a custom TCP port; and a Dhizuku UserService process (14.6.5) — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- Third-party module ecosystem built around Shevery's module format: shevery-modules (39★), a safe-volume module, Debloat Manager, ColorOS/vivo FCM keepers, a Monet manager, a Tasker-permissions module (also works with Nightzuku), and an auto-Brevent starter — [GitHub search API](https://github.com/search?q=shevery&type=repositories)

### Inferences
- On the "boot persistence without root" question, both now offer wireless-debugging-based auto-start on boot plus a watchdog. Nightzuku is the only one that documents a Direct Boot, pre-unlock path (added 2026-11-26, recent and unproven). Neither project claims guaranteed persistence. Nightzuku's own wiki says it is "not guaranteed".
- Nightzuku is now leaner than Shevery because it removed modules. A buyer who wants a module ecosystem should pick Shevery. One who wants a smaller attack surface should prefer Nightzuku.

### Gaps
- No independent hands-on review that confirms the boot auto-start works on specific OEM devices for either fork.

---

## 3. Drop-in replacement for the Shizuku API? Package name, and coexistence with Shizuku

### Takeaway
Neither project uses Shizuku's package name. Both still serve the legacy Shizuku Binder interface, but both depend on an **optional "compatibility stub" APK that takes the `moe.shizuku.privileged.api` package name**, so apps that check for Shizuku's package can find them. The stub cannot be installed alongside official Shizuku. **Nightzuku** serves legacy Shizuku clients natively; the legacy interface is a toggle. **Shevery 14.6+ (from 2026-11-01) has "deprecated" the Shizuku API**: it dropped the `API_V23` permission and only grants legacy Shizuku clients when its Shizuku stub is installed, which in turn means official Shizuku must be removed. So in practice, using Shevery with App Ops, Canta, Hail and similar apps means replacing Shizuku. Side-by-side claims hold only for having both APKs installed, not for both serving the same client apps.

### Cited Findings
**Nightzuku**
- "Client compatibility covers the native Nightzuku Binder API and the legacy Shizuku interface. You can disable the legacy interface in **Security & Access**." — [NZ README](https://github.com/kerneldroid/Nightzuku#readme)
- r40 (2026-05-19) kept the `rikka.shizuku` client namespaces "so legacy Shizuku-based apps continue to run". It changed the app ID to `kerneldroid.nightzuku`, and at that time users "must uninstall any older Shizuku Manager first, or the two will conflict" — [NZ releases p.3](https://github.com/kerneldroid/Nightzuku/releases?page=3)
- On 2026-10-16 the manifest was "decoupled from legacy API_V23". The current manifest declares its own `kerneldroid.nightzuku.permission.API`/`MANAGER` and only *uses* `moe.shizuku.manager.permission.API_V23`. The server keeps `LEGACY_PERMISSION = "moe.shizuku.manager.permission.API_V23"` — [NZ commit 508e5a0](https://github.com/kerneldroid/Nightzuku/commit/508e5a02019b0ca577ba18ceecf2c9197622d3e2); [NZ AndroidManifest](https://github.com/kerneldroid/Nightzuku/blob/main/manager/src/main/AndroidManifest.xml)
- The wiki says: "Some compatible apps only detect the official Shizuku package ID … If those apps don't find Nightzuku, install the stub." "The stub conflicts with the official package, so only one can be installed at a time." The wiki does not say whether Nightzuku itself can be installed next to official Shizuku — [NZ wiki Getting Started](https://github.com/kerneldroid/Nightzuku/wiki/Getting-Started)
- Release CI builds the stub from `kerneldroid/nightzuku-stub` and checks that its package is `moe.shizuku.privileged.api` — [NZ release.yml](https://github.com/kerneldroid/Nightzuku/blob/main/.github/workflows/release.yml)
- Nightzuku also offers its own `nightzuku-api` (Kotlin, Maven Central, v13.2.2 in r65) for native clients — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases); [nightzuku-api](https://github.com/kerneldroid/nightzuku-api)
- Sources disagree on coexistence: a search summary of the GitHub page said the removed permission lets Nightzuku "run alongside the official app", while third-party listings (Appteka) still say to uninstall official Shizuku first — [Appteka Nightzuku r65](https://appteka.store/app/2ebr344941)

**Shevery**
- README (Dec 2026): "Side-by-Side Installation Supported: Thanks to its independent package ID (`com.hamondev.shevery`) and isolated permission namespace, you can now install Shevery directly alongside other Shizuku implementations … For legacy apps that explicitly check for `moe.shizuku.privileged.api`, you can optionally enable Compatibility Stubs in Settings once original Shizuku is removed." — [SH README](https://github.com/HmnDev-Tech/shevery#readme)
- Package history, per git: `moe.shizuku…` from about 2026-05-20, which made it a true drop-in that could not coexist. `com.hamondev.shevery` from 2026-07-03. Fixes for `INSTALL_FAILED_DUPLICATE_PERMISSION` landed 2026-08-10 and 2026-08-20 (issue #83) — [SH commit 79c92c2](https://github.com/HmnDev-Tech/shevery/commit/79c92c296feb2a5eac514cc36f19c755f117c94a); [SH commit 0eceefc](https://github.com/HmnDev-Tech/shevery/commit/0eceefce5ed5bda139689b8b6b4ea985f214abc1); [SH commit 2eb8ee8](https://github.com/HmnDev-Tech/shevery/commit/2eb8ee83111cb77505e119c7bcaf52eebca3ba06); [SH commit c1855b7](https://github.com/HmnDev-Tech/shevery/commit/c1855b724636ea5b1429eaf59e13bc39f095a6ba)
- 2026-10-31 commit "drop API_V23 from Shevery, move it to the Shizuku stub": the "manager no longer declares/requests moe.shizuku.manager.permission.API_V23 … legacy V23 is only granted/revoked/checked when the Shizuku stub, its sole owner, is installed … remove pre-v11 runtime-permission paths" — [SH commit 59a803a](https://github.com/HmnDev-Tech/shevery/commit/59a803a9a1b77f344e18d4ec163775a68eadab29)
- The in-app banner since 14.6 reads: "Shizuku API is Deprecated — Shevery now uses native Shevery API. To support legacy applications requiring Shizuku, use Compatibility Stubs to bridge permissions and APIs to Shevery." — [SH strings.xml](https://github.com/HmnDev-Tech/shevery/blob/main/manager/src/main/res/values/strings.xml); 14.6 release notes — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- The Shizuku stub "satisfies apps that check if the original Shizuku Manager package is installed and forwards permission/binder intents to Shevery" — [SH docs/stealth-and-stubs.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/stealth-and-stubs.md)
- "Shevery API" is a new native client API ("faster than Shizuku API", MIT, 9★) — [HmnDev-Tech/Shevery-API](https://github.com/HmnDev-Tech/Shevery-API)
- Third-party sources still tell users to uninstall official Shizuku before installing Shevery — [Technastic (2026-11-10)](https://technastic.com/best-shizuku-forks-android/); [Appteka Shevery 14.6.5](https://appteka.store/app/7ffr339817). Shizuku conflicts drove a community fork, "Shevery-Unofficial-Fix-for-Shizuku-Conflict" (2026-07-17) — [GitHub](https://github.com/durgashankarakodia/Shevery-Unofficial-Fix-for-Shizuku-Conflict-)

### Inferences
- For the target client apps (App Ops, Canta, Hail, SystemUI Tuner, aShell, InstallWithOptions), all of which are standard Shizuku-API clients: **Nightzuku** should work with the legacy interface turned on, and needs the stub only for apps that check the package name. **Shevery 14.6+** needs the Shizuku stub for any app that relies on `API_V23` permission gating, which is effectively every Shizuku-API app. That makes Shevery a replacement for Shizuku, not a coexisting option, for those apps.
- Running two Shizuku-protocol servers at once (official plus a fork) is likely to cause client binder-delivery conflicts. I found no documentation of this being supported.

### Gaps
- No user or maintainer reports that test the named apps (App Ops, Canta, Hail, SystemUI Tuner, aShell, InstallWithOptions) against either fork. No compatibility matrix exists.
- Nightzuku's wiki does not state whether the main APK can be installed next to official Shizuku.

---

## 4. Maintenance: release history, commit frequency, contributors, stars, issues, responsiveness

### Takeaway
Both are **very actively developed as of late Nov/early Dec 2026**, with releases within the last week. **Shevery** has much higher velocity and more contributors: 1,102 commits, about 157 to 369 per month from Aug to Nov, 18 GitHub releases since 2026-08-29 at roughly weekly cadence, and 218 merged/closed PRs. **Nightzuku** has a single developer with bursty activity: 207 commits, a **gap of about 3 months (Jul to mid-Oct 2026) while development moved to a closed repo**, then about 68 commits per month in Oct and Nov. The R60 notes (2026-11-04) said it was "the final frequent release", but releases continued. Both projects are under 7 months old, so long-term durability is unproven.

### Cited Findings
**Nightzuku: activity (per git, `main`)**
- Commits per month: 2026-05: 50 · 06: 10 · 07: 11 · 08: 0 · 09: 0 · 10: 68 · 11: 68. Last commit 2026-11-30 ("docs(readme): credit thedjchi for feature ideas"). Last push 2026-12-02 — [NZ commits](https://github.com/kerneldroid/Nightzuku/commits/main); [GitHub search API](https://github.com/kerneldroid/Nightzuku)
- Contributors: only kerneldroid on `main`. 2 closed PRs, 0 open. Issues: 10 closed, 0 open (2026-12-03) — [NZ issues](https://github.com/kerneldroid/Nightzuku/issues?q=is%3Aissue); GitHub search API
- Tag and release dates (per git tags and the releases pages): r7/r10/r11 2026-05-06 · r17/r18 05-07 · r34-android17 05-16 · r40 (rebrand) 05-19 · r43/r44 05-24 · r46/r47 05-26 · r48/r49 06-23 · r50 06-24 · r51 06-28 · r52 07-03 · r53 07-04 · r66 tag 07-03 (an anomaly, likely from the private era) · [gap] · r55 10-13 · R56 10-14 (pre-release) · r57 10-17 · r58 10-31 · R59 11-02 · R60 11-04 · R61 11-12 · R62 11-13 · r63 11-21 · r64 11-29 · **r65 11-30 (Latest)** — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases); [NZ tags](https://github.com/kerneldroid/Nightzuku/tags)
- R60 (2026-11-04) was declared "the final frequent release"; the "developer is stepping away temporarily, so future updates will be slower". Five more releases followed in November — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- Discussions: #1 "Nightzuku News" (2026-05-15, 12 comments), #5 "Plans" (2026-06-24), #19 "improved start pre-unlock via wireless debugging" by BombPerry (2026-11-25, 7 comments), which led to the r64 Direct Boot feature — [NZ discussions](https://github.com/kerneldroid/Nightzuku/discussions)
- Responsiveness example: issues #17 and #18 (Android TV D-pad and start-on-boot) were closed on 2026-11-29 with the r64 release. #12 (Android 17 + HyperOS crash) was closed 2026-10-17 in r57 — [NZ issues](https://github.com/kerneldroid/Nightzuku/issues?q=is%3Aissue); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)

**Shevery: activity (per git, `main`)**
- Commits per month: 2026-05: 16 · 06: 17 · 07: 87 · 08: 290 · 09: 369 · 10: 166 · 11: 157. 234 merge commits. Last commit on `main` 2026-11-27 (merge PR #410 from `dev`). Last push 2026-12-02 — [SH commits](https://github.com/HmnDev-Tech/shevery/commits/main); [GitHub search API](https://github.com/HmnDev-Tech/shevery)
- Since 2026-09-01: Landon Moran about 247 commits, HmnDev-Tech identities about 327, arys 39, CodexofLost 35 (per git). PRs: 218 closed, 0 open. Issues: 146 closed, 6 open (2026-12-03) — GitHub search API; [SH issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)
- GitHub releases (18): 13.9.0.r32 08-29 · 13.9.0.r35 09-07 · r36 09-08 · r38 09-14 · r39 09-19 · 14.0 09-23 · 14.1 10-01 · 14.2 10-06/07 · 14.3 10-12/13 · 14.4 10-17 · 14.5 10-23 · 14.6 11-01 · 14.6.1 11-01 · 14.6.2 11-03 · 14.6.3 11-04 · 14.6.4 11-10 · 14.6.5 11-15 · **15.0.r1102 11-27 (Latest)** — [SH releases](https://github.com/HmnDev-Tech/shevery/releases); [SH releases p.2](https://github.com/HmnDev-Tech/shevery/releases?page=2)
- Earlier builds exist on mirrors but not on today's GitHub releases list, for example v13.7.0 r15 (about June 2026, "Robust Watchdog, masked API Key, and su args fix") and 13.8.0 r25/r27 — [newreleases.io](https://newreleases.io/project/github/HmnDev-Tech/shevery/release/v13.7.0-r15); [Appteka 13.8.0 r25](https://appteka.store/app/8c4r297540)
- Maintainer responsiveness: most issues in Nov 2026 were closed within days, often as duplicate, needs-info or invalid. An AI triage bot labels issues. The VirusTotal issue #409 was pinned by the maintainer but has no maintainer comment — [SH issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue); [SH #409](https://github.com/HmnDev-Tech/shevery/issues/409)

### Inferences
- Nightzuku's Aug–Sep 2026 gap in public commits matches the closed-source Nightzuku-private period (2026-07-08 to 2026-10-12). Public development resumed the day after that repo was archived. Anyone reading "last commit" dates should know this history.
- Shevery's very high commit rate (hundreds per month, many from AI agents and quick hotfixes such as 14.6.1 to 14.6.3 within 4 days) means fast fixes but also churn. Regressions have shipped (see section 5).

### Gaps
- Release download counts were not visible on the fetched pages. The README badge exists but its value was not retrieved.
- The Shevery `dev` branch activity after 2026-11-27 and the Nightzuku push on 2026-12-02 (after r65) were not inspected.

---

## 5. Reliability: known bugs, crashes, battery, Android 14–17 and OEM compatibility, user reports

### Takeaway
Both target SDK 37 and spend a lot of effort on **Android 17** hidden-API changes. Nightzuku has a detailed GSI audit, and Shevery ported its compatibility layer. The most visible recent regression: **Shevery 14.6.5 (2026-11-15) broke wireless-debugging pairing ("pairing code is wrong")** on several devices, including a Samsung S25 on One UI 9 and a Lenovo Y700 on Android 16. 15.0 (2026-11-27) shipped a SPAKE2 fix. Shevery 14.6.0 also briefly caused **System UI freezes** (hotfixed the same day). Nightzuku's issue tracker is small (10 issues): an Android 17 + HyperOS crash and an Android TV boot-start bug, both fixed, and "Waiting for service…" bugs fixed in r57 and r62. Some Nightzuku releases (R61) were "verified in CI only; no device or emulator run". No battery-drain reports were found for either. User-anecdote volume is low for both.

### Cited Findings
**Nightzuku**
- #12 "Android 17 + Xiaomi HyperOS/MTK: user service crashes on startup (NPE in ActivityThread/LoadedApk)", closed 2026-10-17. r57 lists an "Android 17 OEM user-service startup crash fix in nightzuku-api" — [NZ issues](https://github.com/kerneldroid/Nightzuku/issues?q=is%3Aissue); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- #18 "Start on boot does not work on Android TV (ADB mode)", closed 2026-11-29 and fixed in r64. #3 "Cannot pair the watch using wireless debugging" (closed 2026-06-23). #4 rish/dex handshake timeout (10 comments, closed 2026-06-24). #7 "App doesn't list apps that can be granted Shizuku access" (closed 2026-06-26) — [NZ issues](https://github.com/kerneldroid/Nightzuku/issues?q=is%3Aissue)
- r57 fixed "Waiting for service…" by returning the binder through `BinderContainer` (Android 13+). R62 fixed stealth builds not delivering the manager binder ("waiting for service") and an empty app-management list on release APKs caused by R8. R61's notes say its builds were "verified in CI only; no device or emulator run". R62 was "verified on Android 17 emulator" — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- The Android 17 audit (snapshot 2026-11-27) covers 16 GSI builds from Beta 1 to QPR3 Beta 4. It documents `getInstalledPackages` changing to return `PackageInfoList`, `adb_enabled`/`adb_wifi_enabled` settings redaction to `0` (which can make apps think debugging is off), and a changed `denyWirelessDebugging` signature. It states "no GSI boot was confirmed" and that "auto-start succeeds only after first unlock" is still open — [NZ docs/android17](https://github.com/kerneldroid/Nightzuku/blob/main/docs/android17/README.md)
- Known limitations per the wiki: "Pairing is remembered, but you may need to restart the service after a reboot"; "Wireless auto-start is not guaranteed" — [NZ wiki Getting Started](https://github.com/kerneldroid/Nightzuku/wiki/Getting-Started)
- r64 fixed Android 14 permission-manager overloads (#18) — [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)

**Shevery**
- 14.6.5 pairing regression: #396 "Shevery 14.6.5 always informs 'Pairing code is wrong'", #401 "Pairing code is wrong, ONU UI 9 Samsung s25", #403 and #407 (incorrect pairing code), #408 "[14.6.5] Pairing decrypt failure on Lenovo Y700 / Android 16; official adb pair succeeds" (9 comments, closed 2026-11-27) — [SH issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue). 14.6.5 had rewritten adb_pairing in Rust. 15.0 "Fixes SPAKE2 names to include a NUL terminator to match AOSP/BoringSSL" — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- 14.6.1 hotfix (2026-11-01, same day as 14.6): "Prevents binder dispatch process storms and System UI freezes during server startup … stops forceStopPackage loops". 14.6.2: "Fixes RequestPermissionActivity closing immediately" and restores the full app list — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- Other issues: #384 "shizuku_server silently dies when BinderSender hits an isolated UID (99000-99999)" (closed 2026-11-09); #380 "Immediate crash on installing stealth APK"; #383 "Failed to start Shevery via Dhizuku on Android 15 (One UI 7)"; Dhizuku activation problems (#381, #412 open); #398 Meta Horizon OS can't open the wireless debugging panel; #413 broken themed icon (open) — [SH issues](https://github.com/HmnDev-Tech/shevery/issues?q=is%3Aissue)
- Earlier fixes: 13.9.0.r35 "Fixes a crash loop in the boot receiver's root start path". 14.2 fixed a ClassNotFoundException in the 14.1 Shizuku stub and a self-update crash on Android 13 and below. 14.3 "Keeps APK resource tables installable on Android 16" — [SH releases p.2](https://github.com/HmnDev-Tech/shevery/releases?page=2); [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- Android 15/16/17 hidden-API changes are documented in `docs/android-17-compatibility.md`, covering IPermissionManager argument order and the `"default:0"` device ID — [SH docs](https://github.com/HmnDev-Tech/shevery/blob/main/docs/android-17-compatibility.md). 14.6.4 "Fixes Android 17 permission arguments" — [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- User environment reported on Android 17: OnePlus 15, Shevery 14.6.5 in ADB mode (#409) — [SH #409](https://github.com/HmnDev-Tech/shevery/issues/409)

**General community view**
- F-Droid forum thread "Shizuku & Fork Adventure Time!" (GreenMystic, 2026-07-01; Vivo Y100 on Android 15 FunTouchOS) compared vanilla Shizuku, ShizukuPlus and Stellar and concluded "The most stable and having a outstanding compatibility is only vanilla". Shevery and Nightzuku were not tested — [F-Droid forum](https://forum.f-droid.org/t/shizuku-fork-adventure-time/34523)

### Inferences
- Shevery's fast, AI-assisted cadence brings regressions in core paths: pairing in 14.6.5 and SystemUI freezes in 14.6.0. Users should hold back a version or check the issue tracker before updating.
- Nightzuku's small issue count reflects its small user base (379★), not proven stability. Its boot and pre-unlock features are from late November 2026 and untested in the wild.

### Gaps
- No battery-drain reports or measurements were found for either fork.
- No Reddit threads were found for either fork (searches below). XDA thread content could not be fetched (HTTP 403). Telegram channels were not accessible.
- No systematic OEM compatibility data beyond the individual issues above (Samsung One UI 7/9, Xiaomi HyperOS, Lenovo, OnePlus, vivo).

---

## 6. Distribution: GitHub, F-Droid/IzzyOnDroid, Play Store, Obtainium

### Takeaway
Both are distributed **only through GitHub Releases**, plus CI artifacts for Shevery and unofficial APK mirrors such as Appteka. **Neither is on F-Droid, IzzyOnDroid or Google Play** (checked 2026-12-03). Both can be tracked with Obtainium through their GitHub releases. Shevery also has an in-app updater.

### Cited Findings
- The IzzyOnDroid `index-v1.json` (downloaded 2026-12-03) has no package containing "shevery" or "nightzuku". The only Shizuku-related package is the upstream `moe.shizuku.privileged.api`. The per-package pages `apt.izzysoft.de/fdroid/index/apk/com.hamondev.shevery` and `…/kerneldroid.nightzuku` returned 404 — [IzzyOnDroid index](https://apt.izzysoft.de/fdroid/repo/index-v1.json)
- `f-droid.org/packages/com.hamondev.shevery/` and `…/kerneldroid.nightzuku/` returned 404, as did the Google Play detail URLs for both IDs — [F-Droid](https://f-droid.org/packages/com.hamondev.shevery/); [Google Play](https://play.google.com/store/apps/details?id=com.hamondev.shevery)
- Nightzuku releases are built, signed and attested in GitHub Actions. They are immutable releases with a Sigstore provenance bundle that can be checked with `gh attestation verify` — [NZ docs/releases.md](https://github.com/kerneldroid/Nightzuku/blob/main/docs/releases.md)
- Shevery: GitHub Releases plus per-commit CI artifacts (`shevery-debug`, `shevery-release`), described as "unstable". There is an in-app APK download/update (13.9 r38, 14.0). The README says "Shevery is a completely free app. Do not pay any third-party…" — [SH README](https://github.com/HmnDev-Tech/shevery#readme); [SH releases p.2](https://github.com/HmnDev-Tech/shevery/releases?page=2)
- Unofficial mirrors carry both apps, e.g. Appteka (Shevery 14.6.5, 14.6.4, 13.x; Nightzuku r53 to r65) — [Appteka Shevery](https://appteka.store/app/7ffr339817); [Appteka Nightzuku](https://appteka.store/app/2ebr344941)

### Inferences
- Because there is no F-Droid or Izzy listing, users get no third-party reproducible-build or scanner review. Nightzuku's Sigstore attestations partly make up for this. Shevery's CI signature check is less verifiable by users.

### Gaps
- Obtainium compatibility was not tested directly. It is inferred from standard GitHub Releases with APK assets.

---

## 7. Security and trust

### Takeaway
Both are open source (Apache-2.0) but run by **new, pseudonymous maintainers** on projects under 7 months old. **Nightzuku red flags:** a closed-source period (Jul–Oct 2026), and a self-described "**termux tapi backdoor**" (any app with package name `com.termux` could call the server's authorization-flag methods). It was present from about 2026-07-01 until its removal on 2026-10-16, in builds r52, r53, r55, r56 and r66. **Nightzuku green flags:** CI-only signed builds, Sigstore attestations, immutable releases, a SECURITY.md with a PGP key, and unit tests. **Shevery red flags:** a very large privileged surface (exported Connectors provider for LPE exploits, module execution, AI command generation over third-party LLM APIs, a stealth repackager that self-signs, USB-debug hiding). It also had a past plaintext API-key display, a removed "su shim dropper", security fixes adding callingUid validation as late as 2026-11-15, heavy AI-agent authorship, and a 1/66 VirusTotal PUA flag.

### Cited Findings
**Nightzuku**
- Commit 508e5a0 (2026-10-16): "fix: remove termux tapi backdoor and decouple manifest from legacy API_V23". The removed code was `isManagerOrAuthorized()`, which returned true for the manager, shell or root UIDs, **or if `getPackagesForUidNoThrow(callingUid)` contained `"com.termux"`**. That check gated `getFlagsForUid` and `updateFlagsForUid`, the methods that read and set client authorization flags — [NZ commit 508e5a0](https://github.com/kerneldroid/Nightzuku/commit/508e5a02019b0ca577ba18ceecf2c9197622d3e2)
- The check was introduced with the TAPI bridge on 2026-07-01 ("feat(tapi): universal bridge for Android 7-17"). Per `git tag --contains`, tags v13.7.1.r52, r53, r66 (Jul 3–4) and r55, r56 (Oct 13–14) contain it, and r57 (2026-10-17) and later do not. r57's notes list "Removed a Termux/tapi backdoor" — [NZ commit 8aca815](https://github.com/kerneldroid/Nightzuku/commit/8aca8158061d807cdbaf14b985e6b51fca3af8c7); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)
- Closed-source period: the Nightzuku-private README said source was "temporarily closed until a sufficient community size is reached" (repo 2026-07-08 to 2026-10-12, archived, no code) — [Nightzuku-private](https://github.com/kerneldroid/Nightzuku-private)
- Hardening and provenance: "All official Nightzuku releases are built, signed, and attested automatically in GitHub Actions CI … never locally"; "Immutable releases are enabled". There is a SECURITY.md and `security-public-key.asc` — [NZ docs/releases.md](https://github.com/kerneldroid/Nightzuku/blob/main/docs/releases.md); [NZ repo](https://github.com/kerneldroid/Nightzuku)
- Other security items: "anti-fork host attestation" for modules (r58, 2026-10-31; modules since removed); a GitHub PAT encrypted with Android Keystore (R59); module shell CWD-injection and bounded ZIP extraction fixes (2026-10-21) — [NZ commit cf745bf](https://github.com/kerneldroid/Nightzuku/commit/cf745bf93c719c1a24f6a870a96ae8486ce42435); [NZ releases](https://github.com/kerneldroid/Nightzuku/releases)

**Shevery**
- v13.7.0 r15 (about June 2026): fixed a flaw where the Google AI Studio key was "exposed in plain text within the Settings dialog" — [newreleases.io](https://newreleases.io/project/github/HmnDev-Tech/shevery/release/v13.7.0-r15)
- 2026-10-15: "fix(modules): remove su shim dropper and port ZIP extraction fixes from Nightzuku". 2026-11-01: "harden privileged surfaces, WebUI, restore and updates". 2026-11-15: "fix(security): enforce callingUid validation in SheveryProvider and IPC endpoints". 14.6.3: module "auth gating, path validation" fixes. 14.6.5: "stronger caller validation and binder authentication, plus zeroized SPAKE2 secrets" — [SH commit 22cec19](https://github.com/HmnDev-Tech/shevery/commit/22cec19bd33a8f0bb8b27d4b56e0f89519e43c4b); [SH commit 9d8ad9c](https://github.com/HmnDev-Tech/shevery/commit/9d8ad9c54df23af2bbeadddf034491590508afcb); [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- #409 "Virustotal detection" (opened 2026-11-26, OnePlus 15, Android 17): the stubs and the Shevery APK were flagged. The bot triage says 1/66 from a generic repack/PUA detection. A user attributes it to stubs having their own signing key. No maintainer comment; pinned — [SH #409](https://github.com/HmnDev-Tech/shevery/issues/409)
- Large privileged surface, per docs: an exported `content://moe.shizuku.privileged.api.connector` for LPE "Activators" (off by default); a Stealth APK generator that rewrites DEX and self-signs "using a freshly generated 2048-bit RSA keypair"; USB-debugging hiding; a firewall; an accessibility keep-alive — [SH docs/shizuku-connectors.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/shizuku-connectors.md); [SH docs/stealth-and-stubs.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/stealth-and-stubs.md); [SH docs/lab-and-extras.md](https://github.com/HmnDev-Tech/shevery/blob/main/docs/lab-and-extras.md)
- Governance signals: SECURITY.md added 2026-09-30 and an OpenSSF Scorecard (14.4). Fork PRs build with a generated keystore "so untrusted code never touches the release signing key" — [SH README](https://github.com/HmnDev-Tech/shevery#readme); [SH releases](https://github.com/HmnDev-Tech/shevery/releases)
- The README still contains leftover upstream text ("User guide & Download: https://shizuku.rikka.app/", "Developing Shizuku itself") — [SH README](https://github.com/HmnDev-Tech/shevery#readme)

### Inferences
- The Nightzuku Termux bypass was a package-name-only trust check, which could be spoofed by any app installed as `com.termux` where real Termux is absent. It allowed changing client authorization flags without the user's prompt. It was fixed and disclosed in commit text and release notes, but users of r52–r56 were exposed. It also shows how much one maintainer's ad-hoc features can weaken a privileged server.
- Shevery's AI "Comput" features send user commands or context to whatever LLM endpoint the user configures. That is a privacy consideration for a tool running with ADB or root privileges. The security fixes in Nov 2026 suggest earlier IPC endpoints lacked caller validation.
- For a risk-averse user, Nightzuku's current build (r65) has the better provenance story (attested, immutable, smaller surface). Its trust history (closed-source episode, backdoor) is worse than Shevery's. Neither matches upstream Shizuku's track record.

### Gaps
- No independent security audit of either project exists.
- I could not confirm whether any released Nightzuku build containing the Termux check was exploited in practice. There are no reports.

---

## 8. Obscurity and the searches attempted

### Takeaway
Neither project is obscure on GitHub: Shevery has about 1.8k★ and Nightzuku about 380★ as of 2026-12-03. Both have **very thin coverage outside GitHub**. There are no Reddit threads, no mainstream tech-press articles, and only one listicle (Technastic) and one XDA thread mention.

### Cited Findings
- Technastic, "10 Best Shizuku Forks" (Rakesh Shukla, published 2026-11-02, updated 2026-11-10), lists Shevery as #6 ("a heavily customized Shizuku fork that combines privileged Android operations with a modern Material 3 interface"). It does not profile Nightzuku and mentions it only as the base of Xhizuku — [Technastic](https://technastic.com/best-shizuku-forks-android/)
- XDA "[ROOT ALTERNATIVE] Shizuku, Wireless ADB, Dhizuku, Non-Root Apps Thread": a search snippet attributes a 2026-10-14 post by TotallyAnxious calling Nightzuku a lighter version of Shevery rewritten in Rust. The page itself returned 403, so this is unverified — [XDA thread p.8](https://xdaforums.com/t/root-alternative-shizuku-wireless-adb-dhizuku-non-root-apps-thread.4692215/page-8)
- The Shizuku+ (thejaustin) project credits Nightzuku as the origin of its Android 17 hidden-API deviceId approach and Shevery as an inspiration for its M3 Expressive layouts. This comes from a search-result summary — [ShizukuPlus](https://github.com/thejaustin/ShizukuPlus)
- Trendshift tracks Shevery (repository 93780) — [trendshift.io](https://trendshift.io/repositories/93780)
- Searches attempted: GitHub repo search for "nightzuku", "night zuku", "shevery", "shivery"; WebSearch for "Shevery Shizuku fork reddit", "Nightzuku Shizuku fork" (returned cutlery and anime results), "\"Shevery\" android app", "\"Nightzuku\" kerneldroid", "reddit Shizuku fork Shevery OR Nightzuku", "xdaforums Shevery Nightzuku". None returned a Reddit thread for either project. Spelling variants "NightZuku" and "Night Zuku" gave nothing beyond the kerneldroid repos.

### Inferences
- Community reception is mainly visible as GitHub stars, forks, downstream modules and forks. Shevery has a clearly larger community and ecosystem. Nightzuku has a small but real following: 21 forks, including localizations.

### Gaps
- Telegram (t.me/hmndevtech) content and XDA post bodies could not be read. Sentiment from those channels is missing.
