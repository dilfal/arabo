/**
 * Dati del Vocabolario
 * Aggiungere qui nuove parole. Il file viene letto da vocabolario/index.html.
 * Le categorie valide: 'nomi', 'verbi', 'aggettivi', 'particelle', 'pronomi', 'espressioni'
 */

const VOCABOLARIO = [

  /* ── Nomi fondamentali ── */
  { ar: "كِتَابٌ",      tr: "kitābun",        it: "libro",                     categoria: "nomi",      plurale: "كُتُبٌ (kutubun)",      livello: "base" },
  { ar: "وَلَدٌ",       tr: "waladun",         it: "ragazzo, bambino",          categoria: "nomi",      plurale: "أَوْلَادٌ (awlādun)",    livello: "base" },
  { ar: "بِنْتٌ",       tr: "bintun",          it: "ragazza, figlia",           categoria: "nomi",      plurale: "بَنَاتٌ (banātun)",      livello: "base" },
  { ar: "رَجُلٌ",       tr: "rajulun",         it: "uomo",                      categoria: "nomi",      plurale: "رِجَالٌ (rijālun)",      livello: "base" },
  { ar: "اِمْرَأَةٌ",   tr: "imraʾatun",       it: "donna",                     categoria: "nomi",      plurale: "نِسَاءٌ (nisāʾun)",     livello: "base" },
  { ar: "طَالِبٌ",      tr: "ṭālibun",         it: "studente",                  categoria: "nomi",      plurale: "طُلَّابٌ (ṭullābun)",    livello: "base" },
  { ar: "طَالِبَةٌ",    tr: "ṭālibatun",       it: "studentessa",               categoria: "nomi",      plurale: "طَالِبَاتٌ (ṭālibātun)", livello: "base" },
  { ar: "مُعَلِّمٌ",    tr: "muʻallimun",      it: "insegnante (m.)",           categoria: "nomi",      plurale: "مُعَلِّمُونَ (muʻallimūna)", livello: "base" },
  { ar: "مُعَلِّمَةٌ",  tr: "muʻallimatun",    it: "insegnante (f.)",           categoria: "nomi",      plurale: "مُعَلِّمَاتٌ (muʻallimātun)", livello: "base" },
  { ar: "مُهَنْدِسٌ",   tr: "muhandisun",      it: "ingegnere",                 categoria: "nomi",      plurale: "مُهَنْدِسُونَ (muhandisūna)", livello: "base" },
  { ar: "حِصَانٌ",      tr: "ḥiṣānun",         it: "cavallo",                   categoria: "nomi",      plurale: "أَحْصِنَةٌ (aḥṣinatun)", livello: "base" },
  { ar: "أَسَدٌ",       tr: "asadun",          it: "leone",                     categoria: "nomi",      plurale: "أُسُودٌ (usūdun)",      livello: "base" },
  { ar: "كُرَةٌ",       tr: "kuratun",         it: "palla, pallone",            categoria: "nomi",      plurale: "كُرَاتٌ (kurātun)",     livello: "base" },
  { ar: "شَجَرَةٌ",     tr: "shajaratun",      it: "albero",                    categoria: "nomi",      plurale: "أَشْجَارٌ (ashjārun)",   livello: "base" },
  { ar: "تُفَّاحَةٌ",   tr: "tuffāḥatun",      it: "mela",                      categoria: "nomi",      plurale: "تُفَّاحٌ (tuffāḥun)",   livello: "base" },
  { ar: "بُرْتُقَالَةٌ",tr: "burtuqālatun",    it: "arancia",                   categoria: "nomi",      plurale: "بُرْتُقَالٌ (burtuqālun)", livello: "base" },
  { ar: "وَرْدَةٌ",     tr: "wardatun",        it: "rosa (fiore)",              categoria: "nomi",      plurale: "وُرُودٌ (wurūdun)",     livello: "base" },
  { ar: "شَمْسٌ",       tr: "shamsun",         it: "sole",                      categoria: "nomi",      plurale: "—",                      livello: "base" },
  { ar: "قَمَرٌ",       tr: "qamarun",         it: "luna",                      categoria: "nomi",      plurale: "أَقْمَارٌ (aqmārun)",    livello: "base" },
  { ar: "سَمَاءٌ",      tr: "samāʾun",         it: "cielo",                     categoria: "nomi",      plurale: "—",                      livello: "base" },
  { ar: "نَهْرٌ",       tr: "nahrun",          it: "fiume",                     categoria: "nomi",      plurale: "أَنْهَارٌ (anhārun)",    livello: "base" },
  { ar: "بَيْتٌ",       tr: "baytun",          it: "casa",                      categoria: "nomi",      plurale: "بُيُوتٌ (buyūtun)",     livello: "base" },
  { ar: "مَدْرَسَةٌ",   tr: "madrasatun",      it: "scuola",                    categoria: "nomi",      plurale: "مَدَارِسُ (madārisu)",   livello: "base" },
  { ar: "حَقِيبَةٌ",    tr: "ḥaqībatun",       it: "borsa, zaino",              categoria: "nomi",      plurale: "حَقَائِبُ (ḥaqāʾibu)",  livello: "base" },
  { ar: "جُنْدِيٌّ",    tr: "jundīyun",        it: "soldato",                   categoria: "nomi",      plurale: "جُنُودٌ (junūdun)",     livello: "base" },
  { ar: "فَلَّاحٌ",     tr: "fallāḥun",        it: "contadino",                 categoria: "nomi",      plurale: "فَلَّاحُونَ (fallāḥūna)", livello: "base" },
  { ar: "رَسَّامٌ",     tr: "rassāmun",        it: "pittore, disegnatore",      categoria: "nomi",      plurale: "رَسَّامُونَ (rassāmūna)", livello: "base" },
  { ar: "غُصْنٌ",       tr: "ghuṣnun",         it: "ramo",                      categoria: "nomi",      plurale: "أَغْصَانٌ (aghṣānun)",  livello: "base" },

  /* ── Aggettivi ── */
  { ar: "جَمِيلٌ",      tr: "jamīlun",         it: "bello",                     categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "كَبِيرٌ",      tr: "kabīrun",         it: "grande",                    categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "صَغِيرٌ",      tr: "ṣaghīrun",        it: "piccolo",                   categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "نَشِيطٌ",      tr: "nashīṭun",        it: "attivo, laborioso",         categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "مُجْتَهِدٌ",   tr: "mujtahidun",      it: "diligente, studioso",       categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "حَكِيمٌ",      tr: "ḥakīmun",         it: "saggio",                    categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "مُخْلِصٌ",     tr: "mukhliṣun",       it: "leale, sincero",            categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "مُهَذَّبٌ",    tr: "muhadhdhabun",    it: "educato",                   categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "نَظِيفٌ",      tr: "naẓīfun",         it: "pulito",                    categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "بَارِعٌ",      tr: "bāriʻun",         it: "abile, brillante",          categoria: "aggettivi", plurale: "—",                     livello: "base" },
  { ar: "مَاهِرٌ",      tr: "māhirun",         it: "capace, esperto",           categoria: "aggettivi", plurale: "—",                     livello: "base" },

  /* ── Pronomi dimostrativi ── */
  { ar: "هَذَا",         tr: "hādhā",           it: "questo (m. sg.)",           categoria: "pronomi",   plurale: "هَؤُلَاءِ (hāʾulāʾi)", livello: "base" },
  { ar: "هَذِهِ",        tr: "hādhihi",         it: "questa (f. sg.)",           categoria: "pronomi",   plurale: "هَؤُلَاءِ (hāʾulāʾi)", livello: "base" },
  { ar: "هَذَانِ",       tr: "hādhāni",         it: "questi due (m. duale)",     categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هَاتَانِ",      tr: "hātāni",          it: "queste due (f. duale)",     categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هَؤُلَاءِ",     tr: "hāʾulāʾi",        it: "questi/e (plurale)",        categoria: "pronomi",   plurale: "—",                     livello: "base" },

  /* ── Pronomi personali ── */
  { ar: "أَنَا",         tr: "anā",             it: "io",                        categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "أَنْتَ",        tr: "anta",            it: "tu (m.)",                   categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "أَنْتِ",        tr: "anti",            it: "tu (f.)",                   categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هُوَ",          tr: "huwa",            it: "lui, egli",                 categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هِيَ",          tr: "hiya",            it: "lei, ella",                 categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "نَحْنُ",        tr: "naḥnu",           it: "noi",                       categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "أَنْتُمَا",    tr: "antumā",           it: "voi due",                   categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هُمَا",         tr: "humā",            it: "loro due",                  categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "أَنْتُمْ",      tr: "antum",           it: "voi (m.)",                  categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "أَنْتُنَّ",     tr: "antunna",         it: "voi (f.)",                  categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هُمْ",          tr: "hum",             it: "loro (m.)",                 categoria: "pronomi",   plurale: "—",                     livello: "base" },
  { ar: "هُنَّ",         tr: "hunna",           it: "loro (f.)",                 categoria: "pronomi",   plurale: "—",                     livello: "base" },

  /* ── Particelle ── */
  { ar: "فِي",           tr: "fī",              it: "in, dentro",                categoria: "particelle",plurale: "—",                     livello: "base" },
  { ar: "مِنْ",          tr: "min",             it: "da, di (provenienza)",      categoria: "particelle",plurale: "—",                     livello: "base" },
  { ar: "إِلَى",         tr: "ilā",             it: "verso, a (destinazione)",   categoria: "particelle",plurale: "—",                     livello: "base" },
  { ar: "عَلَى",         tr: "ʻalā",            it: "su, sopra",                 categoria: "particelle",plurale: "—",                     livello: "base" },
  { ar: "مَعَ",          tr: "maʻa",            it: "con, insieme a",            categoria: "particelle",plurale: "—",                     livello: "base" },
  { ar: "وَ",            tr: "wa-",             it: "e (congiunzione)",          categoria: "particelle",plurale: "—",                     livello: "base" }
];
