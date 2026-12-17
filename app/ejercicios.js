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
  pasos:           { n:'Caminar: 8,000+ pasos en el día', emo:'🚶' },

  // Calentamiento articular (estilo CBum)
  rotacion_liga:    { n:'Rotación externa del hombro con liga', emo:'🎗️', tip:'Codo pegado a la costilla; gira el antebrazo hacia afuera, lento. Prepara el hombro.' },
  laterales_cal:    { n:'Laterales ligeras en polea (para calentar)', img:'cable_lateral_raise', tip:'Muy ligero, solo para que entre sangre al hombro.' },
  calentar_pierna:  { n:'Movilidad: balanceos de pierna, 10 sentadillas y 10 puentes sin peso', emo:'🦵', tip:'Suave, sin rebotes ni saltos.' },

  // En casa sin máquinas (campo casa:'id' en el config). Sin saltos ni fondos en silla.
  flexiones:        { n:'Flexiones (lagartijas)', img:'incline_push-up', tip:'Cuerpo recto. Si cuesta, manos en una mesa. Exhala al subir.' },
  flexiones_pausa:  { n:'Flexiones con pausa abajo', img:'incline_push-up', tip:'Baja en 3 seg, pausa 1 seg abajo y sube.' },
  remo_mesa:        { n:'Remo invertido bajo una mesa firme', img:'seated_cable_rows', tip:'Acostado bajo una mesa muy resistente, jala el pecho al borde. Revisa antes que no se mueva.' },
  remo_mochila:     { n:'Remo con mochila a una mano', img:'one-arm_dumbbell_row', tip:'Mochila con libros o un garrafón; apoya la otra mano en una silla.' },
  pullover_mochila: { n:'Pullover con mochila en el piso', img:'pullover', tip:'Acostado, brazos casi rectos; baja la mochila atrás de la cabeza solo hasta donde el hombro esté cómodo.' },
  laterales_casa:   { n:'Elevaciones laterales con garrafones o botellas', img:'cable_lateral_raise', tip:'Lento, hasta la altura del hombro, sin balanceo.' },
  press_casa:       { n:'Press de hombro con garrafones, agarre neutro', img:'standing_dumbbell_press', tip:'Palmas viéndose. Si molesta el hombro, quédate a 2 reps del fallo.' },
  ytw_piso:         { n:'Y-T-W boca abajo', img:'superman', tip:'Boca abajo, haz una Y, una T y una W con los brazos apretando la espalda. Cuida el hombro.' },
  curl_mochila:     { n:'Curl con mochila o garrafón', img:'standing_curl', tip:'Codos quietos; baja en 3 seg.' },
  triceps_casa:     { n:'Extensión de tríceps acostado con garrafón', img:'triceps_pushdown', tip:'Codos apuntando al techo; baja el garrafón a la frente lento. Nada de fondos en silla.' },
  sentadilla_lenta: { n:'Sentadilla lenta (3 seg abajo)', img:'hack_squat', tip:'Sin saltos. Si ya es fácil, con la mochila al frente.' },
  bulgara:          { n:'Sentadilla búlgara (pie de atrás en una silla)', img:'hack_squat', tip:'Baja controlado, sin brincar; detente de la pared.' },
  rumano_una:       { n:'Peso muerto rumano a una pierna con garrafón', img:'romanian_deadlift', tip:'Detente de la pared; espalda recta, cadera atrás.' },
  pantorrilla_escalon: { n:'Pantorrilla en un escalón', img:'standing_dumbbell_calf_raise', tip:'Baja el talón lento, sin rebotes. Cuida la espinilla.' },
  crunch_lento:     { n:'Crunch lento en el piso', emo:'🧘', tip:'Enrolla el tronco despacio, 2 seg arriba; no jales el cuello.' },
  hip_thrust_sofa:  { n:'Hip thrust con la espalda en el sofá', img:'butt_lift_bridge', tip:'Mochila sobre la cadera; aprieta glúteos 1 seg arriba.' },
  aductor_lado:     { n:'Aductor acostado de lado', img:'side_leg_raises', tip:'Sube la pierna de abajo, lento.' },
  femoral_toalla:   { n:'Curl femoral con toalla en el piso', img:'platform_hamstring_slides', tip:'Cadera arriba; jala los talones hacia ti sobre la toalla.' }
};

// ---------- Variantes: cambiar la máquina en un solo ejercicio ----------
// eq = equipo. VARIANTES = grupos de ejercicios que trabajan lo mismo. Un ejercicio usa su grupo (o el que diga "vg" en la rutina).
(function () {
  const E = window.EJERCICIOS;
  const add = (id, n, eq, like, tip, pesas) => { if (!E[id]) E[id] = { n, eq, img: like && E[like] ? E[like].img : undefined, tip, pesas: pesas !== false }; };
  add('aperturas_polea', 'Cruce de poleas (aperturas en polea)', 'polea', 'pec_deck', 'Codos un poco doblados; junta las manos al frente del pecho.');
  add('aperturas_mancuerna', 'Aperturas con mancuernas en banca', 'mancuerna', 'pec_deck', 'Baja abriendo hasta sentir el pecho estirado, sin pasar del hombro.');
  add('press_plano_mancuerna', 'Press plano con mancuernas', 'mancuerna', 'press_inclinado', 'Escápulas juntas; baja hasta los lados del pecho.');
  add('press_smith_plano', 'Press plano en Smith', 'barra', 'press_pecho', 'Baja la barra a la parte baja del pecho, controlado.');
  add('press_inclinado_maquina', 'Press inclinado en máquina', 'maquina', 'press_pecho', 'Ajusta el asiento: las manijas a la altura del pecho alto.');
  add('press_inclinado_smith', 'Press inclinado en Smith', 'barra', 'press_inclinado', 'Banca a 30°; baja la barra a la parte alta del pecho.');
  add('jalon_polea_una', 'Jalón a una mano en polea', 'polea', 'jalon', 'Jala el codo hacia la cadera; estira bien arriba.');
  add('dominadas_asistidas', 'Dominadas asistidas (máquina o liga)', 'maquina', 'jalon', 'Baja hasta estirar los brazos; sube con el pecho hacia la barra.');
  add('remo_polea', 'Remo sentado en polea', 'polea', 'remo', 'Pecho alto; jala con los codos y estira al regresar.');
  add('laterales_mancuerna', 'Elevaciones laterales con mancuernas', 'mancuerna', 'laterales', 'Sube hasta la altura del hombro, lento, sin balancear.');
  add('laterales_maquina', 'Elevaciones laterales en máquina', 'maquina', 'laterales', 'Codos contra los cojines; sube hasta el hombro.');
  add('curl_polea', 'Curl de bíceps en polea', 'polea', 'curl', 'Codos quietos; baja hasta estirar el brazo.');
  add('curl_mancuerna', 'Curl con mancuernas (inclinado o de pie)', 'mancuerna', 'curl', 'Inclinado en banca estira más el bíceps.');
  add('martillo_polea', 'Curl martillo en polea con cuerda', 'polea', 'curl_martillo', 'Palmas viéndose; codos pegados.');
  add('triceps_polea_cabeza', 'Tríceps sobre la cabeza en polea con cuerda', 'polea', 'triceps', 'De espaldas a la polea; codos junto a las orejas, estira los brazos al frente y arriba.');
  add('triceps_mancuerna', 'Extensión de tríceps sobre la cabeza con mancuerna', 'mancuerna', 'triceps', 'Codos apuntando arriba; baja la mancuerna detrás de la cabeza.');
  add('sissy', 'Sentadilla sissy (detenido de algo)', 'casa', 'ext_cuadriceps', 'Rodillas al frente y cadera estirada; baja poco al inicio.', false);
  add('sentadilla_goblet', 'Sentadilla goblet con mancuerna', 'mancuerna', 'hack', 'Mancuerna pegada al pecho; baja profundo con la espalda recta.');
  add('rumano_barra', 'Peso muerto rumano con barra', 'barra', 'rumano', 'Barra pegada a las piernas; cadera atrás, rodillas apenas dobladas.');
  add('pantorrilla_prensa', 'Pantorrilla en la prensa', 'maquina', 'pantorrillas', 'Punta del pie en la orilla; baja el talón y estira 1 seg.');
  add('crunch_maquina', 'Crunch en máquina', 'maquina', 'crunch_polea', 'Enrolla el tronco; no jales con los brazos.');
  add('pullover_polea', 'Pullover en polea con cuerda (brazos rectos)', 'polea', 'pullover', 'Inclínate un poco; baja la cuerda a los muslos con brazos casi rectos.');
  add('pullover_mancuerna', 'Pullover con mancuerna en banca', 'mancuerna', 'pullover', 'Acostado de lado en la banca; baja la mancuerna atrás de la cabeza.');
  add('press_hombro_mancuerna', 'Press de hombro con mancuernas, sentado', 'mancuerna', 'press_hombro', 'Palmas al frente o neutras; no arquees la espalda.');
  add('face_pull_liga', 'Face pull con liga', 'casa', 'face_pull', 'Liga a la altura de la cara; jala con los codos altos.', false);
  add('hip_thrust_barra', 'Hip thrust con barra en banca', 'barra', 'hip_thrust', 'Barra con almohadilla; barbilla abajo y aprieta glúteos arriba.');
  add('sentadilla_sumo', 'Sentadilla sumo con mancuerna (aductores)', 'mancuerna', 'hack', 'Pies muy abiertos y puntas afuera; baja profundo, siente la parte interna del muslo.');
  add('copenhague', 'Plancha Copenhague (aductores)', 'casa', 'plancha', 'De lado, la pierna de arriba sobre una banca; sube la cadera. Empieza con la rodilla apoyada.', false);
  add('aductor_polea', 'Aductor en polea con tobillera', 'polea', 'aductores', 'De lado a la polea; cruza la pierna hacia adentro, lento.');
  add('patada_polea', 'Patada de glúteo en polea', 'polea', null, 'Tobillera en la polea baja; lleva la pierna atrás apretando el glúteo, sin arquear la espalda.');
  add('patada_cuadrupedia', 'Patada de glúteo en cuatro puntos', 'casa', null, 'En cuatro puntos; sube la pierna doblada hacia el techo y aprieta 1 seg.', false);
  add('pallof', 'Press Pallof en polea (abdomen y cintura)', 'polea', 'face_pull', 'De lado a la polea; empuja las manos al frente y no dejes que te gire.');
  add('plancha_lateral', 'Plancha lateral', 'casa', 'plancha', 'Codo bajo el hombro y cuerpo recto. Si cuesta, apoya las rodillas.', false);
  add('abduccion_liga', 'Abducción sentada con liga', 'casa', 'abductores', 'Liga arriba de las rodillas; abre las rodillas contra la liga, lento.', false);
  add('abductor_polea', 'Abductor en polea con tobillera', 'polea', 'abductores', 'De lado a la polea; lleva la pierna de afuera hacia el lado, sin inclinar el tronco.');
  add('calentar_gluteo', 'Movilidad: balanceos de pierna, 10 puentes y 10 aperturas con liga (sin sentadillas)', 'casa', null, 'Sin dolor: solo para preparar cadera, rodilla y glúteo.', false);
  E.patada_polea.emo = '🍑'; E.patada_cuadrupedia.emo = '🍑'; E.pallof.emo = '🧍'; E.calentar_gluteo.emo = '🦵';
  E.plancha_lateral.dd = '2 × 20–30 seg por lado'; E.abduccion_liga.dd = '2–3 series · 15–20'; E.patada_cuadrupedia.dd = '2 series · 15 por pierna';
  E.copenhague.dd = '1–2 series · 15–30 seg por lado'; E.sissy.dd = '1 al fallo · 8–15'; E.face_pull_liga.dd = '1–2 series · 15–20';
  const EQ = { pec_deck: 'maquina', press_pecho: 'maquina', press_inclinado: 'mancuerna', jalon: 'maquina', remo: 'maquina', remo_mancuerna: 'mancuerna',
    laterales: 'polea', curl: 'maquina', curl_martillo: 'mancuerna', triceps: 'polea', ext_cuadriceps: 'maquina', prensa: 'maquina', hack: 'maquina',
    curl_femoral: 'maquina', femoral_sentado: 'maquina', rumano: 'mancuerna', pantorrillas: 'maquina', pantorrilla_sentado: 'maquina', crunch_polea: 'polea',
    pullover: 'maquina', press_hombro: 'maquina', face_pull: 'polea', hip_thrust: 'maquina', aductores: 'maquina' };
  Object.keys(E).forEach(id => { if (!E[id].eq) E[id].eq = EQ[id] || (E[id].pesas ? 'maquina' : 'casa'); });
  // ---- Más máquinas (para que cada quien escoja la que hay en su gym) ----
  add('hack_discos', 'Sentadilla hack de discos (máquina con peso a los lados)', 'discos', 'hack', 'Hombros bajo las almohadillas; baja profundo y controlado; empuja con todo el pie.');
  add('pendulo', 'Sentadilla péndulo (máquina)', 'discos', 'hack', 'Baja hasta abajo despacio; la máquina guía el movimiento y cuida la espalda.');
  add('sentadilla_smith', 'Sentadilla en Smith', 'barra', 'hack', 'Pies un poco al frente de la barra; baja controlado hasta muslo paralelo.');
  add('v_squat', 'Sentadilla en V (V-squat / máquina de sentadilla)', 'discos', 'hack', 'Espalda pegada; baja profundo sin despegar los talones.');
  add('sentadilla_cinturon', 'Sentadilla con cinturón (belt squat)', 'maquina', 'hack', 'El peso cuelga de la cadera: la espalda descansa. Baja profundo.');
  add('prensa_45', 'Prensa inclinada 45° de discos', 'discos', 'prensa', 'Acostado abajo empujas la plataforma con los pies; no despegues la cadera.');
  add('prensa_horizontal', 'Prensa sentado (horizontal, de placas)', 'maquina', 'prensa', 'Espalda pegada al respaldo; empuja con todo el pie sin trabar las rodillas.');
  add('prensa_una', 'Prensa a una pierna', 'discos', 'prensa', 'Un pie al centro de la plataforma; mismo rango que con dos, con menos peso.');
  add('press_pecho_discos', 'Press de pecho en máquina de discos (tipo Hammer)', 'discos', 'press_pecho', 'Escápulas juntas; empuja sin despegar la espalda; baja hasta sentir el pecho estirado.');
  add('press_banca', 'Press de banca con barra', 'barra', 'press_pecho', 'Pies firmes, escápulas juntas; baja la barra al pecho medio y sube controlado.');
  add('press_inclinado_discos', 'Press inclinado en máquina de discos', 'discos', 'press_inclinado', 'Empuja hacia arriba y al frente; baja lento hasta el pecho alto.');
  add('press_inclinado_mancuerna', 'Press inclinado con mancuernas', 'mancuerna', 'press_inclinado', 'Banca a 30°; baja las mancuernas a los lados del pecho alto.');
  add('aperturas_maquina_baja', 'Cruce de poleas de abajo hacia arriba', 'polea', 'pec_deck', 'Poleas abajo; sube las manos al frente del pecho alto con codos suaves.');
  add('jalon_discos', 'Jalón en máquina de discos', 'discos', 'jalon', 'Pecho arriba; jala con los codos hacia la cadera.');
  add('jalon_cerrado', 'Jalón con agarre cerrado (triángulo)', 'polea', 'jalon', 'Jala el triángulo al pecho; estira completo arriba.');
  add('remo_pecho_apoyado', 'Remo en máquina con pecho apoyado', 'maquina', 'remo', 'Pecho pegado al cojín; jala con los codos y aprieta la espalda 1 seg.');
  add('remo_discos', 'Remo en máquina de discos (tipo Hammer)', 'discos', 'remo', 'Pecho apoyado; jala una o dos manijas hacia la cadera.');
  add('remo_t', 'Remo en barra T', 'discos', 'remo', 'Espalda recta e inclinada; jala la barra al abdomen.');
  add('deltoide_posterior_maquina', 'Pec deck inverso (hombro de atrás)', 'maquina', 'face_pull', 'Pecho al respaldo; abre los brazos hacia atrás sin subir los hombros.');
  add('press_hombro_maquina', 'Press de hombro en máquina', 'maquina', 'press_hombro', 'Manijas a la altura de los hombros; empuja arriba sin arquear la espalda.');
  add('laterales_polea_una', 'Lateral en polea a una mano', 'polea', 'laterales', 'Polea abajo; sube el brazo al lado hasta el hombro, lento.');
  add('curl_barra', 'Curl con barra (recta o Z)', 'barra', 'curl', 'Codos quietos a los lados; baja en 3 segundos.');
  add('curl_predicador_maquina', 'Curl en máquina predicador', 'maquina', 'curl', 'Brazos apoyados en el cojín; estira completo abajo.');
  add('fondos_maquina', 'Fondos en máquina (tríceps)', 'maquina', 'triceps', 'Codos pegados; empuja hacia abajo hasta estirar los brazos.');
  add('triceps_barra_polea', 'Tríceps en polea con barra', 'polea', 'triceps', 'Codos pegados al cuerpo; estira completo abajo.');
  add('femoral_pie', 'Curl femoral de pie a una pierna (máquina)', 'maquina', 'curl_femoral', 'Cadera pegada al cojín; sube el talón hacia el glúteo y baja lento.');
  add('hip_thrust_maquina', 'Hip thrust en máquina', 'maquina', 'hip_thrust', 'Espalda en el respaldo; sube la cadera y aprieta glúteos 1 seg.');
  add('patada_maquina', 'Patada de glúteo en máquina', 'maquina', 'patada_polea', 'Empuja hacia atrás con el talón sin arquear la espalda baja.');
  add('pantorrilla_smith', 'Pantorrilla de pie en Smith', 'barra', 'pantorrillas', 'Punta del pie en un disco o escalón; baja el talón y estira 1 seg.');
  add('pantorrilla_maquina_pie', 'Pantorrilla de pie en máquina', 'maquina', 'pantorrillas', 'Hombros bajo las almohadillas; sube alto y baja estirando 1 seg.');
  add('ext_una', 'Extensión de cuádriceps a una pierna', 'maquina', 'ext_cuadriceps', 'Mismo movimiento que con dos; sube y aprieta 1 seg arriba.');
  window.EQUIPO = { maquina: '🏗️ Máquina', polea: '🔗 Polea', mancuerna: '🏋️ Mancuerna', barra: '🏋️ Barra', casa: '🏠 Sin máquina', discos: '🏗️ Máquina de discos' };
  window.VARIANTES = {
    aperturas: ['pec_deck', 'aperturas_polea', 'aperturas_maquina_baja', 'aperturas_mancuerna', 'flexiones_pausa'],
    press_pecho: ['press_pecho', 'press_pecho_discos', 'press_plano_mancuerna', 'press_banca', 'press_smith_plano', 'flexiones'],
    press_inclinado: ['press_inclinado', 'press_inclinado_maquina', 'press_inclinado_discos', 'press_inclinado_mancuerna', 'press_inclinado_smith', 'flexiones'],
    jalon: ['jalon', 'jalon_discos', 'jalon_cerrado', 'jalon_polea_una', 'dominadas_asistidas', 'remo_mesa'],
    remo: ['remo', 'remo_pecho_apoyado', 'remo_discos', 'remo_t', 'remo_polea', 'remo_mancuerna', 'remo_mochila'],
    laterales: ['laterales', 'laterales_maquina', 'laterales_polea_una', 'laterales_mancuerna', 'laterales_casa'],
    curl: ['curl', 'curl_predicador_maquina', 'curl_barra', 'curl_polea', 'curl_mancuerna', 'curl_mochila'],
    martillo: ['curl_martillo', 'martillo_polea', 'curl_mochila'],
    triceps: ['triceps', 'triceps_barra_polea', 'triceps_polea_cabeza', 'fondos_maquina', 'triceps_mancuerna', 'triceps_casa'],
    triceps_cabeza: ['triceps_polea_cabeza', 'triceps', 'triceps_mancuerna', 'triceps_casa'],
    cuadriceps: ['ext_cuadriceps', 'ext_una', 'sissy', 'sentadilla_lenta'],
    prensa: ['prensa', 'prensa_45', 'prensa_horizontal', 'prensa_una', 'hack_discos', 'hack', 'v_squat', 'sentadilla_goblet', 'bulgara'],
    hack: ['hack', 'hack_discos', 'pendulo', 'v_squat', 'sentadilla_smith', 'sentadilla_cinturon', 'prensa_45', 'prensa', 'sentadilla_goblet', 'sentadilla_lenta'],
    femoral: ['curl_femoral', 'femoral_sentado', 'femoral_pie', 'femoral_toalla'],
    femoral_sentado: ['femoral_sentado', 'curl_femoral', 'femoral_pie', 'femoral_toalla'],
    rumano: ['rumano', 'rumano_barra', 'rumano_una'],
    pantorrilla: ['pantorrillas', 'pantorrilla_maquina_pie', 'pantorrilla_smith', 'pantorrilla_sentado', 'pantorrilla_prensa', 'pantorrilla_escalon'],
    pantorrilla_sentado: ['pantorrilla_sentado', 'pantorrillas', 'pantorrilla_prensa', 'pantorrilla_escalon'],
    crunch: ['crunch_polea', 'crunch_maquina', 'crunch_lento'],
    pullover: ['pullover', 'pullover_polea', 'pullover_mancuerna', 'pullover_mochila'],
    press_hombro: ['press_hombro', 'press_hombro_maquina', 'press_hombro_mancuerna', 'press_casa'],
    face_pull: ['face_pull', 'deltoide_posterior_maquina', 'face_pull_liga', 'ytw_piso'],
    hip_thrust: ['hip_thrust', 'hip_thrust_maquina', 'hip_thrust_barra', 'puente', 'hip_thrust_sofa'],
    abductores: ['abductores', 'abductor_polea', 'abduccion_liga', 'pierna_lado'],
    patada: ['patada_polea', 'patada_maquina', 'patada_cuadrupedia'],
    pallof: ['pallof', 'plancha_lateral', 'bicho_muerto'],
    aductores: ['sentadilla_sumo', 'copenhague', 'aductor_polea', 'aductores', 'aductor_lado']
  };
  window.VAR_DE = {};
  Object.entries(window.VARIANTES).forEach(([g, L]) => { if (!window.VAR_DE[L[0]]) window.VAR_DE[L[0]] = g; });
})();
