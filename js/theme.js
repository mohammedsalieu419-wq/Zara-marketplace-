(function () {
  var key = 'zara-theme';
  var saved = localStorage.getItem(key);
  var preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', saved || (preferred ? 'dark' : 'light'));
  function addToggle() {
    if (document.querySelector('.theme-toggle')) return;
    var target = document.querySelector('.actions') || document.querySelector('.navbar nav') || document.querySelector('.navbar') || document.body;
    var button = document.createElement('button');
    button.type = 'button'; button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Switch color theme'); target.appendChild(button);
    function update() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      button.textContent = dark ? '☀ Light' : '☾ Dark'; button.setAttribute('aria-pressed', String(dark));
    }
    button.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next); localStorage.setItem(key, next); update();
    });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addToggle); else addToggle();
}());
