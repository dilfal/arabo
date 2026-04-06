# Todo — Roadmap di sviluppo

---

## Legenda

- **Complessità**: 🟢 bassa / 🟡 media / 🔴 alta
- **Strumento**: Antigravity (per generazione file, codice) o Claude Code (per debugging interattivo, iterazioni lunghe)

---

## M1 — Struttura HTML semantica + CSS base + Design tokens

Obiettivo: il sito ha scheletro, stile e navigazione funzionante.
Nessuna interattività JS ancora. Le pagine esistono e sono consultabili.

| # | Task | Strumento | Complessità |
|---|------|-----------|-------------|
| 1.1 | Creare cartella `plan/` con i 4 file di piano (structure, content, uiux, todo) | Antigravity | 🟢 |
| 1.2 | Creare `assets/style.css` — design tokens (variabili CSS), reset, tipografia base, dark/light mode via `[data-theme]` | Antigravity | ✅ |
| 1.3 | Creare `assets/sidebar.js` — componente sidebar con voce attiva, sotto-indice interno, hamburger mobile | Antigravity | ✅ |
| 1.4 | Creare `index.html` — homepage con header, card accesso rapido, sezione ultimi aggiornamenti | Antigravity | ✅ |
| 1.5 | Creare `alfabeto.html` — tabella alfabeto completa (28 lettere × forma iniziale/mediana/finale/traslitt.), tabella diacritici | Antigravity | ✅ |
| 1.6 | Creare `lezioni/index.html` — indice lezioni con array JS e card generate | Antigravity | ✅ |
| 1.7 | Creare `esercizi/index.html` — indice esercizi con array JS e card generate | Antigravity | ✅ |
| 1.8 | Creare `vocabolario/index.html` — struttura pagina senza ricerca live (tabella statica) | Antigravity | ✅ |
| 1.9 | Creare `vocabolario/data.js` — file dati con prime voci vocabolario (da compito attuale) | Antigravity | ✅ |
| 1.10 | Creare `appunti/index.html` — indice appunti | Antigravity | ✅ |
| 1.11 | Creare `risorse.html` — pagina risorse con sezioni tematiche (contenuto placeholder) | Antigravity | ✅ |
| 1.12 | Creare `ricerca.html` — struttura pagina ricerca (solo layout, senza JS) | Antigravity | ✅ |
| 1.13 | Creare `templates/lezione.html` — template completo con tutte le sezioni commentate | Antigravity | ✅ |
| 1.14 | Creare `templates/esercizio.html` — template con tutti i tipi di esercizio commentati + struttura Parte 1 / Parte 2 | Antigravity | ✅ |
| 1.15 | Creare `templates/appunto.html` — template diario con data, tags, corpo narrativo | Antigravity | ✅ |
| 1.16 | Migrare `2026 03 28 compito.html` → `esercizi/2026-03-28.html` con il nuovo template | Antigravity | ✅ |

---

## M2 — JavaScript, interattività, animazioni

Obiettivo: tutte le funzionalità interattive sono operative.

| # | Task | Strumento | Complessità |
|---|------|-----------|-------------|
| 2.1 | Toggle ☀️/🌙 — implementare in `assets/site.js`: toggle `data-theme`, salvataggio `localStorage`, ripristino al caricamento | Antigravity | ✅ |
| 2.2 | Sidebar — voce attiva (`aria-current`), sotto-indice auto-generato dai titoli h2/h3 della pagina | Claude Code | ✅ |
| 2.3 | Sidebar mobile — hamburger ☰, apertura/chiusura con overlay, focus trap | Claude Code | ✅ |
| 2.4 | Tooltip hover parole arabe — posizionamento, freccetta, animazione, supporto mobile (tap) | Claude Code | ✅ |
| 2.5 | Cloze click — click su `[...]` rivela risposta con animazione `fadeIn`, attributo `data-answer` | Antigravity | ✅ |
| 2.6 | Ricerca vocabolario — integrare Fuse.js via CDN, filtrare tabella in tempo reale su input | Claude Code | ✅ |
| 2.7 | Filtri categoria vocabolario — chip cliccabili, filtraggio combinabile, stato attivo | Antigravity | ✅ |
| 2.8 | Ricerca globale (Fuse.js) — `ricerca.html`: indicizzare lezioni + esercizi + appunti + vocabolario, mostrare risultati raggruppati con `<mark>` | Claude Code | ✅ |
| 2.9 | Ricerca da sidebar — campo di ricerca in sidebar che reindirizza a `ricerca.html?q=...` con query pre-compilata | Antigravity | 🟢 |
| 2.10 | Filtro tags appunti — click su tag nell'indice, mostra solo appunti con quel tag | Antigravity | 🟡 |
| 2.11 | Stampa esercizi — verificare `@media print`: Parte 1 visibile, Parte 2 visibile con page-break, sidebar e toggle nascosti | Claude Code | 🟡 |
| 2.12 | Indice interno lezione — auto-generare lista anchor dai titoli h2/h3, aggiornare sidebar | Antigravity | 🟡 |
| 2.13 | Smooth scroll — anchor link con `scroll-behavior: smooth`, offset fisso per compensare il toggle fisso | Antigravity | 🟢 |

---

## M3 — Contenuti finali, ottimizzazione, test

Obiettivo: il sito è completo, testato e stabile.

| # | Task | Strumento | Complessità |
|---|------|-----------|-------------|
| 3.1 | Compilare tabella alfabeto completa (28 lettere con tutte le colonne) | Antigravity | ✅ |
| 3.2 | Compilare tabella diacritici completa | Antigravity | ✅ |
| 3.3 | Creare prima lezione di grammatica: `lezioni/singolare-duale-plurale.html` (dal materiale del compito) | Antigravity | ✅ |
| 3.4 | Creare seconda lezione: `lezioni/pronomi-dimostrativi.html` | Antigravity | ✅ |
| 3.5 | Creare terza lezione: `lezioni/pronomi-personali.html` | Antigravity | ✅ |
| 3.6 | Creare quarta lezione: `lezioni/lam-solare-lunare.html` | Antigravity | ✅ |
| 3.7 | Creare quinta lezione: `lezioni/articolo-determinativo.html` | Antigravity | ✅ |
| 3.8 | Popolare `vocabolario/data.js` con il vocabolario del compito attuale e prime aggiunte | Antigravity | ✅ |
| 3.9 | Compilare `risorse.html` con risorse reali (dizionari, grammatiche, link) | Antigravity | ✅ |
| 3.10 | Creare primo appunto in `appunti/` — voce diaristica di esempio | Antigravity | ✅ |
| 3.11 | Test responsività — verificare layout su mobile 375px, tablet 768px, desktop 1280px | Antigravity | ✅ |
| 3.12 | Test accessibilità — aria-label, contrasto colori, navigazione da tastiera, focus visibile | Antigravity | ✅ |
| 3.13 | Test dark mode — tutti i componenti correttamente adattati, nessun colore hardcoded | Antigravity | ✅ |
| 3.14 | Test stampa — aprire `esercizi/2026-03-28.html`, stampa PDF, verificare Parte 1 + Parte 2 | Antigravity | ✅ |
| 3.15 | Test tooltip hover — verificare posizionamento su viewport edge, tablet, mobile | Antigravity | ✅ |
| 3.16 | SEO base — `<title>`, `<meta description>`, `<html lang>`, h1 unico per pagina, `<meta charset>` | Antigravity | ✅ |
| 3.17 | Aggiungere `<link rel="canonical">` e `<meta name="viewport">` a tutte le pagine | Antigravity | ✅ |
| 3.18 | Verifica font arabo — Noto Naskh Arabic caricato su tutte le pagine, vocalizzazioni visibili correttamente | Manuale | ✅ |
| 3.19 | Aggiornare `index.html` — sezione "Ultimi aggiornamenti" con contenuto reale | Antigravity | ✅ |
| 3.20 | Review finale — leggere ogni pagina come studente, verificare coerenza tono, traslitterazioni, vocalizzazioni | Manuale | ✅ |

---

## Riepilogo per milestone

| Milestone | N. task | Antigravity | Claude Code | Manuale |
|-----------|---------|-------------|-------------|---------|
| M1 | 16 | 16 | 0 | 0 |
| M2 | 13 | 6 | 7 | 0 |
| M3 | 20 | 11 | 5 | 4 |
| **Totale** | **49** | **33** | **12** | **4** |
