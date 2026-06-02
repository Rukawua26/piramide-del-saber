export interface Question {
  id: number;
  level: number;
  category: string;
  book: string;
  question: string;
  options: string[];
  correctIndex: number;
  reference: string;
}

export const questions: Question[] = [
  // ─── NIVEL 1 (fácil) ───────────────────────────────────────────────
  {
    id: 1,
    level: 1,
    category: "Escrituras Hebreas",
    book: "Génesis",
    question: "¿Qué señal colocó Jehová en las nubes para garantizar que nunca más habría un diluvio global?",
    options: ["Un arco iris", "Una columna de fuego", "Un cometa", "Una estrella"],
    correctIndex: 0,
    reference: "Génesis 9:13"
  },
  {
    id: 2,
    level: 1,
    category: "Escrituras Hebreas",
    book: "Éxodo",
    question: "¿Cuántas plagas envió Jehová sobre Egipto?",
    options: ["7", "10", "12", "5"],
    correctIndex: 1,
    reference: "Éxodo 7–12"
  },
  {
    id: 3,
    level: 1,
    category: "Escrituras Griegas",
    book: "Juan",
    question: "¿Cuántos días estuvo Lázaro en la tumba antes de ser resucitado?",
    options: ["1", "2", "3", "4"],
    correctIndex: 3,
    reference: "Juan 11:17"
  },
  {
    id: 4,
    level: 1,
    category: "Escrituras Griegas",
    book: "Mateo",
    question: "¿En qué ciudad nació Jesús?",
    options: ["Nazaret", "Jerusalén", "Belén", "Capernaúm"],
    correctIndex: 2,
    reference: "Mateo 2:1"
  },
  {
    id: 5,
    level: 1,
    category: "Escrituras Hebreas",
    book: "Salmos",
    question: "¿Quién escribió la mayoría de los Salmos?",
    options: ["Moisés", "Salomón", "Elías", "David"],
    correctIndex: 3,
    reference: "Encabezamientos de los Salmos"
  },
  {
    id: 6,
    level: 1,
    category: "Escrituras Hebreas",
    book: "Génesis",
    question: "¿Cuántos días duró la lluvia del diluvio según Génesis?",
    options: ["20 días", "40 días", "100 días", "7 días"],
    correctIndex: 1,
    reference: "Génesis 7:12"
  },
  {
    id: 7,
    level: 1,
    category: "Escrituras Griegas",
    book: "Hechos",
    question: "¿En qué ciudad se derramó el espíritu santo en Pentecostés?",
    options: ["Antioquía", "Roma", "Jerusalén", "Éfeso"],
    correctIndex: 2,
    reference: "Hechos 2:1-4"
  },

  // ─── NIVEL 2 (básico) ──────────────────────────────────────────────
  {
    id: 8,
    level: 2,
    category: "Escrituras Hebreas",
    book: "Éxodo",
    question: "¿Cómo se llamaba la madre biológica de Moisés que lo crió en secreto?",
    options: ["Miriam", "Séfora", "Jocabed", "Rahab"],
    correctIndex: 2,
    reference: "Éxodo 6:20"
  },
  {
    id: 9,
    level: 2,
    category: "Escrituras Hebreas",
    book: "Daniel",
    question: "¿Cuántos amigos de Daniel fueron arrojados al horno de fuego?",
    options: ["1", "2", "3", "4"],
    correctIndex: 2,
    reference: "Daniel 3:19-23"
  },
  {
    id: 10,
    level: 2,
    category: "Escrituras Griegas",
    book: "Hechos",
    question: "¿En qué ciudad fue seleccionado Timoteo por el apóstol Pablo?",
    options: ["Antioquía", "Listra", "Éfeso", "Atenas"],
    correctIndex: 1,
    reference: "Hechos 16:1-3"
  },
  {
    id: 11,
    level: 2,
    category: "Escrituras Griegas",
    book: "Romanos",
    question: "¿A cuánto se traduce el amor descrito en Romanos 5:8?",
    options: [
      "Dios nos amó mientras éramos pecadores",
      "El amor todo lo soporta",
      "Amad a vuestros enemigos",
      "La fe sin obras está muerta"
    ],
    correctIndex: 0,
    reference: "Romanos 5:8"
  },
  {
    id: 12,
    level: 2,
    category: "Escrituras Hebreas",
    book: "Proverbios",
    question: "Según Proverbios 3:5, ¿en qué NO debemos apoyarnos?",
    options: [
      "En la Biblia",
      "En nuestra propia inteligencia",
      "En los amigos",
      "En las riquezas"
    ],
    correctIndex: 1,
    reference: "Proverbios 3:5"
  },
  {
    id: 13,
    level: 2,
    category: "Escrituras Hebreas",
    book: "Génesis",
    question: "¿Cuántos años vivió Matusalén según el registro bíblico?",
    options: ["777", "850", "969", "900"],
    correctIndex: 2,
    reference: "Génesis 5:27"
  },
  {
    id: 14,
    level: 2,
    category: "Escrituras Griegas",
    book: "Juan",
    question: "¿Cuántas tinajas de agua convirtió Jesús en vino en Caná?",
    options: ["3", "5", "6", "7"],
    correctIndex: 2,
    reference: "Juan 2:6"
  },

  // ─── NIVEL 3 (intermedio) ──────────────────────────────────────────
  {
    id: 15,
    level: 3,
    category: "Escrituras Hebreas",
    book: "Daniel",
    question: "¿Cuántas semanas transcurrirían desde la orden de restaurar Jerusalén hasta el Mesías Líder?",
    options: ["7 semanas", "62 semanas", "69 semanas", "70 semanas"],
    correctIndex: 2,
    reference: "Daniel 9:25"
  },
  {
    id: 16,
    level: 3,
    category: "Escrituras Griegas",
    book: "Apocalipsis",
    question: "¿Cuántos ancianos rodeaban el trono en la visión de Apocalipsis 4?",
    options: ["12", "24", "144", "7"],
    correctIndex: 1,
    reference: "Apocalipsis 4:4"
  },
  {
    id: 17,
    level: 3,
    category: "Escrituras Griegas",
    book: "Hechos",
    question: "¿Cuántos días estuvo Pablo ciego después de su visión en el camino a Damasco?",
    options: ["1", "3", "7", "40"],
    correctIndex: 1,
    reference: "Hechos 9:9"
  },
  {
    id: 18,
    level: 3,
    category: "Escrituras Hebreas",
    book: "Éxodo",
    question: "¿Cuántos años estuvo Israel vagando por el desierto?",
    options: ["20", "30", "40", "50"],
    correctIndex: 2,
    reference: "Éxodo 16:35"
  },
  {
    id: 19,
    level: 3,
    category: "Escrituras Hebreas",
    book: "Salmos",
    question: "Según el Salmo 83:18, ¿cuál es el nombre del Altísimo sobre toda la tierra?",
    options: ["Elohim", "Adonai", "Jehová", "El Shaddai"],
    correctIndex: 2,
    reference: "Salmo 83:18"
  },
  {
    id: 20,
    level: 3,
    category: "Escrituras Griegas",
    book: "Mateo",
    question: "¿Cuántas bienaventuranzas pronunció Jesús en el Sermón del Monte (Mateo 5)?",
    options: ["7", "8", "9", "10"],
    correctIndex: 1,
    reference: "Mateo 5:3-10"
  },
  {
    id: 21,
    level: 3,
    category: "Escrituras Hebreas",
    book: "Génesis",
    question: "¿Cuántos hijos varones tuvo Jacob según el registro de Génesis?",
    options: ["10", "11", "12", "13"],
    correctIndex: 2,
    reference: "Génesis 35:22-26"
  },

  // ─── NIVEL 4 (difícil) ─────────────────────────────────────────────
  {
    id: 22,
    level: 4,
    category: "Escrituras Griegas",
    book: "Mateo",
    question: "En la nota de estudio de Mateo 5:22, ¿qué término griego transliterado se traduce como 'Gehena'?",
    options: ["Hades", "Géeenna", "Tártaros", "Sheol"],
    correctIndex: 1,
    reference: "Nota de estudio de Mateo 5:22"
  },
  {
    id: 23,
    level: 4,
    category: "Escrituras Hebreas",
    book: "Daniel",
    question: "¿Qué cuatro reinos mundiales simbolizaban las cuatro partes de la estatua del sueño de Nabucodonosor?",
    options: [
      "Babilonia, Medo-Persia, Grecia, Roma",
      "Asiria, Babilonia, Persia, Grecia",
      "Egipto, Babilonia, Grecia, Roma",
      "Babilonia, Persia, Roma, Arabia"
    ],
    correctIndex: 0,
    reference: "Daniel 2:36-43"
  },
  {
    id: 24,
    level: 4,
    category: "Escrituras Griegas",
    book: "Apocalipsis",
    question: "¿Qué número se asocia con el nombre de la bestia en Apocalipsis 13:18?",
    options: ["444", "616", "666", "777"],
    correctIndex: 2,
    reference: "Apocalipsis 13:18"
  },
  {
    id: 25,
    level: 4,
    category: "Escrituras Griegas",
    book: "Romanos",
    question: "¿Cuántos capítulos tiene el libro de Romanos?",
    options: ["14", "15", "16", "17"],
    correctIndex: 2,
    reference: "Romanos — 16 capítulos"
  },
  {
    id: 26,
    level: 4,
    category: "Escrituras Hebreas",
    book: "Proverbios",
    question: "¿Cuántos proverbios se atribuyen a Salomón según 1 Reyes 4:32?",
    options: ["1.000", "2.000", "3.000", "5.000"],
    correctIndex: 2,
    reference: "1 Reyes 4:32"
  },
  {
    id: 27,
    level: 4,
    category: "Escrituras Griegas",
    book: "Juan",
    question: "Según Juan 17:3, ¿qué significa la vida eterna?",
    options: [
      "Resucitar de los muertos",
      "Adquirir conocimiento de Dios y de Jesucristo",
      "Vivir para siempre en el paraíso",
      "Ser fiel hasta la muerte"
    ],
    correctIndex: 1,
    reference: "Juan 17:3"
  },

  // ─── NIVEL 5 / CIMA (experto) ──────────────────────────────────────
  {
    id: 28,
    level: 5,
    category: "Escrituras Hebreas",
    book: "Daniel",
    question: "Según el apéndice A4, ¿en qué año aproximado se completó el canon de las Escrituras Hebreas?",
    options: [
      "Alrededor de 443 a.E.C.",
      "Alrededor de 400 a.E.C.",
      "Alrededor de 98 E.C.",
      "Alrededor de 1513 a.E.C."
    ],
    correctIndex: 0,
    reference: "Apéndice A4 — Biblia de Estudio JW"
  },
  {
    id: 29,
    level: 5,
    category: "Escrituras Griegas",
    book: "Apocalipsis",
    question: "¿Qué representa la 'Gran Babilonia' según la interpretación en Apocalipsis 17:5?",
    options: [
      "La ciudad de Babilonia reconstruida",
      "El Imperio Romano en el siglo I",
      "El imperio mundial de la religión falsa",
      "Una alianza de naciones enemigas"
    ],
    correctIndex: 2,
    reference: "Apocalipsis 17:5 — Nota de estudio"
  },
  {
    id: 30,
    level: 5,
    category: "Escrituras Griegas",
    book: "Mateo",
    question: "¿En qué versículo de Mateo aparece la primera mención del término 'Ecclesia' (congregación) pronunciado por Jesús?",
    options: ["Mateo 5:3", "Mateo 16:18", "Mateo 18:20", "Mateo 28:19"],
    correctIndex: 1,
    reference: "Mateo 16:18"
  },
  {
    id: 31,
    level: 5,
    category: "Escrituras Griegas",
    book: "Juan",
    question: "¿Qué palabra griega usa Juan 1:1 para el Logos y cómo la traduce la Traducción del Nuevo Mundo?",
    options: [
      "Theos — 'Dios Todopoderoso'",
      "Logos — 'la Palabra era un dios'",
      "Kyrios — 'el Señor'",
      "Pneuma — 'el Espíritu'"
    ],
    correctIndex: 1,
    reference: "Juan 1:1 — TNM con notas de estudio"
  },
  {
    id: 32,
    level: 5,
    category: "Escrituras Hebreas",
    book: "Daniel",
    question: "En Daniel 9:24-27 ¿cuántas semanas en total contemplaba la profecía de las 70 semanas?",
    options: ["62 semanas", "69 semanas", "70 semanas", "7 semanas"],
    correctIndex: 2,
    reference: "Daniel 9:24"
  },
  {
    id: 33,
    level: 5,
    category: "Escrituras Griegas",
    book: "Apocalipsis",
    question: "¿Cuántos sellados de cada tribu de Israel se mencionan en Apocalipsis 7:4?",
    options: ["10.000", "12.000", "144.000", "1.000.000"],
    correctIndex: 1,
    reference: "Apocalipsis 7:4"
  }
];
