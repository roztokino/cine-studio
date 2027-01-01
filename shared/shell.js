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

  function initFooter() {
    const existingFooter = document.querySelector('footer.cs-footer, footer.site-footer, footer');
    if (existingFooter) {
      existingFooter.className = 'cs-footer';
      existingFooter.innerHTML =
        '<span>© 2027 György László</span>' +
        '<button id="csAuthorBtn" type="button" class="cs-author-btn btn-idle" aria-haspopup="dialog" aria-expanded="false" aria-controls="csAuthorPopover">About &amp; Licensing</button>';
    }

    if (!document.getElementById('csAuthorPopover')) {
      const pop = document.createElement('div');
      pop.id = 'csAuthorPopover';
      pop.className = 'cs-author-popover hidden';
      pop.setAttribute('role', 'dialog');
      pop.setAttribute('aria-label', 'About the creator');
      pop.innerHTML =
        '<div class="cs-author-head">' +
          '<strong>György László</strong>' +
          '<button id="csAuthorClose" type="button" class="cs-author-close" aria-label="Close creator info">×</button>' +
        '</div>' +
        '<ul>' +
          '<li>📚 MA, FHEA</li>' +
          '<li>🎥 Senior Lecturer, Cinematography</li>' +
          '<li>🎬 <a href="https://aub.ac.uk/course/ba-hons-film-production" target="_blank" rel="noopener noreferrer">BA (Hons) Film Production</a>, BFS, <a href="https://aub.ac.uk/" target="_blank" rel="noopener noreferrer">AUB</a></li>' +
          '<li>📷 <a href="https://www.instagram.com/theghostofaub" target="_blank" rel="noopener noreferrer">The Ghost of AUB</a></li>' +
          '<li>🌳 <a href="https://linktr.ee/gyorgylaszlo" target="_blank" rel="noopener noreferrer">LinkTree</a></li>' +
        '</ul>' +
        '<div class="cs-author-license">' +
          '<strong>Dual Licence</strong>' +
          '<p>Content, text &amp; diagrams: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer">CC BY-NC-SA 4.0</a> (no paid reuse; share alike).</p>' +
          '<p>Source code (HTML/CSS/JS): <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT License</a>.</p>' +
          '<p style="opacity:0.8">Linked CML threads &amp; third-party libraries remain under their own licences.</p>' +
        '</div>';
      document.body.appendChild(pop);
    }

    const btn = document.getElementById('csAuthorBtn');
    const pop = document.getElementById('csAuthorPopover');
    const closeBtn = document.getElementById('csAuthorClose');
    if (!btn || !pop) return;

    const setOpen = (open) => {
      pop.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(pop.classList.contains('hidden'));
    });
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('hidden') && !pop.contains(e.target) && e.target !== btn) {
        setOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pop.classList.contains('hidden')) setOpen(false);
    });
  }

  function registerSW(swPath = './sw.js') {
    if (!('serviceWorker' in navigator)) return;
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(swPath).then((reg) => {
        if (reg && reg.update) reg.update().catch(() => {});
      }).catch(() => {});
    });
  }

  return { applyTheme, initThemes, wireDrawer, showToast, initFooter, registerSW };
})();
