// Replaces the app's service worker at the address the app has left. Installed
// copies look for a new version at the exact URL they came from. The first one,
// /Receipts-Express/sw.js, ended when the repository was renamed on 2026-12-28. It answers no requests, so
// once it takes over the next page comes from the network, and that page
// (src/oldAddress.ts) unregisters it.
//
// It waits like any new version of the app does, until the person presses
// Refresh or the app has been closed, so it never interrupts an unsaved receipt.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})
