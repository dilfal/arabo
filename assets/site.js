/**
 * Site globale — Materiali Didattici Arabo
 * Controls bar, Theme, Traslitterazione, Vocalizzazione, Cloze, Tooltip, SW
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════
     CONTROLS BAR
     Raggruppa il theme toggle + nuovi pulsanti
     in un gruppo fisso in alto a destra.
     ══════════════════════════════════════════════ */
  const themeBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  if (themeBtn) {
    const bar = document.createElement('div');
    bar.className = 'controls-bar';
    themeBtn.parentNode.insertBefore(bar, themeBtn);
    bar.appendChild(themeBtn);

    // Separatore visivo
    const sep = document.createElement('span');
    sep.className = 'controls-bar__sep';
    bar.appendChild(sep);

    // Toggle traslitterazione
    const trBtn = document.createElement('button');
    trBtn.id = 'tr-toggle';
    trBtn.className = 'ctrl-btn';
    trBtn.setAttribute('aria-label', 'Mostra/nascondi traslitterazione ALA-LC');
    trBtn.title = 'Traslitterazione';
    trBtn.textContent = 'Aα';
    bar.appendChild(trBtn);

    // Toggle vocalizzazione
    const vBtn = document.createElement('button');
    vBtn.id = 'vowel-toggle';
    vBtn.className = 'ctrl-btn';
    vBtn.setAttribute('aria-label', 'Mostra/nascondi segni diacritici arabi');
    vBtn.title = 'Vocalizzazione';
    vBtn.innerHTML = '<span lang="ar" style="font-family:var(--font-ar);font-size:1.1rem;line-height:1;">تَ</span>';
    bar.appendChild(vBtn);
  }

  /* ══════════════════════════════════════════════
     1. THEME TOGGLE (☀️ / 🌙)
     ══════════════════════════════════════════════ */
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
    if (themeBtn) themeBtn.textContent = '🌙';
  } else {
    if (themeBtn) themeBtn.textContent = '☀️';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = htmlEl.getAttribute('data-theme') === 'dark';
      if (isDark) {
        htmlEl.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = '☀️';
      } else {
        htmlEl.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeBtn.textContent = '🌙';
      }
    });
  }

  /* ══════════════════════════════════════════════
     2. TRASLITTERAZIONE TOGGLE
     Nasconde .tr-line, .sol-tr, .tr-cell
     ══════════════════════════════════════════════ */
  const trBtn = document.getElementById('tr-toggle');
  if (trBtn) {
    if (localStorage.getItem('no-tr') === 'true') {
      document.body.classList.add('no-tr');
      trBtn.classList.add('active');
    }
    trBtn.addEventListener('click', () => {
      const hidden = document.body.classList.toggle('no-tr');
      localStorage.setItem('no-tr', hidden);
      trBtn.classList.toggle('active', hidden);
    });
  }

  /* ══════════════════════════════════════════════
     3. VOCALIZZAZIONE TOGGLE
     Rimuove i diacritici arabi (U+064B–U+065F, U+0670)
     dai nodi di testo dentro .ar / .ar-inline / [lang="ar"]
     senza toccare la struttura HTML né i listener.
     ══════════════════════════════════════════════ */
  const vBtn = document.getElementById('vowel-toggle');
  const DIACRITICS_RE = /[\u064B-\u065F\u0670]/g;

  function eachArTextNode(fn) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        let p = node.parentElement;
        while (p && p !== document.body) {
          if (
            (p.classList && (p.classList.contains('ar') || p.classList.contains('ar-inline'))) ||
            p.lang === 'ar'
          ) return NodeFilter.FILTER_ACCEPT;
          p = p.parentElement;
        }
        return NodeFilter.FILTER_SKIP;
      }
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(fn);
  }

  // Salva testi originali nei nodi stessi (non in DOM)
  eachArTextNode((node) => { node._origAr = node.textContent; });

  function stripVowels() {
    eachArTextNode((node) => {
      if (node._origAr !== undefined) node.textContent = node._origAr.replace(DIACRITICS_RE, '');
    });
  }
  function restoreVowels() {
    eachArTextNode((node) => {
      if (node._origAr !== undefined) node.textContent = node._origAr;
    });
  }

  if (vBtn) {
    if (localStorage.getItem('no-vowels') === 'true') {
      stripVowels();
      vBtn.classList.add('active');
    }
    vBtn.addEventListener('click', () => {
      const stripped = document.body.classList.toggle('no-vowels');
      localStorage.setItem('no-vowels', stripped);
      vBtn.classList.toggle('active', stripped);
      if (stripped) stripVowels(); else restoreVowels();
    });
  }

  /* ══════════════════════════════════════════════
     4. CLOZE — Click + Tastiera (← → Spazio)
     ══════════════════════════════════════════════ */
  const clozes = Array.from(document.querySelectorAll('.cloze'));
  let focusedIdx = -1;

  function openCloze(cloze) {
    if (!cloze.classList.contains('open')) {
      cloze.textContent = cloze.getAttribute('data-answer');
      cloze.classList.add('open');
    }
  }

  clozes.forEach((cloze, idx) => {
    cloze.setAttribute('tabindex', '0');

    cloze.addEventListener('click', () => {
      focusedIdx = idx;
      openCloze(cloze);
    });

    cloze.addEventListener('focus', () => { focusedIdx = idx; });

    cloze.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCloze(cloze);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        clozes[(idx + 1) % clozes.length].focus();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        clozes[(idx - 1 + clozes.length) % clozes.length].focus();
      }
    });
  });

  // Navigazione globale con tasti freccia (solo quando nessun input è focalizzato)
  if (clozes.length > 0) {
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const next = (focusedIdx + 1) % clozes.length;
        clozes[next].focus();
      } else if (e.key === 'ArrowLeft' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const prev = (focusedIdx - 1 + clozes.length) % clozes.length;
        clozes[prev].focus();
      }
    });
  }

  /* ══════════════════════════════════════════════
     5. TOOLTIP HOVER PAROLE ARABE
     Desktop: mouseenter/leave — Mobile: touchstart
     ══════════════════════════════════════════════ */
  const tooltipElements = document.querySelectorAll('[data-tr], [data-it]');
  let activeTooltip = null;

  const tooltipBox = document.createElement('div');
  tooltipBox.id = 'dynamic-tooltip';
  tooltipBox.style.cssText = `
    position: absolute; display: none; z-index: 2000;
    background: var(--bg-alt); border: 1px solid var(--border);
    box-shadow: 0 2px 8px rgba(0,0,0,0.10); border-radius: 6px;
    padding: 6px 10px; pointer-events: none;
    transition: opacity 0.15s ease, transform 0.15s ease;
    opacity: 0; transform: translateY(-4px); text-align: center;
  `;
  document.body.appendChild(tooltipBox);

  const ttStyle = document.createElement('style');
  ttStyle.textContent = `
    #dynamic-tooltip::before {
      content: ''; position: absolute; top: -6px; left: 50%;
      transform: translateX(-50%); width: 0; height: 0;
      border-left: 6px solid transparent; border-right: 6px solid transparent;
      border-bottom: 6px solid var(--border);
    }
    #dynamic-tooltip::after {
      content: ''; position: absolute; top: -5px; left: 50%;
      transform: translateX(-50%); width: 0; height: 0;
      border-left: 5px solid transparent; border-right: 5px solid transparent;
      border-bottom: 5px solid var(--bg-alt);
    }
    #dynamic-tooltip.show { display: block; }
  `;
  document.head.appendChild(ttStyle);

  function showTooltip(el) {
    const tr = el.getAttribute('data-tr');
    const it = el.getAttribute('data-it');
    let content = '';
    if (tr) content += `<div style="font-style:italic;font-size:var(--text-xs);color:var(--ink-faint);direction:ltr;">${tr}</div>`;
    if (it) content += `<div style="font-size:var(--text-xs);color:var(--ink-light);direction:ltr;">${it}</div>`;
    if (!content) return;

    tooltipBox.innerHTML = content;
    tooltipBox.classList.add('show');
    tooltipBox.style.opacity = '0';
    tooltipBox.style.transform = 'translateY(-4px)';

    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const ttRect = tooltipBox.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - ttRect.width / 2;
    let top = rect.bottom + scrollTop + 8;

    if (left < 10) left = 10;
    if (left + ttRect.width > window.innerWidth - 10) left = window.innerWidth - ttRect.width - 10;

    tooltipBox.style.left = left + 'px';
    tooltipBox.style.top = top + 'px';

    requestAnimationFrame(() => {
      tooltipBox.style.opacity = '1';
      tooltipBox.style.transform = 'translateY(0)';
    });
    activeTooltip = el;
  }

  function hideTooltip() {
    tooltipBox.style.opacity = '0';
    tooltipBox.style.transform = 'translateY(-4px)';
    setTimeout(() => {
      if (tooltipBox.style.opacity === '0') tooltipBox.classList.remove('show');
    }, 150);
    activeTooltip = null;
  }

  tooltipElements.forEach((el) => {
    el.style.cursor = 'help';
    if (!el.style.borderBottom) el.style.borderBottom = '1px dotted var(--border)';
    el.setAttribute('tabindex', '0');
    el.addEventListener('mouseenter', () => showTooltip(el));
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('focus', () => showTooltip(el));
    el.addEventListener('blur', hideTooltip);
    el.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (activeTooltip === el) hideTooltip();
      else showTooltip(el);
    });
  });

  document.addEventListener('touchstart', (e) => {
    if (activeTooltip && !activeTooltip.contains(e.target) && !tooltipBox.contains(e.target)) {
      hideTooltip();
    }
  });

  /* ══════════════════════════════════════════════
     6. SERVICE WORKER + MANIFEST
     ══════════════════════════════════════════════ */
  // Manifest
  const manifestLink = document.createElement('link');
  manifestLink.rel = 'manifest';
  manifestLink.href = '/manifest.json';
  document.head.appendChild(manifestLink);

  // Service Worker (richiede https:// o localhost)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // File:// o ambienti non supportati — silenzioso
    });
  }

});
