# Struttura del sito — Mappa completa

---

## Gerarchia di navigazione

### Sidebar fissa (sinistra, ~260px)
```
🔍 [campo di ricerca]

─────────────────────
  Indice             → index.html
  Alfabeto           → alfabeto.html
─────────────────────
  Lezioni            → lezioni/index.html
  Esercizi           → esercizi/index.html
  Vocabolario        → vocabolario/index.html
─────────────────────
  Appunti            → appunti/index.html
  Risorse            → risorse.html
─────────────────────
```

- La voce attiva è evidenziata con `--accent`
- Nelle pagine di dettaglio (es. `lezioni/articolo.html`) la sidebar mostra
  anche un sotto-indice delle sezioni interne della pagina (headings h2/h3)
- Su mobile (< 768px): sidebar collassata, hamburger menu in alto a sinistra

### Toggle tema ☀️/🌙
- Posizione fissa in alto a destra nella pagina (fuori dalla sidebar)
- Sempre visibile su tutte le pagine

### Footer
- Presente su tutte le pagine, minimalista
- Testo: crediti, nota sul progetto
- Nessun link di navigazione duplicato

---

## Pagine del sito

---

### 1. Homepage — `index.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header** | Titolo e identità del sito | Titolo in arabo (المَوَادُّ التَّعْلِيمِيَّةُ) + italiano ("Materiali didattici — Lingua araba"), sottotitolo descrittivo |
| 2 | **Introduzione** | Spiegare cos'è il sito | Paragrafo breve: "Raccolta di materiali per lo studio dell'arabo da zero…" |
| 3 | **Accesso rapido** | Navigazione visiva alle sezioni | 5–6 card/link grandi alle sezioni principali (Alfabeto, Lezioni, Esercizi, Vocabolario, Appunti, Risorse) con icona + breve descrizione |
| 4 | **Ultimi aggiornamenti** | Mostrare i contenuti recenti | Lista delle ultime 3–5 pagine aggiunte/modificate (lezioni, esercizi, appunti) con data e titolo |
| 5 | **Footer** | Crediti | Nota sul progetto |

---

### 2. Alfabeto — `alfabeto.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "الأَبْجَدِيَّةُ العَرَبِيَّةُ — L'alfabeto arabo" |
| 2 | **Introduzione** | Contesto | Breve paragrafo: "L'alfabeto arabo è composto da 28 lettere consonantiche…" |
| 3 | **Tabella alfabeto** | Riferimento | Tabella con colonne: Lettera (isolata), Nome arabo (vocalizzato), Traslitterazione ALA-LC, Forma iniziale, Forma mediana, Forma finale, Pronuncia (descrizione IPA o approssimazione italiana) |
| 4 | **Note sulla scrittura** | Regole base | Direzione RTL, legature, lettere che non legano a sinistra |
| 5 | **Segni diacritici** | Riferimento vocali | Tabella: fatḥah, ḍammah, kasrah, sukūn, shaddah, tanwīn — con simbolo, nome, traslitterazione, esempio |
| 6 | **Footer** | — | Standard |

---

### 3. Indice lezioni — `lezioni/index.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "الدُّرُوسُ — Le lezioni" |
| 2 | **Lista lezioni** | Navigazione | Lista/card per ogni lezione disponibile. Ogni voce mostra: numero progressivo, titolo arabo + italiano, breve descrizione, tags (grammatica, vocabolario, ecc.) |
| 3 | **Footer** | — | Standard |

L'indice è generato da un array JS inline (v. sistema di gestione contenuti nel piano).

---

### 4. Pagina lezione (template) — `lezioni/{argomento}.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo + metadata | Titolo arabo (vocalizzato) + italiano + traslitterazione ALA-LC, numero lezione, tags |
| 2 | **Indice interno** | Navigazione rapida | Lista dei sotto-argomenti della pagina (auto-generata dagli h2) |
| 3 | **Spiegazione teorica** | Insegnamento | Testo didattico in italiano con parole arabe inline (sempre: vocalizzazione + traslitterazione + traduzione). Strutturato in sotto-sezioni con h2/h3 |
| 4 | **Tabelle grammaticali** | Riferimento | Tabelle con paradigmi, coniugazioni, declinazioni — sempre con arabo vocalizzato, ALA-LC, italiano |
| 5 | **Esempi** | Applicazione | Box evidenziati con frase araba, traslitterazione, traduzione |
| 6 | **Note e attenzione** | Chiarimenti | Box con note, eccezioni, confronti |
| 7 | **Navigazione prev/next** | Flusso di studio | Link "← Lezione precedente" / "Lezione successiva →" |
| 8 | **Footer** | — | Standard |

---

### 5. Indice esercizi — `esercizi/index.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "التَّمارِينُ — Gli esercizi" |
| 2 | **Lista esercizi** | Navigazione | Card per ogni compito/esercizio con: data, titolo arabo + italiano, tags argomenti trattati, breve descrizione |
| 3 | **Footer** | — | Standard |

---

### 6. Pagina esercizio (template) — `esercizi/{data}.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo + data | Titolo arabo + italiano, data del compito, tags |
| 2 | **Bottone stampa** | Stampa | 🖨️ in alto a destra (nascosto in @media print) |
| 3 | **Esercizi (Parte 1)** | Pratica | Sequenza di esercizi di vari tipi (cloze, classificazione, trasformazione, completamento, collegamento, scelta). Testo arabo sempre vocalizzato. Traslitterazione e traduzione in tooltip (hover). Risposte cloze nascoste fino al click |
| 4 | **Soluzioni (Parte 2)** | Correzione in stampa | Duplicato degli esercizi con tutte le risposte, traslitterazioni e traduzioni visibili. Nascosto a schermo (`display:none`), visibile solo in `@media print` con `page-break-before` |
| 5 | **Navigazione prev/next** | Flusso | Link al compito precedente/successivo |
| 6 | **Footer** | — | Standard |

---

### 7. Vocabolario — `vocabolario/index.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "المُفْرَدَاتُ — Vocabolario" |
| 2 | **Barra di ricerca** | Filtro live | Campo di ricerca grande, cerca in: arabo, traslitterazione, italiano. Risultati filtrati in tempo reale |
| 3 | **Filtri** | Categorizzazione | Filtri per categoria (nomi, verbi, aggettivi, particelle…) e livello (base, intermedio) |
| 4 | **Tabella vocabolario** | Consultazione | Tabella con colonne: Arabo (vocalizzato), Traslitterazione ALA-LC, Italiano, Categoria, eventuale plurale |
| 5 | **Footer** | — | Standard |

I dati provengono da `vocabolario/data.js`.

---

### 8. Indice appunti — `appunti/index.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "المُلاحَظَاتُ — Appunti" |
| 2 | **Filtro tags** | Navigazione | Barra di tags cliccabili per filtrare gli appunti |
| 3 | **Lista appunti** | Navigazione | Lista cronologica (più recente in alto) con: data, titolo, tags, anteprima del testo |
| 4 | **Footer** | — | Standard |

---

### 9. Pagina appunto (template) — `appunti/{titolo}.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header** | Metadata | Data, titolo, tags |
| 2 | **Corpo** | Contenuto | Testo narrativo libero (diario di studio). Può contenere: paragrafi, parole arabe inline (vocalizzate + traslitterazione + traduzione), tabelle, note, link a lezioni correlate |
| 3 | **Footer** | — | Standard |

---

### 10. Risorse — `risorse.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Header pagina** | Titolo | "المَوَارِدُ — Risorse" |
| 2 | **Sezioni tematiche** | Organizzazione | Gruppi di link per categoria: Dizionari online, Grammatiche, Corsi, Podcast/Video, Strumenti (tastiere arabe, ecc.). Ogni link con breve descrizione e eventuale nota personale |
| 3 | **Footer** | — | Standard |

---

### 11. Ricerca — `ricerca.html`

| # | Sezione | Scopo | Contenuto previsto |
|---|---------|-------|--------------------|
| 1 | **Campo di ricerca** | Input | Campo grande con placeholder "Cerca nel sito…" — pre-compilato se si arriva da sidebar |
| 2 | **Risultati** | Output | Lista raggruppata per tipo: Vocabolario, Lezioni, Esercizi, Appunti. Ogni risultato mostra: titolo, tipo, estratto con termine evidenziato |
| 3 | **Footer** | — | Standard |

---

## Albero completo delle pagine

```
index.html
├── alfabeto.html
├── lezioni/
│   ├── index.html
│   ├── articolo.html
│   ├── pronomi-dimostrativi.html
│   ├── pronomi-personali.html
│   ├── lam-solare-lunare.html
│   ├── singolare-duale-plurale.html
│   └── ... (espandibile)
├── esercizi/
│   ├── index.html
│   ├── 2026-03-28.html
│   └── ... (espandibile)
├── vocabolario/
│   ├── index.html
│   └── data.js
├── appunti/
│   ├── index.html
│   └── ... (espandibile)
├── risorse.html
└── ricerca.html
```
