/**
 * Site globale (Theme, Cloze, Tooltips, Utilities)
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════
     1. THEME TOGGLE (☀️ / 🌙)
     ══════════════════════════════════════════════ */
  const themeBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  
  // Controlla preferenza salvata
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
    if (themeBtn) themeBtn.textContent = '🌙';
  } else {
    // Gestione default o 'light'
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
     2. GESTIONE CLOZE [...]
     ══════════════════════════════════════════════ */
  const clozes = document.querySelectorAll('.cloze');
  clozes.forEach(cloze => {
    cloze.setAttribute('tabindex', '0');
    
    const openCloze = function() {
      if(!this.classList.contains('open')) {
        this.textContent = this.getAttribute('data-answer');
        this.classList.add('open');
      }
    };
    
    cloze.addEventListener('click', openCloze);
    cloze.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCloze.call(this);
      }
    });
  });

  /* ══════════════════════════════════════════════
     3. TOOLTIP HOVER PAROLE ARABE (Mobile & Desktop)
     ══════════════════════════════════════════════ */
  // Cerchiamo le parole con attributo data-tr o data-it
  const tooltipElements = document.querySelectorAll('[data-tr], [data-it]');
  
  // Creiamo il div del tooltip dinamico
  let activeTooltip = null;
  const tooltipBox = document.createElement('div');
  tooltipBox.id = 'dynamic-tooltip';
  tooltipBox.style.cssText = `
    position: absolute;
    display: none;
    z-index: 2000;
    background: var(--bg-alt);
    border: 1px solid var(--border);
    box-shadow: 0 2px 8px rgba(0,0,0,0.10);
    border-radius: 6px;
    padding: 6px 10px;
    pointer-events: none;
    transition: opacity 0.15s ease, transform 0.15s ease;
    opacity: 0;
    transform: translateY(-4px);
    text-align: center;
  `;
  document.body.appendChild(tooltipBox);

  // Stili pseudo-element arrow freccetta (aggiunti via stile globale dato che non possiamo modificare ::after via JS inline)
  const style = document.createElement('style');
  style.innerHTML = `
    #dynamic-tooltip::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      width: 0; height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid var(--border);
    }
    #dynamic-tooltip::after {
      content: '';
      position: absolute;
      top: -5px;
      left: 50%;
      transform: translateX(-50%);
      width: 0; height: 0;
      border-left: 5px solid transparent;
      border-right: 5px solid transparent;
      border-bottom: 5px solid var(--bg-alt);
    }
    /* Classe aggiunta dinamicamente per mostrare */
    #dynamic-tooltip.show {
      display: block;
    }
  `;
  document.head.appendChild(style);

  function showTooltip(el) {
    const tr = el.getAttribute('data-tr');
    const it = el.getAttribute('data-it');
    
    // Costruiamo il contenuto
    let content = '';
    if (tr) content += `<div style="font-family: var(--font-body); font-style: italic; font-size: var(--text-xs); color: var(--ink-faint); margin-bottom: ${it ? '2px' : '0'}; direction: ltr;">${tr}</div>`;
    if (it) content += `<div style="font-family: var(--font-body); font-size: var(--text-xs); color: var(--ink-light); direction: ltr;">${it}</div>`;
    
    if (!content) return;
    
    tooltipBox.innerHTML = content;
    tooltipBox.classList.add('show');
    
    // Calcolo posizione
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Forza rendering per prendere le misure
    tooltipBox.style.opacity = '0';
    tooltipBox.style.transform = 'translateY(-4px)';
    
    const ttRect = tooltipBox.getBoundingClientRect();
    const ttHeight = ttRect.height;
    const ttWidth = ttRect.width;

    // Posizione centrata in orizzontale, sotto la parola araba (essendo in arabo conviene sotto o sopra ma la regola è offset 8px)
    let left = rect.left + (rect.width / 2) - (ttWidth / 2);
    let top = rect.bottom + scrollTop + 8; // Sotto
    
    // Non far uscire dallo schermo
    if (left < 10) left = 10;
    if (left + ttWidth > window.innerWidth - 10) left = window.innerWidth - ttWidth - 10;

    tooltipBox.style.left = left + 'px';
    tooltipBox.style.top = top + 'px';
    
    // Anima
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
      if (tooltipBox.style.opacity === '0') {
        tooltipBox.classList.remove('show');
      }
    }, 150);
    activeTooltip = null;
  }

  tooltipElements.forEach(el => {
    // Per avere un indizio visivo del cursore
    el.style.cursor = 'help';
    if(el.style.borderBottom === '') el.style.borderBottom = '1px dotted var(--border)'; // Sottolineatura se non c'è
    el.setAttribute('tabindex', '0'); // Rende l'elemento focusable per tastiera

    // Desktop & Keyboard
    el.addEventListener('mouseenter', () => showTooltip(el));
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('focus', () => showTooltip(el));
    el.addEventListener('blur', hideTooltip);

    // Mobile
    el.addEventListener('touchstart', (e) => {
      e.preventDefault(); // Previene "mouse events" emulati
      if (activeTooltip === el) {
        hideTooltip();
      } else {
        showTooltip(el);
      }
    });
  });

  // Chiusura al click fuori dal tooltip (utile per mobile)
  document.addEventListener('touchstart', (e) => {
    if (activeTooltip && !activeTooltip.contains(e.target) && !tooltipBox.contains(e.target)) {
      hideTooltip();
    }
  });

});
