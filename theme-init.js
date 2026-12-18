// Applies the saved look before the app loads, so there is no flash of the wrong theme.
// Kept as a separate file because the Content Security Policy forbids inline scripts.
// Theme ids and colours must match src/lib/themes.ts.
(function () {
  var root = document.documentElement;
  try {
    var darkSkins = { cyberpunk: '#0b0a14', retro: '#1a1c2c', deepsea: '#062238' };
    var skin = localStorage.getItem('gitmd-skin') || 'standard';
    var pref = localStorage.getItem('gitmd-theme') || 'system';
    var dark, color;
    if (darkSkins.hasOwnProperty(skin)) {
      root.setAttribute('data-skin', skin);
      dark = true;
      color = darkSkins[skin];
    } else {
      dark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      color = dark ? '#15161a' : '#ffffff';
    }
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', color);
  } catch (e) {
    root.setAttribute('data-theme', 'light');
  }
})();
