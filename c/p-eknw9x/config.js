// PRIVACIDAD: este archivo es público. No lleva nombre.
// Nada de apellido, edad, peso, estatura, teléfono ni diagnósticos.
window.CLIENTE = {
  nombre: '',
  subtitulo: 'Definición y fuerza, de bajo impacto. Marca cada serie y gánale a tu última vez.',
  marca: { nombre: 'Mi Plan', color: '#7b5cd6' },
  diasMeta: 5,
  soloRutina: true,           // por ahora solo rutina (sin comidas ni agua)
  modoCasa: true,             // botón "Sin máquinas" para un día en casa
  rotativa: true,             // si no puede un día, el entreno se recorre solo
  variantes: true,            // 🔁 cambiar máquina en cada ejercicio
  series: true,               // peso × reps por serie, kg o lb por ejercicio
  autoDescanso: true,         // al anotar reps se abre el descanso
  descarga: 6,                // semana de descarga cada 6 semanas
  explicar: true,             // "📖 Cómo se hace" en cada ejercicio
  unidad: 'lb',
  reps: true,
  progresion: true,
  descansos: [90, 120],
  motivos: [['trabajo', '💼 Trabajo'], ['cansancio', '😴 Mucho cansancio'], ['dolor', '🩹 Me duele algo'], ['otro', '🤷 Otro']],
  fuerzaTexto: 'Cuando llegues al <b>tope del rango</b> de repeticiones en todas tus series con buena técnica, sube <b>2.5–5 lb</b> la próxima vez. Si no llegas al mínimo, baja un poco. Primero técnica, luego peso. Cada 6 semanas, una semana de descarga: mitad de peso.',

  ayuda: [
    ['1. Cada día', 'Arriba toca el día. Aparece tu entreno con dibujo, series y repeticiones. Marca ✓ cada ejercicio al terminarlo.'],
    ['2. Anota tus series', 'En cada serie escribe el peso y las repeticiones. Al anotar las reps se abre solo el descanso. La próxima vez la app te dice cuánto peso usar.'],
    ['3. 📖 Cómo se hace', 'Toca "Cómo se hace" en cada ejercicio: pasos, ritmo (segundos) y el error más común.'],
    ['4. 🔁 Cambiar máquina', 'Si la máquina está ocupada o no existe en tu gym, toca "Cambiar máquina" y escoge polea, mancuerna o sin máquina. Se queda guardado y cada opción guarda sus propios pesos.'],
    ['5. ⚖️ kg o lb', 'Cada ejercicio tiene su botón para cambiar entre kg y lb, según cómo esté marcada la máquina.'],
    ['6. ⏸️ Si no puedes', 'Toca "Hoy no puedo entrenar" y di por qué. El entreno se recorre solo al siguiente día.'],
    ['7. 🏅 Cada domingo', 'En "Mi semana" di cómo te sentiste y toca WhatsApp para mandar tu resumen. Una vez al mes, "Copiar respaldo".']
  ],
  glosario: [
    ['Series y reps', '"3 series · 10–12" = 3 veces el ejercicio, de 10 a 12 repeticiones cada una.'],
    ['A 1–2 reps del fallo', 'Termina la serie cuando sientas que solo podrías hacer 1 o 2 más con buena técnica. No hace falta llegar al fallo total.'],
    ['Rango sin dolor', 'Muévete solo hasta donde no moleste ninguna articulación. Una molestia leve (2 de 10) que no aumenta está bien; dolor que aumenta, para.'],
    ['Zona 2', 'Cardio a un ritmo en el que puedes platicar pero no cantar. Suma gasto de energía sin cansarte de más.'],
    ['Descarga', 'Cada 6 semanas, una semana con la mitad del peso. Te recuperas y luego rindes más. La app te avisa.']
  ],
  guia: [
    ['1. Calentamiento general (5 min)', 'Bici o elíptica suave. Sin impacto.'],
    ['2. Movilidad (3 min)', 'Torso: rotación de hombro con liga. Pierna: balanceos, puentes y aperturas con liga. Sin sentadillas.'],
    ['3. Aproximación', 'En el primer ejercicio de cada músculo: 1 serie ligera de 10–12 con la mitad del peso. No se anota.'],
    ['4. Series de trabajo', 'Bajando en 2–3 seg y subiendo en 1–2 seg, controlado. Termina a 1–2 reps del fallo.'],
    ['5. Descansos', '90 seg a 2 min entre series. Usa los botones ⏱️.'],
    ['6. Al final', 'Estira 5 min: 2 × 30 seg por músculo trabajado.']
  ],
  reglas: [
    '🎯 Termina a 1–2 reps del fallo',
    '🐢 Baja en 2–3 seg, sin rebotes',
    '⏱️ Descansa 90 seg a 2 min',
    '📈 Anota peso × reps y gánale a la última vez',
    '🦵 Siempre en rango sin dolor',
    '🚶 8,000–10,000 pasos al día'
  ],
  precauciones: [
    'Esta rutina no tiene sentadilla libre ni peso muerto, a propósito.',
    'Usa siempre el rango que no duela. Si un ejercicio molesta, toca 🔁 y cámbialo.',
    'Si algún dolor sigue o aumenta, conviene que te revise un médico o fisioterapeuta.',
    'Si llegas muy cansada, haz menos series o descansa ese día. Dormir 7+ horas te ayuda a definir.'
  ],

  // Lunes a domingo. 5 días de pesas + 1 de cardio y abdomen + 1 de descanso.
  dias: [
    { titulo: 'LUNES · Torso A: espalda y hombro 🦋', color: '#ece6fb', nota: 'Espalda ancha y hombros redondos hacen ver la cintura más chica.', items: [
      { id: 'bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando' },
      { id: 'rotacion_liga', d: '2 × 15 por lado' },
      { id: 'jalon', d: '3 series · 10–12 · a 1–2 reps del fallo', casa: 'remo_mesa', dc: '3 series · 8–12' },
      { id: 'remo_polea', d: '3 series · 10–12', casa: 'remo_mochila', dc: '3 series · 12 por lado' },
      { id: 'pullover_polea', d: '2 series · 12–15', casa: 'pullover_mochila', dc: '2 series · 12–15' },
      { id: 'laterales', d: '3 series · 12–15', casa: 'laterales_casa', dc: '3 series · 15' },
      { id: 'face_pull', d: '2 series · 15', casa: 'ytw_piso', dc: '2 series · 8 de cada letra' },
      { id: 'pallof', d: '2 series · 10 por lado', casa: 'plancha_lateral', dc: '2 × 20–30 seg por lado' },
      { id: 'estirar', d: '5 min: 2 × 30 seg por músculo' }
    ]},
    { titulo: 'MARTES · Pierna A: glúteo y femoral 🍑', color: '#fbe6ef', nota: 'Sin sentadillas ni peso muerto. Todo en rango sin dolor.', items: [
      { id: 'bici', d: '5–8 min suave', casa: 'marchar', dc: '5 min marchando' },
      { id: 'calentar_gluteo', d: '3–4 min' },
      { id: 'hip_thrust', d: '3 series · 10–12 · pausa 1 seg arriba', casa: 'hip_thrust_sofa', dc: '3 series · 12–15', tip: 'La espalda alta (omóplatos) va en la banca. Si molesta, 🔁 cambia a puente.' },
      { id: 'femoral_sentado', d: '3 series · 10–12', casa: 'femoral_toalla', dc: '3 series · 10–12' },
      { id: 'abductores', d: '3 series · 15–20', casa: 'abduccion_liga', dc: '3 series · 15–20' },
      { id: 'patada_polea', d: '2 series · 12–15 por pierna', casa: 'patada_cuadrupedia', dc: '2 series · 15 por pierna' },
      { id: 'ext_cuadriceps', d: '2 series · 12–15 · peso ligero', casa: 'puente_una', dc: '2 series · 10 por pierna', tip: 'Peso ligero, sube y baja lento y solo en el rango que no duela.' },
      { id: 'pantorrilla_sentado', d: '2 series · 12–15', casa: 'pantorrilla_escalon', dc: '2 series · 15' },
      { id: 'estirar', d: '5 min: 2 × 30 seg por músculo' }
    ]},
    { titulo: 'MIÉRCOLES · Cardio y abdomen ❤️', color: '#e5f6ec', nota: 'Cardio de bajo impacto, sin saltos.', items: [
      { id: 'eliptica', n: 'Elíptica o bici (zona 2)', d: '30–40 min a ritmo de platicar' },
      { id: 'plancha', d: '3 × 30–45 seg' },
      { id: 'plancha_lateral', d: '2 × 20–30 seg por lado' },
      { id: 'bicho_muerto', d: '2 × 10 por lado' },
      { id: 'estirar', d: '5 min' }
    ]},
    { titulo: 'JUEVES · Torso B: pecho, espalda y brazos 💪', color: '#e4f0fb', items: [
      { id: 'bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando' },
      { id: 'rotacion_liga', d: '2 × 15 por lado' },
      { id: 'press_inclinado', d: '3 series · 8–12', casa: 'flexiones', dc: '3 series · 8–12 (manos en la mesa si cuesta)' },
      { id: 'jalon_polea_una', d: '2 series · 10–12 por lado', casa: 'remo_mesa', dc: '2 series · 8–12' },
      { id: 'remo', n: 'Remo en máquina con apoyo en el pecho', d: '3 series · 10–12', casa: 'remo_mochila', dc: '3 series · 12 por lado' },
      { id: 'aperturas_polea', d: '2 series · 12–15', casa: 'flexiones_pausa', dc: '2 series · 8–12' },
      { id: 'laterales_mancuerna', d: '2 series · 12–15', casa: 'laterales_casa', dc: '2 series · 15' },
      { id: 'curl_polea', d: '2 series · 10–12', casa: 'curl_mochila', dc: '2 series · 12' },
      { id: 'triceps_polea_cabeza', d: '2 series · 10–12', casa: 'triceps_casa', dc: '2 series · 12' },
      { id: 'estirar', d: '5 min: 2 × 30 seg por músculo' }
    ]},
    { titulo: 'VIERNES · Pierna B: glúteo, femoral y abdomen 🍑', color: '#fbe6ef', nota: 'Sin sentadillas ni peso muerto. Todo en rango sin dolor.', items: [
      { id: 'bici', d: '5–8 min suave', casa: 'marchar', dc: '5 min marchando' },
      { id: 'calentar_gluteo', d: '3–4 min' },
      { id: 'curl_femoral', n: 'Curl femoral acostado', d: '3 series · 10–12', casa: 'femoral_toalla', dc: '3 series · 10–12' },
      { id: 'hip_thrust', d: '2 series · 12–15 · pausa 1 seg arriba', casa: 'hip_thrust_sofa', dc: '2 series · 15', tip: 'Si molesta, 🔁 cambia a puente.' },
      { id: 'prensa', n: 'Prensa con pies altos', d: '2 series · 12–15 · rango corto sin dolor', casa: 'puente_una', dc: '2 series · 10 por pierna', tip: 'Pies arriba y abiertos en la plataforma. No bajes tanto que se despegue la cadera del asiento.' },
      { id: 'abductores', d: '2 series · 15–20', casa: 'abduccion_liga', dc: '2 series · 15–20' },
      { id: 'patada_polea', d: '2 series · 12–15 por pierna', casa: 'patada_cuadrupedia', dc: '2 series · 15 por pierna' },
      { id: 'crunch_polea', d: '2 series · 12–15', casa: 'crunch_lento', dc: '2 series · 12–15' },
      { id: 'estirar', d: '5 min: 2 × 30 seg por músculo' }
    ]},
    { titulo: 'SÁBADO · Hombro, brazos y cardio 🔥', color: '#fff1e3', nota: 'Día más corto. Si estás muy cansada, haz solo el cardio.', items: [
      { id: 'bici', d: '5 min suave', casa: 'marchar', dc: '5 min marchando' },
      { id: 'rotacion_liga', d: '2 × 15 por lado' },
      { id: 'laterales', d: '3 series · 12–20', casa: 'laterales_casa', dc: '3 series · 15–20' },
      { id: 'press_hombro_mancuerna', d: '2 series · 10–12', casa: 'press_casa', dc: '2 series · 12' },
      { id: 'face_pull', d: '2 series · 15', casa: 'ytw_piso', dc: '2 series · 8 de cada letra' },
      { id: 'curl_martillo', d: '2 series · 10–12', casa: 'curl_mochila', dc: '2 series · 12' },
      { id: 'triceps', n: 'Tríceps en polea con cuerda', d: '2 series · 10–12', casa: 'triceps_casa', dc: '2 series · 12' },
      { id: 'eliptica', n: 'Elíptica o bici (zona 2)', d: '20 min' },
      { id: 'estirar', d: '5 min' }
    ]},
    { titulo: 'DOMINGO · Descanso 😴', color: '#f1f3f6', nota: 'Descansar también es entrenar.', items: [
      { id: 'pasos', d: 'meta del día' },
      { id: 'estirar', d: '5–10 min' }
    ]}
  ]
};
