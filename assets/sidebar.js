/**
 * Sidebar e Navigazione
 * Gestisce il toggle del menu su mobile e l'evidenziazione della pagina corrente,
 * oltre alla generazione automatica di un sotto-indice dei contenuti (TOC).
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- Brand Header nella Sidebar ---
  const sidebarNav = document.querySelector('.sidebar__nav');
  if (sidebarNav) {
    // Determina il prefisso root dalla voce "Indice" già presente nell'HTML
    const indiceLink = Array.from(document.querySelectorAll('.sidebar__nav-link'))
      .find((l) => l.textContent.trim() === 'Indice');
    const root = indiceLink ? indiceLink.getAttribute('href').replace('index.html', '') : '';

    const brand = document.createElement('a');
    brand.href = root + 'index.html';
    brand.className = 'sidebar__brand';
    brand.setAttribute('aria-label', 'Homepage — Materiali Didattici Arabo');
    brand.innerHTML = `
      <span class="sidebar__brand-ar" lang="ar">المَوَادُّ</span>
      <span class="sidebar__brand-it">Materiali Arabo</span>
    `;
    sidebarNav.insertBefore(brand, sidebarNav.firstChild);
  }

  // --- Gestione Hamburger Menu (Mobile) ---
  const navToggle = document.getElementById('nav-toggle');
  const sidebar = document.getElementById('sidebar');

  // Creazione Overlay
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(2px);
    z-index: 99;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
  `;
  document.body.appendChild(overlay);

  // Focus trap elements
  const focusableEls = sidebar ? sidebar.querySelectorAll('a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])') : [];
  const firstFocusableEl = focusableEls[0];
  const lastFocusableEl = focusableEls[focusableEls.length - 1];

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.innerHTML = '✕';
    // Metti il focus nel primo input o menu item
    if (firstFocusableEl) firstFocusableEl.focus();
    document.body.style.overflow = 'hidden'; // Previeni scroll dietro
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = '☰';
    navToggle.focus();
    document.body.style.overflow = '';
  }

  if (navToggle && sidebar) {
    navToggle.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    overlay.addEventListener('click', closeSidebar);

    // Focus Trap
    sidebar.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) { // Shift + Tab
          if (document.activeElement === firstFocusableEl) {
            lastFocusableEl.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastFocusableEl) {
            firstFocusableEl.focus();
            e.preventDefault();
          }
        }
      }
      if (e.key === 'Escape') {
        closeSidebar();
      }
    });
  }

  // --- Evidenziazione Voce Attiva ---
  const navLinks = sidebar ? document.querySelectorAll('.sidebar__nav-link') : [];
  
  // Otteniamo route della risorsa
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    link.removeAttribute('aria-current'); // clean
    // Ricava path assoluto pre-valutato dal browser (.href)
    const linkPath = new URL(link.href).pathname;
    
    // Comparazione robusta basata su path e dir
    if (currentPath === linkPath) {
      link.setAttribute('aria-current', 'page');
    } else if (currentPath.includes('/lezioni/') && linkPath.includes('/lezioni/index.html')) {
      link.setAttribute('aria-current', 'page');
    } else if (currentPath.includes('/esercizi/') && linkPath.includes('/esercizi/index.html')) {
      link.setAttribute('aria-current', 'page');
    } else if (currentPath.includes('/vocabolario/') && linkPath.includes('/vocabolario/index.html')) {
      link.setAttribute('aria-current', 'page');
    } else if (currentPath.includes('/appunti/') && linkPath.includes('/appunti/index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });

  // --- Auto-generazione Table of Contents (TOC) ---
  const activeLink = document.querySelector('.sidebar__nav-link[aria-current="page"]');
  if (activeLink) {
    // Cerchiamo h2 e h3 nella main-content (saltando h2 negli alert/sidebar/visivamente nascosti se ci fossero)
    const headings = document.querySelectorAll('.main-content h2, .main-content h3');
    
    if (headings.length > 0) {
      const tocList = document.createElement('ul');
      tocList.className = 'sidebar__toc';
      tocList.style.cssText = `
        list-style: none; padding-left: 14px; margin-top: 6px; 
        font-size: var(--text-sm); border-left: 1px solid var(--border); margin-left: 8px;
        line-height: 1.4; display: flex; flex-direction: column; gap: 8px;
      `;

      headings.forEach((heading, index) => {
        // Se non ha un ID, glelo creiamo dinamicamente in modo da potervici navigare (slug sicuro)
        if (!heading.id) {
          const text = heading.textContent || heading.innerText;
          const safeId = 'sec-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          heading.id = safeId || 'sect-' + index;
        }

        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + heading.id;
        // Se h3, indenta un filo in più
        if (heading.tagName.toLowerCase() === 'h3') {
          a.style.paddingLeft = '10px';
          a.style.fontSize = 'var(--text-xs)';
        }
        
        a.textContent = heading.innerText.trim() || 'Sezione';
        a.style.color = 'var(--ink-light)';
        a.style.textDecoration = 'none';
        a.onmouseover = () => a.style.color = 'var(--accent)';
        a.onmouseout = () => a.style.color = 'var(--ink-light)';

        // Al click rimpicciolisce la nav se su mobile
        a.addEventListener('click', () => {
          if (sidebar.classList.contains('open')) {
            closeSidebar();
          }
        });

        li.appendChild(a);
        tocList.appendChild(li);
      });

      // Appendiamo in coda al parent `li` di questa pagina
      activeLink.parentNode.appendChild(tocList);
    }
  }

});
