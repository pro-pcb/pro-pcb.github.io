(() => {
  'use strict';
  const button = document.getElementById('theme');
  button.hidden = false;
  button.addEventListener('click', () => {
    const enableDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = enableDark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(enableDark));
  });
})();
