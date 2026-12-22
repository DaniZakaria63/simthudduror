# Fresh app plan

Prompt (2026-12-23, given in chat): "rewrite all silly code at this project entirely. Make the code as fresh
react native project with basic feature like the reference app I defined".

## Scope

- Replace all app source and tests. Code follows BSJ7; look and features follow Deepstash.
- Basic features: Beranda, Jelajah (search), Tersimpan (saved), Pengaturan (theme), and the zoomable reader
  with "continue reading".
- Simplify lint: ESLint's own import rule instead of a custom rule.
- Left alone: native hosts, `tools/orchestration`, `tools/jev`, `docs/evidence`.

Decisions are in [ADR-016](../DECISIONS.md); the design is in [ARCHITECTURE.md](../ARCHITECTURE.md).

## Left out

Accounts, community posts, streaks and subscriptions. They need a backend or a product decision.

## Open questions

1. Which syair come next? The app has two, one page each, and both images are low-resolution copies from
   other sources.
2. Should the installed name stay "Simtudduror 2021 Terbaru"? The app itself says "Simtudduror".
