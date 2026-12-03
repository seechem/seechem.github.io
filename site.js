const copy = document.querySelector('#copy');
const chinese = document.documentElement.lang === 'zh-CN';
const status = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#bibtex').textContent);
      status.textContent = chinese ? '已复制引用。' : 'Citation copied.';
    } catch {
      status.textContent = chinese ? '无法访问剪贴板，请手动选择并复制上方的 BibTeX。' : 'Clipboard unavailable. Select the BibTeX above to copy it.';
    }
  });
}

const themeButton = document.querySelector('.theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'seechem-theme';
let preferredTheme;
try {
  const stored = localStorage.getItem(themeKey);
  if (stored === 'light' || stored === 'dark') preferredTheme = stored;
} catch {
  // The current page can still switch themes with storage disabled.
}

function applyTheme() {
  const dark = preferredTheme ? preferredTheme === 'dark' : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
}

if (themeButton) {
  applyTheme();
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    preferredTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(themeKey, preferredTheme); } catch {}
    applyTheme();
  });
  systemTheme.addEventListener('change', applyTheme);
}
