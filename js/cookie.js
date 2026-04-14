/* js/cookie.js — Cookie-баннер */

function initCookie() {
  // Проверяем, был ли баннер уже принят
  if (getCookie('cookie_accepted')) {
    return;
  }

  // Создаём баннер
  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Уведомление об использовании cookies');
  banner.innerHTML = `
    <p class="cookie-banner__text">
      Мы используем файлы cookie для улучшения работы сайта и анализа трафика. 
      Продолжая использовать сайт, вы соглашаетесь с 
      <a href="/privacy-policy/">политикой конфиденциальности</a>.
    </p>
    <div class="cookie-banner__actions">
      <button class="btn btn--sm btn--outline" id="cookie-reject" type="button">Отклонить</button>
      <button class="btn btn--sm btn--primary" id="cookie-accept" type="button">Принять</button>
    </div>
  `;

  document.body.appendChild(banner);

  // Обработчики
  document.getElementById('cookie-accept').addEventListener('click', () => {
    setCookie('cookie_accepted', 'true', 365);
    hideBanner(banner);
  });

  document.getElementById('cookie-reject').addEventListener('click', () => {
    setCookie('cookie_accepted', 'rejected', 365);
    hideBanner(banner);
  });
}

function hideBanner(banner) {
  banner.classList.add('cookie-banner--hidden');
  banner.addEventListener('animationend', () => {
    banner.remove();
  }, { once: true });
}

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
}

function getCookie(name) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith(`${name}=`)) {
      return cookie.substring(name.length + 1);
    }
  }
  return null;
}
