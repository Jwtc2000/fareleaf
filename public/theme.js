// Runs before the page is first drawn, so that an app set to Dark never
// flashes white as it opens. The app itself starts too late for that, and its
// security policy allows no script inside index.html. src/theme.ts saves the
// choice; src/theme.test.ts checks that the two agree.
try {
  var theme = localStorage.getItem('br.theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch (e) {
  // Storage is blocked: the app goes by the device.
}
