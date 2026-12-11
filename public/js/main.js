const toggles = document.querySelectorAll('[data-theme-toggle]');
function syncButtons() {
  const dark = document.documentElement.dataset.bsTheme === 'dark';
  for (const button of toggles) {
    button.setAttribute('aria-pressed', String(dark));
    button.querySelector('i').className = dark ? 'bi bi-sun' : 'bi bi-moon-stars';
  }
}
syncButtons();
for (const button of toggles) button.addEventListener('click', () => {
  const theme = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('ic-theme', theme); } catch {}
  syncButtons();
  const toast = document.querySelector('#themeToast');
  toast.querySelector('.toast-body').textContent = theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled';
  bootstrap.Toast.getOrCreateInstance(toast, {delay:1600}).show();
});
const menu = document.querySelector('#menu');
menu.addEventListener('click', event => {
  if (event.target.closest('a') && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
});
function syncSection() {
  if (location.pathname !== '/') return;
  for (const link of menu.querySelectorAll('.nav-link')) {
    if (link.getAttribute('href') === '/' + location.hash) link.setAttribute('aria-current', location.hash ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }
  if(location.hash === '#registration') document.querySelector('#inline-form').open = true;
}
window.addEventListener('hashchange',syncSection);
syncSection();

const side = document.querySelector('#sidebar');
side?.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  const drawer = bootstrap.Offcanvas.getInstance(side);
  if (!link || !drawer || !side.classList.contains('show')) return;
  const section = document.querySelector(link.hash);
  side.addEventListener('hidden.bs.offcanvas', () => {
    section.tabIndex = -1;
    section.focus();
  }, {once:true});
  drawer.hide();
});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main .section').forEach(section => observer.observe(section));
}
