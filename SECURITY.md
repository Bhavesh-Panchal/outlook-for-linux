# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 0.3.x | :white_check_mark: |
| older | :x: |

Only the latest release receives security fixes. Please upgrade before reporting.

## Reporting a Vulnerability

1. **Do not** open a public GitHub issue for security vulnerabilities.
2. Use [GitHub's private vulnerability reporting](https://github.com/Bhavesh-Panchal/outlook-for-linux/security/advisories/new) instead.
3. Include a description, steps to reproduce, and the possible impact.
4. You can expect a first response within 7 days. We will agree on a fix and disclosure timeline with you.

Problems in Outlook on the web itself (they also happen in a normal browser) should be reported to
Microsoft at <https://msrc.microsoft.com/report>.

## Security design

- Every window runs with `contextIsolation`, `sandbox` and no Node.js integration.
- Device and notification permissions are granted only to Outlook's own hosts.
- IPC messages are accepted only from the frames they are meant for.
- Logs never include URL queries, account names, tokens or MQTT credentials.
- The packaged binary is hardened with Electron fuses: it cannot be used as a plain Node.js
  (`ELECTRON_RUN_AS_NODE`), does not accept `NODE_OPTIONS` code injection or `--inspect`, loads code only
  from its own `app.asar`, and encrypts cookies (your Microsoft session) with a key from the desktop keyring.
- Packaged builds refuse `--remote-debugging-port`.
- Release RPMs are signed with the project OpenPGP key `8D9E 6A03 9ACB 8D41 7204 B65F 4288 3F8E D626 13E2` (https://bhavesh-panchal.github.io/outlook-for-linux/rpm-signing-key.asc).
  Every release file has GitHub build provenance: `gh attestation verify <file> --repo Bhavesh-Panchal/outlook-for-linux`.
  The signing key is only available to the release workflow's signing job, which runs no project code.
- GitHub Actions are pinned by commit SHA.
- CI fails on any known vulnerability in shipped dependencies (`npm audit`) and on any change to the
  hardening (`scripts/check-fuses.js`, which also tries each blocked attack).

See also [PRIVACY.md](PRIVACY.md).
