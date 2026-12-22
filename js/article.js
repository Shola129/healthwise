import { ARTICLES } from '../data/articles.js';
import { initTheme } from './theme.js';
import { initBookmarks } from './bookmarks.js';

function base() {
  return location.pathname.includes('/pages/') ? '../../' : '';
}

function renderArticle() {
  const root = document.getElementById('article-root');
  if (!root) return;
  const b = base();
  const slug = new URLSearchParams(location.search).get('slug') || '';
  let a = ARTICLES.find(x => x.slug === slug);
  if (!slug) {
    const categoryFromPath = location.pathname.includes('/conditions/')
      ? 'conditions'
      : location.pathname.includes('/symptoms/')
        ? 'symptoms'
        : location.pathname.includes('/nutrition/')
          ? 'nutrition'
          : location.pathname.includes('/fitness/')
            ? 'fitness'
            : location.pathname.includes('/first-aid/')
              ? 'first-aid'
              : '';
    a = (categoryFromPath
      ? ARTICLES.find(x => x.category === categoryFromPath)
      : ARTICLES[0]) || null;
  }

  if (!a) {
    root.innerHTML = `<div class="error-state"><p>Article not found.</p><a class="btn btn--primary" href="${b}index.html">Back to home</a></div>`;
    document.title = 'Article Not Found | HealthWise';
    return;
  }

  document.title = `${a.title} | HealthWise`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', a.excerpt);

  const related = ARTICLES.filter(x => x.slug !== a.slug && x.category === a.category).slice(0, 3);

  root.innerHTML = `
    <div class="reading-progress" id="reading-progress"></div>
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${b}index.html">Home</a> › <a href="${b}pages/articles/index.html">Articles</a> › <span>${a.title}</span>
    </nav>
    <h1>${a.title}</h1>
    <div class="article__meta">
      <span>📅 Published: ${a.published}</span>
      <span>✅ ${a.reviewedBy}</span>
      <span>⏱️ ${a.readingTime} min read</span>
    </div>
    <div class="article__hero" aria-hidden="true">${a.icon}</div>

    <div class="article__actions">
      <button id="bookmark-btn" class="btn">☆ Bookmark</button>
      <button id="share-btn" class="btn">Share</button>
      <button id="print-btn" class="btn">Print</button>
    </div>

    <div class="article__toc">
      <h3>Table of Contents</h3>
      <ol>
        ${a.sections.map(s => `<li><a href="#${s.id}">${s.title}</a></li>`).join('')}
      </ol>
    </div>

    ${a.sections.map(s => `
      <section id="${s.id}">
        <h2>${s.title}</h2>
        <p>${s.content}</p>
      </section>
    `).join('')}

    ${a.faq && a.faq.length ? `
      <section>
        <h2>Frequently Asked Questions</h2>
        ${a.faq.map(f => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}
      </section>
    ` : ''}

    <div class="article__references">
      <h3>References & Sources</h3>
      <ul>
        ${a.sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`).join('')}
      </ul>
    </div>

    ${related.length ? `
      <section style="margin-top:32px;">
        <h2>Related Articles</h2>
        <div class="grid grid--2">
          ${related.map(r => `
            <a class="article-card" href="article.html?slug=${encodeURIComponent(r.slug)}">
              <div class="article-card__image">${r.icon}</div>
              <div class="article-card__body">
                <div class="article-card__cat">${r.categoryLabel}</div>
                <h3 class="article-card__title">${r.title}</h3>
              </div>
            </a>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <div class="callout callout--warning" style="margin-top:32px;">
      <strong>Medical Disclaimer:</strong> This content is educational only. It is not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare provider about your health.
    </div>

    <div class="ad-slot" data-ad-position="article-bottom"><span class="ad-label">Advertisement</span></div>
  `;

  document.getElementById('share-btn').addEventListener('click', async () => {
    if (navigator.share) {
      try { await navigator.share({ title: a.title, text: a.excerpt, url: location.href }); } catch {}
    } else {
      try { await navigator.clipboard.writeText(location.href); alert('Link copied to clipboard.'); } catch {}
    }
  });

  document.getElementById('print-btn').addEventListener('click', () => window.print());

  // Reading progress
  const bar = document.getElementById('reading-progress');
  if (bar) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
      bar.style.width = pct + '%';
    });
  }
}

initTheme();
renderArticle();
initBookmarks();
