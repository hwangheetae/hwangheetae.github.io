/* 현재 연도 표시 */
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* Theme Toggle */

const STORAGE_KEY = 'theme';

const themeToggleBtn = document.querySelector('#theme-toggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggleBtn) themeToggleBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

function getPreferredTheme() {
  const storedTheme =localStorage.getItem(STORAGE_KEY);
  
  if(!storedTheme) return 'light';

  return storedTheme;
}

function toggleTheme(){
  const currentTheme = document.documentElement.getAttribute('data-theme');

  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', newTheme);

  if (themeToggleBtn) themeToggleBtn.textContent = newTheme === 'dark' ? 'Light' : 'Dark';

  localStorage.setItem(STORAGE_KEY, newTheme);
}


applyTheme(getPreferredTheme());
themeToggleBtn?.addEventListener('click', toggleTheme);