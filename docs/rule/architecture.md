# Architecture

1. **Dependencies point one way:** `app -> features -> shared`. `shared` never imports a feature or
   `app`; a feature never imports `app`. `no-restricted-imports` in `.eslintrc.js`
   enforces this.
2. **A feature is used only through its `index.ts`.** It exports screens, their props types and what is
   shared on purpose. Services and stores stay internal. A test may mock another feature's service by path.
3. **Screens that leave their feature take callbacks.** The shell binds them:

   ```tsx
   export type HomeScreenProps = { onOpenSyair: (syairId: string) => void };
   ```

   `app/navigation/homeRoutes.tsx` turns `onOpenSyair` into `navigation.navigate(RootRoute.Reader, ...)`.
4. **Routes are constants** in `app/navigation/routes.ts`; params live in `app/navigation/types.ts` and
   stay serializable.
5. **Each native library sits behind one wrapper** in `shared/lib`, the only place tests mock it.
6. **Move code to `shared` when a second feature needs it**, not before.

## Feature layout

```
src/features/<name>/
  screens/ components/ hooks/     UI and view models
  services/ schemas/              API calls and zod parsing
  store/                          client state
  <logic>.ts types.ts index.ts    pure modules, domain types, public API
```

A feature owns all of these areas, but creates only the folders it needs. Pure logic lives at the feature
root (`catalog.ts`, `zoomMath.ts`) with its own tests.

## Adding a feature

1. Create the folder with `index.ts`.
2. Add the route constant, params, a `<name>Routes.tsx` binder and the screen in `RootNavigator.tsx`.
3. Write tests next to the code, and update `docs/ARCHITECTURE.md` in the same change.
