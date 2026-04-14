/* js/admin.js — Авторизация и управление новостями */

const ADMIN_CREDENTIALS = {
  login: 'admin',
  password: 'azhp2026'
};

const NEWS_STORAGE_KEY = 'azhp_news';
const AUTH_SESSION_KEY = 'azhp_auth';

// ══════════════ Авторизация ══════════════

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
}

function login(username, password) {
  if (username === ADMIN_CREDENTIALS.login && password === ADMIN_CREDENTIALS.password) {
    sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = './admin.html';
}

// ══════════════ Управление новостями ══════════════

function getNews() {
  try {
    const data = localStorage.getItem(NEWS_STORAGE_KEY);
    return data ? JSON.parse(data) : getDefaultNews();
  } catch {
    return getDefaultNews();
  }
}

function saveNews(news) {
  localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(news));
}

function addNewsItem(item) {
  const news = getNews();
  const newItem = {
    id: Date.now().toString(36) + Math.random().toString(36).substring(2, 7),
    title: item.title,
    description: item.description,
    image: item.image || null,
    date: item.date || formatDate(new Date()),
    dateISO: item.dateISO || new Date().toISOString(),
    published: item.published || false,
    publishedMax: false,
    url: item.url || '#',
    createdAt: new Date().toISOString()
  };
  news.unshift(newItem);
  saveNews(news);
  return newItem;
}

function updateNewsItem(id, updates) {
  const news = getNews();
  const idx = news.findIndex(n => n.id === id);
  if (idx !== -1) {
    news[idx] = { ...news[idx], ...updates };
    saveNews(news);
    return news[idx];
  }
  return null;
}

function deleteNewsItem(id) {
  const news = getNews();
  const filtered = news.filter(n => n.id !== id);
  saveNews(filtered);
}

function getPublishedNews() {
  return getNews().filter(n => n.published);
}

function formatDate(date) {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

// ══════════════ Дефолтные новости ══════════════

function getDefaultNews() {
  const defaults = [
    {
      id: 'default-1',
      title: 'Выдача свидетельств в 2026 году',
      description: 'Информируем граждан о порядке выдачи свидетельств о праве на получение социальной выплаты в 2026 году. Подробности можно узнать по телефону или при личном обращении в агентство.',
      image: null,
      date: '07.04.2026',
      dateISO: '2026-04-07T10:00:00.000Z',
      published: true,
      publishedMax: false,
      url: 'https://azhp.ru/news/vydacha-svidetel-stv-c7b3-1001011089/',
      createdAt: '2026-04-07T10:00:00.000Z'
    },
    {
      id: 'default-2',
      title: 'Азбука инвестора. Инвестиции с нуля: 10 базовых правил',
      description: 'Базовые правила инвестирования для начинающих. Как начать инвестировать и что нужно знать о финансовых инструментах в 2026 году.',
      image: null,
      date: '06.04.2026',
      dateISO: '2026-04-06T10:00:00.000Z',
      published: true,
      publishedMax: false,
      url: 'https://azhp.ru/news/azbuka-investora-inv-e3e0/',
      createdAt: '2026-04-06T10:00:00.000Z'
    },
    {
      id: 'default-3',
      title: 'Дополнительная господдержка молодых семей Ростовской области',
      description: 'Расширены меры государственной поддержки молодых семей Ростовской области. Узнайте о новых возможностях для улучшения жилищных условий.',
      image: null,
      date: '03.04.2026',
      dateISO: '2026-04-03T10:00:00.000Z',
      published: true,
      publishedMax: false,
      url: 'https://azhp.ru/news/dopolnitel-naya-gosp-28d7/',
      createdAt: '2026-04-03T10:00:00.000Z'
    },
    {
      id: 'default-4',
      title: 'Справка о выплате ипотечных 450 000 для многодетных стала доступна на Госуслугах',
      description: 'Справка о выплате ипотечных 450 000 рублей для многодетных семей теперь доступна через портал Госуслуг. Рассказываем как получить документ онлайн.',
      image: null,
      date: '02.04.2026',
      dateISO: '2026-04-02T10:00:00.000Z',
      published: true,
      publishedMax: false,
      url: 'https://azhp.ru/news/spravka-o-vyplate-ip-ad58/',
      createdAt: '2026-04-02T10:00:00.000Z'
    }
  ];
  saveNews(defaults);
  return defaults;
}

// ══════════════ Обработка изображений ══════════════

function handleImageUpload(file) {
  return new Promise((resolve, reject) => {
    if (!file) { resolve(null); return; }
    
    if (!file.type.startsWith('image/')) {
      reject(new Error('Файл должен быть изображением'));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      reject(new Error('Размер файла не должен превышать 5 МБ'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      // Сжимаем изображение через canvas
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 800;
        const maxHeight = 600;
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Ошибка загрузки изображения'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsDataURL(file);
  });
}

// ══════════════ Инициализация Login страницы ══════════════

function initLoginPage() {
  if (isAuthenticated()) {
    window.location.href = './admin-panel.html';
    return;
  }

  const form = document.getElementById('login-form');
  const errorEl = document.getElementById('login-error');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    if (login(username, password)) {
      window.location.href = './admin-panel.html';
    } else {
      errorEl.textContent = 'Неверный логин или пароль';
      errorEl.style.display = 'block';
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 500);
    }
  });
}

// ══════════════ Инициализация Admin Panel ══════════════

function initAdminPanel() {
  if (!isAuthenticated()) {
    window.location.href = './admin.html';
    return;
  }

  const newsList = document.getElementById('admin-news-list');
  const addBtn = document.getElementById('add-news-btn');
  const modal = document.getElementById('news-modal');
  const modalTitle = document.getElementById('modal-title');
  const form = document.getElementById('news-form');
  const closeModal = document.getElementById('close-modal');
  const cancelBtn = document.getElementById('cancel-btn');
  const publishBtn = document.getElementById('publish-btn');
  const publishMaxBtn = document.getElementById('publish-max-btn');
  const saveDraftBtn = document.getElementById('save-draft-btn');
  const imageInput = document.getElementById('news-image');
  const imagePreview = document.getElementById('image-preview');
  const removeImageBtn = document.getElementById('remove-image');
  const logoutBtn = document.getElementById('logout-btn');
  const notification = document.getElementById('notification');

  let editingId = null;
  let currentImage = null;

  // Выход
  logoutBtn.addEventListener('click', logout);

  // Рендер списка новостей
  function renderNewsList() {
    const news = getNews();
    const publishedCount = news.filter(n => n.published).length;
    const draftCount = news.filter(n => !n.published).length;

    document.getElementById('total-count').textContent = news.length;
    document.getElementById('published-count').textContent = publishedCount;
    document.getElementById('draft-count').textContent = draftCount;

    if (news.length === 0) {
      newsList.innerHTML = `
        <div class="admin-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:48px;height:48px;color:var(--text-muted);margin-bottom:16px">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>
          </svg>
          <p>Новостей пока нет</p>
          <button class="btn btn--primary" onclick="document.getElementById('add-news-btn').click()">Добавить первую новость</button>
        </div>`;
      return;
    }

    newsList.innerHTML = news.map(item => `
      <div class="admin-news-item ${item.published ? '' : 'admin-news-item--draft'}" data-id="${item.id}">
        <div class="admin-news-item__image">
          ${item.image 
            ? `<img src="${item.image}" alt="${item.title}" loading="lazy">` 
            : `<div class="admin-news-item__no-image">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </div>`
          }
        </div>
        <div class="admin-news-item__content">
          <div class="admin-news-item__header">
            <h3 class="admin-news-item__title">${escapeHtml(item.title)}</h3>
            <div class="admin-news-item__badges">
              ${item.published 
                ? '<span class="admin-badge admin-badge--published">Опубликовано</span>' 
                : '<span class="admin-badge admin-badge--draft">Черновик</span>'}
              ${item.publishedMax 
                ? '<span class="admin-badge admin-badge--max">Макс</span>' 
                : ''}
            </div>
          </div>
          <p class="admin-news-item__desc">${escapeHtml(item.description || '').substring(0, 120)}${(item.description || '').length > 120 ? '...' : ''}</p>
          <div class="admin-news-item__footer">
            <span class="admin-news-item__date">${item.date}</span>
            <div class="admin-news-item__actions">
              <button class="admin-action-btn admin-action-btn--edit" onclick="editNews('${item.id}')" title="Редактировать">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button class="admin-action-btn admin-action-btn--delete" onclick="confirmDelete('${item.id}')" title="Удалить">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Открыть модалку для добавления
  addBtn.addEventListener('click', () => {
    editingId = null;
    currentImage = null;
    modalTitle.textContent = 'Добавить новость';
    form.reset();
    document.getElementById('news-date').value = new Date().toISOString().split('T')[0];
    imagePreview.innerHTML = '';
    imagePreview.style.display = 'none';
    removeImageBtn.style.display = 'none';
    modal.classList.add('admin-modal--open');
    document.body.style.overflow = 'hidden';
  });

  // Закрыть модалку
  function closeModalFn() {
    modal.classList.remove('admin-modal--open');
    document.body.style.overflow = '';
    editingId = null;
    currentImage = null;
  }

  closeModal.addEventListener('click', closeModalFn);
  cancelBtn.addEventListener('click', closeModalFn);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModalFn();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('admin-modal--open')) {
      closeModalFn();
    }
  });

  // Обработка изображения
  imageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      currentImage = await handleImageUpload(file);
      imagePreview.innerHTML = `<img src="${currentImage}" alt="Предпросмотр">`;
      imagePreview.style.display = 'block';
      removeImageBtn.style.display = 'inline-flex';
    } catch (err) {
      showNotification(err.message, 'error');
    }
  });

  removeImageBtn.addEventListener('click', () => {
    currentImage = null;
    imageInput.value = '';
    imagePreview.innerHTML = '';
    imagePreview.style.display = 'none';
    removeImageBtn.style.display = 'none';
  });

  // Опубликовать на сайте
  publishBtn.addEventListener('click', () => {
    if (!validateForm()) return;
    saveNewsFromForm(true);
    showNotification('Новость опубликована на сайте', 'success');
    closeModalFn();
    renderNewsList();
  });

  // Опубликовать в Макс (заглушка)
  publishMaxBtn.addEventListener('click', () => {
    if (!validateForm()) return;
    saveNewsFromForm(true, true);
    showNotification('Новость опубликована на сайте. Публикация в Макс будет доступна позже.', 'info');
    closeModalFn();
    renderNewsList();
  });

  // Сохранить черновик
  saveDraftBtn.addEventListener('click', () => {
    if (!validateForm()) return;
    saveNewsFromForm(false);
    showNotification('Черновик сохранён', 'success');
    closeModalFn();
    renderNewsList();
  });

  function validateForm() {
    const title = document.getElementById('news-title').value.trim();
    const desc = document.getElementById('news-description').value.trim();

    if (!title) {
      showNotification('Введите заголовок новости', 'error');
      document.getElementById('news-title').focus();
      return false;
    }
    if (!desc) {
      showNotification('Введите описание новости', 'error');
      document.getElementById('news-description').focus();
      return false;
    }
    return true;
  }

  function saveNewsFromForm(published, publishedMax = false) {
    const title = document.getElementById('news-title').value.trim();
    const description = document.getElementById('news-description').value.trim();
    const dateStr = document.getElementById('news-date').value;
    const dateObj = new Date(dateStr);

    const data = {
      title,
      description,
      image: currentImage,
      date: formatDate(dateObj),
      dateISO: dateObj.toISOString(),
      published,
      publishedMax,
      url: '#'
    };

    if (editingId) {
      updateNewsItem(editingId, data);
    } else {
      addNewsItem({ ...data, published, publishedMax });
    }
  }

  // Редактирование
  window.editNews = function(id) {
    const news = getNews();
    const item = news.find(n => n.id === id);
    if (!item) return;

    editingId = id;
    currentImage = item.image;
    modalTitle.textContent = 'Редактировать новость';

    document.getElementById('news-title').value = item.title;
    document.getElementById('news-description').value = item.description || '';
    document.getElementById('news-date').value = item.dateISO ? item.dateISO.split('T')[0] : '';

    if (item.image) {
      imagePreview.innerHTML = `<img src="${item.image}" alt="Предпросмотр">`;
      imagePreview.style.display = 'block';
      removeImageBtn.style.display = 'inline-flex';
    } else {
      imagePreview.innerHTML = '';
      imagePreview.style.display = 'none';
      removeImageBtn.style.display = 'none';
    }

    modal.classList.add('admin-modal--open');
    document.body.style.overflow = 'hidden';
  };

  // Удаление
  window.confirmDelete = function(id) {
    const news = getNews();
    const item = news.find(n => n.id === id);
    if (!item) return;

    if (confirm(`Удалить новость «${item.title}»?`)) {
      deleteNewsItem(id);
      showNotification('Новость удалена', 'success');
      renderNewsList();
    }
  };

  // Уведомления
  function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = `admin-notification admin-notification--${type} admin-notification--show`;

    setTimeout(() => {
      notification.classList.remove('admin-notification--show');
    }, 3500);
  }

  // Старт
  renderNewsList();
}

// ══════════════ Утил ══════════════

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
