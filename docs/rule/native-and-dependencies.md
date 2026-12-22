# Native code and dependencies

"Native first" here means a **bare React Native app that owns its `android/` and `ios/` projects**, not
Expo. TypeScript is the shared core; native code is for platform integration.

1. **Keep native changes minimal and deliberate.** Change `android/` or `ios/` only for a feature that
   needs it, explain it in `docs/ARCHITECTURE.md`, and build what it touches.
2. **Order of preference:** React Native core, then a maintained native library, then a small TurboModule
   of our own.
3. **Our TurboModules** have a typed Codegen spec in `src/shared/native/specs/Native<Name>.ts`, a Kotlin
   implementation and an iOS implementation, and are reached through `shared/lib/<name>.ts`.
4. **Never edit** `node_modules` or generated Codegen and autolinking output.

## Adding a dependency

- Is it needed? Core already has `Pressable`, `FlatList`, `Animated`, `Share`, `boxShadow` and
  `backgroundImage`.
- It works in a bare app on the New Architecture, and is maintained and widely used.
- It can be mocked in Jest, and adds no permission without a written reason.
- Prefer a stable release over the newest; pin exactly when native parts must match. Record the choice in
  `docs/DECISIONS.md`.
- ESLint 8 and Prettier 2.8 are held back on purpose. Use `npm ci`; never switch package managers.
- One React Native upgrade per branch, followed by every check and a device run.
