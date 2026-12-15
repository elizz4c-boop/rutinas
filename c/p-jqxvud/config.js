// PRIVACIDAD: este archivo es público. No lleva nombre.
// Nada de apellido, edad, peso, estatura, teléfono ni diagnósticos.
window.CLIENTE = {
  nombre: '',
  subtitulo: 'Volumen limpio · Heavy Duty X: entrena duro, descansa más, crece. Marca cada serie, comida y hábito.',
  marca: { nombre: 'Mi Plan', color: '#2f80ed' },
  diasMeta: 6,
  agua: { min: 10, max: 12 },
  aguaLitros: { min: 3, max: 4 },   // agua por litros (botellas), no por vasos
  modoCasa: true,             // botón "Sin máquinas" para entrenar en casa (campo casa en cada ejercicio)
  rotativa: true,             // si no entrenas un día, el entreno se recorre solo
  ciclo: { descanso: 1 },     // Heavy Duty: Torso A → Pierna A → Torso B → Pierna B, con 1 día de descanso mínimo entre entrenos
  heavyDuty: true,            // si te estancas, la app te pide más descanso (no más series)
  tabComida: true,            // la comida y los hábitos en su propia pestaña
  variantes: true,            // 🔁 cambiar máquina en cada ejercicio
  series: true,               // peso × reps por serie, un lado a la vez, kg o lb por ejercicio
  autoDescanso: true,         // al anotar reps se abre el descanso
  descarga: 7,                // semana de descarga cada 7 semanas
  explicar: true,             // "📖 Cómo se hace" en cada ejercicio y guía de calentamiento
  unidad: 'lb',               // peso de los ejercicios
  unidadCuerpo: 'kg',         // peso corporal (báscula)
  reps: true,                 // anotar repeticiones junto al peso
  progresion: true,           // decirle qué peso usar hoy según la vez pasada y su rango de reps
  pesoCorporal: true,
  ritmoPeso: 'Volumen limpio: sube de 0.2 a 0.4 kg por semana. Si subes menos 2 semanas seguidas, agrega 150 kcal (medio plátano + 1 vaso de leche). Si subes más de 0.5, quita 150.',
  descansos: [120, 180],
  fuerzaTexto: 'Gánale al cuaderno: cuando llegues al <b>tope del rango</b> de repeticiones con técnica estricta, sube <b>2.5–5%</b> de peso la próxima vez. Si no llegas al mínimo del rango, baja un poco. Cada 6–8 semanas, una semana de descarga: mitad de peso y sin llegar al fallo.',
  motivos: [['trabajo', '💼 Trabajo'], ['cansancio', '😴 Mucho cansancio'], ['dolor', '🩹 Me duele algo'], ['otro', '🤷 Otro']],

  comidas: ['🌅 Desayuno 4:15', '🥤 Merienda 9:30', '🍱 Comida 12:00', '🍌 Snack 2:30', '🍲 Comida fuerte 5:15', '🌙 Cena 9:00'],
  // Báscula: carnes, arroz, papa y pasta se pesan YA COCIDOS. Taza = taza medidora de 240 ml.
  // Cada opción de una misma comida da casi las mismas calorías: el día suma ~3,100–3,350 kcal con la combinación que elijas.
  medidas: '⚖️ <b>Cómo medir:</b> carnes, arroz, papa y pasta se pesan <b>ya cocidos</b>. Avena, en crudo. Taza = <b>taza medidora de 240 ml</b>. Vaso de leche = 240 ml. Cda = cucharada sopera. Rebanada de pan integral ≈ 35 g. Huevo grande ≈ 50 g.<br>🎯 <b>Meta de volumen: unas 3,200 kcal al día.</b> Escoge la opción que quieras de cada comida: todas suman casi lo mismo.',
  // 🚀 Fase 2 (más volumen, Pelland 2025): empieza sola cuando marcas "Ya hice mi descarga". Pasa de ~4–9 a ~8–12 series por músculo por semana.
  fase2: {
    nombre: 'Fase 2: +1 serie en los principales',
    d: {
      pec_deck: '1 aprox. + 2 al fallo · 8–12 → (2 rondas con el press)', press_pecho: '2 al fallo · 6–10',
      jalon: '⭐ 1 aprox. + 3 al fallo · 6–10', remo: '2 al fallo · 6–10', laterales: '⭐ 3 al fallo · 10–15',
      curl: '2 al fallo · 8–12', triceps: '2 al fallo · 8–12',
      ext_cuadriceps: '1 aprox. + 2 al fallo · 10–15 → (2 rondas con la prensa)', prensa: '2 al fallo · 8–12',
      hack: '⭐ 1–2 aprox. + 3 al fallo · 8–12', femoral_sentado: '2 al fallo · 8–12', rumano: '2 series a 1 rep del fallo · 8–10',
      pantorrilla_sentado: '⭐ 3 al fallo · 10–15',
      pullover: '1 aprox. + 2 al fallo · 8–12 → (2 rondas con el jalón cerrado)', jalon_cerrado: '2 al fallo · 6–10',
      press_pecho_b: '⭐ 1 aprox. + 3 al fallo · 6–10', press_hombro: '2 series a 1 rep del fallo · 8–10',
      curl_martillo: '2 al fallo · 8–12', triceps_v: '2 al fallo · 8–12',
      curl_femoral: '2 al fallo · 8–12', hip_thrust: '⭐ 1 aprox. + 3 al fallo · 8–12', prensa_alta: '2 al fallo · 10–12', aductores: '2 al fallo · 10–15'
    }
  },
  // 🧮 Armar mi comida: metas de kcal y proteína por comida (mismo orden que "comidas"). refri = lo que hay en casa (ids de app/alimentos.js).
  armar: {
    metas: [690, 430, 650, 410, 600, 430],
    prot: [35, 25, 35, 15, 30, 30],   // ~170 g al día = 2.1 g/kg (Morton 2018: más de 1.6–2.2 g/kg ya no suma músculo)
    sugerida: [['huevo', 'tortilla', 'platano', 'leche'], ['proteina', 'avena', 'platano', 'leche'], ['pollo', 'arroz', 'frijol', 'brocoli'],
               ['pan', 'cacahuate', 'platano'], ['tilapia', 'papa', 'arroz', 'brocoli'], ['salmon', 'arroz', 'lechuga', 'pepino']],
    refri: ['huevo', 'claras', 'pollo', 'res', 'tilapia', 'salmon', 'atun', 'proteina', 'yogur', 'barrita', 'tortilla', 'pan', 'arroz', 'frijol', 'papa', 'pasta', 'pastasem', 'avena', 'galletas', 'yoplait', 'platano', 'manzana', 'mandarina', 'leche', 'brocoli', 'zanahoria', 'lechuga', 'pepino', 'cacahuate', 'almendras', 'nueces', 'mayonesa', 'queso']
  },
  menu: {
    0: ['🍳 Huevos revueltos: 3 huevos + claras 100 g · 3 tortillas de maíz (90 g) · plátano 120 g · leche 240 ml  (~690 kcal · 45 g proteína)',
        '🥚 Huevos cocidos: 3 huevos cocidos · 2 rebanadas de pan integral (70 g) con crema de cacahuate 16 g (1 cda) · plátano 120 g · leche 240 ml  (~710 kcal · 41 g)',
        '🥣 Avena: avena 70 g cruda cocida en leche 240 ml + 1 scoop de proteína (30 g) + plátano 120 g · 1 huevo cocido  (~690 kcal · 49 g)',
        '🧀 Omelette: 2 huevos + claras 150 g + queso 30 g · 2 rebanadas de pan integral (70 g) · fruta 150 g · leche 240 ml  (~680 kcal · 54 g)'],
    1: ['🥤 Batido: proteína 30 g + leche 240 ml + plátano 120 g + avena 30 g (licuada)  (~460 kcal · 37 g)',
        '🥛 Yogur griego alto en proteína 170 g + plátano 120 g + avena 40 g + miel 10 g (1 cdita grande)  (~430 kcal · 25 g)',
        '🐟 Sándwich de atún: 1 lata escurrida (115 g) + mayonesa 15 g + lechuga y pepino 60 g · 2 rebanadas de pan integral (70 g)  (~420 kcal · 39 g)',
        '🥚 2 huevos cocidos · 2 rebanadas de pan integral (70 g) · 1 manzana (180 g)  (~420 kcal · 22 g)'],
    2: ['🍗 Pollo 150 g · arroz 200 g (1¼ taza) · frijoles 90 g (½ taza) · verduras 100 g  (~670 kcal · 62 g)',
        '🌮 Tacos: carne de res 120 g + 4 tortillas (120 g) · frijoles 90 g · cebolla y cilantro  (~670 kcal · 47 g)',
        '🐟 Tilapia 170 g · arroz 200 g · frijoles 90 g · verduras 100 g  (~640 kcal · 60 g)',
        '🍝 Pasta de la semana (carne molida, papa y zanahoria): 450 g  (~650 kcal · 34 g)'],
    3: ['🥜 2 rebanadas de pan integral (70 g) + crema de cacahuate 24 g (1½ cda) + plátano 120 g  (~420 kcal · 16 g)',
        '🧀 Quesadilla: 3 tortillas (90 g) + queso 45 g · 1 mandarina  (~380 kcal · 16 g)',
        '🍫 Barrita de proteína (60 g, 20 g de proteína) + plátano 120 g + leche 240 ml  (~440 kcal · 29 g)',
        '🥣 Avena rápida: avena 50 g + leche 240 ml + plátano 120 g  (~420 kcal · 16 g)',
        '🌰 Almendras o nueces 28 g (un puñito) + yogur griego alto en proteína 170 g + 1 manzana (180 g)  (~410 kcal · 25 g)'],
    4: ['🍗 Pollo 150 g · arroz 160 g (1 taza) · frijoles 90 g · verduras 100 g  (~620 kcal · 61 g)',
        '🥩 Carne de res 150 g · papa 250 g · verduras 100 g  (~580 kcal · 46 g)',
        '🍝 Pasta de la semana: 425 g  (~620 kcal · 32 g)',
        '🐟 Tilapia 150 g · papa 300 g · 2 tortillas (60 g) · verduras 100 g  (~620 kcal · 50 g)'],
    5: ['🐟 Salmón 120 g · papa 150 g · verduras 100 g  (~410 kcal · 31 g)',
        '🍳 Omelette: 2 huevos + claras 150 g + queso 30 g · 1 rebanada de pan integral (35 g) · verduras 100 g  (~430 kcal · 43 g)',
        '☕ Café con proteína: café descafeinado + leche 240 ml + 1 scoop de proteína (30 g) · 2 rebanadas de pan integral (70 g)  (~415 kcal · 41 g)',
        '🍗 Pollo 150 g · arroz 120 g (¾ taza) · verduras 100 g  (~440 kcal · 52 g)']
  },

  // Mi día: horario. Los bloques con id se marcan y cuentan en el círculo.
  agenda: [
    { dias: [0, 1, 2, 3, 4], nombre: 'Día de trabajo', nota: 'Si sales a las 4 o 5, recorre todo lo de la tarde. Lo importante: comer, entrenar, bañarte y dormir. Si un día estás muy cansado, corta el estudio a 10:00.', bloques: [
      { h: '4:00', t: '⏰ Despertar · multi y omega', id: 'despertar' },
      { h: '4:15', t: '🌅 Desayuno' },
      { h: '4:30–6:00', t: '🇺🇸 Manejo: inglés en voz alta', s: 'Repite frases, no solo escuches', id: 'ingles' },
      { h: '7:00', t: '💼 Trabajo' },
      { h: '9:30', t: '🥤 Descanso: merienda' },
      { h: '12:00', t: '🍱 Descanso: comida' },
      { h: '2:30', t: '🍌 Descanso: snack' },
      { h: '3:30–5:00', t: '🎧 Manejo de regreso: audio de negocios', id: 'audio_negocio' },
      { h: '5:00–5:30', t: '🍲 Comida fuerte (antes de entrenar)' },
      { h: '5:30–6:45', t: '🎬 Edición o 📖 lectura', s: 'Mientras bajas la comida', id: 'edicion' },
      { h: '6:30', t: '☕ Café antes del gym: 1 taza chica (unos 100 mg de cafeína)', s: 'Da energía en 30–60 min. No más de 1 taza: duermes a las 11 y la cafeína dura horas. Si notas que duermes peor, cámbialo a medio café o a descafeinado.' },
      { h: '6:55', t: '🚗 Al gym (4 min)' },
      { h: '7:00–8:30', t: '🏋️ Gym, si te toca (mira "Entreno")', s: 'Heavy Duty: un día entrenas y al siguiente descansas' },
      { h: '8:30', t: '☕ Café después de entrenar (descafeinado) + 💊 creatina 5 g', s: 'Descafeinado para no quitarte el sueño. Los días sin gym, la creatina va con la cena.' },
      { h: '8:35–9:00', t: '🚿 Baño' },
      { h: '9:00', t: '🌙 Cena (puedes cenar mientras estudias)' },
      { h: '9:00–11:00', t: '📚 Estudio de negocios', id: 'estudio' },
      { h: '11:00', t: '😴 A dormir · celular lejos', id: 'dormir' }
    ]},
    { dias: [5], nombre: 'Sábado', nota: 'Unos sábados hay detailing; otros, gym en la mañana y luego pendientes.', bloques: [
      { h: 'Mañana', t: '🏋️ Gym o 🚗 detailing', s: 'Si entrenas en la mañana, el café después puede ser normal. Creatina 5 g al terminar.' },
      { h: '', t: '🍽️ Tus 6 comidas, aunque estés trabajando' },
      { h: 'Tarde', t: '📋 Pendientes' },
      { h: '1 h', t: '🎬 Edición', id: 'edicion' },
      { h: '1–2 h', t: '📚 Estudio largo', id: 'estudio' },
      { h: '30 min', t: '🇺🇸 Inglés', id: 'ingles' }
    ]},
    { dias: [6], nombre: 'Domingo libre', nota: 'Descansa de verdad y prepara la semana.', bloques: [
      { h: '1 h', t: '🍱 Preparar comidas de la semana', id: 'meal_prep' },
      { h: '1 h', t: '🎬 Edición', id: 'edicion' },
      { h: '15 min', t: '🗓️ Planear la semana', id: 'planear' },
      { h: 'Noche', t: '😴 Dormir temprano (la alarma es a las 4)', id: 'dormir' }
    ]}
  ],

  habitos: [['creatina', '💊 Creatina 5 g (después de entrenar o con la cena)'], ['multi', '💙 Multivitamínico'], ['omega', '🐟 Omega 3'],
            ['proteina', '🥩 Llegué a mi proteína'], ['sueno', '😴 Dormí 7–9 h'], ['pasos', '🚶 8,000+ pasos']],

  reglas: [
    '🎯 1 serie al fallo real (⭐ = 2 series)',
    '🐢 Sube en 2 s · baja en 3–4 s',
    '⏱️ Descansa 2–3 min entre series',
    '📈 Anota peso × reps y gánale al cuaderno',
    '🔥 Termina con el finisher FST y luego estira',
    '🛌 El descanso es parte del entreno: mínimo 1 día entre entrenos (la app lo acomoda sola)',
    '📉 ¿No subiste 2 veces? Descansa 1 día más, no agregues series'
  ],
  glosario: [
    ['🛌 Ciclo Heavy Duty', 'Tus 4 entrenos van en orden (Torso A → Pierna A → Torso B → Pierna B) con mínimo 1 día de descanso entre uno y otro. Cada músculo descansa unos 4 días: ahí es cuando creces. Si un día no puedes, el entreno se recorre solo.'],
    ['⏱️ Botones de descanso', 'En cada ejercicio: tócalo al terminar tu serie y te avisa cuando sigas. 2–3 min en series fuertes, 40 seg en el finisher.'],
    ['Aprox. (aproximación)', 'Series de calentamiento antes de la serie fuerte. Ejemplo: si tu serie fuerte es con 100 lb, haz 50 lb × 8–10, luego 75 lb × 3–5, descansa 1 min y ve al fallo con 100. No cansan y no se anotan.'],
    ['Al fallo', 'Haces repeticiones con buena técnica hasta que ya no puedes completar otra. Esa es la serie que cuenta y la que anotas.'],
    ['⭐', 'Ese ejercicio lleva 2 series de trabajo en vez de 1.'],
    ['→ (sin descanso)', 'Preagotamiento: terminas un ejercicio y pasas al siguiente sin descansar. El primero cansa el músculo y el segundo lo termina.'],
    ['6–10, 8–12…', 'Rango de repeticiones. Si llegas al número de arriba, sube un poco de peso la próxima vez. Si no llegas al de abajo, baja un poco.'],
    ['Ritmo', 'Sube en 2 seg y baja en 3–4 seg, sin rebotes.'],
    ['Parciales estiradas', 'Cuando llegas al fallo, haz 3–5 repeticiones a medias en la parte donde el músculo está más estirado (ej. abajo en el curl). Solo en la última serie y en máquinas.'],
    ['🔥 Finisher FST', 'Del método del coach de CBum, ajustado a Heavy Duty: al final, 3 series de 10–15 con solo 40 seg de descanso y el mismo peso. Suma volumen y bombeo al músculo que más te importa. Quédate a 1–2 reps del fallo.'],
    ['Calentamiento articular', 'Liga para el hombro y movilidad de pierna antes de empezar. Preparan las articulaciones; no son series de trabajo.'],
    ['A 1 rep del fallo', 'Paras cuando sientes que solo te queda 1 repetición más. Se usa en ejercicios que cuidan la espalda o el hombro.'],
    ['↔️ Un lado a la vez', 'Para ejercicios con un brazo o una pierna: anotas izquierda y derecha por separado. Tiene su propio historial.'],
    ['⚖️ kg · lb', 'Cambia la unidad de ese ejercicio. Las comparaciones se convierten solas.'],
    ['🏠 Sin máquinas', 'Arriba de la página: cambia la rutina a ejercicios para casa con tu peso, una mochila con libros o garrafones.'],
    ['⏱️ Descanso automático', 'Al anotar las reps de una serie se abre el cronómetro de descanso.'],
    ['🪫 Semana de descarga', 'Cada 7 semanas, una semana con la mitad del peso y sin fallo para recuperarte. La app te avisa.'],
    ['🚀 Fase 2', 'Después de tu primera descarga, los ejercicios principales suben 1 serie (de 1 a 2, o de 2 a 3). Más series = más músculo (Pelland 2025). El entreno dura unos 15–20 min más.']
  ],
  precauciones: [
    'Exhala al empujar; nunca aguantes la respiración en la serie al fallo.',
    'Al fallo, solo en máquinas o con alguien que te asista.',
    'Hombro: agarre neutro, sin press tras nuca ni fondos; en presses quédate a 1 repetición del fallo mientras haya molestia.',
    'Espinilla: sin saltos ni carrera; el cardio va en bici o elíptica (en casa, caminando).',
    'Si algo duele (dolor punzante, no ardor), cambia ese ejercicio ese día.'
  ],

  // Cuerpo en "X": hombros (laterales) y dorsales los dos días de torso, pierna completa y pantorrilla 2 veces, cintura sin oblicuos pesados.
  dias: [
    { titulo: 'LUNES · Torso A: pecho, dorsales y hombro 💪', color: '#e4f0fb', nota: '⭐ = 2 series de trabajo. → = sin descanso con el siguiente (preagotamiento).', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando en tu lugar' },
      { id: 'rotacion_liga', d: '2 × 15 por lado' },
      { id: 'laterales_cal', d: '1 × 15 muy ligero', casa: 'laterales_casa', dc: '1 × 15 con botellas ligeras' },
      { id: 'pec_deck', d: '1 aprox. + 1 al fallo · 8–12 →', casa: 'flexiones_pausa', dc: '1 al fallo · 8–15 →' },
      { id: 'press_pecho', n: 'Sin descanso: press de pecho en máquina', d: '1 al fallo · 6–10', casa: 'flexiones', dc: 'Sin descanso: 1 al fallo' },
      { id: 'press_inclinado', d: '⭐ 1–2 aprox. + 2 al fallo · 6–10', casa: 'flexiones', dc: '⭐ 2 al fallo · 8–20' },
      { id: 'jalon', n: 'Jalón al pecho, agarre abierto o neutro', d: '⭐ 1 aprox. + 2 al fallo · 6–10', tip: 'Lleva los codos hacia las costillas: ensancha la espalda.', casa: 'remo_mesa', dc: '⭐ 2 al fallo · 8–15' },
      { id: 'remo', n: 'Remo en máquina con apoyo en el pecho', d: '1 al fallo · 6–10', casa: 'remo_mochila', dc: '1 al fallo · 10–15 por lado' },
      { id: 'laterales', d: '⭐ 2 al fallo · 10–15', casa: 'laterales_casa', dc: '⭐ 2 al fallo · 12–20' },
      { id: 'curl', d: '1 al fallo · 8–12', casa: 'curl_mochila', dc: '1 al fallo · 10–15' },
      { id: 'triceps', n: 'Tríceps en polea con cuerda', d: '1 al fallo · 8–12', casa: 'triceps_casa', dc: '1 al fallo · 10–15' },
      { id: 'laterales', k: 'laterales_fst', n: '🔥 Finisher FST: laterales en polea', d: '3 series × 10–15 · 40 seg de descanso · a 1–2 reps del fallo', descanso: 40, casa: 'laterales_casa', dc: '3 series × 15–20 con botellas · 40 seg', tip: 'Mismo peso las 3 series. Toma agua y aprieta el músculo 5 seg en cada descanso.' },
      { id: 'estirar', d: '5–10 min: 2 × 30 seg por músculo trabajado' }
    ]},
    { titulo: 'MARTES · Pierna A: cuádriceps 🦵', color: '#e5f6ec', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando en tu lugar' },
      { id: 'calentar_pierna', d: '3 min' },
      { id: 'ext_cuadriceps', d: '1 aprox. + 1 al fallo · 10–15 →', casa: 'sentadilla_lenta', dc: '1 al fallo · 12–20 →' },
      { id: 'prensa', n: 'Sin descanso: prensa de piernas', d: '1 al fallo · 8–12', tip: 'Rango completo y cómodo; no despegues la cadera.', casa: 'bulgara', dc: 'Sin descanso: 1 al fallo por pierna' },
      { id: 'hack', d: '⭐ 1–2 aprox. + 2 al fallo · 8–12', casa: 'sentadilla_lenta', dc: '⭐ 2 al fallo con mochila · 10–20' },
      { id: 'femoral_sentado', d: '1 al fallo · 8–12', casa: 'femoral_toalla', dc: '1 al fallo · 10–15' },
      { id: 'rumano', d: '1 serie a 1 rep del fallo · 8–10', casa: 'rumano_una', dc: '1 serie a 1 rep del fallo · 8–12 por pierna' },
      { id: 'pantorrilla_sentado', d: '⭐ 2 al fallo · 10–15', casa: 'pantorrilla_escalon', dc: '⭐ 2 al fallo · 12–20' },
      { id: 'crunch_polea', d: '1–2 al fallo · 10–15', casa: 'crunch_lento', dc: '1–2 al fallo · 12–20' },
      { id: 'estirar', d: '5–10 min: 2 × 30 seg por músculo trabajado' }
    ]},
    { titulo: 'MIÉRCOLES · Descanso activo 🌿', color: '#fff6dc', nota: 'Hoy creces. Come todo tu menú.', items: [
      { id: 'bici', n: 'Bici suave (corazón)', d: '20 min, puedes platicar', casa: 'caminar_rapido', dc: '20 min caminando a paso cómodo' },
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]},
    { titulo: 'JUEVES · Torso B: espalda ancha y hombros 🦅', color: '#efe9fb', nota: '⭐ = 2 series de trabajo. → = sin descanso con el siguiente.', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando en tu lugar' },
      { id: 'rotacion_liga', d: '2 × 15 por lado' },
      { id: 'laterales_cal', d: '1 × 15 muy ligero', casa: 'laterales_casa', dc: '1 × 15 con botellas ligeras' },
      { id: 'pullover', d: '1 aprox. + 1 al fallo · 8–12 →', casa: 'pullover_mochila', dc: '1 al fallo · 10–15 →' },
      { id: 'jalon', k: 'jalon_cerrado', n: 'Sin descanso: jalón con agarre cerrado', d: '1 al fallo · 6–10', casa: 'remo_mesa', dc: 'Sin descanso: 1 al fallo, agarre cerrado' },
      { id: 'remo_mancuerna', d: '⭐ 1 aprox. + 2 al fallo · 6–10 por lado', casa: 'remo_mochila', dc: '⭐ 2 al fallo · 10–15 por lado' },
      { id: 'press_pecho', k: 'press_pecho_b', n: 'Press de pecho en máquina (plano o declinado)', d: '⭐ 1 aprox. + 2 al fallo · 6–10', casa: 'flexiones', dc: '⭐ 2 al fallo · 8–20' },
      { id: 'press_hombro', n: 'Press de hombro en máquina, agarre neutro', d: '1 serie a 1 rep del fallo · 8–10', casa: 'press_casa', dc: '1 serie a 1 rep del fallo · 10–15' },
      { id: 'laterales', d: '⭐ 2 al fallo · 10–15', casa: 'laterales_casa', dc: '⭐ 2 al fallo · 12–20' },
      { id: 'face_pull', d: '1–2 al fallo · 12–15', casa: 'ytw_piso', dc: '1–2 series · 8 de cada letra' },
      { id: 'curl_martillo', d: '1 al fallo · 8–12', casa: 'curl_mochila', dc: '1 al fallo · 10–15, agarre neutro' },
      { id: 'triceps_polea_cabeza', k: 'triceps_v', d: '1 al fallo · 8–12', tip: 'Sobre la cabeza crece más el tríceps que el jalón normal (Maeo 2023): estira la cabeza larga.', casa: 'triceps_casa', dc: '1 al fallo · 10–15' },
      { id: 'jalon', k: 'jalon_fst', vg: 'pullover', eq: 'polea', n: '🔥 Finisher FST: jalón con brazos rectos en polea (dorsal ancho)', d: '3 series × 10–15 · 40 seg de descanso · a 1–2 reps del fallo', descanso: 40, casa: 'pullover_mochila', dc: '3 series × 12–15 con mochila · 40 seg', tip: 'Mismo peso las 3 series. Toma agua y aprieta el músculo 5 seg en cada descanso.' },
      { id: 'estirar', d: '5–10 min: 2 × 30 seg por músculo trabajado' }
    ]},
    { titulo: 'VIERNES · Pierna B: femoral y glúteo 🍑', color: '#ffeedd', items: [
      { id: 'bici', n: 'Calentamiento en bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando en tu lugar' },
      { id: 'calentar_pierna', d: '3 min' },
      { id: 'femoral_sentado', k: 'femoral_sentado_b', d: '⭐ 1 aprox. + 2 al fallo · 8–12', casa: 'femoral_toalla', dc: '⭐ 2 al fallo · 10–15', tip: 'Sentado crece más el femoral que acostado (Maeo 2021), por eso va primero y con 2 series.' },
      { id: 'curl_femoral', n: 'Curl femoral acostado', d: '1 al fallo · 8–12', casa: 'rumano_una', dc: '1 serie a 1 rep del fallo · 8–12 por pierna' },
      { id: 'hip_thrust', d: '⭐ 1 aprox. + 2 al fallo · 8–12', casa: 'hip_thrust_sofa', dc: '⭐ 2 al fallo · 10–20' },
      { id: 'prensa', k: 'prensa_alta', n: 'Prensa con pies altos', d: '1 al fallo · 10–12', casa: 'bulgara', dc: '1 al fallo · 10–15 por pierna' },
      { id: 'sentadilla_sumo', k: 'aductores', d: '1 al fallo · 10–15', casa: 'aductor_lado', dc: '1 al fallo · 15–20', tip: 'Tu gym no tiene máquina de aductores: esta trabaja la parte interna del muslo. Con 🔁 puedes cambiar a plancha Copenhague o polea.' },
      { id: 'pantorrillas', n: 'Pantorrilla de pie en máquina', d: '⭐ 2 al fallo · 10–15', casa: 'pantorrilla_escalon', dc: '⭐ 2 al fallo · 12–20' },
      { id: 'plancha', d: '2 × 30–45 seg' },
      { id: 'pantorrillas', k: 'pantorrilla_fst', n: '🔥 Finisher FST: pantorrilla de pie, con pausa abajo', d: '3 series × 10–15 · 40 seg de descanso · a 1–2 reps del fallo', descanso: 40, casa: 'pantorrilla_escalon', dc: '3 series × 15–20 en escalón · 40 seg', tip: 'Mismo peso las 3 series. Toma agua y aprieta el músculo 5 seg en cada descanso.' },
      { id: 'estirar', d: '5–10 min: 2 × 30 seg por músculo trabajado' }
    ]},
    { titulo: 'SÁBADO · Descanso activo 🌿', color: '#e5f6ec', nota: 'Hoy creces. Come todo tu menú.', items: [
      { id: 'bici', n: 'Bici suave (corazón)', d: '20 min, puedes platicar', casa: 'caminar_rapido', dc: '20 min caminando a paso cómodo' },
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]},
    { titulo: 'DOMINGO · Descanso 😴', color: '#e5f6ec', nota: 'Prepara tus comidas de la semana y manda tu resumen 📲', items: [
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]}
  ]
};
