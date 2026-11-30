const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.querySelector('.sr-only').textContent = isOpen ? 'Fechar menu' : 'Abrir menu';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelector('.sr-only').textContent = 'Abrir menu';
    });
  });
}

const mythItems = [...document.querySelectorAll('.myth-item')];
const progressCount = document.querySelector('#progress-count');
const progressBar = document.querySelector('#progress-bar');

function updateMythProgress() {
  const answered = mythItems.filter((item) => item.classList.contains('is-open')).length;
  progressCount.textContent = answered;
  progressBar.style.width = `${(answered / mythItems.length) * 100}%`;
}

mythItems.forEach((item) => {
  item.addEventListener('click', () => {
    const wasOpen = item.classList.contains('is-open');
    item.classList.toggle('is-open');
    const answer = item.querySelector('.myth-answer');
    const toggle = item.querySelector('.myth-toggle');
    answer.textContent = item.dataset.explanation;
    answer.setAttribute('aria-hidden', String(wasOpen));
    toggle.setAttribute('aria-label', wasOpen ? 'Mostrar resposta' : 'Ocultar resposta');
    updateMythProgress();
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.removeAttribute('aria-current'));
    const active = navLinks.find((link) => link.getAttribute('href') === `#${entry.target.id}`);
    active?.setAttribute('aria-current', 'page');
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => observer.observe(section));
