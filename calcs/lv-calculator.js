(() => {
  'use strict';
  const root = document.documentElement;
  const button = document.querySelector('[data-lv-theme-button]');
  if (!button) return;
  const catalog = root.hasAttribute('data-lv-catalog');
  const legacySelector = root.getAttribute('data-lv-native');
  const legacy = legacySelector && document.querySelector(legacySelector);
  const modeKey = 'lv-calcs-color-scheme';
  const en = root.lang.toLowerCase().startsWith('en');
  let mode = 'light';
  try { if (localStorage.getItem(modeKey) === 'dark') mode = 'dark'; } catch {}

  function legacyMode() {
    if (legacySelector === '#themeToggle') return root.classList.contains('theme-dark') ? 'dark' : 'light';
    if (root.dataset.lvTool === 'jwh-comp') return document.body.classList.contains('light') ? 'light' : 'dark';
    return (document.body.dataset.theme || root.dataset.theme) === 'dark' ? 'dark' : 'light';
  }

  function render() {
    root.dataset.lvTheme = mode;
    if (catalog) root.dataset.theme = mode;
    button.textContent = en ? 'Dark theme' : 'Тёмная тема';
    button.setAttribute('aria-pressed', String(mode === 'dark'));
  }
  function setMode(value, persist) {
    mode = value;
    render();
    if (legacy && legacyMode() !== value) legacy.click();
    if (persist) { try { localStorage.setItem(modeKey, value); } catch {} }
  }
  if (legacy) {
    legacy.hidden = true;
    legacy.setAttribute('data-lv-native-hidden', '');
  }
  button.hidden = false;
  setMode(mode, false);
  button.addEventListener('click', () => setMode(mode === 'light' ? 'dark' : 'light', true));
  window.addEventListener('storage', event => {
    if (event.key === modeKey) setMode(event.newValue === 'dark' ? 'dark' : 'light', false);
  });
})();
