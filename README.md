# Simtudduror

An offline reader for syair and maulid, for Android and iOS. Bare React Native 0.88.1 with TypeScript, app id
`id.maulid.app`. The interface is in Indonesian.

| Tab | What it does |
| --- | --- |
| Beranda | Continue the last reading, or pick any syair |
| Jelajah | Search by title |
| Tersimpan | Syair saved on this device |
| Pengaturan | System, light or dark theme |

The reader opens full screen with pinch, pan and double-tap zoom.

## Getting started

Prerequisites: Node.js ≥ 22.11, JDK 17–21, Android SDK (platform 37, build-tools 37, NDK 27.1)
or Xcode + CocoaPods on macOS.

```bash
npm install

# Android (emulator or device)
npm start                 # Metro
npm run android           # build + install + launch

# iOS (macOS only)
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios
```

### Scripts

| Script | Purpose |
| --- | --- |
| `npm start` | Metro |
| `npm run android` / `npm run ios` | Build and launch |
| `npm run android:build` | Android debug build without installing |
| `npm run lint` / `npm run typecheck` | ESLint with layer boundaries / TypeScript |
| `npm test` / `npm run test:ci` | Jest with an 81% coverage floor |
| `npm run format` / `npm run format:check` | Prettier |

## Adding a syair

Put the page images in `assets/syair/` and add an entry to `src/features/syair/catalog.ts`:

```ts
{
  id: 'habibal-qolbi',
  title: 'Habibal Qolbi',
  tint: 'butter',
  pages: [require('../../../assets/syair/habibal-qolbi.jpg')],
},
```

`tint` is `butter`, `blush` or `sky`. With several pages, the reader shows page controls and remembers the page.
Do not change an `id` after release: saved syair refer to it.

## Structure

`src/app -> src/features -> src/shared`. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/rule/](docs/rule/README.md), [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) and [AGENTS.md](AGENTS.md).

## Branch model

| Branch | Purpose | Head at migration start |
| --- | --- | --- |
| `master` | Stable upstream line. | `2df0dc4` |
| `development` | Active development line, recreated from `master` for the rewrite. | `2df0dc4` |
| `feat/migration` | This rewrite: React Native app. | created from `development` |
| `dev-legacy` | The original Android/Java app, preserved exactly as it was (renamed from the old `development` branch). | `b165519` |

The legacy sources are still readable from the repository:

```bash
git show dev-legacy:app/src/main/java/com/daniza/simtudduror/HomeFragment.java
git worktree add ../simtudduror-legacy dev-legacy   # optional read-only checkout
```
