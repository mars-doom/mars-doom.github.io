// Light/dark button in the header. The site is dark unless someone picks light,
// and that choice is remembered.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');

  function label() {
    button.setAttribute('aria-label',
      root.dataset.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  }

  button.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('doom-theme', next); } catch (e) {}
    label();
    document.dispatchEvent(new Event('themechange'));
  });

  label();
})();
