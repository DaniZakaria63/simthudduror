# State and data

The app is offline: Zustand and MMKV hold local state today. The server rules apply once a prompt adds an API;
install those libraries only then.

1. **Server state lives in TanStack Query, client state in small Zustand stores.** Never copy a response
   into a store.
2. **Screen -> hook -> service -> `shared/api/client`.** Services are object literals. Query keys come from
   one factory per feature and include every request input.
3. **Parse at the boundary with zod:** lenient outside (drop a bad row, not the page), clean camelCase
   types inside. Unknown fields are stripped.
4. **Real data only.** No mocks or dummy data in app code; tests fake the service boundary.
5. **One connectivity source.** Queries wait for the network, submits fail fast with a message, and every
   screen has a way out. No endless spinner.
6. **Tokens go in the Keychain/Keystore only**; MMKV holds non-sensitive preferences. Nothing secret ships
   in the bundle, logs or analytics.
