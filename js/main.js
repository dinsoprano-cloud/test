/* js/main.js — Инициализация, общая логика */

document.addEventListener('DOMContentLoaded', () => {
  // Инициализация всех модулей
  initNav();
  initAnimations();
  initAccessibility();
  initCookie();

  // Плавное внутренние навигация
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72;
        const topbarHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-height')) || 40;
        const totalOffset = headerOffset + topbarHeight + 16;
        
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - totalOffset,
          behavior: 'smooth'
        });
      }
    });
  });

  // Текущая страница в навигации
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .mobile-nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === `./${currentPage}` || href === currentPage || 
        (currentPage === 'index.html' && href === './'))) {
      link.classList.add('nav__link--active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Установка текущего года в футере
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
