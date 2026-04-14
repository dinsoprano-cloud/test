/**
 * faq.js — Двухуровневый аккордеон: темы → вопросы/ответы
 */
(function () {
  'use strict';

  // ═══ Темы (верхний уровень) ═══
  document.querySelectorAll('.faq-topic__header').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var topic = btn.closest('.faq-topic');
      var isOpen = topic.classList.contains('faq-topic--open');

      // Закрыть все темы
      document.querySelectorAll('.faq-topic--open').forEach(function (t) {
        t.classList.remove('faq-topic--open');
        t.querySelector('.faq-topic__header').setAttribute('aria-expanded', 'false');
      });

      // Открыть текущую, если была закрыта
      if (!isOpen) {
        topic.classList.add('faq-topic--open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ═══ Вопросы (вложенный уровень) ═══
  document.querySelectorAll('.faq-item__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('faq-item--open');

      item.classList.toggle('faq-item--open');
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });
})();
