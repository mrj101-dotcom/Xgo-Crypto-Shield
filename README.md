# Xgo Crypto Shield — v1000.0

**Defensive, educational guidance on RSA, quantum risk, and getting your
encryption ready — in plain English.**

© 2026 Joel Garland / Xgo — All rights reserved. Do not copy,
redistribute or use commercially without permission.

Suggested price: **US$19**

Built after Joel watched *"Is RSA-2048 Broken? What Actually Happened"*.
No working attack was shown in that video, and RSA-2048 is **not proven
broken**. The real issues are rumours, undisclosed-weakness speculation,
the future quantum threat, and "record now, decrypt later" risk. This
app helps you prepare for those, calmly and honestly.

## What it does

- **Plain-English explainer** — RSA-2048 not proven broken, rumour vs
  evidence table, honest/uncertain quantum timeline
- **Crypto readiness checklist with score** — software updates, TLS 1.3,
  remove RSA-1024/old keys, strong passwords + MFA, post-quantum
  messaging, encrypted backups, key rotation, inventory
- **Key-size checker (educational)** — RSA / ECC / post-quantum ML-KEM /
  AES guidance (1024 weak/remove, 2048 current minimum, 3072/4096
  stronger, hybrid post-quantum preferred). No real key generation,
  checking, or storage; never paste a private key anywhere
- **"Record now, decrypt later" guide** — protect health, finance and
  identity data longest first
- **Migration planner** — inventory add/remove saved on-device, priority
  levels, report copy/download/print, weekly/monthly demo summary
  (labelled DEMO SUMMARY, from saved snapshots only)
- **Rumour-spotting quiz**, settings (theme accent, font size), help with
  cyber.gov.au / Scamwatch / IDCARE pointers
- Dark terminal style, left-hand scrolling icon rail, phone-first 375px,
  everything in line, every button works

## How to run

Open `index.html` in any modern browser — phone or desktop. No install,
no account, no internet needed. Everything runs on your device.

## Tests

84/84 automated tests pass.

```
NODE_PATH=~/workspace/test-v130/node_modules node test.js
```

## Honest limits

Educational demo only. This app does **no real cryptography**, breaks
nothing, generates no keys, stores no secrets, and makes **no network
calls** — nothing is sent anywhere. Demo data is labelled. It cannot
tell you whether a specific system is safe; only a qualified
professional audit can do that. Guidance is general information, not
cryptographic advice for a specific system.

## Contributing — ask first

Contributions are welcome, but **please ask first**: open an issue and
wait for Joel's go-ahead before writing code. All changes come in by
pull request only — no direct pushes — need at least one approval from
Joel (@mrj101-dotcom, see `CODEOWNERS`), and **Joel merges only**.
See [CONTRIBUTING.md](CONTRIBUTING.md) and
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). By contributing, you agree
your contribution is licensed to Joel Garland / Xgo under this project's
licence.

## Licence

Copyright © 2026 Joel Garland / Xgo — All Rights Reserved. This project
is **not** under a permissive open-source licence (no MIT / Apache).
See [LICENSE](LICENSE).

## Files

- `index.html` — single-file app, open in any browser
- `test.js` — automated tests
- `README.md`, `LICENSE`, `CODEOWNERS`, `CONTRIBUTING.md`,
  `BRANCH-PROTECTION.md`, `CODE_OF_CONDUCT.md`
