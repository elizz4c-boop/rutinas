// Biblioteca de ejercicios compartida por todos los clientes.
// img = nombre del dibujo en dibujos.js
// pesas = muestra la casilla para anotar el peso usado
// sub = ejercicio que se usa en modo "Sin máquinas"

window.EJERCICIOS = {
  // Calentamiento y estiramiento
  bici:            { n:'Calentamiento en bici o caminadora', img:'bicycling_stationary', sub:'marchar' },
  marchar:         { n:'Calentamiento: caminar o marchar en tu lugar', emo:'🚶' },
  calentar_suave:  { n:'Calentamiento suave', emo:'🚶' },
  estirar:         { n:'Estiramiento final', img:'hamstring_stretch', tip:'Suave, sin rebotes. Puedes usar una toalla o liga.' },

  // Tren superior
  jalon:           { n:'Jalón al pecho en máquina', img:'wide-grip_lat_pulldown', pesas:true, tip:'Baja la barra al pecho, nunca detrás de la nuca.', sub:'superman' },
  superman:        { n:'Superman en el piso', img:'superman', tip:'Boca abajo, sube brazos y piernas poquito y sostén 2 seg.' },
  press_pecho:     { n:'Press de pecho en máquina', img:'leverage_chest_press', pesas:true, sub:'lagartijas' },
  lagartijas:      { n:'Lagartijas inclinadas', img:'incline_push-up', tip:'Manos en una mesa, banca o pared.' },
  remo:            { n:'Remo sentado', img:'seated_cable_rows', pesas:true, tip:'Espalda derecha, jala con los codos.', sub:'remo_botella' },
  remo_botella:    { n:'Remo a un brazo', img:'one-arm_dumbbell_row', tip:'Usa una botella de agua o una mochila ligera.' },
  press_hombro:    { n:'Press de hombro con mancuernas ligeras', img:'seated_dumbbell_press', pesas:true, sub:'press_botellas' },
  press_botellas:  { n:'Press de hombro con botellas', img:'standing_dumbbell_press', tip:'Botellas de agua de 1 litro.' },

  // Abdomen
  plancha:         { n:'Plancha', img:'plank', tip:'Si es difícil, apoya las rodillas en un tapete.' },
  bicho_muerto:    { n:'Bicho muerto (dead bug)', img:'dead_bug', tip:'Espalda baja pegada al piso.' },

  // Piernas (sin impacto)
  puente:          { n:'Puente de glúteo', img:'butt_lift_bridge', tip:'Aprieta glúteos arriba 1 segundo.' },
  abductores:      { n:'Abductores en máquina', img:'thigh_abductor', pesas:true, sub:'pierna_lado' },
  pierna_lado:     { n:'Pierna al lado, de pie', img:'side_leg_raises', tip:'Detente de una silla. Movimiento lento.' },
  prensa:          { n:'Prensa de piernas', img:'leg_press', pesas:true, tip:'Poco peso y rango corto: no dobles mucho las rodillas.', sub:'puente_una' },
  puente_una:      { n:'Puente a una pierna', img:'single_leg_glute_bridge', tip:'Si es difícil, hazlo con las dos piernas.' },
  curl_femoral:    { n:'Curl femoral', img:'lying_leg_curls', pesas:true, sub:'talones_toalla' },
  talones_toalla:  { n:'Deslizar talones con toalla', img:'platform_hamstring_slides', tip:'Acostado/a, talones sobre una toalla: jálalos hacia ti.' },
  pantorrillas:    { n:'Pantorrillas', img:'standing_calf_raises', pesas:true, sub:'talones_pared' },
  talones_pared:   { n:'Subir talones de pie', img:'standing_dumbbell_calf_raise', tip:'Sin peso, detente de la pared.' },

  // Cardio
  eliptica:        { n:'Bici o elíptica', img:'elliptical_trainer', tip:'Ritmo cómodo: puedes platicar.', sub:'caminar_rapido' },
  caminar_rapido:  { n:'Caminar rápido', img:'walking_treadmill', tip:'En un lugar seguro y acompañado/a.' },
  cardio_libre:    { n:'Nadar 🏊 · Bailar 💃 · Caminar rápido 🚶', emo:'🏊💃', tip:'Bailar: sin brincos ni giros bruscos.' },
  caminata:        { n:'Caminata tranquila', emo:'🚶' },

  // Hipertrofia / Heavy Duty (con máquinas)
  pec_deck:        { n:'Aperturas en máquina (pec deck)', img:'leverage_chest_press', pesas:true, tip:'Brazos semiflexionados; junta los codos al frente.' },
  press_inclinado: { n:'Press inclinado con mancuernas, agarre neutro', img:'incline_db_press', pesas:true, tip:'Palmas viéndose entre sí; cuida el hombro.' },
  laterales:       { n:'Elevaciones laterales en polea', img:'cable_lateral_raise', pesas:true, tip:'Sube hasta la altura del hombro, sin balanceo. Clave para la espalda en "X".' },
  curl:            { n:'Curl de bíceps en máquina o predicador', img:'standing_curl', pesas:true, tip:'Codos quietos; baja en 3 segundos.' },
  curl_martillo:   { n:'Curl martillo', img:'standing_curl', pesas:true, tip:'Agarre neutro, como si sostuvieras un martillo.' },
  triceps:         { n:'Extensión de tríceps en polea', img:'triceps_pushdown', pesas:true, tip:'Codos pegados al cuerpo; estira completo abajo.' },
  ext_cuadriceps:  { n:'Extensión de cuádriceps', img:'leg_extension', pesas:true, tip:'Aprieta 1 segundo arriba.' },
  hack:            { n:'Sentadilla hack o en Smith', img:'hack_squat', pesas:true, tip:'Baja controlado hasta donde la rodilla esté cómoda.' },
  femoral_sentado: { n:'Curl femoral sentado', img:'seated_leg_curl', pesas:true },
  rumano:          { n:'Peso muerto rumano con mancuernas', img:'romanian_deadlift', pesas:true, tip:'Espalda recta, cadera atrás. Quédate a 1 repetición del fallo.' },
  pantorrilla_sentado: { n:'Pantorrilla sentado', img:'seated_calf_raise', pesas:true, tip:'Sube y baja lento, sin rebotes.' },
  crunch_polea:    { n:'Crunch en polea', img:'cable_crunch', pesas:true, tip:'Enrolla el tronco; la cadera no se mueve.' },
  pullover:        { n:'Pullover en máquina o polea', img:'pullover', pesas:true, tip:'Brazos casi rectos; siente el dorsal.' },
  remo_mancuerna:  { n:'Remo con mancuerna a una mano', img:'one-arm_dumbbell_row', pesas:true, tip:'Jala con el codo hacia la cadera.' },
  face_pull:       { n:'Face pull en polea', img:'face_pull', pesas:true, tip:'Jala la cuerda a la cara con los codos altos. Protege el hombro.' },
  hip_thrust:      { n:'Hip thrust en máquina o Smith', img:'butt_lift_bridge', pesas:true, tip:'Aprieta glúteos 1 segundo arriba.' },
  aductores:       { n:'Aductores en máquina', img:'thigh_adductor', pesas:true },
  pasos:           { n:'Caminar: 8,000+ pasos en el día', emo:'🚶' }
};
