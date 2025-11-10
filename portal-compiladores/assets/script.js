function toggleTheme(){
  const root = document.documentElement;
  const isDark = root.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if(saved === 'dark'){ document.documentElement.classList.add('dark'); }
})();

function toggleMenu(){
  const m = document.getElementById('nav-menu');
  const open = m.classList.toggle('open');
}
