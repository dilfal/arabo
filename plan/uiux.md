# UI/UX — Design System

---

## Stile generale

**Classico-accademico**, ispirato a LaTeX.css e ai libri di testo universitari.
- Layout centrato a colonna, ampio respiro tipografico
- Nessun elemento decorativo superfluo; la gerarchia è data dalla tipografia
- Colori tenui e neutri; gli accenti evidenziano senza disturbare
- Priorità assoluta alla leggibilità del testo arabo e italiano

---

## Palette colori

### Light mode (default)

| Token | HEX | Uso |
|-------|-----|-----|
| `--bg` | `#faf8f4` | Sfondo principale (carta invecchiata) |
| `--bg-alt` | `#f0ece4` | Sidebar, box secondari, header tabelle |
| `--ink` | `#2c2c2c` | Testo principale |
| `--ink-light` | `#5a5a5a` | Testo secondario, didascalie |
| `--ink-faint` | `#8c8c8c` | Traslitterazioni, note, metadati |
| `--accent` | `#6b7c5e` | Verde salvia — accento primario, link attivi |
| `--accent-light` | `#e8ede4` | Sfondo box esempio, hover chip |
| `--accent-warm` | `#9a7b5b` | Marrone sabbioso — accento secondario, cloze |
| `--accent-warm-light` | `#f2ebe3` | Sfondo cloze non ancora aperto |
| `--border` | `#d5d0c8` | Bordi, separatori, righe tabelle |
| `--error` | `#b05050` | Errori, avvisi (pastello) |

### Dark mode (`[data-theme="dark"]`)

| Token | HEX | Uso |
|-------|-----|-----|
| `--bg` | `#1a1a1e` | Sfondo scuro |
| `--bg-alt` | `#24242a` | Sidebar, box secondari |
| `--ink` | `#d8d4cc` | Testo chiaro |
| `--ink-light` | `#a8a4a0` | Testo secondario |
| `--ink-faint` | `#787470` | Traslitterazioni, metadati |
| `--accent` | `#8fa07a` | Verde salvia schiarito |
| `--accent-light` | `#2a2e28` | Sfondo box scuro |
| `--accent-warm` | `#b8967a` | Marrone sabbioso schiarito |
| `--accent-warm-light` | `#2e2a26` | Sfondo cloze scuro |
| `--border` | `#3a3a40` | Bordi scuri |
| `--error` | `#c87070` | Errori |

---

## Tipografia

### Font

| Ruolo | Font | Motivazione |
|-------|------|-------------|
| **Body / testo italiano** | [Lora](https://fonts.google.com/specimen/Lora) — serif | Serif elegante, alta leggibilità a corpo piccolo, già in uso nel progetto |
| **Testo arabo** | [Noto Naskh Arabic](https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic) | Font Naskh standard internazionale, ottima resa delle vocalizzazioni |
| **Fallback arabo** | Scheherazade New | Già in uso nel progetto |
| **Codice / dati tecnici** | system-ui monospace | Solo per snippet JS/HTML nel piano, non presente nel sito finale |

### Scala tipografica

| Livello | Dimensione | Font | Peso | Uso |
|---------|-----------|------|------|-----|
| `--text-xs` | 0.65rem | Lora | 400 | Traslitterazioni, metadati |
| `--text-sm` | 0.80rem | Lora | 400 | Descrizioni card, note |
| `--text-base` | 1.00rem | Lora | 400 | Testo corpo principale |
| `--text-lg` | 1.20rem | Lora | 600 | Titoli sezione (h3) |
| `--text-xl` | 1.50rem | Lora | 700 | Titoli pagina (h2) |
| `--text-2xl` | 2.00rem | Lora | 700 | Titolo principale (h1) |
| `--text-ar-base` | 1.15rem | Noto Naskh Arabic | 400 | Testo arabo inline |
| `--text-ar-lg` | 1.50rem | Noto Naskh Arabic | 400 | Testo arabo in tabelle/esempi |
| `--text-ar-xl` | 2.00rem | Noto Naskh Arabic | 700 | Titoli arabi principali |
| `--text-ar-2xl` | 2.80rem | Noto Naskh Arabic | 700 | Header pagina arabo |

### Spaziatura
- `line-height` testo italiano: `1.8`
- `line-height` testo arabo: `2.2` (necessario per le vocalizzazioni sopra/sotto)
- `max-width` contenuto principale: `780px`
- `letter-spacing` headings: `-0.01em`

---

## Layout e breakpoint

### Struttura a due colonne

```
Mobile  < 768px   → sidebar collassata, hamburger ☰ in alto a sinistra
Tablet  768–1023px → sidebar ridotta (200px), contenuto fluido
Desktop ≥ 1024px  → sidebar fissa 260px + contenuto max 780px
```

### Griglie interne
- Cards homepage: `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))`
- Tabella alfabeto: tabella HTML standard responsive con scroll orizzontale su mobile
- Tabella vocabolario: stessa gestione

---

## Componenti UI — comportamento dettagliato

### Sidebar
- **Sfondo**: `--bg-alt`
- **Bordo destro**: `1px solid var(--border)`
- **Voce attiva**: colore `--accent`, bordo sinistro `3px solid var(--accent)`
- **Hover**: `background: var(--accent-light)`, transizione 0.15s
- **Sotto-indice interno** (pagine lezione): rientrato di 12px, font-size `--text-sm`
- **Barra di ricerca** in cima: input con bordo `--border`, focus outline `--accent`

### Toggle ☀️/🌙
- Posizione: `position: fixed; top: 1rem; right: 1rem; z-index: 1000`
- **Aspetto**: Solo icona (senza sfondo o bordo), font-size `1.5rem`
- **Hover**: `transform: scale(1.1)`, transizione `--transition-base`
- Transizione tema: `transition: background 0.3s, color 0.3s` su `*`
- Preferenza salvata in `localStorage`

### Card (homepage, indici)
- **Sfondo**: `white` / dark: `--bg-alt`
- **Bordo**: `1px solid var(--border)` + bordo sinistro `3px solid transparent`
- **Hover**: bordo sinistro `3px solid var(--accent)`, `box-shadow: 0 2px 12px rgba(0,0,0,0.07)`
- Transizione: 0.2s ease
- Contenuto: titolo arabo + italiano, descrizione, tags

### Tag / Chip
- **Default**: `background: --bg-alt`, `border: 1px solid --border`, testo `--ink-light`
- **Attivo/hover**: `background: --accent-light`, `border-color: --accent`, testo `--accent`
- `border-radius: 4px`, padding `2px 8px`, font-size `--text-xs`

### Cloze `[...]`
- **Chiuso**: sfondo `--accent-warm-light`, bordo `1px dashed --accent-warm`,
  bordo-raggio `3px`, cursore `pointer`, colore testo `--accent-warm`
- **Aperto** (dopo click): sfondo `--accent-light`, bordo `1px solid --accent`,
  testo `--ink`, animazione `fadeIn 0.25s ease`
- **Cursore**: pointer quando chiuso, default quando aperto

### Tooltip hover (parole arabe)
- Appare **sotto** la parola araba, offset `8px`
- **Freccia** triangolare in cima che punta alla parola
- **Sfondo**: `--bg-alt`, `border: 1px solid --border`
- `box-shadow: 0 2px 8px rgba(0,0,0,0.10)`
- `border-radius: 6px`, padding `6px 10px`
- Contenuto: riga 1 → traslitterazione (corsivo, `--ink-faint`); riga 2 → traduzione (`--ink-light`)
- **Apparizione**: `opacity 0→1`, `translateY -4px→0`, durata 0.15s
- **Mobile**: attivato con `touchstart`, chiuso con `touchend` fuori dal tooltip

### Box esempio
- Sfondo `--accent-warm-light`, bordo sinistro `3px solid --accent-warm`
- `border-radius: 0 6px 6px 0`, padding `10px 14px`
- Riga 1: testo arabo `--text-ar-lg`, `dir="rtl"`
- Riga 2: traslitterazione `--text-xs` corsivo `--ink-faint` `dir="ltr"`
- Riga 3: traduzione `--text-xs` `--ink-light` `dir="ltr"`

### Box nota
- Sfondo `--accent-light`, bordo sinistro `3px solid --accent`
- Etichetta "Nota:" grassetto `--accent`
- Font `--text-sm`, `--ink`

### Tabelle
- Nessun border esterno, solo bordi interni sottili `1px solid --border`
- Header: `background: --bg-alt`, font `--text-sm` grassetto `--ink-light`, uppercase, letter-spacing 0.06em
- Righe alternate: `background: --bg` / `--bg-alt` (zebra leggero)
- Celle arabe: `font-family: Noto Naskh Arabic`, `dir="rtl"`, `text-align: right`
- **Responsive mobile**: scroll orizzontale con `overflow-x: auto` su container esterno

### Bottone stampa 🖨️
- Posizione: in alto a destra nella pagina esercizio (non nella sidebar)
- Stile: bordo `1px solid --border`, sfondo `--bg`, hover → sfondo `--bg-alt`
- Nascosto in `@media print`

### Barra di ricerca (vocabolario)
- Larghezza 100%, altezza 44px, bordo `1px solid --border`
- Focus: `outline: 2px solid --accent`, nessun outline di default
- Placeholder: `--ink-faint`
- Icona 🔍 a sinistra (padding-left compensato)

### Navigazione prev/next (lezioni/esercizi)
- Due link affiancati in fondo alla pagina
- `← Lezione precedente` (a sinistra) / `Lezione successiva →` (a destra)
- **Hover**: colore `--accent`, sottolineatura

### Footer
- `border-top: 1px solid --border`
- Testo centrato, `--ink-faint`, `--text-sm`, italic
- Padding `2rem 0`

---

## Icone e simboli

Nessuna libreria di icone esterna. Si usano:
- **Emoji**: ☀️ 🌙 🔍 🖨️ 📖 ✏️ 📚 📝 🔗 🔤
- **Simboli Unicode**: ← → ✦ ▸ ⟵ ⟶
- **Lettere arabe decorative**: solo quelle necessarie ai contenuti
