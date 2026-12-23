import { CATEGORIES } from '../data/categories.js';
import { ARTICLES } from '../data/articles.js';
import { FAQ_HOME } from '../data/health-topics.js';
import { initNav } from './navigation.js';
import { initTheme } from './theme.js';
import { initBookmarks } from './bookmarks.js';

function isInPages() { return location.pathname.includes('/pages/'); }
function base() { return isInPages() ? '../../' : ''; }

function initBrandReferences() {
  const b = base();
  const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/svg+xml';
  favicon.href = b + 'assets/images/branding/favicon.svg';
  if (!favicon.isConnected) document.head.appendChild(favicon);

  const manifest = document.querySelector('link[rel="manifest"]') || document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = b + 'site.webmanifest';
  if (!manifest.isConnected) document.head.appendChild(manifest);

  if (!document.querySelector('meta[name="theme-color"]')) {
    const theme = document.createElement('meta');
    theme.name = 'theme-color';
    theme.content = '#123B79';
    document.head.appendChild(theme);
  }
}

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.className = 'site-header';
  const b = base();
  const current = location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href: b + 'index.html', label: 'Home' },
    { href: b + 'pages/health-topics/index.html', label: 'Health Topics' },
    { href: b + 'pages/conditions/index.html', label: 'Conditions' },
    { href: b + 'pages/symptoms/index.html', label: 'Symptoms' },
    { href: b + 'pages/nutrition/index.html', label: 'Nutrition' },
    { href: b + 'pages/fitness/index.html', label: 'Fitness' },
    { href: b + 'pages/first-aid/index.html', label: 'First Aid' },
    { href: b + 'pages/articles/index.html', label: 'Articles' }
  ];
  el.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="${b}index.html" aria-label="HealthWise home">
        <img class="brand__logo" src="${b}assets/images/branding/logo-light.svg" alt="HealthWise — Learn, Care, Live Better">
      </a>
      <nav class="desktop-nav" aria-label="Main">
        ${links.map(l => `<a href="${l.href}" ${current === l.href.split('/').pop() ? 'aria-current="page"' : ''}>${l.label}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>
      </div>
    </div>
  `;

  // mobile nav
  const mobileNav = document.createElement('nav');
  mobileNav.className = 'mobile-nav';
  mobileNav.id = 'mobile-nav';
  mobileNav.setAttribute('aria-label', 'Mobile');
  mobileNav.innerHTML = links.map(l => `<a href="${l.href}">${l.label}</a>`).join('') +
    `<a href="${b}about.html">About</a><a href="${b}pages/health-tools/index.html">Health Tools</a>`;
  el.appendChild(mobileNav);

  document.getElementById('menu-toggle').addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    document.getElementById('menu-toggle').setAttribute('aria-expanded', String(open));
  });
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.className = 'site-footer';
  const b = base();
  el.innerHTML = `
    <div class="footer-inner">
      <div class="footer-col">
        <a class="footer-brand" href="${b}index.html" aria-label="HealthWise home">
          <img class="footer-logo" src="${b}assets/images/branding/logo-dark.svg" alt="HealthWise — Learn, Care, Live Better" loading="lazy">
        </a>
        <p>Reliable health information for a global audience. Content sourced from WHO, CDC, NHS and MedlinePlus.</p>
      </div>
      <div class="footer-col">
        <h4>Product</h4>
        <ul>
          <li><a href="${b}pages/conditions/index.html">Conditions</a></li>
          <li><a href="${b}pages/symptoms/index.html">Symptoms</a></li>
          <li><a href="${b}pages/nutrition/index.html">Nutrition</a></li>
          <li><a href="${b}pages/fitness/index.html">Fitness</a></li>
          <li><a href="${b}pages/health-tools/index.html">Health Tools</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Information</h4>
        <ul>
          <li><a href="${b}pages/articles/index.html">Articles</a></li>
          <li><a href="${b}about.html">About Us</a></li>
          <li><a href="${b}contact.html">Contact</a></li>
          <li><a href="${b}pages/health-topics/index.html">Health Topics</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <ul>
          <li><a href="${b}privacy-policy.html">Privacy Policy</a></li>
          <li><a href="${b}terms.html">Terms & Conditions</a></li>
          <li><a href="${b}medical-disclaimer.html">Medical Disclaimer</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} HealthWise. All content is educational only.</p>
      <p class="footer-disclaimer">This website provides general health information and is not a substitute for professional medical advice, diagnosis or treatment. Always seek the advice of a qualified healthcare provider.</p>
    </div>
  `;
}

function renderHome() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.slice(0, 10).map(c => `
    <a class="topic-card" href="${c.href.replace('pages/', 'pages/')}">
      <span class="topic-card__icon" style="background:${c.color};">${c.icon}</span>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </a>
  `).join('');

  const featured = document.getElementById('featured-articles');
  if (featured) {
    const feat = ARTICLES.slice(0, 6);
    featured.innerHTML = feat.map(a => `
      <a class="article-card" href="pages/articles/article.html?slug=${encodeURIComponent(a.slug)}">
        <div class="article-card__image">${a.icon}</div>
        <div class="article-card__body">
          <div class="article-card__cat">${a.categoryLabel}</div>
          <h3 class="article-card__title">${a.title}</h3>
          <p class="article-card__excerpt">${a.excerpt}</p>
        </div>
      </a>
    `).join('');
  }

  const popular = document.getElementById('popular-topics');
  if (popular) {
    const pop = ['Malaria', 'Diabetes', 'Hypertension', 'Asthma', 'Healthy Eating', 'Physical Activity'];
    popular.innerHTML = pop.map((t, i) => {
      const a = ARTICLES.find(x => x.title.startsWith(t.split(' ')[0]));
      return a ? `
        <a class="article-card" href="pages/articles/article.html?slug=${encodeURIComponent(a.slug)}">
          <div class="article-card__image">${a.icon}</div>
          <div class="article-card__body">
            <div class="article-card__cat">${a.categoryLabel}</div>
            <h3 class="article-card__title">${a.title}</h3>
            <p class="article-card__excerpt">${a.excerpt}</p>
          </div>
        </a>
      ` : '';
    }).join('');
  }

  const faq = document.getElementById('home-faq');
  if (faq) {
    faq.innerHTML = FAQ_HOME.map(item => `
      <details class="faq-item">
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>
    `).join('');
  }

  const nlForm = document.getElementById('newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value.trim();
      if (!email) return;
      try {
        localStorage.setItem('he_newsletter', email);
        document.getElementById('newsletter-msg').textContent = 'Email preference saved on this device.';
      } catch {
        document.getElementById('newsletter-msg').textContent = 'Your browser prevented this preference from being saved.';
      }
      nlForm.reset();
    });
  }
}

// Handle hero search
function initHeroSearch() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('hero-search-input').value.trim();
    if (q) location.href = `pages/articles/search.html?q=${encodeURIComponent(q)}`;
  });
}

// Bootstrap
initBrandReferences();
initTheme();
renderHeader();
renderFooter();
renderHome();
initHeroSearch();
initNav();
initBookmarks();
