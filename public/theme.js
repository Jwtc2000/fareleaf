// Runs before the page is first drawn, so that an app set to Dark never
// flashes white as it opens. The app itself starts too late for that, and its
// security policy allows no script inside index.html. src/theme.ts saves the
// choice and uses showTheme when it changes.
window.showTheme = function (theme) {
  var root = document.documentElement
  if (theme) root.setAttribute('data-theme', theme)
  else root.removeAttribute('data-theme')
  // The phone's status bar: the header's colour (--header in styles.css). One
  // tag is for a light device and one for a dark one, so a choice sets both.
  var tags = document.querySelectorAll('meta[name="theme-color"]')
  for (var i = 0; i < tags.length; i++) {
    var dark = theme ? theme === 'dark' : /dark/.test(tags[i].getAttribute('media') || '')
    tags[i].setAttribute('content', dark ? '#0e3a20' : '#14532d')
  }
}
try {
  var saved = localStorage.getItem('br.theme')
  if (saved === 'light' || saved === 'dark') window.showTheme(saved)
} catch (e) {
  // Storage is blocked: the app goes by the device.
}
