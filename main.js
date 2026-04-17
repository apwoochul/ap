const themeSwitcher = document.getElementById('checkbox');
const doc = document.documentElement;

function setTheme(theme) {
  doc.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (theme === 'dark') {
    themeSwitcher.checked = true;
  } else {
    themeSwitcher.checked = false;
  }
}

function toggleTheme() {
  if (themeSwitcher.checked) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
}

function applyTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    setTheme(savedTheme);
  } else if (systemPrefersDark) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
}

themeSwitcher.addEventListener('change', toggleTheme);

// Apply the theme on initial load
applyTheme();
