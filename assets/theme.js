(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function apply(isDark) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    btn.textContent = isDark ? '浅色' : '深色';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  apply(document.documentElement.getAttribute('data-theme') === 'dark');
  btn.addEventListener('click', function () {
    apply(document.documentElement.getAttribute('data-theme') !== 'dark');
  });
})();
