/* js/accessibility.js — Переключатель версии для слабовидящих */

function initAccessibility() {
  const a11yBtn = document.getElementById('a11y-toggle');
  const html = document.documentElement;
  
  // Восстановление состояния из localStorage
  const isA11yMode = localStorage.getItem('a11y_mode') === 'true';
  
  if (isA11yMode) {
    html.classList.add('a11y-mode');
    updateButtonState(true);
  }

  if (a11yBtn) {
    a11yBtn.addEventListener('click', () => {
      const isActive = html.classList.contains('a11y-mode');
      
      if (isActive) {
        html.classList.remove('a11y-mode');
        localStorage.setItem('a11y_mode', 'false');
        updateButtonState(false);
      } else {
        html.classList.add('a11y-mode');
        localStorage.setItem('a11y_mode', 'true');
        updateButtonState(true);
        
        // Прокрутить наверх при включении
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      // Переинициализация анимаций
      if (typeof initAnimations === 'function') {
        initAnimations();
      }
    });
  }

  function updateButtonState(isActive) {
    if (!a11yBtn) return;
    
    const label = a11yBtn.querySelector('span');
    if (label) {
      label.textContent = isActive ? 'Обычная версия' : 'Для слабовидящих';
    }
    a11yBtn.setAttribute('aria-pressed', String(isActive));
  }
}
