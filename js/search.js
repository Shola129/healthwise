import { ARTICLES } from '../data/articles.js';

export function initSearch() {
  // Search page: /pages/articles/search.html?q=...
  const results = document.getElementById('search-results');
  if (!results) return;

  const params = new URLSearchParams(location.search);
  const q = (params.get('q') || '').trim().toLowerCase();
  const input = document.getElementById('search-input');
  if (input) input.value = params.get('q') || '';

  const all = ARTICLES.map(a => ({
    slug: a.slug, title: a.title, category: a.categoryLabel, excerpt: a.excerpt, icon: a.icon,
    searchBlob: (a.title + ' ' + a.excerpt + ' ' + a.categoryLabel + ' ' + a.sections.map(s => s.title + ' ' + s.content).join(' ')).toLowerCase()
  }));

  const filtered = q ? all.filter(a => a.searchBlob.includes(q)) : all;
  const escapedQuery = document.createElement('span');
  escapedQuery.textContent = params.get('q') || '';

  const form = document.getElementById('search-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim();
      location.href = 'search.html?q=' + encodeURIComponent(v);
    });
  }

  if (!filtered.length) {
    results.innerHTML = `<div class="empty-state"><p>No results for "${escapedQuery.innerHTML}".</p><p>Try a different term.</p></div>`;
    return;
  }

  results.innerHTML = `
    <p class="muted">${filtered.length} result(s)${q ? ` for "${escapedQuery.innerHTML}"` : ''}.</p>
    <div class="grid grid--2">
      ${filtered.map(a => `
        <a class="article-card" href="article.html?slug=${encodeURIComponent(a.slug)}">
          <div class="article-card__image">${a.icon}</div>
          <div class="article-card__body">
            <div class="article-card__cat">${a.category}</div>
            <h3 class="article-card__title">${a.title}</h3>
            <p class="article-card__excerpt">${a.excerpt}</p>
          </div>
        </a>
      `).join('')}
    </div>
  `;
}

initSearch();
