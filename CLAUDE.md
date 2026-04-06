# CLAUDE.md — Lead Architect Reference

Questo file è il documento ufficiale di architettura, audit e task management.
Maintainer: Claude (Lead Architect) · Developer: Google Antigravity

---

## Progetto

**Nome**: Materiali Didattici — Lingua Araba (المَوَادُّ التَّعْلِيمِيَّةُ)

Sito didattico personale per lo studio della lingua araba. Contenuto: alfabeto,
lezioni di grammatica, esercizi interattivi con cloze, vocabolario ricercabile,
appunti-diario, ricerca globale, flashcard, service worker offline.

---

## Stack Tecnico (invariato, approvato)

| Tecnologia | Uso |
|-----------|-----|
| HTML5 semantico | Struttura (file `.html` statici) |
| CSS3 custom properties | Design system, dark/light, responsive |
| JavaScript vanilla | Tema, cloze, tooltip, ricerca, sidebar, flashcard |
| Fuse.js (CDN) | Ricerca fuzzy vocabolario e ricerca globale |
| Google Fonts | Lora + Noto Naskh Arabic |
| Service Worker | Cache offline, PWA |

**Nessun framework, nessun build system.**

---

## Struttura File

```
arabo/
├── index.html
├── alfabeto.html
├── ricerca.html
├── risorse.html
├── sw.js
├── manifest.json
├── lezioni/
│   ├── index.html
│   ├── singolare-duale-plurale.html
│   ├── pronomi-dimostrativi.html
│   ├── pronomi-personali.html
│   ├── lam-solare-lunare.html
│   └── articolo-determinativo.html
├── esercizi/
│   ├── index.html
│   └── 2026-03-28.html
├── vocabolario/
│   ├── index.html
│   ├── data.js
│   └── flashcard.html
├── appunti/
│   ├── index.html
│   └── articolo-e-tanwin.html
├── assets/
│   ├── style.css
│   ├── components.css
│   ├── site.js
│   └── sidebar.js
└── templates/
    ├── lezione.html
    ├── esercizio.html
    └── appunto.html
```

---

## Design Tokens (riferimento)

```css
:root {
  --bg:#faf8f4; --bg-alt:#f0ece4; --ink:#2c2c2c;
  --ink-light:#5a5a5a; --ink-faint:#8c8c8c;
  --accent:#6b7c5e; --accent-light:#e8ede4;
  --accent-warm:#9a7b5b; --accent-warm-light:#f2ebe3;
  --border:#d5d0c8; --error:#b05050;
  --text-xs:.65rem; --text-sm:.80rem; --text-base:1rem;
  --text-lg:1.20rem; --text-xl:1.50rem; --text-2xl:2rem;
  --text-ar-base:1.15rem; --text-ar-lg:1.50rem;
  --text-ar-xl:2rem; --text-ar-2xl:2.80rem;
  --font-body:'Lora',serif;
  --font-ar:'Noto Naskh Arabic','Scheherazade New',serif;
  --sidebar-width:260px; --content-max-w:780px;
  --sp-xs:4px; --sp-sm:8px; --sp-md:16px;
  --sp-lg:24px; --sp-xl:40px; --sp-2xl:64px;
  --radius-sm:3px; --radius-md:6px; --radius-lg:8px;
  --transition-fast:.15s ease; --transition-base:.2s ease; --transition-slow:.3s ease;
}
```

---

## Convenzioni (immutabili)

- ❌ Nessun `style="..."` negli HTML
- ❌ Nessun `element.style.*` nel JS — usare `classList.add/remove`
- ❌ Nessun colore hardcoded — solo `var(--*)`
- ❌ Nessun `!important` senza commento esplicativo
- ❌ Nessuna libreria non approvata (solo Fuse.js e Google Fonts)
- ✅ Classi BEM-like: `.componente__elemento--modificatore`
- ✅ Testo arabo: `<span class="ar" lang="ar" data-tr="..." data-it="...">`
- ✅ Vocalizzazione completa in tutto il testo arabo
- ✅ Traslitterazione schema ALA-LC

**Aggiungere contenuto:**
- Nuova parola → `vocabolario/data.js`
- Nuova lezione → copia `templates/lezione.html` in `lezioni/`, aggiungi a `LEZIONI[]` in `lezioni/index.html`
- Nuovo esercizio → copia `templates/esercizio.html` in `esercizi/`, aggiungi a `ESERCIZI[]` in `esercizi/index.html`
- Nuovo appunto → copia `templates/appunto.html` in `appunti/`, aggiungi a `APPUNTI[]` in `appunti/index.html`

---

## ══ AUDIT — Stato Attuale ══

*Data: 6 Aprile 2026 — Revisore: Claude (Lead Architect)*

### ✅ Cosa funziona bene (non toccare)

- Design token system — pulito, consistente, dark mode funzionante
- Sidebar collassabile: focus trap, keyboard nav, TOC auto-generato
- Flashcard con flip 3D, filtri, score sessione
- Cloze con tastiera (←/→/Spazio)
- Tooltip hover/tap con posizionamento dinamico
- Service Worker cache-first/network-first differenziato
- Mobile: sidebar overlay, font scaling, touch targets
- Fuse.js integrato correttamente in vocabolario e ricerca
- `vocabolario/data.js` separato (buona separazione dati/presentazione)
- HTML semantico, aria-label, tabindex corretti

---

### 🔴 Bug critici

**✅ BUG-01 — RISOLTO — `@import` fuori posizione in `style.css`**

`@import url('components.css')` è ora riga 4 di `style.css`, subito dopo il
banner-comment e prima di `:root {}`. Spec-compliant. (R-01, 2026-04-06)

---

**BUG-02 — `ricerca.html` GLOBAL_INDEX ha 4 voci hardcoded**

La ricerca globale promette di trovare contenuto in tutto il sito ma indicizza
solo 4 pagine con descrizioni parziali. Non trova lezioni reali, non trova
esercizi, non cerca nel vocabolario. L'interfaccia appare funzionante ma il
risultato è inutile.

---

### 🟡 Violazioni convenzioni — Inline styles

La convenzione "nessun `style=`" è violata nei file seguenti:

| File | Violazione |
|------|-----------|
| `lezioni/index.html` | `style=` su `<span class="ar">` h1; inline styles nel JS card template (`.card__icon`, `.card__title-it`) |
| `esercizi/index.html` | Identico a `lezioni/index.html` |
| `appunti/index.html` | `style=` su `.filter-bar` div; su label span; JS card template; JS filtro usa `btn.style.*` invece di `.tag--active` |
| `vocabolario/index.html` | `renderTable()` inietta `style=` su ogni `<td>` generato |
| `ricerca.html` | `style=` su `#main-search-input` |
| `sidebar.js` | TOC: `a.style.color`, `a.style.paddingLeft`, `a.style.fontSize`, `a.onmouseover/onmouseout`; `tocList.style.cssText`; `overlay.style.cssText`; `overlay.style.visibility/opacity` in open/close; `document.body.style.overflow` |
| `site.js` | `vBtn.innerHTML` con `style=` su `<span lang="ar">` (riga 42); `tooltipBox.style.cssText` per stili base box (riga 208); `el.style.cursor` e `el.style.borderBottom` nel setup tooltip (righe 261-262); `<div style="...">` nel contenuto HTML iniettato da `showTooltip` (righe 223-224) |
| `flashcard.html` | `<div style="text-align:center; margin-top:...">` (riga 348) |

La classe `.tag--active` è già definita in `components.css` ma non viene usata
da nessuna pagina (appunti e vocabolario usano ancora `btn.style.*`).

---

### 🟡 Iniezione di stili da JavaScript

**INJ-01 — `site.js` crea un `<style>` tag dinamico per le frecce dei tooltip**

Le regole `#dynamic-tooltip::before/::after` e `#dynamic-tooltip.show` sono
statiche e predeterminabili — appartengono a `components.css` o `style.css`,
non a JS.

**INJ-02 — `sidebar.js` setta stili TOC via `element.style.*`**

```js
a.style.color = 'var(--ink-light)';
a.style.paddingLeft = '10px';
a.style.fontSize = 'var(--text-xs)';
```

Andrebbero classi CSS `.sidebar__toc-link` e `.sidebar__toc-link--h3`.

---

### 🟡 CSS duplicato / isolato

**DUP-01 — Stili tabella in `alfabeto.html` `<style>` locale**

Le classi `.table`, `.table th/td`, `.table-container`, `.ar-cell`, `.translit`,
`.pronunc`, `.num`, `.legenda` sono definite solo nel `<style>` di `alfabeto.html`.
La struttura tabella è anche in `vocabolario/index.html`. Andrebbero in `components.css`.

**DUP-02 — `.filter-bar` non è un componente condiviso**

Usata sia in `appunti/index.html` (con inline style) che in `vocabolario/index.html`.
Non è definita in `components.css`.

---

### 🟢 Debito tecnico minore (bassa priorità, non in scope)

- SW cache name `'arabo-v1'` hardcoded — nessun versioning automatico
- `risorse.html` non ancora ispezionato
- Template in `templates/` potrebbero avere inline styles residui

---

## Architettura Target (post-refactoring)

Stack **invariato**. Interventi **chirurgici**:

1. `style.css` → `@import` in prima riga; riceve stili tooltip statici
2. `components.css` → riceve stili tabella da `alfabeto.html`, classi TOC, `.filter-bar`
3. Tutti i file HTML/JS → zero `style="..."`, zero `element.style.*` per stato UI
4. `ricerca.html` → GLOBAL_INDEX completo con tutti i contenuti reali
5. Filtri attivi → `.tag--active` via `classList.toggle`

---

## Roadmap Refactoring

### Fase 1 — Bug critici CSS
- [ ] **R-01** Fix `@import` in `style.css` (prima riga)
- [ ] **R-02** Spostare stili tooltip arrow da `site.js` a `style.css`

### Fase 2 — Eliminazione inline styles
- [ ] **R-03** Fix `sidebar.js`: TOC links usano classi CSS
- [ ] **R-04** Fix `lezioni/index.html`: h1 span + JS card template
- [ ] **R-05** Fix `esercizi/index.html`: h1 span + JS card template
- [ ] **R-06** Fix `appunti/index.html`: filter-bar, label, JS card, JS filtro → `.tag--active`
- [ ] **R-07** Fix `vocabolario/index.html`: `renderTable()` usa classi
- [ ] **R-08** Fix `ricerca.html`: inline style su input

### Fase 3 — Consolidamento CSS
- [ ] **R-09** Estrarre stili tabella da `alfabeto.html` in `components.css`
- [ ] **R-10** Aggiungere `.sidebar__toc-link`, `.sidebar__toc-link--h3` in `components.css`
- [ ] **R-11** Aggiungere `.filter-bar` come componente condiviso in `components.css`

### Fase 4 — Ricerca globale
- [ ] **R-12** Espandere `GLOBAL_INDEX` in `ricerca.html` con tutti i contenuti reali

---

## Log QA

| Task | Data | Esito | Note |
|------|------|-------|------|
| — | — | — | In attesa del primo task |

---

### NEXT TASK FOR ANTIGRAVITY

**Task R-01 + R-02 — Fix architettura CSS (eseguire insieme)**

Questi due interventi modificano file contigui e devono essere atomici.

---

#### Intervento A — Spostare `@import` in `style.css`

**File:** `assets/style.css`

**Stato attuale (righe 1–63 circa):**
```
:root { /* tokens */ }
@import url('components.css');   ← da spostare
[data-theme="dark"] { ... }
```

**Stato target:** la riga `@import url('components.css');` deve diventare
la **prima riga** del file, prima di tutto il resto, incluso il commento banner.
Se preferisci mantenere il commento banner, la struttura è:
```
/* ═══ banner ═══ */
@import url('components.css');
:root { ... }
[data-theme="dark"] { ... }
```

Non toccare nient'altro nel file.

---

#### Intervento B — Spostare stili tooltip da `site.js` a `style.css`

**File 1 — `assets/site.js`:** rimuovere il seguente blocco intero (dalla prima
riga alla `document.head.appendChild` inclusa):

```js
const ttStyle = document.createElement('style');
ttStyle.textContent = `
  #dynamic-tooltip::before { ... }
  #dynamic-tooltip::after { ... }
  #dynamic-tooltip.show { display: block; }
`;
document.head.appendChild(ttStyle);
```

Non toccare nulla del resto della funzione `showTooltip` / `hideTooltip`.

**File 2 — `assets/style.css`:** aggiungere queste regole **prima** della sezione
`MOBILE RESPONSIVE`, dopo la sezione `HOME SEARCH`:

```css
/* ── Tooltip dinamico (frecetta e visibilità) ── */
#dynamic-tooltip::before {
  content: '';
  position: absolute;
  top: -6px; left: 50%;
  transform: translateX(-50%);
  width: 0; height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 6px solid var(--border);
}
#dynamic-tooltip::after {
  content: '';
  position: absolute;
  top: -5px; left: 50%;
  transform: translateX(-50%);
  width: 0; height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 5px solid var(--bg-alt);
}
#dynamic-tooltip.show {
  display: block;
}
```

---

**Verifica che Antigravity deve fare prima di dire "fatto":**

1. Aprire qualsiasi pagina con parole arabe (es. `index.html`)
2. Hover su una parola araba → tooltip appare con frecetta, animazione fluida
3. DevTools → Elements → `<head>`: nessun `<style>` iniettato da JS
4. DevTools → Network → verificare che `components.css` sia nella lista richieste

**Quando finito:** comunicare "Task R-01+R-02 completato" e attendere QA.
