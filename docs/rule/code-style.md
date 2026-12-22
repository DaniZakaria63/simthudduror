# Code style

1. **No comments in new code.** Names, small pure functions and lookup records carry the meaning; the
   "why" goes in the plan or docs. Do not strip existing comments unasked; fix wrong ones.
2. **Strict TypeScript.** No `any`; `unknown` for raw data. `as const` objects with a derived union, not
   `enum`. Avoid casts, never `as never`. Named exports (except `App`); export props types.
3. **Records over conditionals.** Variants and states are one record checked with
   `satisfies Record<Union, ...>`; adding a case is adding an entry. No `isPrimary ? a : b` chains.
4. **Small pure helpers over clever code.** Thin screens, logic in pure modules, hooks that return a flat
   view model.
5. **File order:** imports (external, `@/`, relative, blank line between groups), exported types,
   constants, component or hook, private helpers, `StyleSheet.create`, then records that use `styles`.
6. **Names:** `SalesScreen`, `useSales`, `salesService`, `salesKeys`, `saleSchema`, `UPPER_SNAKE`
   constants, kebab-case `testID`s derived from the parent's.
7. **Formatting is automatic** (Prettier 2.8, ESLint 8). Do not reformat files you did not change.
