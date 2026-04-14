/* js/nav.js — Мобильное меню, dropdown, sticky */

function initNav() {
  const header = document.querySelector('.header');
  const burger = document.querySelector('.header__burger');
  const mobileNav = document.querySelector('.mobile-nav');
  const dropdowns = document.querySelectorAll('.nav__dropdown');

  if (!header) return;

  // ══════════════ Sticky Header ══════════════
  let lastScroll = 0;
  let ticking = false;

  function onScroll() {
    const currentScroll = window.scrollY;

    if (currentScroll > 10) {
      header.classList.add('glass-nav--scrolled');
    } else {
      header.classList.remove('glass-nav--scrolled');
    }

    lastScroll = currentScroll;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  onScroll();

  // ══════════════ Mobile Menu ══════════════
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('mobile-nav--open');

      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Закрытие при клике на ссылку
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Закрытие на Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('mobile-nav--open')) {
        closeMobileNav();
        burger.focus();
      }
    });
  }

  function openMobileNav() {
    burger.classList.add('header__burger--active');
    burger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('mobile-nav--open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    burger.classList.remove('header__burger--active');
    burger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('mobile-nav--open');
    document.body.style.overflow = '';
  }

  // ══════════════ Desktop Dropdowns ══════════════
  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('.nav__dropdown-trigger');
    const menu = dropdown.querySelector('.nav__dropdown-menu');
    let closeTimeout;

    if (!trigger || !menu) return;

    // Hover
    dropdown.addEventListener('mouseenter', () => {
      clearTimeout(closeTimeout);
      closeAllDropdowns();
      dropdown.setAttribute('aria-expanded', 'true');
    });

    dropdown.addEventListener('mouseleave', () => {
      closeTimeout = setTimeout(() => {
        dropdown.setAttribute('aria-expanded', 'false');
      }, 200);
    });

    // Keyboard
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isOpen = dropdown.getAttribute('aria-expanded') === 'true';
        closeAllDropdowns();
        dropdown.setAttribute('aria-expanded', String(!isOpen));

        if (!isOpen) {
          const firstLink = menu.querySelector('a');
          if (firstLink) firstLink.focus();
        }
      }

      if (e.key === 'Escape') {
        dropdown.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });

    // Tab trap inside dropdown
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdown.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }

      if (e.key === 'Tab') {
        const links = menu.querySelectorAll('a');
        const lastLink = links[links.length - 1];
        
        if (!e.shiftKey && document.activeElement === lastLink) {
          dropdown.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  function closeAllDropdowns() {
    dropdowns.forEach(dd => {
      dd.setAttribute('aria-expanded', 'false');
    });
  }

  // Закрытие dropdowns при клике вне
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__dropdown')) {
      closeAllDropdowns();
    }
  });
}
