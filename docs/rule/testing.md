# Testing

1. **Write the test with the code**, in `__tests__/` next to it. Done means
   `npm run lint && npm run typecheck && npm test` passes.
2. **Fake at the module boundary** (a service or a `shared/lib` wrapper), never the subject under test.
3. **Test behaviour:** query by role, label, text or `testID`; cover every state and each callback.
4. **Coverage stays at or above 81%** for statements, branches, functions and lines. Do not lower it or
   exclude hard files.
5. **Native modules are mocked once**, in `jest.setup.js`.
6. **Jest does not prove native behaviour.** Check UI and gesture changes on the Android emulator. iOS
   needs macOS; say so when it was not checked.
