/* js/news-loader.js — Динамическая загрузка новостей на публичные страницы */

function loadPublicNews() {
  const NEWS_STORAGE_KEY = 'azhp_news';

  function getPublishedNews() {
    try {
      const data = localStorage.getItem(NEWS_STORAGE_KEY);
      if (!data) return null;
      const news = JSON.parse(data);
      return news.filter(n => n.published);
    } catch {
      return null;
    }
  }

  const arrowSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  function renderNewsCard(item) {
    const href = item.url && item.url !== '#' ? item.url : '#';
    const imageHtml = item.image 
      ? `<div class="news-card__image"><img src="${item.image}" alt="${escapeHtmlSimple(item.title)}" loading="lazy"></div>`
      : '';

    return `
      <a href="${href}" class="news-card animate-on-scroll" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>
        ${imageHtml}
        <span class="news-card__date">${item.date}</span>
        <h3 class="news-card__title">${escapeHtmlSimple(item.title)}</h3>
        <span class="news-card__link">Читать ${arrowSvg}</span>
      </a>
    `;
  }

  function escapeHtmlSimple(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Рендер на главной (максимум 4 новости)
  const homeGrid = document.querySelector('#news .news-grid');
  if (homeGrid) {
    const published = getPublishedNews();
    if (published && published.length > 0) {
      const items = published.slice(0, 4);
      homeGrid.innerHTML = items.map(renderNewsCard).join('');
    }
  }

  // Рендер на странице новостей (все)
  const newsPageGrid = document.querySelector('#all-news .news-grid');
  if (newsPageGrid) {
    const published = getPublishedNews();
    if (published && published.length > 0) {
      newsPageGrid.innerHTML = published.map(renderNewsCard).join('');
    }
  }
}

document.addEventListener('DOMContentLoaded', loadPublicNews);
