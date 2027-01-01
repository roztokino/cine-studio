/* Shared Cine Studio UI Helpers — shell.js
 * Edit this file once to update shared behaviour across all Cine Studio tools.
 */
window.CineStudioShell = (() => {
  const THEME_KEY = 'cine_studio_theme';

  function applyTheme(theme) {
    const valid = ['dyslexia', 'dark', 'vga'].includes(theme) ? theme : 'dyslexia';
    document.documentElement.setAttribute('data-theme', valid);
    try { localStorage.setItem(THEME_KEY, valid); } catch (_) {}
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-theme-btn') === valid;
      btn.classList.toggle('btn-active', active);
      btn.classList.toggle('btn-idle', !active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function initThemes() {
    let saved = 'dyslexia';
    try { saved = localStorage.getItem(THEME_KEY) || 'dyslexia'; } catch (_) {}
    applyTheme(saved);
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-theme-btn')));
    });
  }

  function wireDrawer(toggleId, bodyId, caretId, onToggle = null) {
    const btn = document.getElementById(toggleId);
    const body = document.getElementById(bodyId);
    const caret = document.getElementById(caretId);
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const isOpen = body.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', String(isOpen));
      if (caret) caret.textContent = isOpen ? '▾' : '▸';
      if (typeof onToggle === 'function') onToggle(isOpen);
    });
  }

  function showToast(message, elId = 'toastMsg', durationMs = 2400) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), durationMs);
  }

  return { applyTheme, initThemes, wireDrawer, showToast };
})();
