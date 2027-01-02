// No test reaches the internet: src/rates.ts would ask the real service for
// exchange rates, and a result would then depend on the connection. A test
// that needs an answer stubs its own.
globalThis.fetch = () => Promise.reject(new TypeError('No network in tests'))
