export function initNav() {
  // Highlight current nav item if needed; also close mobile menu on navigation
  document.querySelectorAll('.mobile-nav a').forEach(a => {
    a.addEventListener('click', () => {
      const nav = document.getElementById('mobile-nav');
      if (nav) nav.classList.remove('open');
    });
  });
}
