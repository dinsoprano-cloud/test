/* js/animations.js — Intersection Observer, scroll анимации */

function initAnimations() {
  // Проверка prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // Проверка a11y-mode
  if (document.documentElement.classList.contains('a11y-mode') || prefersReducedMotion) {
    // Сразу показываем все элементы без анимации
    document.querySelectorAll('.animate-on-scroll, .animate-on-scroll--left, .animate-on-scroll--right, .animate-on-scroll--scale').forEach(el => {
      el.classList.add('animate-on-scroll--visible');
    });
    return;
  }

  // ══════════════ Intersection Observer ══════════════
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-on-scroll--visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Наблюдаем за всеми элементами с анимацией
  const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .animate-on-scroll--left, .animate-on-scroll--right, .animate-on-scroll--scale'
  );

  animatedElements.forEach(el => {
    observer.observe(el);
  });

  // ══════════════ Counter Animation ══════════════
  const counters = document.querySelectorAll('[data-count]');
  
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  // ══════════════ Лёгкий параллакс для hero ══════════════
  const heroBlobs = document.querySelectorAll('.hero__blob');
  
  if (heroBlobs.length > 0) {
    let parallaxTicking = false;

    window.addEventListener('scroll', () => {
      if (!parallaxTicking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const heroHeight = document.querySelector('.hero')?.offsetHeight || 800;
          
          if (scrolled < heroHeight) {
            heroBlobs.forEach((blob, i) => {
              const speed = (i + 1) * 0.03;
              blob.style.transform = `translateY(${scrolled * speed}px)`;
            });
          }
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }
}

// ══════════════ Анимация счётчика ══════════════
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-count'), 10);
  const suffix = element.getAttribute('data-suffix') || '';
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing: easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(eased * target);

    element.textContent = current.toLocaleString('ru-RU') + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString('ru-RU') + suffix;
    }
  }

  requestAnimationFrame(update);
}
