# Contenuti del sito — Inventario per pagina

---

## Tono e stile editoriale

- **Lingua principale**: italiano
- **Tono**: didattico, chiaro, accessibile. Come un buon libro di testo universitario:
  formale ma non freddo, preciso ma non pedante
- **Lunghezza testi**: paragrafi brevi (3–5 righe). Favorire tabelle e schemi
  rispetto a blocchi di testo
- **Convenzione arabo**: ogni parola/frase araba nel sito è sempre accompagnata da
  vocalizzazione completa. Nelle sezioni didattiche aggiungere sempre
  traslitterazione ALA-LC e traduzione italiana

---

## 1. Homepage — `index.html`

### Header
- **Testo arabo**: المَوَادُّ التَّعْلِيمِيَّةُ (al-mawāddu at-taʻlīmīyatu)
- **Testo italiano**: "Materiali Didattici — Lingua Araba"
- **Sottotitolo**: "Raccolta di esercizi e materiali per lo studio dell'arabo
  classico e moderno standard, partendo da zero"
- Nessuna immagine, nessun logo — solo tipografia

### Accesso rapido (6 card)
Ogni card contiene:
- **Icona**: emoji o Unicode (nessuna immagine esterna)
  - 🔤 Alfabeto
  - 📖 Lezioni
  - ✏️ Esercizi
  - 📚 Vocabolario
  - 📝 Appunti
  - 🔗 Risorse
- **Titolo arabo** (vocalizzato) + **titolo italiano**
- **Descrizione**: 1 riga, es. "Le 28 lettere con forme e pronuncia"

### Ultimi aggiornamenti
- Lista di 3–5 voci
- Per ogni voce: **data** (formato: "5 aprile 2026"), **tipo** (tag: Lezione / Esercizio / Appunto), **titolo**
- Questo contenuto sarà gestito da un array JS inline, aggiornato manualmente

---

## 2. Alfabeto — `alfabeto.html`

### Introduzione
- Testo: ~3 righe su quante lettere ha l'alfabeto, direzione di scrittura,
  concetto di lettere che cambiano forma in base alla posizione
- Lunghezza: 50–80 parole

### Tabella alfabeto principale
28 righe, una per lettera. Colonne:

| Colonna | Contenuto | Note |
|---------|-----------|------|
| # | Numero ordine (1–28) | — |
| Isolata | Lettera in forma isolata, grande | Font Noto Naskh Arabic, ~1.5rem |
| Nome | Nome arabo della lettera (vocalizzato) | es. أَلِفٌ |
| ALA-LC | Traslitterazione | es. ʾ, b, t, th… |
| Iniziale | Forma connessa iniziale | ـبـ → بـ |
| Mediana | Forma connessa mediana | ـبـ |
| Finale | Forma connessa finale | ـب |
| Pronuncia | Approssimazione italiana o IPA | es. "come 'b' in 'barca'" |

### Segni diacritici (tabella secondaria)
~8 righe:

| Segno | Nome arabo (vocalizzato) | ALA-LC | Effetto | Esempio |
|-------|------------------------|--------|---------|---------|
| َ | فَتْحَةٌ | fatḥah | vocale /a/ | بَ = ba |
| ُ | ضَمَّةٌ | ḍammah | vocale /u/ | بُ = bu |
| ِ | كَسْرَةٌ | kasrah | vocale /i/ | بِ = bi |
| ْ | سُكُونٌ | sukūn | assenza vocale | بْ = b |
| ّ | شَدَّةٌ | shaddah | raddoppio | بَّ = bb |
| ً | تَنْوِينُ الفَتْحِ | tanwīn al-fatḥ | -an | كِتَابًا |
| ٌ | تَنْوِينُ الضَّمِّ | tanwīn aḍ-ḍamm | -un | كِتَابٌ |
| ٍ | تَنْوِينُ الكَسْرِ | tanwīn al-kasr | -in | كِتَابٍ |

### Note sulla scrittura
- Testo: ~5 punti brevi (bullet list)
- Contenuto: RTL, lettere che non legano a sinistra (و ز ر ذ د ا), hamzah, alif maddah

---

## 3. Indice lezioni — `lezioni/index.html`

### Lista lezioni
Ogni voce nell'array JS contiene:
- `file`: nome file (es. `"articolo.html"`)
- `numero`: numero progressivo
- `titoloAr`: titolo arabo vocalizzato
- `titoloIt`: titolo italiano
- `descrizione`: 1 riga in italiano (~10–15 parole)
- `tags`: array di stringhe (es. `["grammatica", "articolo"]`)

Le card mostrano tutti questi campi.

---

## 4. Pagina lezione — `lezioni/{argomento}.html`

### Spiegazione teorica
- **Formato**: paragrafi brevi in italiano, intervallati da:
  - Parole arabe inline: `<span class="ar">كِتَابٌ</span>` con attributi
    `data-tr="kitābun"` e `data-it="libro"` (per eventuale tooltip anche qui)
  - Tabelle grammaticali
  - Box esempio
  - Box nota
- **Lunghezza**: variabile, tipicamente 300–800 parole per argomento

### Tabelle grammaticali
- Stile sobrio (bordi sottili, header sfondo `--accent-light`)
- Colonne tipiche: Arabo (vocalizzato) | ALA-LC | Italiano | Note
- Font arabo: Noto Naskh Arabic ~1.1rem nelle celle

### Box esempio
- Sfondo: `--accent-warm-light`
- Bordo sinistro: 3px `--accent-warm`
- Contenuto: 3 righe — arabo (grande), traslitterazione (piccola, corsiva), traduzione (piccola)

### Box nota
- Sfondo: `--accent-light`
- Bordo sinistro: 3px `--accent`
- Etichetta "Nota:" in grassetto colore `--accent`

---

## 5. Indice esercizi — `esercizi/index.html`

### Lista esercizi
Come per le lezioni, array JS con:
- `file`, `data` (formato "YYYY-MM-DD"), `titoloAr`, `titoloIt`,
  `descrizione`, `tags`

Card con aspetto simile alle lezioni ma con la data in evidenza.

---

## 6. Pagina esercizio — `esercizi/{data}.html`

### Contenuto esercizi (Parte 1 — schermo e stampa)
Per ogni esercizio nella pagina:

| Elemento | Contenuto |
|----------|-----------|
| **Titolo sezione** | Numero + istruzione in arabo (vocalizzato) + traduzione italiana |
| **Tipo cloze** | Frase araba con `[...]` cliccabili. Attributo `data-answer="risposta"` |
| **Tipo classificazione** | Tabella con header compilati e celle vuote da riempire |
| **Tipo trasformazione** | Righe con "da → a" e spazio bianco |
| **Tipo completamento** | Chip-opzioni + frasi con spazio bianco |
| **Tipo collegamento** | Due colonne affiancate da collegare |
| **Tipo scelta** | Griglia con opzioni selezionabili |

**Parole arabe negli esercizi**: sempre vocalizzate. Ogni parola araba ha attributi
`data-tr` e `data-it` per il tooltip hover.

### Soluzioni (Parte 2 — solo stampa)
- Stessa struttura degli esercizi ma con:
  - Risposte compilate (non `[...]`)
  - Traslitterazione visibile sotto ogni frase
  - Traduzione visibile
- `display:none` a schermo, `display:block` in `@media print`

---

## 7. Vocabolario — `vocabolario/index.html` + `data.js`

### File dati (`data.js`)
Ogni voce:
```
{ ar: "...", tr: "...", it: "...", categoria: "...", plurale: "...", livello: "..." }
```

Categorie previste: `nomi`, `verbi`, `aggettivi`, `particelle`, `espressioni`
Livelli: `base`, `intermedio`

### Tabella visualizzata
| Colonna | Contenuto |
|---------|-----------|
| Arabo | Parola vocalizzata, font grande |
| ALA-LC | Traslitterazione in corsivo |
| Italiano | Traduzione |
| Categoria | Tag colorato |
| Plurale | Se presente, arabo + ALA-LC |

### Barra di ricerca
- Placeholder: "Cerca una parola…"
- Cerca in tempo reale con Fuse.js su tutti i campi
- Risultati: tabella filtrata

### Filtri categoria
- Serie di bottoni/chip per categoria
- Click: filtra tabella. Click di nuovo: rimuovi filtro
- Combinabili tra loro

---

## 8. Appunti — `appunti/index.html` + pagine

### Lista appunti (index)
Array JS con: `file`, `data`, `titolo`, `tags`, `anteprima` (~30 parole)

### Pagina appunto
- **Data**: formato "5 aprile 2026"
- **Tags**: visualizzati come chip colorati sotto il titolo
- **Corpo**: testo narrativo libero in italiano
  - Può includere parole arabe inline (con vocalizzazione, traslitterazione, traduzione)
  - Può includere citazioni, link a lezioni, note personali
  - Lunghezza libera, tipicamente 200–1000 parole

---

## 9. Risorse — `risorse.html`

### Sezioni tematiche previste
| Sezione | Contenuto |
|---------|-----------|
| **Dizionari online** | Link + descrizione (es. Al-Maany, Hans Wehr online) |
| **Grammatiche** | Link a risorse di grammatica araba |
| **Corsi e materiali** | MOOC, YouTube, app |
| **Podcast e video** | Canali per ascolto |
| **Strumenti** | Tastiere arabe, convertitori, font |

Ogni risorsa: nome (link), 1 riga di descrizione, eventuale nota personale in corsivo.

---

## 10. Ricerca — `ricerca.html`

### Risultati
- Raggruppati per tipo con intestazione: "Vocabolario (N risultati)", "Lezioni (N)", ecc.
- Ogni risultato: titolo cliccabile + estratto con termine evidenziato (`<mark>`)
- Messaggio se nessun risultato: "Nessun risultato per «...»"
