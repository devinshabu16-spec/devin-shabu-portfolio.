/**
 * Shared Navigation Bar & Global Compact Dark Navy Footer
 */
(function () {
  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'experience', label: 'Experience', href: 'experience.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
  ];

  const activePage = document.body.getAttribute('data-page') || 'home';

  function renderHeader() {
    const headerMount = document.getElementById('site-header');
    if (!headerMount) return;

    const linksHtml = NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" class="nav-link${item.id === activePage ? ' is-active' : ''}"${
          item.id === activePage ? ' aria-current="page"' : ''
        }>${item.label}</a>`
    ).join('');

    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand">DEVIN SHABU</a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          ${linksHtml}
        </nav>

        <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle navigation menu">
          <svg id="menu-icon-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          <svg id="menu-icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none;">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <nav id="mobile-nav" class="nav-mobile" aria-label="Mobile Navigation">
        <div class="nav-mobile-list">
          ${linksHtml}
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const footerMount = document.getElementById('site-footer');
    if (!footerMount) return;

    footerMount.className = 'global-footer';
    footerMount.innerHTML = `<p class="footer-copy">&copy; 2026 Devin Shabu. All Rights Reserved.</p>`;
  }

  renderHeader();
  renderFooter();
})();
