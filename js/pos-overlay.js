/**
 * pos-overlay.js — Госуслуги ПОС overlay (iframe в том же окне)
 * Открывает форму Госуслуг в iframe-оверлее поверх контента.
 */
(function () {
  'use strict';

  const POS_URL = 'https://pos.gosuslugi.ru/form?opaId=373431';

  const openBtn = document.getElementById('pos-open-btn');
  const overlay = document.getElementById('pos-overlay');
  const closeBtn = document.getElementById('pos-close-btn');
  const backdrop = document.getElementById('pos-overlay-backdrop');
  const iframe = document.getElementById('pos-iframe');

  if (!openBtn || !overlay) return;

  function openOverlay() {
    // Устанавливаем src только при открытии (lazy load)
    if (iframe && !iframe.src) {
      iframe.src = POS_URL;
    }
    overlay.classList.add('pos-overlay--active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pos-overlay-open');

    // Focus trap — фокус на кнопку закрытия
    if (closeBtn) closeBtn.focus();
  }

  function closeOverlay() {
    overlay.classList.remove('pos-overlay--active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pos-overlay-open');

    // Возвращаем фокус на кнопку открытия
    if (openBtn) openBtn.focus();
  }

  openBtn.addEventListener('click', openOverlay);

  if (closeBtn) {
    closeBtn.addEventListener('click', closeOverlay);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeOverlay);
  }

  // Закрытие по Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('pos-overlay--active')) {
      closeOverlay();
    }
  });
})();
