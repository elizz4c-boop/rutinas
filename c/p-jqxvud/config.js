// PRIVACIDAD: este archivo es público. No lleva nombre.
// Nada de apellido, edad, peso, estatura, teléfono ni diagnósticos.
window.CLIENTE = {
  nombre: '',
  subtitulo: 'Volumen limpio · Heavy Duty. Marca cada serie, comida y hábito: todo llena tu círculo.',
  marca: { nombre: 'Mi Plan', color: '#2f80ed' },
  diasMeta: 6,
  agua: { min: 10, max: 12 },
  modoCasa: false,            // entrena en gym: sin el botón "Sin máquinas"
  unidad: 'lb',               // peso de los ejercicios
  unidadCuerpo: 'kg',         // peso corporal (báscula)
  reps: true,                 // anotar repeticiones junto al peso
  pesoCorporal: true,
  ritmoPeso: 'Volumen limpio: sube de 0.2 a 0.4 kg por semana. Si subes menos 2 semanas seguidas, agrega 150 kcal (medio plátano + 1 vaso de leche). Si subes más de 0.5, quita 150.',
  descansos: [120, 180],
  fuerzaTexto: 'Gánale al cuaderno: cuando llegues al <b>tope del rango</b> de repeticiones con técnica estricta, sube <b>2.5–5%</b> de peso la próxima vez. Si no llegas al mínimo del rango, baja un poco. Cada 6–8 semanas, una semana de descarga: mitad de peso y sin llegar al fallo.',
  motivos: [['trabajo', '💼 Trabajo'], ['cansancio', '😴 Mucho cansancio'], ['dolor', '🩹 Me duele algo'], ['otro', '🤷 Otro']],

  comidas: ['🌅 Desayuno', '🍲 Comida', '🥤 Merienda', '🏋️ Antes de entrenar', '🌙 Cena'],
  menu: {
    0: ['2 huevos + 1 taza de claras · 3 tortillas · 1 plátano · 1 vaso de leche',
        'Avena (¾ taza) con leche y plátano + 2 huevos + 1 taza de claras',
        'Omelette de 2 huevos y claras con queso · 2 tortillas · fruta · 1 vaso de leche'],
    1: ['200 g de pollo · 1½ tazas de arroz · 1 taza de frijoles · brócoli y zanahoria',
        '170 g de carne de res · 350 g de papa · ½ taza de frijoles · verduras',
        '220 g de tilapia · 1½ tazas de arroz · 1 taza de frijoles · verduras + 1 cda de aceite'],
    2: ['Batido: 1 scoop de proteína con leche + 1 plátano',
        'Yogur griego alto en proteína + manzana o 2 mandarinas',
        '1 lata de atún con 3 tortillas + fruta'],
    3: ['Quesadilla de 2 tortillas con 1 dedo de queso + 1 plátano',
        'Barrita de proteína + 1 plátano',
        '2 tortillas o pan con crema de cacahuate + 1 plátano'],
    4: ['170 g de salmón · 350 g de papa · verduras',
        '1½ tazas de espagueti con 170 g de carne molida 90/10 · verduras',
        '200 g de pollo en 4 tacos · ½ taza de frijoles · verduras']
  },

  habitos: [['creatina', '💊 Creatina 5 g'], ['multi', '💙 Multivitamínico'], ['omega', '🐟 Omega 3'],
            ['proteina', '🥩 Llegué a mi proteína'], ['sueno', '😴 Dormí 7–9 h'], ['pasos', '🚶 8,000+ pasos']],

  reglas: [
    '🎯 1 serie al fallo real (⭐ = 2 series)',
    '🐢 Sube en 2 s · baja en 3–4 s',
    '⏱️ Descansa 2–3 min entre series',
    '📈 Anota peso × reps y gánale al cuaderno'
  ],
  precauciones: [
    'Exhala al empujar; nunca aguantes la respiración en la serie al fallo.',
    'Al fallo, solo en máquinas o con alguien que te asista.',
    'Hombro: agarre neutro, sin press tras nuca ni fondos; en presses quédate a 1 repetición del fallo mientras haya molestia.',
    'Espinilla: sin saltos ni carrera; el cardio va en bici o elíptica.',
    'Si algo duele (dolor punzante, no ardor), cambia ese ejercicio ese día.'
  ],

  // Cuerpo en "X": hombros (laterales) y dorsales los dos días de torso, pierna completa y pantorrilla 2 veces, cintura sin oblicuos pesados.
  dias: [
    { titulo: 'LUNES · Torso A: pecho, dorsales y hombro 💪', color: '#e4f0fb', nota: '⭐ = 2 series de trabajo. → = sin descanso con el siguiente (preagotamiento).', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave' },
      { id: 'pec_deck', d: '1 aprox. + 1 al fallo · 8–12 →' },
      { id: 'press_pecho', n: 'Sin descanso: press de pecho en máquina', d: '1 al fallo · 6–10' },
      { id: 'press_inclinado', d: '⭐ 1–2 aprox. + 2 al fallo · 6–10' },
      { id: 'jalon', n: 'Jalón al pecho, agarre abierto o neutro', d: '⭐ 1 aprox. + 2 al fallo · 6–10', tip: 'Lleva los codos hacia las costillas: ensancha la espalda.' },
      { id: 'remo', n: 'Remo en máquina con apoyo en el pecho', d: '1 al fallo · 6–10' },
      { id: 'laterales', d: '⭐ 2 al fallo · 10–15' },
      { id: 'curl', d: '1 al fallo · 8–12' },
      { id: 'triceps', n: 'Tríceps en polea con cuerda', d: '1 al fallo · 8–12' }
    ]},
    { titulo: 'MARTES · Pierna A: cuádriceps 🦵', color: '#e5f6ec', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave' },
      { id: 'ext_cuadriceps', d: '1 aprox. + 1 al fallo · 10–15 →' },
      { id: 'prensa', n: 'Sin descanso: prensa de piernas', d: '1 al fallo · 8–12', tip: 'Rango completo y cómodo; no despegues la cadera.' },
      { id: 'hack', d: '⭐ 1–2 aprox. + 2 al fallo · 8–12' },
      { id: 'femoral_sentado', d: '1 al fallo · 8–12' },
      { id: 'rumano', d: '1 serie a 1 rep del fallo · 8–10' },
      { id: 'pantorrilla_sentado', d: '⭐ 2 al fallo · 10–15' },
      { id: 'crunch_polea', d: '1–2 al fallo · 10–15' }
    ]},
    { titulo: 'MIÉRCOLES · Descanso activo 🌿', color: '#fff6dc', nota: 'Hoy creces. Come todo tu menú.', items: [
      { id: 'bici', n: 'Bici suave (corazón)', d: '20 min, puedes platicar' },
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]},
    { titulo: 'JUEVES · Torso B: espalda ancha y hombros 🦅', color: '#efe9fb', nota: '⭐ = 2 series de trabajo. → = sin descanso con el siguiente.', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave' },
      { id: 'pullover', d: '1 aprox. + 1 al fallo · 8–12 →' },
      { id: 'jalon', n: 'Sin descanso: jalón con agarre cerrado', d: '1 al fallo · 6–10' },
      { id: 'remo_mancuerna', d: '⭐ 1 aprox. + 2 al fallo · 6–10 por lado' },
      { id: 'press_pecho', n: 'Press de pecho en máquina (plano o declinado)', d: '⭐ 1 aprox. + 2 al fallo · 6–10' },
      { id: 'press_hombro', n: 'Press de hombro en máquina, agarre neutro', d: '1 serie a 1 rep del fallo · 8–10' },
      { id: 'laterales', d: '⭐ 2 al fallo · 10–15' },
      { id: 'face_pull', d: '1–2 al fallo · 12–15' },
      { id: 'curl_martillo', d: '1 al fallo · 8–12' },
      { id: 'triceps', n: 'Tríceps en polea con barra en V', d: '1 al fallo · 8–12' }
    ]},
    { titulo: 'VIERNES · Pierna B: femoral y glúteo 🍑', color: '#ffeedd', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave' },
      { id: 'curl_femoral', n: 'Curl femoral acostado', d: '⭐ 1 aprox. + 2 al fallo · 8–12' },
      { id: 'hip_thrust', d: '⭐ 1 aprox. + 2 al fallo · 8–12' },
      { id: 'prensa', n: 'Prensa con pies altos', d: '1 al fallo · 10–12' },
      { id: 'aductores', d: '1 al fallo · 12–15' },
      { id: 'pantorrillas', n: 'Pantorrilla de pie en máquina', d: '⭐ 2 al fallo · 10–15' },
      { id: 'plancha', d: '2 × 30–45 seg' }
    ]},
    { titulo: 'SÁBADO · Descanso activo 🌿', color: '#e5f6ec', nota: 'Hoy creces. Come todo tu menú.', items: [
      { id: 'bici', n: 'Bici suave (corazón)', d: '20 min, puedes platicar' },
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]},
    { titulo: 'DOMINGO · Descanso 😴', color: '#e5f6ec', nota: 'Prepara tus comidas de la semana y manda tu resumen 📲', items: [
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]}
  ]
};
