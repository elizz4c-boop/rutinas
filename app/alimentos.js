// Alimentos para "Armar mi comida". Valores por 100 g (o 100 ml), aproximados (USDA).
// g: grupo · k,p,c,f: kcal, proteína, carbohidratos, grasa · u: [nombre de la unidad, plural, gramos por unidad]
// taza: gramos que caben en una taza medidora de 240 ml · max: tope por comida (en gramos)
// fijo: porción fija (verduras, leche, fruta, grasas) · coc: se pesa cocido
window.ALIM = {
  // 🥩 Proteína
  huevo:     { n: 'Huevo', e: '🥚', g: 'prot', k: 143, p: 12.6, c: 0.7, f: 9.5, u: ['huevo', 'huevos', 50], max: 200 },
  claras:    { n: 'Claras de huevo', e: '🥚', g: 'prot', k: 52, p: 10.9, c: 0.7, f: 0.2, taza: 240, max: 300 },
  pollo:     { n: 'Pollo (pechuga)', e: '🍗', g: 'prot', k: 165, p: 31, c: 0, f: 3.6, coc: 1, max: 250 },
  res:       { n: 'Carne de res o molida', e: '🥩', g: 'prot', k: 217, p: 26, c: 0, f: 12, coc: 1, max: 220 },
  tilapia:   { n: 'Tilapia', e: '🐟', g: 'prot', k: 128, p: 26, c: 0, f: 2.7, coc: 1, max: 250 },
  salmon:    { n: 'Salmón', e: '🐟', g: 'prot', k: 206, p: 22, c: 0, f: 12.4, coc: 1, max: 200 },
  atun:      { n: 'Atún en lata (escurrido)', e: '🐟', g: 'prot', k: 116, p: 26, c: 0, f: 1, u: ['lata', 'latas', 115], paso: 0.5, max: 230 },
  proteina:  { n: 'Proteína en polvo', e: '🥤', g: 'prot', k: 400, p: 80, c: 10, f: 5, u: ['scoop', 'scoops', 30], paso: 0.5, max: 45 },
  yogur:     { n: 'Yogur griego alto en proteína', e: '🥛', g: 'prot', k: 85, p: 11, c: 6, f: 1, taza: 245, max: 300 },
  barrita:   { n: 'Barrita de proteína', e: '🍫', g: 'prot', k: 350, p: 33, c: 37, f: 13, u: ['barrita', 'barritas', 60], max: 60 },
  // 🍚 Carbohidratos
  tortilla:  { n: 'Tortilla de maíz', e: '🫓', g: 'carb', k: 218, p: 5.7, c: 45, f: 3, u: ['tortilla', 'tortillas', 30] },
  pan:       { n: 'Pan integral', e: '🍞', g: 'carb', k: 250, p: 13, c: 43, f: 3.5, u: ['rebanada', 'rebanadas', 35] },
  arroz:     { n: 'Arroz', e: '🍚', g: 'carb', k: 130, p: 2.7, c: 28, f: 0.3, taza: 160, coc: 1 },
  frijol:    { n: 'Frijoles', e: '🫘', g: 'carb', k: 143, p: 9, c: 26, f: 0.7, taza: 170, coc: 1 },
  papa:      { n: 'Papa', e: '🥔', g: 'carb', k: 87, p: 1.9, c: 20, f: 0.1, coc: 1, nota: 'una papa mediana ≈ 150 g' },
  pasta:     { n: 'Pasta (espagueti)', e: '🍝', g: 'carb', k: 158, p: 5.8, c: 31, f: 0.9, taza: 140, coc: 1 },
  pastasem:  { n: 'Pasta de la semana (con carne, papa y zanahoria)', e: '🍝', g: 'carb', k: 145, p: 7.5, c: 17, f: 5, taza: 190 },
  avena:     { n: 'Avena (cruda)', e: '🥣', g: 'carb', k: 380, p: 13, c: 67, f: 6.7, taza: 80 },
  galletas:  { n: 'Galletas saladas', e: '🍘', g: 'carb', k: 420, p: 9, c: 72, f: 9, u: ['galleta', 'galletas', 3] },
  yoplait:   { n: 'Yogur Yoplait normal', e: '🍓', g: 'carb', k: 88, p: 3, c: 15, f: 1.5, u: ['vasito', 'vasitos', 170] },
  // 🍎 Fruta (1 pieza)
  platano:   { n: 'Plátano', e: '🍌', g: 'fruta', k: 89, p: 1.1, c: 23, f: 0.3, u: ['plátano', 'plátanos', 120], fijo: 1 },
  manzana:   { n: 'Manzana', e: '🍎', g: 'fruta', k: 52, p: 0.3, c: 14, f: 0.2, u: ['manzana', 'manzanas', 180], fijo: 1 },
  mandarina: { n: 'Mandarina', e: '🍊', g: 'fruta', k: 53, p: 0.8, c: 13, f: 0.3, u: ['mandarina', 'mandarinas', 75], fijo: 2 },
  // 🥛 Leche
  leche:     { n: 'Leche', e: '🥛', g: 'lacteo', k: 50, p: 3.4, c: 5, f: 2, u: ['vaso (240 ml)', 'vasos (240 ml)', 240], fijo: 1 },
  // 🥦 Verduras (libres)
  brocoli:   { n: 'Brócoli', e: '🥦', g: 'verdura', k: 35, p: 2.4, c: 7, f: 0.4 },
  zanahoria: { n: 'Zanahoria', e: '🥕', g: 'verdura', k: 41, p: 0.9, c: 10, f: 0.2 },
  lechuga:   { n: 'Lechuga', e: '🥬', g: 'verdura', k: 15, p: 1.4, c: 2.9, f: 0.2 },
  pepino:    { n: 'Pepino', e: '🥒', g: 'verdura', k: 15, p: 0.7, c: 3.6, f: 0.1 },
  // 🥜 Grasas y extras (porción fija)
  cacahuate: { n: 'Crema de cacahuate', e: '🥜', g: 'grasa', k: 588, p: 25, c: 20, f: 50, u: ['cda', 'cdas', 16], fijo: 1 },
  almendras: { n: 'Almendras (puñito = unas 23)', e: '🌰', g: 'grasa', k: 579, p: 21, c: 22, f: 50, u: ['puñito', 'puñitos', 28], fijo: 1 },
  nueces:    { n: 'Nueces (puñito = unas 7 enteras)', e: '🌰', g: 'grasa', k: 654, p: 15, c: 14, f: 65, u: ['puñito', 'puñitos', 28], fijo: 1 },
  mayonesa:  { n: 'Mayonesa', e: '🫙', g: 'grasa', k: 680, p: 1, c: 0.6, f: 75, u: ['cda', 'cdas', 14], fijo: 1 },
  queso:     { n: 'Dedo de queso', e: '🧀', g: 'grasa', k: 286, p: 25, c: 3.6, f: 21, u: ['dedo de queso', 'dedos de queso', 28], fijo: 1 }
};
// Más variedad (valores por 100 g, USDA aproximado)
Object.assign(window.ALIM, {
  // 🥩 Proteína
  pavo:       { n: 'Pavo (pechuga o molida)', e: '🦃', g: 'prot', k: 150, p: 29, c: 0, f: 3, coc: 1, max: 250 },
  camaron:    { n: 'Camarón', e: '🍤', g: 'prot', k: 99, p: 24, c: 0.2, f: 0.3, coc: 1, max: 250 },
  cerdo:      { n: 'Lomo de cerdo', e: '🥩', g: 'prot', k: 143, p: 26, c: 0, f: 3.5, coc: 1, max: 220 },
  sardina:    { n: 'Sardina en lata', e: '🐟', g: 'prot', k: 208, p: 25, c: 0, f: 11, max: 150 },
  cottage:    { n: 'Queso cottage', e: '🧀', g: 'prot', k: 98, p: 11, c: 3.4, f: 4.3, taza: 225, max: 300 },
  panela:     { n: 'Queso panela', e: '🧀', g: 'prot', k: 260, p: 18, c: 3, f: 20, max: 90 },
  jamon:      { n: 'Jamón de pavo', e: '🥓', g: 'prot', k: 110, p: 17, c: 3, f: 3, u: ['rebanada', 'rebanadas', 28], max: 140 },
  tofu:       { n: 'Tofu firme', e: '⬜', g: 'prot', k: 144, p: 17, c: 3, f: 9, max: 250 },
  // 🍚 Carbohidratos
  camote:     { n: 'Camote', e: '🍠', g: 'carb', k: 90, p: 2, c: 21, f: 0.2, coc: 1 },
  quinoa:     { n: 'Quinoa', e: '🍚', g: 'carb', k: 120, p: 4.4, c: 21, f: 1.9, taza: 185, coc: 1 },
  arroz_int:  { n: 'Arroz integral', e: '🍚', g: 'carb', k: 123, p: 2.7, c: 26, f: 1, taza: 195, coc: 1 },
  tortilla_h: { n: 'Tortilla de harina', e: '🫓', g: 'carb', k: 310, p: 8, c: 51, f: 8, u: ['tortilla', 'tortillas', 45] },
  bolillo:    { n: 'Bolillo o pan blanco', e: '🥖', g: 'carb', k: 270, p: 9, c: 50, f: 3, u: ['pieza', 'piezas', 60] },
  lentejas:   { n: 'Lentejas', e: '🫘', g: 'carb', k: 116, p: 9, c: 20, f: 0.4, taza: 200, coc: 1 },
  garbanzo:   { n: 'Garbanzos', e: '🫘', g: 'carb', k: 164, p: 8.9, c: 27, f: 2.6, taza: 165, coc: 1 },
  elote:      { n: 'Elote (granos)', e: '🌽', g: 'carb', k: 96, p: 3.4, c: 21, f: 1.5, taza: 145, coc: 1 },
  cereal:     { n: 'Cereal (tipo Cheerios)', e: '🥣', g: 'carb', k: 370, p: 12, c: 73, f: 6, taza: 30 },
  granola:    { n: 'Granola', e: '🥣', g: 'carb', k: 470, p: 10, c: 64, f: 20, taza: 110 },
  // 🍎 Fruta
  fresas:     { n: 'Fresas', e: '🍓', g: 'fruta', k: 32, p: 0.7, c: 7.7, f: 0.3, taza: 150, fijoG: 150 },
  uvas:       { n: 'Uvas', e: '🍇', g: 'fruta', k: 69, p: 0.7, c: 18, f: 0.2, taza: 150, fijoG: 150 },
  pina:       { n: 'Piña', e: '🍍', g: 'fruta', k: 50, p: 0.5, c: 13, f: 0.1, taza: 165, fijoG: 165 },
  mango:      { n: 'Mango', e: '🥭', g: 'fruta', k: 60, p: 0.8, c: 15, f: 0.4, taza: 165, fijoG: 165 },
  papaya:     { n: 'Papaya', e: '🍈', g: 'fruta', k: 43, p: 0.5, c: 11, f: 0.3, taza: 145, fijoG: 145 },
  naranja:    { n: 'Naranja', e: '🍊', g: 'fruta', k: 47, p: 0.9, c: 12, f: 0.1, u: ['naranja', 'naranjas', 140], fijo: 1 },
  sandia:     { n: 'Sandía', e: '🍉', g: 'fruta', k: 30, p: 0.6, c: 7.6, f: 0.2, taza: 150, fijoG: 300 },
  melon:      { n: 'Melón', e: '🍈', g: 'fruta', k: 34, p: 0.8, c: 8, f: 0.2, taza: 160, fijoG: 240 },
  pera:       { n: 'Pera', e: '🍐', g: 'fruta', k: 57, p: 0.4, c: 15, f: 0.1, u: ['pera', 'peras', 180], fijo: 1 },
  kiwi:       { n: 'Kiwi', e: '🥝', g: 'fruta', k: 61, p: 1.1, c: 15, f: 0.5, u: ['kiwi', 'kiwis', 70], fijo: 2 },
  moras:      { n: 'Moras o arándanos', e: '🫐', g: 'fruta', k: 57, p: 0.7, c: 14, f: 0.3, taza: 145, fijoG: 100 },
  durazno:    { n: 'Durazno', e: '🍑', g: 'fruta', k: 39, p: 0.9, c: 10, f: 0.3, u: ['durazno', 'duraznos', 150], fijo: 1 },
  // 🥛 Leche y bebidas
  leche_alm:  { n: 'Leche de almendra sin azúcar', e: '🥛', g: 'lacteo', k: 15, p: 0.6, c: 0.3, f: 1.2, u: ['vaso (240 ml)', 'vasos (240 ml)', 240], fijo: 1 },
  leche_desl: { n: 'Leche deslactosada light', e: '🥛', g: 'lacteo', k: 37, p: 3.3, c: 5, f: 0.5, u: ['vaso (240 ml)', 'vasos (240 ml)', 240], fijo: 1 },
  // 🥦 Verduras
  espinaca:   { n: 'Espinaca', e: '🥬', g: 'verdura', k: 23, p: 2.9, c: 3.6, f: 0.4 },
  jitomate:   { n: 'Jitomate', e: '🍅', g: 'verdura', k: 18, p: 0.9, c: 3.9, f: 0.2 },
  cebolla:    { n: 'Cebolla', e: '🧅', g: 'verdura', k: 40, p: 1.1, c: 9, f: 0.1 },
  pimiento:   { n: 'Pimiento', e: '🫑', g: 'verdura', k: 26, p: 1, c: 6, f: 0.3 },
  calabacita: { n: 'Calabacita', e: '🥒', g: 'verdura', k: 17, p: 1.2, c: 3.1, f: 0.3 },
  nopal:      { n: 'Nopales', e: '🌵', g: 'verdura', k: 16, p: 1.3, c: 3.3, f: 0.1 },
  champinon:  { n: 'Champiñones', e: '🍄', g: 'verdura', k: 22, p: 3.1, c: 3.3, f: 0.3 },
  coliflor:   { n: 'Coliflor', e: '🥦', g: 'verdura', k: 25, p: 1.9, c: 5, f: 0.3 },
  ejotes:     { n: 'Ejotes', e: '🫛', g: 'verdura', k: 31, p: 1.8, c: 7, f: 0.2 },
  repollo:    { n: 'Repollo o col', e: '🥬', g: 'verdura', k: 25, p: 1.3, c: 6, f: 0.1 },
  // 🥑 Grasas
  aguacate:   { n: 'Aguacate', e: '🥑', g: 'grasa', k: 160, p: 2, c: 8.5, f: 15, u: ['medio aguacate', 'medios aguacates', 70], fijo: 1 },
  aceite:     { n: 'Aceite de oliva', e: '🫒', g: 'grasa', k: 884, p: 0, c: 0, f: 100, u: ['cdita', 'cditas', 5], fijo: 2 },
  chia:       { n: 'Chía', e: '⚫', g: 'grasa', k: 486, p: 17, c: 42, f: 31, u: ['cda', 'cdas', 12], fijo: 1 },
  cacahuates: { n: 'Cacahuates', e: '🥜', g: 'grasa', k: 567, p: 26, c: 16, f: 49, u: ['puñito', 'puñitos', 28], fijo: 1 },
  pistaches:  { n: 'Pistaches (sin cáscara)', e: '🌰', g: 'grasa', k: 560, p: 20, c: 28, f: 45, u: ['puñito', 'puñitos', 28], fijo: 1 },
  chocolate:  { n: 'Chocolate amargo 70%', e: '🍫', g: 'grasa', k: 600, p: 8, c: 46, f: 43, u: ['cuadrito', 'cuadritos', 10], fijo: 2 }
});
window.ALIM_GRUPOS = [['prot', '🥩 Proteína'], ['carb', '🍚 Carbohidrato'], ['fruta', '🍎 Fruta'], ['lacteo', '🥛 Leche'], ['verdura', '🥦 Verdura'], ['grasa', '🥜 Grasa y extras']];
