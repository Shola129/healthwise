const KEY = 'he_bookmarks';

export function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}
export function isBookmarked(slug) { return getBookmarks().includes(slug); }
export function toggleBookmark(slug) {
  const list = getBookmarks();
  const i = list.indexOf(slug);
  if (i >= 0) list.splice(i, 1); else list.push(slug);
  localStorage.setItem(KEY, JSON.stringify(list));
  return list.includes(slug);
}

export function initBookmarks() {
  // If on an article page, wire up bookmark button
  const btn = document.getElementById('bookmark-btn');
  if (!btn) return;
  const slug = new URLSearchParams(location.search).get('slug');
  if (!slug) return;
  btn.textContent = isBookmarked(slug) ? '★ Bookmarked' : '☆ Bookmark';
  btn.addEventListener('click', () => {
    const active = toggleBookmark(slug);
    btn.textContent = active ? '★ Bookmarked' : '☆ Bookmark';
    btn.classList.toggle('btn--teal', active);
  });
}
