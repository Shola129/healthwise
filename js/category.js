import { ARTICLES } from '../data/articles.js';
import { initTheme } from './theme.js';

function base() { return '../../'; }
function renderCategoryPage(categoryKey, title, intro) {
  const root = document.getElementById('category-root');
  if (!root) return;

  document.title = `${title} | HealthWise`;

  const items = ARTICLES.filter(a => a.category === categoryKey);

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${base()}index.html">Home</a> › <span>${title}</span>
    </nav>
    <h1>${title}</h1>
    <p class="muted">${intro}</p>

    ${items.length ? `
      <div class="grid grid--2">
        ${items.map(a => `
          <a class="article-card" href="article.html?slug=${encodeURIComponent(a.slug)}">
            <div class="article-card__image">${a.icon}</div>
            <div class="article-card__body">
              <div class="article-card__cat">${a.categoryLabel}</div>
              <h3 class="article-card__title">${a.title}</h3>
              <p class="article-card__excerpt">${a.excerpt}</p>
            </div>
          </a>
        `).join('')}
      </div>
    ` : `<div class="card"><p>More content for this category is coming soon.</p></div>`}

    <div class="ad-slot" data-ad-position="category-bottom"><span class="ad-label">Advertisement</span></div>

    <div class="callout callout--warning">
      <strong>Medical Disclaimer:</strong> This content is educational only and not a substitute for professional medical advice.
    </div>
  `;

  const q = new URLSearchParams(location.search).get('q');
  if (q) {
    const filtered = items.filter(a => (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase()));
    if (filtered.length) {
      root.querySelector('.grid').innerHTML = filtered.map(a => `
        <a class="article-card" href="article.html?slug=${encodeURIComponent(a.slug)}">
          <div class="article-card__image">${a.icon}</div>
          <div class="article-card__body">
            <div class="article-card__cat">${a.categoryLabel}</div>
            <h3 class="article-card__title">${a.title}</h3>
            <p class="article-card__excerpt">${a.excerpt}</p>
          </div>
        </a>
      `).join('');
    }
  }
}

window.__renderCategory = renderCategoryPage;
initTheme();
