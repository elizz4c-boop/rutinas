// PRIVACIDAD: este archivo es público. No lleva nombre.
// Nada de apellido, edad, peso, estatura, teléfono ni diagnósticos.
window.CLIENTE = {
  nombre: '',
  subtitulo: 'Bajar grasa cuidando tu músculo. Marca cada comida, ejercicio y hábito: todo llena tu círculo. 💖',
  marca: { nombre: 'Mi Plan', color: '#d6336c' },
  diasMeta: 5,                // 3 de gym + 2 de caminata (el sábado es extra)
  agua: { min: 8, max: 10 },
  modoCasa: false,
  unidad: 'lb',               // peso de los ejercicios
  unidadCuerpo: 'kg',         // báscula
  reps: true,
  progresion: true,
  variantes: true,           // 🔁 cambiar máquina en cada ejercicio
  explicar: true,             // "📖 Cómo se hace" en cada ejercicio
  guia: [
    ['1. Calentamiento (5 min)', 'Bici o elíptica suave, hasta sentirte caliente pero no cansada.'],
    ['2. Aproximación (solo el primer ejercicio de pierna y el primero de torso)', 'Una serie con la mitad del peso × 10, descansa 1 min y empieza tus series. No se anota.'],
    ['3. Tus series', 'Ritmo: 2 seg subiendo y 3 seg bajando. Termina cuando te queden 1–2 repeticiones con buena técnica. Anota peso × reps de la última serie.'],
    ['4. Descansos', '60–90 seg entre series. Toca ⏱️ Descanso abajo.'],
    ['5. Al final', 'Estira 5 min: 30 seg por músculo, sin rebotes.']
  ],
  pesoCorporal: true,
  ritmoPeso: 'Bajar grasa: de 0.4 a 0.8 kg por semana (mira el promedio, no un solo día). Si bajas menos de 0.2 dos semanas seguidas, quita la mayonesa o media tortilla al día, o suma 2,000 pasos. Si bajas más de 1 kg por semana, agrega 1 fruta.',
  descansos: [60, 90],
  fuerzaTexto: 'Cuando hagas el <b>tope del rango</b> de repeticiones con buena técnica, sube un poquito de peso la siguiente vez. Ganar fuerza mientras bajas de peso = estás cuidando tu músculo. 💪',
  motivos: [['trabajo', '💼 Trabajo'], ['cansancio', '😴 Mucho cansancio'], ['dolor', '🩹 Me duele algo'], ['casa', '🏠 Pendientes de casa'], ['otro', '🤷 Otro']],

  comidas: ['🌅 Desayuno', '🍲 Comida', '🥤 Merienda', '🌙 Cena'],
  // 🧮 Armar mi comida: metas de kcal y proteína por comida (mismo orden que "comidas"). refri = lo que hay en casa (ids de app/alimentos.js).
  armar: {
    metas: [400, 550, 250, 450],
    prot: [30, 35, 15, 30],
    sugerida: [['huevo', 'claras', 'tortilla', 'manzana'], ['pollo', 'arroz', 'frijol', 'brocoli'], ['yogur', 'mandarina'], ['atun', 'pan', 'mayonesa', 'lechuga', 'pepino']],
    refri: ['huevo', 'claras', 'pollo', 'res', 'tilapia', 'salmon', 'atun', 'proteina', 'yogur', 'barrita', 'tortilla', 'pan', 'arroz', 'frijol', 'papa', 'pasta', 'pastasem', 'avena', 'galletas', 'yoplait', 'platano', 'manzana', 'mandarina', 'leche', 'brocoli', 'zanahoria', 'lechuga', 'pepino', 'cacahuate', 'mayonesa', 'queso']
  },
  menu: {
    0: ['2 huevos + ½ taza de claras · 1 tortilla · 1 fruta',
        'Avena: ½ taza medidora (cruda) con 1 vaso de leche light + 1 scoop de proteína',
        '1 taza de yogur griego natural + ½ taza de fruta + 2 cucharadas de avena'],
    1: ['Pasta con carne de la semana: 1½ tazas (como un puño y medio) + ensalada grande',
        '1 palma grande de pollo · ¾ taza de arroz · ½ taza de frijoles · verduras libres',
        '1½ palmas de tilapia · 1 papa mediana · ensalada'],
    2: ['Ensalada de atún (1 lata, lechuga, pepino, 1 cucharada de mayonesa) + 5 galletas saladas',
        'Batido de proteína con agua o leche light + 1 fruta',
        '1 taza de yogur griego o queso cottage + fruta'],
    3: ['3 tacos de pollo o res en tortilla de maíz + verduras o nopales',
        'Omelette de 2 huevos + ½ taza de claras con verduras + 1 tortilla',
        '1 palma de salmón · ½ taza de arroz o 1 papa chica · verduras']
  },

  habitos: [['proteina', '🥩 Proteína en cada comida'], ['verdura', '🥦 Verdura en 2 comidas'], ['azucar', '🚫 Sin refrescos ni jugos'],
            ['pasos', '🚶 8,000+ pasos'], ['sueno', '😴 Dormí 7–9 h']],

  reglas: [
    '🔁 2–3 series por ejercicio',
    '🤏 Termina cuando te queden 1–2 reps',
    '⏱️ Descansa 60–90 seg',
    '📈 Anota peso × reps de tu última serie'
  ],
  precauciones: [
    'Exhala al empujar; no aguantes la respiración.',
    'Primero la técnica, luego el peso. Pide al instructor que te enseñe la máquina la primera vez.',
    'Si algo duele (dolor punzante, no el ardor del músculo), cambia ese ejercicio ese día.'
  ],

  dias: [
    { titulo: 'LUNES · Cuerpo completo A 🍑', color: '#fde7ef', items: [
      { id: 'bici', n: 'Calentamiento en bici o elíptica', d: '5 min suave' },
      { id: 'prensa', d: '3 series · 10–12' },
      { id: 'hip_thrust', d: '3 series · 10–12' },
      { id: 'jalon', d: '3 series · 10–12' },
      { id: 'press_pecho', d: '2–3 series · 10–12' },
      { id: 'curl_femoral', n: 'Curl femoral', d: '2–3 series · 10–12' },
      { id: 'abductores', d: '2 series · 12–15' },
      { id: 'plancha', d: '3 × 20–30 seg' }
    ]},
    { titulo: 'MARTES · Caminata 🚶‍♀️', color: '#fff6dc', items: [
      { id: 'caminar_rapido', d: '30–40 min a buen paso' },
      { id: 'pasos', d: 'meta del día' }
    ]},
    { titulo: 'MIÉRCOLES · Cuerpo completo B 💪', color: '#efe9fb', items: [
      { id: 'bici', n: 'Calentamiento en bici o elíptica', d: '5 min suave' },
      { id: 'rumano', d: '3 series · 10–12' },
      { id: 'remo', d: '3 series · 10–12' },
      { id: 'ext_cuadriceps', d: '2–3 series · 12–15' },
      { id: 'press_hombro', d: '2–3 series · 10–12' },
      { id: 'laterales', d: '2 series · 12–15' },
      { id: 'aductores', d: '2 series · 12–15' },
      { id: 'bicho_muerto', d: '3 × 8 por lado' }
    ]},
    { titulo: 'JUEVES · Caminata 🚶‍♀️', color: '#fff6dc', items: [
      { id: 'caminar_rapido', d: '30–40 min a buen paso' },
      { id: 'pasos', d: 'meta del día' }
    ]},
    { titulo: 'VIERNES · Cuerpo completo C 🔥', color: '#e5f6ec', items: [
      { id: 'bici', n: 'Calentamiento en bici o elíptica', d: '5 min suave' },
      { id: 'hack', n: 'Sentadilla hack o en máquina', d: '3 series · 10–12' },
      { id: 'hip_thrust', d: '3 series · 10–12' },
      { id: 'remo_mancuerna', d: '2–3 series · 10–12 por lado' },
      { id: 'pec_deck', d: '2 series · 12–15' },
      { id: 'curl', d: '2 series · 10–12' },
      { id: 'triceps', d: '2 series · 12–15' },
      { id: 'pantorrillas', d: '2 series · 12–15' }
    ]},
    { titulo: 'SÁBADO · Extra (opcional): glúteo + cardio ✨', color: '#fde7ef', nota: 'Solo si tienes ganas y energía. Si no, una caminata.', items: [
      { id: 'hip_thrust', k: 'hip_thrust_sab', d: '3 series · 12–15' },
      { id: 'abductores', k: 'abductores_sab', d: '2 series · 15–20' },
      { id: 'curl_femoral', k: 'curl_femoral_sab', n: 'Curl femoral', d: '2 series · 12–15' },
      { id: 'eliptica', d: '20 min ritmo cómodo' }
    ]},
    { titulo: 'DOMINGO · Descanso 😴', color: '#e5f6ec', nota: 'Prepara tus comidas de la semana 🍱', items: [
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]}
  ]
};
