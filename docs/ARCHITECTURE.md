# Architecture

An offline syair and maulid reader: bare React Native 0.88.1, TypeScript, New Architecture, Hermes. It has
no backend calls, accounts or analytics. Decisions are in [DECISIONS.md](DECISIONS.md), rules in
[rule/](rule/README.md).

## Layers

```
index.js -> App.tsx -> src/app/App.tsx
src/app/navigation     root stack, tabs, tab bar, route constants, one binder per feature
src/features
  syair                catalog, search, SyairList and SyairRow
  library              saved syair and last read (Zustand), Tersimpan screen
  home                 Beranda: featured card and every syair
  explore              Jelajah: search by title
  reader               zoomable page reader
  settings             Pengaturan: theme and about
src/shared             theme, components, storage wrapper, Reduce Motion hook
assets                 icons and syair pages
```

`app -> features -> shared`, enforced by `no-restricted-imports` in `.eslintrc.js`. Among features, `syair`
depends on none, `library` uses `syair`, and `home`, `explore` and `reader` use those two. Keep it acyclic.

## Navigation

A native stack holds `Tabs` and `Reader`, so the reader covers the tab bar. Tabs are `Home`, `Explore`,
`Library` and `Settings`. The only param is `Reader: { syairId: string }`; the reader looks the syair up and
shows a way back when the id is unknown.

## Data

- **Content** is the static `SYAIR` array in `src/features/syair/catalog.ts`. Each syair has an id, title,
  card tint and one or more page images. Page controls appear when there is more than one page.
- **State** is two small Zustand stores persisted to MMKV through `src/shared/lib/storage.ts`: `library`
  (saved ids, last read syair and page) and `theme` (system, light or dark). Stored data is validated when it
  is restored; malformed values fall back to defaults.

## Theme

`palette.ts` holds raw colors, `colorSchemes.ts` the light and dark roles plus card tints, `tokens.ts`
spacing, radius and type. Components call `useColors()` or `useStyles(createStyles)`, so a theme change
applies at once. Values come from `docs/design/deepstash/`; `textMuted` is darker than the reference in light
and lighter in dark so that small text passes WCAG AA, which `theme.test.ts` checks.

## Reader zoom

`zoomMath.ts` is pure; `zoomController.ts` connects it to core `PanResponder` and `Animated`;
`ZoomableImage.tsx` renders it.

- The outer view translates and the inner view scales. Do not reorder them.
- Every move is computed from the transform at the start of the gesture, and the gesture restarts when a
  finger joins or leaves, so the page does not jump.
- Scale is 1x to 5x, double tap toggles 2.5x at the tapped point, and the page cannot leave its own edges.
- Release settles with a native-driver spring, or at once when Reduce Motion is on.

## Native hosts

`android/` (minSdk 24, targetSdk 36) and `ios/` are the standard React Native hosts, app id `id.maulid.app`.
MMKV and Nitro Modules are autolinked; no host code was changed for them.

Known gaps: iOS has never been built (needs macOS and `pod install`) and has no app icon artwork. Android
release still signs with the debug keystore.
