# CLAUDE.md

Questo file fornisce contesto e istruzioni per gli assistenti di coding
che lavorano su questo repository.

---

## Progetto

**Nome**: Materiali Didattici — Lingua Araba (المَوَادُّ التَّعْلِيمِيَّةُ)

Sito didattico personale per lo studio della lingua araba da zero.
Contiene alfabeto, lezioni di grammatica, esercizi interattivi, vocabolario
ricercabile, appunti personali (diario di studio) e risorse esterne.

**Obiettivo principale**: permettere la consultazione facile del materiale
di studio e l'esercitazione interattiva con soluzioni svelabili.

---

## Stack Tecnico

| Tecnologia | Uso |
|-----------|-----|
| **HTML5 semantico** | Struttura di tutte le pagine (file `.html` statici) |
| **CSS3 custom properties** | Design system completo, dark/light mode, responsive |
| **JavaScript vanilla** | Interattività: toggle tema, cloze, tooltip, ricerca, sidebar |
| **Google Fonts** | Lora (testo italiano), Noto Naskh Arabic (testo arabo), Scheherazade New (fallback) |
| **Fuse.js** | Ricerca fuzzy nel vocabolario e nel sito (via CDN, ~24KB) |

**Nessun framework**, nessun build system, nessun bundler.
Tutto è self-contained in file HTML statici con CSS e JS condivisi in `assets/`.

### Librerie esterne approvate

| Libreria | Versione/CDN | Scopo |
|----------|-------------|-------|
| Fuse.js | `cdn.jsdelivr.net/npm/fuse.js` | Ricerca fuzzy client-side |
| Google Fonts | via `fonts.googleapis.com` | Lora, Noto Naskh Arabic, Scheherazade New |

**Nessun'altra libreria è permessa** senza approvazione esplicita.

---

## Struttura File

```
arabo/
├── index.html                      ← Homepage / sommario
├── alfabeto.html                   ← Tabella alfabeto (28 lettere, forme, diacritici)
├── ricerca.html                    ← Pagina risultati di ricerca
├── risorse.html                    ← Link a risorse esterne
│
├── lezioni/
│   ├── index.html                  ← Indice lezioni (card generate da array JS)
│   ├── singolare-duale-plurale.html
│   ├── pronomi-dimostrativi.html
│   ├── pronomi-personali.html
│   ├── lam-solare-lunare.html
│   ├── articolo-determinativo.html
│   └── ...                         ← espandibile
│
├── esercizi/
│   ├── index.html                  ← Indice esercizi (card generate da array JS)
│   ├── 2026-03-28.html             ← Compito migrato
│   └── ...                         ← espandibile
│
├── vocabolario/
│   ├── index.html                  ← Vocabolario con ricerca live
│   └── data.js                     ← ★ file dati vocabolario (unico file da modificare)
│
├── appunti/
│   ├── index.html                  ← Indice appunti (diario di studio)
│   └── ...                         ← espandibile
│
├── assets/
│   ├── style.css                   ← Design system condiviso (tokens, layout, componenti)
│   ├── site.js                     ← Logica condivisa (dark mode, tooltip, cloze, ricerca)
│   └── sidebar.js                  ← Generazione sidebar + hamburger mobile
│
├── templates/
│   ├── lezione.html                ← Template: copiare per nuove lezioni
│   ├── esercizio.html              ← Template: copiare per nuovi esercizi
│   └── appunto.html                ← Template: copiare per nuovi appunti (diario)
│
├── plan/                           ← Documentazione di progetto (non pubblicata)
│   ├── structure.md
│   ├── content.md
│   ├── uiux.md
│   └── todo.md
│
└── CLAUDE.md                       ← Questo file
```

### Aggiungere contenuto

**Nuova parola nel vocabolario** → aggiungere oggetto in `vocabolario/data.js`

**Nuova lezione** → copiare `templates/lezione.html`, rinominare in `lezioni/`,
aggiungere voce nell'array `LEZIONI` dentro `lezioni/index.html`

**Nuovo esercizio** → copiare `templates/esercizio.html`, rinominare in `esercizi/`,
aggiungere voce nell'array `ESERCIZI` dentro `esercizi/index.html`

**Nuovo appunto** → copiare `templates/appunto.html`, rinominare in `appunti/`,
aggiungere voce nell'array `APPUNTI` dentro `appunti/index.html`

---

## Design Tokens

Copiare in `assets/style.css` sotto `:root`.

```css
/* ══════════════════════════════════════════════
   DESIGN TOKENS — Materiali Didattici Arabo
   ══════════════════════════════════════════════ */

:root {
  /* ── Colori ── */
  --bg:                 #faf8f4;
  --bg-alt:             #f0ece4;
  --ink:                #2c2c2c;
  --ink-light:          #5a5a5a;
  --ink-faint:          #8c8c8c;
  --accent:             #6b7c5e;    /* verde salvia */
  --accent-light:       #e8ede4;
  --accent-warm:        #9a7b5b;    /* marrone sabbioso */
  --accent-warm-light:  #f2ebe3;
  --border:             #d5d0c8;
  --error:              #b05050;

  /* ── Tipografia — scale ── */
  --text-xs:      0.65rem;
  --text-sm:      0.80rem;
  --text-base:    1.00rem;
  --text-lg:      1.20rem;
  --text-xl:      1.50rem;
  --text-2xl:     2.00rem;
  --text-ar-base: 1.15rem;
  --text-ar-lg:   1.50rem;
  --text-ar-xl:   2.00rem;
  --text-ar-2xl:  2.80rem;

  /* ── Tipografia — famiglie ── */
  --font-body: 'Lora', serif;
  --font-ar:   'Noto Naskh Arabic', 'Scheherazade New', serif;

  /* ── Tipografia — altezze riga ── */
  --lh-body: 1.8;
  --lh-ar:   2.2;

  /* ── Layout ── */
  --sidebar-width:  260px;
  --content-max-w:  780px;

  /* ── Spaziatura ── */
  --sp-xs: 4px;
  --sp-sm: 8px;
  --sp-md: 16px;
  --sp-lg: 24px;
  --sp-xl: 40px;
  --sp-2xl: 64px;

  /* ── Bordi ── */
  --radius-sm: 3px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-full: 50%;

  /* ── Transizioni ── */
  --transition-fast:   0.15s ease;
  --transition-base:   0.2s ease;
  --transition-slow:   0.3s ease;
}

[data-theme="dark"] {
  --bg:                 #1a1a1e;
  --bg-alt:             #24242a;
  --ink:                #d8d4cc;
  --ink-light:          #a8a4a0;
  --ink-faint:          #787470;
  --accent:             #8fa07a;
  --accent-light:       #2a2e28;
  --accent-warm:        #b8967a;
  --accent-warm-light:  #2e2a26;
  --border:             #3a3a40;
  --error:              #c87070;
}
```

---

## Convenzioni

### CSS

- **Nessun inline style**. Tutti gli stili in `assets/style.css`
- **Tutti i colori** devono usare variabili CSS (`var(--ink)`, mai `#2c2c2c` diretto)
- **Tutti i font-size** devono usare le variabili della scala (`var(--text-sm)`, mai `0.8rem` diretto)
- **Naming classi**: BEM-like in italiano/inglese breve
  - Componente: `.sidebar`, `.card`, `.tooltip`, `.cloze`, `.ex-box`, `.note-box`
  - Elemento: `.card__title`, `.card__desc`, `.card__tags`
  - Modificatore: `.card--active`, `.cloze--open`, `.sidebar--collapsed`
- **Commenti di sezione** nel CSS:
  ```css
  /* ── Sidebar ── */
  /* ── Card ── */
  /* ── Tooltip ── */
  ```
- **Ordine proprietà**: display/position → box model → tipografia → colori → animazioni

### HTML

- **Semantic tags**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- **Un solo `<h1>` per pagina**
- **Lingua**: `<html lang="it">` per tutte le pagine
- **Testo arabo**: sempre dentro `<span class="ar" dir="rtl">` con attributi:
  - `data-tr="traslitterazione ALA-LC"` (sempre)
  - `data-it="traduzione italiana"` (sempre)
- **Vocalizzazione**: tutto il testo arabo deve essere **completamente vocalizzato**, senza eccezioni
- **Traslitterazione**: schema **ALA-LC** in tutto il sito
- **IDs**: ogni elemento interattivo ha un `id` univoco e descrittivo

### JavaScript

- **Vanilla JS** — nessun framework, nessun jQuery
- **`const` e `let`** — mai `var`
- **Event delegation** dove possibile
- **`DOMContentLoaded`** per inizializzare
- **`localStorage`** per persistenza tema (chiave: `theme`)

### File naming

- Lezioni: `lezioni/{argomento-kebab-case}.html`
- Esercizi: `esercizi/{YYYY-MM-DD}.html`
- Appunti: `appunti/{titolo-kebab-case}.html`

---

## Componenti Chiave

### Sidebar (`aside.sidebar`)
- Fissa a sinistra, sfondo `--bg-alt`, larghezza `--sidebar-width`
- Campo di ricerca 🔍 in cima
- Voci navigazione con voce attiva evidenziata (`--accent`, bordo sinistro)
- Sotto-indice auto-generato dai titoli h2/h3 nelle pagine di dettaglio
- **Mobile < 768px**: collassata, bottone hamburger ☰ in alto a sinistra, overlay

### Toggle tema (`.theme-toggle`)
- `position: fixed; top: 1rem; right: 1rem; z-index: 1000`
- Solo icona ☀️ (light) / 🌙 (dark), font-size `1.5rem`
- **Hover**: `transform: scale(1.1)`, transizione `--transition-base`
- Salva preferenza in `localStorage`

### Card (`.card`)
- Bordo sinistro 3px transparent → `--accent` al hover
- Ombra leggera al hover, transizione `--transition-base`
- Contiene: titolo arabo + italiano, descrizione, tags

### Cloze (`.cloze`)
- **Chiuso**: sfondo `--accent-warm-light`, bordo tratteggiato, testo `[...]`, cursore pointer
- **Aperto** (click): sfondo `--accent-light`, testo risposta, animazione `fadeIn 0.25s`

### Tooltip hover (`.tooltip`)
- Appare sotto la parola araba al hover (mouse) o tap-hold (mobile)
- Sfondo `--bg-alt`, bordo `--border`, ombra, freccia triangolare
- Riga 1: traslitterazione (corsivo, `--ink-faint`)
- Riga 2: traduzione (`--ink-light`)
- Animazione: `opacity 0→1`, `translateY -4→0`, 0.15s

### Box esempio (`.ex-box`)
- Sfondo `--accent-warm-light`, bordo sinistro 3px `--accent-warm`
- 3 righe: arabo grande → traslitterazione corsiva → traduzione

### Box nota (`.note-box`)
- Sfondo `--accent-light`, bordo sinistro 3px `--accent`
- Etichetta "Nota:" grassetto `--accent`

### Tabelle (`.table`)
- Nessun bordo esterno, bordi interni sottili
- Header: `--bg-alt`, uppercase, letter-spacing 0.06em
- Righe alternate (zebra). Celle arabe: `dir="rtl"`, font `--font-ar`

### Tag / Chip (`.tag`)
- 4px radius, padding 2px 8px, `--text-xs`
- Hover/attivo: sfondo `--accent-light`, bordo `--accent`

---

## Milestone Attuale

**Milestone 3** — Contenuti finali, ottimizzazione, test (IN CORSO)

### Storico Completamenti
- **Milestone 1**: ✅ Completata (Struttura HTML semantica, CSS base, Design tokens, Componenti base creati)
- **Milestone 2**: ✅ Completata (JavaScript interattività: toggle tema, TOC, tooltip, cloze, Fuse.js)
- **Milestone 3 (In corso)**:
  - ✅ Alfabeto completo (28 lettere + forme) e tabella diacritici (Task 3.1, 3.2)
  - ✅ Lezioni create: Singolare/Duale/Plurale, Dimostrativi, Personali, Lam Solare/Lunare (Task 3.3, 3.4, 3.5, 3.6)
  - ✅ Vocabolario ampliato in `data.js` (Task 3.8)
  - ✅ Lezione articolo determinativo creata (Task 3.7)
  - ✅ `risorse.html` compilato con risorse reali (Task 3.9)
  - ✅ Primo appunto diaristico `appunti/articolo-e-tanwin.html` (Task 3.10)
  - ✅ Test di qualità superati: Responsività, Accessibilità (aria + focus + tastiera), Dark mode, Stampa, Interattività tooltip QA (Task 3.11 - 3.15)
  - ✅ SEO base: `<meta description>` su tutte le pagine, `<meta name="robots" content="noindex">` su ricerca.html (Task 3.16, 3.17)
  - ✅ `index.html` aggiornato: intro reale, card cliccabili, ultimi aggiornamenti reali, rimossi inline style (Task 3.19)

  - ✅ Review finale e bug fix: font corrotto in articolo-determinativo.html, colore hardcoded in lam-solare-lunare.html, script corrotto in esercizi/2026-03-28.html, inline style rimossi (Task 3.18, 3.20)

### Milestone 3 — COMPLETATA ✅

Tutte le 20 task della Milestone 3 sono state completate.

---

## Non Fare

### Librerie e dipendenze
- ❌ **Non aggiungere librerie** non elencate nello Stack Tecnico (nessun jQuery, Tailwind, Bootstrap, React, ecc.)
- ❌ **Non usare npm/node** — il sito è statico puro
- ❌ **Non usare CDN** diversi da quelli approvati (Google Fonts, Fuse.js)

### CSS
- ❌ **Nessun inline style** (`style="..."`) nei file HTML
- ❌ **Nessun colore hardcoded** — usare sempre variabili CSS
- ❌ **Nessun `!important`** salvo necessità documentata
- ❌ **Non usare Tailwind** o classi utility generiche
- ❌ **Non usare `px`** per font-size — usare `rem` via le variabili della scala

### HTML
- ❌ **Non lasciare testo arabo senza vocalizzazione**
- ❌ **Non omettere `data-tr` e `data-it`** sugli span arabi
- ❌ **Non usare immagini** per contenuto testuale (lettere, tabelle)
- ❌ **Non duplicare** la sidebar in ogni file — è generata da `sidebar.js`

### JavaScript
- ❌ **Non usare `var`**
- ❌ **Non usare `document.write`**
- ❌ **Non aggiungere framework** o transpiler

### Contenuto
- ❌ **Non usare schemi di traslitterazione** diversi da ALA-LC
- ❌ **Non mostrare** traslitterazione/traduzione negli esercizi senza interazione (hover o cloze)
- ❌ **Non creare layout A4** stampabile — la stampa usa il layout normale con Parte 1 + Parte 2
