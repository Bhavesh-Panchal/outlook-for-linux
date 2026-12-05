# Changelog

## 0.3.5 (2026-12-05)

### Security

* **auth:** HTTP sign-in requests are answered only for a proxy or an `https` server. Before, any page could embed a frame from its own plain-`http` server and receive the password from `auth.basic.passwordCommand` without a prompt (same class of issue as teams-for-linux #3242)
* **auth:** new `auth.basic.hosts` limits which servers may receive the sign-in
* **packages:** RPMs are signed (RPM 6, the default from Fedora 45, refuses unsigned packages). Import the key once: `sudo rpm --import https://bhavesh-panchal.github.io/outlook-for-linux/rpm-signing-key.asc` (fingerprint `8D9E 6A03 9ACB 8D41 7204 B65F 4288 3F8E D626 13E2`)
* **packages:** every release file has GitHub build provenance: `gh attestation verify <file> --repo Bhavesh-Panchal/outlook-for-linux`
* **electron:** update to Electron 44.12.1 (Chromium, V8, ANGLE, Skia and other security backports)
* **ipc:** an error in a message handler is logged and contained instead of reaching the main process
* **logging:** link, launch and permission log lines name only the scheme, never the site
* **deps:** no known vulnerabilities at high or critical level anywhere, including build tools (`cross-spawn` 7.1.2, `tar` 8)

### Features

* **auth:** `auth.allowLoopbackFor` lets listed sign-in origins reach apps on this computer, for Okta FastPass / Okta Verify
* **hosts:** recognise Microsoft Defender for Cloud Apps addresses in government clouds (`.mcas-gov.us`, `.mcas-gov.ms`)

### Bug Fixes

* **connection:** when a broken service worker makes every load fail (`ERR_FAILED`), clear service workers once and reload; you stay signed in

### CI/CD

* **ci:** GitHub Actions pinned by commit SHA; checkouts keep no credentials; the signing key is only available to a signing job that runs no project code

## 0.3.4 (2026-11-17)

### Bug Fixes

* **badge:** the taskbar badge no longer keeps a wrong unread number. Outlook's service worker can set the badge directly, bypassing the app; the app now puts back the real count on every update and checks it every 5 seconds

## 0.3.3 (2026-11-17)

### Testing

* **ci:** unit tests no longer load Electron, which could fail CI while the Electron binary was still being unpacked

## 0.3.2 (2026-11-17)

### Security

* **electron:** update to Electron 44.11.3, which backports security fixes from Chromium, V8, ANGLE, Dawn, ICU and Skia
* **permissions:** apply the permission rules to every browser session, not only the default one, so a session created later cannot grant notifications, camera or microphone to any page (as in teams-for-linux GHSA-58j7-22f8-6xqp)
* **permissions:** refuse WebHID, WebUSB and Web Serial device access and cancel their device choosers; neither app uses them
* **deps:** no known vulnerabilities in any dependency, including build tools (`@electron/universal` moved to 3.x, `minimatch` GHSA-g3hv-75wg-m249)

### Testing

* **smoke:** checks that a page in a newly created session is refused permissions

## 0.3.1 (2026-11-07)

### Security

* **hardening:** Electron fuses on every package: no `ELECTRON_RUN_AS_NODE`, no `NODE_OPTIONS` injection, no `--inspect`, app code only from `app.asar`
* **hardening:** sign-in cookies are encrypted with a key from the desktop keyring (existing cookies are re-encrypted as they are used)
* **hardening:** packaged builds refuse `--remote-debugging-port`
* **deps:** no known vulnerabilities in shipped dependencies; build tools moved to a fixed `minimatch` (GHSA-g3hv-75wg-m249)

### CI/CD

* **ci:** every build runs `npm audit` and `scripts/check-fuses.js`, which tries each blocked attack against the packaged binary

### Documentation

* **site:** project website on GitHub Pages

## 0.3.0 (2026-11-07)

### Features

* **auth:** sign-in dialog when a proxy or site asks for a user name and password (Basic, NTLM, Negotiate)
* **auth:** `auth.basic.user` + `auth.basic.passwordCommand` sign in without the dialog, e.g. from `pass`
* **auth:** PIN dialog for smartcard / PKCS#11 client certificates; pick a certificate with `auth.clientCertificate.issuer` or `.subject`
* **auth:** trust a company CA (TLS-inspecting proxies) with `auth.customCAFingerprints`; the log prints the fingerprint to add
* **control:** system-wide shortcuts with `shortcuts.global` (`show`, `hide`, `toggle`, `reload`, `home`, `quit`, `newMail`)
* **control:** `--action=<name>` controls the running app from scripts
* **control:** opt-in D-Bus interface (`dbus.enabled`): `Run`, `ListActions`, `GetUnreadCount` and an `UnreadChanged` signal
* **updates:** daily check for a newer GitHub release with a notification; *Help › Check for Updates…*

### Documentation

* **readme:** corporate networks, shortcuts and remote control, updates

## 0.2.5 (2026-11-07)

### Features

* **packages:** release RPM, DEB, AppImage and tar.gz for x86_64 and arm64, with `SHA256SUMS` and update metadata (`latest-linux.yml`, `latest-linux-arm64.yml`)
* **readme:** install table for every distribution and architecture

## 0.2.4 (2026-11-07)

### Bug Fixes

* **copilot:** report the Google Chrome brand in client hints, so Outlook shows *Copilot Chat*, *Chat with Copilot* and *Summarize this email* (`network.browserBrand`, default `chrome`)

### Documentation

* **readme:** troubleshooting entry for missing Copilot features

## 0.2.3 (2026-11-07)

First public release.

### Features

* **accounts:** work (`outlook.office.com`) and personal (`outlook.live.com`) accounts, side by side with profiles
* **mailto:** `mailto:` links open a new message; *Settings › Set as default mail client*
* **tray:** unread count on the tray icon and launcher badge; notifications with mute and off switches
* **menu:** tray and app menu in the style of Teams for Linux: theme (system/light/dark), zoom, app icon, *Quit (Clear Storage)*
* **mqtt:** optional unread-count sensor for Home Assistant
* **icons:** app icon in the Teams for Linux style, with the Linux penguin

### Bug Fixes

* **text:** grayscale antialiasing by default, so text matches Firefox instead of looking bold
* **keyboard:** the menu no longer takes Outlook's Ctrl+Q (*mark as read*) and Ctrl+R (*reply*)
