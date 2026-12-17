// App de rutina para clientes. Lee window.CLIENTE (config.js de cada cliente)
// y window.EJERCICIOS (ejercicios.js). Los datos se guardan solo en el teléfono.
(function () {
  const C = window.CLIENTE, EJ = window.EJERCICIOS;
  if (C.marca && C.marca.color) document.documentElement.style.setProperty('--brand', C.marca.color);
  document.title = 'Mi rutina' + (C.nombre ? ' · ' + C.nombre : '');

  const DN = ['L','M','M','J','V','S','D'];
  const DNL = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const AGUA = C.agua || { min: 6, max: 8 };
  const META = C.diasMeta || 5;
  const LIT = C.aguaLitros || null;            // {min, max} en litros: agua por litros en vez de vasos
  const AMIN = LIT ? LIT.min : AGUA.min;
  const waterOf = r => !r ? 0 : LIT ? (r.l != null ? r.l : (r.w || 0) * 0.25) : (r.w || 0);   // vasos viejos = ¼ L
  const HAB = C.habitos || [];                 // [[id, texto], ...] casillas diarias opcionales
  const UNI = C.unidad || 'kg';                // unidad del peso en los ejercicios
  const UNIC = C.unidadCuerpo || 'kg';         // unidad del peso corporal
  const BRAND = (C.marca && C.marca.color) || '#36b37e';
  const AG = C.agenda || [];                   // horario del día: [{dias:[0..6], nombre, bloques:[{h, t, id?}]}]
  const agendaFor = i => AG.find(a => a.dias.includes(i));
  const agChecks = i => { const a = agendaFor(i); return a ? a.bloques.filter(b => b.id) : []; };

  // ---------- almacenamiento ----------
  const KEY = 'rutina:' + location.pathname;
  let mem = {}, PLAN = null;
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { mem = {}; }
  // Si la carpeta cambió de nombre, copia una vez las marcas de la dirección anterior.
  if (!mem.start && C.migrarDe) {
    try {
      const old = Object.keys(localStorage).find(k => k !== KEY && k.startsWith('rutina:') && k.includes(C.migrarDe));
      if (old) { mem = JSON.parse(localStorage.getItem(old)) || {}; localStorage.setItem(KEY, JSON.stringify(mem)); }
    } catch (e) {}
  }
  mem.w = mem.w || {}; mem.ci = mem.ci || {};
  const save = () => { PLAN = null; try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };

  // ---------- fechas ----------
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const monday = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
  const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = new Date(), todayMon = monday(today), todayIdx = (today.getDay() + 6) % 7;
  if (!mem.start) { mem.start = iso(today); save(); }

  let wk = todayMon, sel = todayIdx, tab = 'hoy', mode = C.modoCasa === false ? 'gym' : (mem.mode || 'gym'), skipOpen = false, menuOpen = -1, pickOpen = false, armOpen = -1, vOpen = '', planOpen = false;
  const MENU = C.menu || {};
  const COMIDAS = C.comidas || ['🌅 Desayuno', '🍎 Colación', '🍲 Comida', '🥪 Snack antes del gym', '🌙 Cena'];
  const MOTIVOS = C.motivos || [['trabajo', '💼 Trabajo'], ['escuela', '📚 Escuela'], ['cansancio', '😴 Mucho cansancio'], ['dolor', '🩹 Me duele algo'], ['otro', '🤷 Otro']];
  const motivo = v => (MOTIVOS.find(m => m[0] === v) || [v, v])[1];
  const mealsCount = r => r && r.f ? Object.keys(r.f).filter(k => r.f[k] && +k < COMIDAS.length).length : 0;

  // ---------- datos ----------
  function rec(w, i) { const k = iso(w), di = iso(addDays(w, i)); if (di < mem.start) mem.start = di; mem.w[k] = mem.w[k] || {}; mem.w[k][i] = mem.w[k][i] || { c: {}, w: 0, k: '', p: {} }; return mem.w[k][i]; }
  function peek(w, i) { return (mem.w[iso(w)] || {})[i]; }
  function keyOf(it, j) { return it.k || it.id || ('x' + j); }   // k: separa el historial de una variante (ej. jalón cerrado)
  const NAME = {}; (C.dias || []).forEach(D => D.items.forEach((it, j) => { const k = keyOf(it, j); if (!NAME[k]) NAME[k] = it.n || (EJ[it.id] || {}).n; }));

  // ---------- series, un lado, kg/lb ----------
  const SER = !!C.series, LB = 2.20462;
  const conv = (v, from, to) => from === to ? v : (from === 'kg' ? v * LB : v / LB);
  const unitOf = key => (mem.un && mem.un[key]) || UNI;
  function nSeries(it, d) {
    if (it.series) return it.series;
    const m = (d || '').match(/(\d+)(?:\s*[–-]\s*(\d+))?\s+al fallo/) || (d || '').match(/(\d+)(?:\s*[–-]\s*(\d+))?\s+series?\b/);
    return m ? +(m[2] || m[1]) : 1;
  }
  function bestOf(sets) {
    let b = null;
    sets.forEach(s => { for (let o = 0; o < s.length; o += 2) { const v = parseFloat(String(s[o] || '').replace(',', '.')), rr = parseInt(s[o + 1]) || 0; if (isNaN(v)) continue; if (!b || v > b[0] || (v === b[0] && rr > b[1])) b = [v, rr]; } });
    return b;
  }

  // Variantes por ejercicio (máquina, polea, mancuerna, casa): mem.vr[key] = id elegido
  const VARS = C.variantes ? (window.VARIANTES || null) : null, EQT = window.EQUIPO || {};
  const baseKey = K => String(K).replace(/~u$/, '').replace(/@.*$/, '');
  function varAll(it) {
    if (!VARS || !(EJ[it.id] || {}).pesas) return null;
    const g = it.vg || (window.VAR_DE || {})[it.id] || Object.keys(VARS).find(x => VARS[x].includes(it.id));
    if (!g || !VARS[g]) return null;
    return [it.id].concat(VARS[g].filter(x => x !== it.id && EJ[x]));
  }
  const NOHAY = id => !!(mem.nohay && mem.nohay[id]);
  // qué máquina usa cada ejercicio del día: primero lo que escogiste; si marcaste "no hay", la siguiente opción libre (sin repetir)
  function dayPicks(i) {
    const its = C.dias[i].items, eff = [];
    its.forEach((x, n) => { const L = varAll(x), pk = mem.vr && mem.vr[keyOf(x, n)];
      if (L && pk && L.includes(pk) && !NOHAY(pk)) eff[n] = pk; else if (!L || !NOHAY(x.id)) eff[n] = x.id; });
    its.forEach((x, n) => { if (eff[n] !== undefined) return; const L = varAll(x);
      eff[n] = L.find(y => !NOHAY(y) && EJ[y].eq !== 'casa' && !eff.includes(y)) || L.find(y => !NOHAY(y) && !eff.includes(y)) || x.id; });
    return eff;
  }
  function usedInDay(i, j) { const E2 = dayPicks(i); return new Set(E2.filter((_, n) => n !== j)); }
  function varList(it, i, j) {
    const L = varAll(it); if (!L || i == null) return L;
    const U = usedInDay(i, j); return L.filter(x => x === it.id || !U.has(x));
  }
  const F2on = () => !!C.fase2 && (mem.fase === 2 || (mem.fase !== 1 && !!mem.deload));
  function item(i, j) {
    const it = C.dias[i].items[j], base = EJ[it.id] || {}, key = keyOf(it, j);
    let e = base, d = it.d, tag = '', n = it.n || base.n, tip = it.tip || base.tip, sid = it.id, vid = '';
    if (mode !== 'casa' && F2on() && C.fase2.d && C.fase2.d[key]) d = C.fase2.d[key];
    const VL = varList(it, i, j);
    const pick = VL ? dayPicks(i)[j] : null;
    if (mode !== 'casa' && VL && pick && pick !== it.id && VL.includes(pick)) {
      const pre = ((it.n || '').match(/^(Sin descanso: |🔥 Finisher FST: )/) || [''])[0];
      vid = pick; e = Object.assign({}, EJ[pick]); if (!e.img) e.img = base.img;
      n = pre + e.n; tip = e.tip; sid = pick; tag = EQT[e.eq] || '';
      if (e.eq === 'casa') d = e.dd || it.dc || it.d;
    }
    if (mode === 'casa') {
      if (it.casa && EJ[it.casa]) { e = EJ[it.casa]; d = it.dc || e.dc || it.d; tag = '🏠 Sin máquina'; n = e.n; tip = e.tip; sid = it.casa; }
      else if (base.sub) { e = EJ[base.sub]; d = it.ds || it.d; tag = '🏠 Sin máquina'; n = it.n || e.n; tip = it.tip || e.tip; sid = base.sub; }
      else if (base.img) tag = '✔️ Igual en casa';
    }
    return { key, n, d, img: e.img, emo: it.emo || e.emo, tip, pesas: !!e.pesas, tag, rest: it.descanso, como: C.explicar ? (window.COMO || {})[sid] : null, ns: nSeries(it, d), U: unitOf(key), ek: key + (vid ? '@' + vid : '') + (mem.uni && mem.uni[key] ? '~u' : ''), VL, cur: vid || it.id };
  }

  // ---------- rutina que se acomoda sola (C.rotativa) ----------
  const ROT = !!C.rotativa;
  const isTrain = i => C.dias[i].items.some(it => (EJ[it.id] || {}).pesas);
  const TRAIN = C.dias.map((_, i) => i).filter(isTrain);
  const REST = Math.max(0, C.dias.findIndex((_, i) => !isTrain(i)));
  const cleanT = t => String(t || '').replace(/^[^·]*·\s*/, '');
  const hasVal = (r, k) => (r.p && r.p[k] !== undefined && r.p[k] !== '') || (r.ps && r.ps[k] && r.ps[k].some(s => s.some(x => x !== '' && x != null)));
  function didPesas(r, di) {
    if (!r) return false;
    return C.dias[di].items.some((it, j) => { if (!(EJ[it.id] || {}).pesas) return false; const k = keyOf(it, j); return r.c[k] || Object.keys(Object.assign({}, r.p, r.ps)).some(x => baseKey(x) === k && hasVal(r, x)); });
  }
  // Día por día desde el inicio: cada entreno entra a una cola; el día muestra el primer pendiente.
  function buildPlan() {
    const P = {}, q = [], adv = {}, end = iso(addDays(today, 14)), td = iso(today);
    for (let d = fromIso(mem.start); iso(d) <= end; d = addDays(d, 1)) {
      const k = iso(d), i = (d.getDay() + 6) % 7, r = peek(monday(d), i), own = TRAIN.includes(i) ? i : null;
      let ownAdv = false;
      if (own !== null) { if (adv[own]) { delete adv[own]; ownAdv = true; } else if (!q.some(x => x.di === own)) q.push({ di: own, f: k }); }
      for (let n = q.length - 1; n >= 0; n--) if (Math.round((d - fromIso(q[n].f)) / 864e5) > 2) q.splice(n, 1);
      let di = i, how = '';
      if (r && r.di != null && C.dias[r.di]) { di = r.di; how = r.dif ? (di !== i && TRAIN.includes(di) ? 'recorrido' : '') : 'mano'; }
      else if (q.length) { di = q[0].di; if (q[0].f !== k) how = 'recorrido'; }
      else if (ownAdv) { di = REST; how = 'adelantado'; }
      if (TRAIN.includes(di)) {
        const done = k >= td || didPesas(r, di) || (how === 'mano' && !r.skip);
        const pos = q.findIndex(x => x.di === di);
        if (done) { if (pos >= 0) q.splice(pos, 1); else adv[di] = true; }
      }
      P[k] = { di, how };
    }
    return P;
  }
  // Ciclo Heavy Duty (C.ciclo): los entrenos van en orden, con días de descanso obligatorios entre uno y otro.
  // Si un entreno no se hace, se recorre al día siguiente; si eliges descanso, todo se recorre.
  function buildCycle() {
    const P = {}, seq = TRAIN, gap = (C.ciclo && C.ciclo.descanso) || 1, end = iso(addDays(today, 14)), td = iso(today);
    // siguiente = el entreno que lleva más tiempo sin hacerse (si empatan, el orden de la rutina)
    const last = {}; let n = 0, restLeft = 0, missed = false;
    const pickNext = () => seq.slice().sort((a, b) => ((last[a] ?? -1) - (last[b] ?? -1)) || (seq.indexOf(a) - seq.indexOf(b)))[0];
    for (let d = fromIso(mem.start); iso(d) <= end; d = addDays(d, 1)) {
      const k = iso(d), i = (d.getDay() + 6) % 7, r = peek(monday(d), i), restCfg = TRAIN.includes(i) ? REST : i;
      let di, how = '';
      const nx = pickNext();
      if (r && r.di != null && C.dias[r.di]) { di = r.di; how = r.dif ? (missed && di === nx ? 'recorrido' : '') : 'mano'; }
      else if (restLeft > 0) di = restCfg;
      else { di = nx; if (missed) how = 'recorrido'; }
      if (TRAIN.includes(di)) {
        const done = k >= td || didPesas(r, di) || (how === 'mano' && !r.skip);
        if (done) { last[di] = n++; restLeft = gap; missed = false; } else missed = true;
      } else restLeft = Math.max(0, restLeft - 1);
      P[k] = { di: TRAIN.includes(di) ? di : (C.dias[di] ? di : restCfg), how };
    }
    return P;
  }
  function planOf(w, i) {
    if (!ROT) return { di: i, how: '' };
    if (!PLAN) PLAN = C.ciclo ? buildCycle() : buildPlan();
    return PLAN[iso(addDays(w, i))] || { di: i, how: '' };
  }
  const DI = (w, i) => planOf(w, i).di;
  const titleOf = di => ROT ? cleanT(C.dias[di].titulo) : C.dias[di].titulo;
  function freeze(R) { if (ROT && R.di == null) { R.di = DI(wk, sel); R.dif = true; } }
  function doneCount(r, i) { if (!r) return 0; return C.dias[i].items.filter((it, j) => r.c[keyOf(it, j)]).length; }
  function status(w, i) {
    const di = DI(w, i), r = peek(w, i), n = doneCount(r, di), total = C.dias[di].items.length, d = iso(addDays(w, i));
    if (n >= total) return '✅';
    if (r && r.skip) return '⏸️';
    if (n > 0) return '🟡';
    if (d < mem.start) return '·';
    return d < iso(today) ? '❌' : '⬜';
  }
  function weekStats(w) {
    let full = 0, water = 0, hyd = 0, meals = 0, skips = 0;
    for (let i = 0; i < 7; i++) {
      const r = peek(w, i);
      if (status(w, i) === '✅') full++;
      if (r) { water += waterOf(r); if (waterOf(r) >= AMIN) hyd++; if (mealsCount(r) >= COMIDAS.length) meals++; if (r.skip) skips++; }
    }
    return { full, water, hyd, meals, skips };
  }
  // historial de pesos por ejercicio: [{fecha, peso}]
  function weights() {
    const h = {};
    Object.keys(mem.w).sort().forEach(k => {
      const wkD = fromIso(k);
      Object.keys(mem.w[k]).forEach(i => {
        const R = mem.w[k][i], p = R.p || {}, q = R.q || {}, ps = R.ps || {}, un = R.un || {};
        Object.keys(p).forEach(id => {
          const v = parseFloat(String(p[id]).replace(',', '.')); if (isNaN(v)) return;
          const sets = (ps[id] || []).filter(s => s.some(x => x !== '' && x != null));
          (h[id] = h[id] || []).push({ f: iso(addDays(wkD, +i)), v, r: q[id] || '', sets: sets.length ? sets : [[p[id], q[id] || '']], u: un[id] || UNI });
        });
      });
    });
    Object.values(h).forEach(a => a.sort((x, y) => x.f < y.f ? -1 : 1));
    return h;
  }
  function lastSet(id, beforeIso) {
    const a = (weights()[id] || []).filter(x => x.f < beforeIso); return a.length ? a[a.length - 1] : null;
  }
  const fmt = n => +(+n).toFixed(1);
  const setTxt = x => fmt(x.v) + ' ' + (x.u || UNI) + (x.r ? ' × ' + x.r : '');
  const setsTxt = x => x.sets.map(s => s.length > 2 ? `Izq ${s[0] || '–'}×${s[1] || '–'} / Der ${s[2] || '–'}×${s[3] || '–'}` : `${s[0] || '–'}×${s[1] || '–'}`).join(' · ') + ' ' + x.u;

  // ---------- carga progresiva: qué levantar hoy ----------
  // rango de reps: el último "10–15" que no sea de series, aproximaciones ni "reps del fallo"
  function repRange(d) { const m = [...(d || '').matchAll(/(\d+)\s*[–-]\s*(\d+)(?!\s*(?:reps? del fallo|al fallo|aprox|series?|seg|min))/g)].pop(); return m ? [+m[1], +m[2]] : null; }
  function sugerencia(e, dayIso, r) {
    const K = e.ek || e.key, U = e.U || UNI, STEP = U === 'lb' ? 2.5 : 1, UNI_ = U;
    const rg = repRange(e.d), a = (weights()[K] || []).filter(x => x.f < dayIso).map(x => ({ ...x, v: fmt(conv(x.v, x.u, U)) })), last = a[a.length - 1];
    let today = parseFloat(String((r.p || {})[K] || '').replace(',', '.')); const todayR = parseInt((r.q || {})[K]);
    if (!isNaN(today)) today = fmt(conv(today, (r.un || {})[K] || U, U));
    if (last && !isNaN(today) && (today > last.v || (today === last.v && todayR > parseInt(last.r)))) return `<span class="sug pr">🏆 ¡Le ganaste a la vez pasada!</span>`;
    if (!rg) return '';
    const [lo, hi] = rg;
    if (!last) return `<span class="sug">🆕 Busca un peso con el que llegues a <b>${lo}–${hi}</b> reps al fallo y anótalo.</span>`;
    const v = last.v, rr = parseInt(last.r);
    if (isNaN(rr)) return `<span class="sug">🎯 Hoy: <b>${v} ${U}</b> · anota tus reps para que te diga cuándo subir.</span>`;
    if (rr >= hi) { let nv = Math.ceil(v * 1.025 / STEP) * STEP; if (nv <= v) nv = v + STEP;
      return `<span class="sug up">🔼 ¡Sube! Hoy <b>${fmt(nv)} ${U}</b> (o el siguiente de la máquina) · meta <b>${lo}+</b> reps</span>`; }
    if (rr >= lo) return `<span class="sug">➡️ Hoy: <b>${v} ${U}</b> · meta <b>${rr + 1}</b> reps o más</span>`;
    const prev = a[a.length - 2];
    if (prev && parseInt(prev.r) < lo && prev.v <= v && C.heavyDuty) return `<span class="sug down">🛌 Te estancaste 2 veces: antes de este entreno <b>descansa 1 día más</b> (toca "🔄 Cambiar entreno" → 😴 Descanso) y repite <b>${v} ${U}</b>. En Heavy Duty, si no subes, te falta recuperación, no más series.</span>`;
    if (prev && parseInt(prev.r) < lo && prev.v <= v) return `<span class="sug down">🔽 Baja a <b>${fmt(Math.round(v * 0.9 / STEP) * STEP)} ${U}</b> · meta <b>${lo}</b> reps con buena técnica</span>`;
    return `<span class="sug">➡️ Repite <b>${v} ${U}</b> · meta llegar a <b>${lo}</b> reps</span>`;
  }

  // ---------- círculo de metas ----------
  // Cada día suma: ejercicios hechos, comidas marcadas, vasos de agua (hasta la meta) y hábitos.
  const SOLO = !!C.soloRutina;   // página solo con rutina: sin comidas, agua ni hábitos
  function dayParts(w, i) {
    const r = peek(w, i) || { c: {}, w: 0 };
    if (SOLO) return [{ k: '💪 Entreno', c: BRAND, d: doneCount(r, DI(w, i)), t: C.dias[DI(w, i)].items.length }];
    const P = [
      { k: '💪 Entreno', c: BRAND, d: doneCount(r, DI(w, i)), t: C.dias[DI(w, i)].items.length },
      { k: '🍽️ Comidas', c: '#f2994a', d: mealsCount(r), t: COMIDAS.length },
      { k: '💧 Agua', c: '#4a90e2', d: Math.min(waterOf(r), AMIN), t: AMIN }
    ];
    if (HAB.length) P.push({ k: '✅ Hábitos', c: '#9b6bd6', d: HAB.filter(x => r.h && r.h[x[0]]).length, t: HAB.length });
    if (AG.length) { const B = agChecks(i); P.push({ k: '📋 Mi día', c: '#e5534b', d: B.filter(b => r.ag && r.ag[b.id]).length, t: B.length }); }
    return P;
  }
  // días entre dos fechas, sin contar antes de empezar ni el futuro
  function daysIn(from, to) {
    const out = [], s = fromIso(mem.start);
    let d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); if (d < s) d = s;
    while (iso(d) <= iso(to) && iso(d) <= iso(today)) { out.push([monday(d), (d.getDay() + 6) % 7]); d = addDays(d, 1); }
    return out;
  }
  function sumParts(days) {
    let acc = null;
    days.forEach(([w, i]) => { const P = dayParts(w, i); if (!acc) acc = P.map(p => ({ ...p, d: 0, t: 0 })); P.forEach((p, j) => { acc[j].d += p.d; acc[j].t += p.t; }); });
    return acc;
  }
  const ratio = p => p.t ? Math.min(1, p.d / p.t) : 0;
  const pct = P => P && P.length ? Math.round(P.reduce((a, p) => a + ratio(p), 0) / P.length * 100) : 0;
  function ring(parts, size, sw, label) {
    const c = size / 2;
    let s = `<svg class="ring" viewBox="0 0 ${size} ${size}" aria-hidden="true">`;
    parts.forEach((p, i) => {
      const r = c - sw / 2 - i * (sw + 3); if (r <= sw) return;
      const L = 2 * Math.PI * r, v = Math.max(0.001, ratio(p));
      s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${p.c}" stroke-opacity=".16" stroke-width="${sw}"/>`
        + `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(L * v).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>`;
    });
    if (label !== undefined) s += `<text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central" font-size="${Math.round(size * 0.17)}" font-weight="800" fill="#2f3640">${label}</text>`;
    return s + '</svg>';
  }
  const weekDays = w => daysIn(w, addDays(w, 6));
  const monthDays = () => daysIn(new Date(today.getFullYear(), today.getMonth(), 1), today);
  function streak() {
    let w = todayMon, n = 0;
    if (weekStats(w).full < META) w = addDays(w, -7); // la semana actual aún puede completarse
    while (iso(addDays(w, 6)) >= mem.start && weekStats(w).full >= META) { n++; w = addDays(w, -7); }
    return n;
  }
  function badges() {
    let fullDays = 0, anyDay = false, weekOk = false, hydOk = false, mealOk = false, warned = false, hydDays = 0;
    Object.keys(mem.w).forEach(k => {
      const w = fromIso(k), s = weekStats(w);
      fullDays += s.full; hydDays += s.hyd; if (s.full >= META) weekOk = true; if (s.hyd >= 7) hydOk = true;
      if (s.meals >= 7) mealOk = true; if (s.skips > 0) warned = true;
      for (let i = 0; i < 7; i++) if (doneCount(peek(w, i), DI(w, i)) > 0) anyDay = true;
    });
    const up = Object.values(weights()).some(a => a.length > 1 && a[a.length - 1].v > a[0].v);
    const st = streak();
    return [
      ['🌱', 'Primer entreno', anyDay],
      ['🔥', 'Semana cumplida', weekOk],
      ['💧', '7 días con agua', hydOk],
      ['💪', '10 días completos', fullDays >= 10],
      ['📈', 'Subí de peso', up],
      ['🏆', '4 semanas seguidas', st >= 4],
      ['⭐', '25 días completos', fullDays >= 25],
      ['📲', 'Mandé mi resumen', !!mem.sent],
      ['🍎', '7 días comiendo bien', mealOk],
      ['🗣️', 'Avisé cuando no pude', warned],
      ['🌊', '30 días con agua', hydDays >= 30],
      ['👑', '12 semanas seguidas', st >= 12]
    ].filter(m => !SOLO || !['💧', '🍎', '🌊'].includes(m[0]));
  }

  // ---------- vistas ----------
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const fecha = d => d.getDate() + ' ' + MES[d.getMonth()];

  function pic(e) {
    if (!e.img) return `<div class="pic emo">${e.emo || '💪'}</div>`;
    return `<div class="pic">${window.DIBUJO(e.img)}${e.tag ? `<span class="tag">${e.tag}</span>` : ''}</div>`;
  }

  function weekNav() {
    const end = addDays(wk, 6);
    let h = `<div class="weeknav"><button data-a="prev" aria-label="Semana anterior">◀</button>
      <span>${iso(wk) === iso(todayMon) ? 'Esta semana · ' : ''}${fecha(wk)} – ${fecha(end)}</span>
      <button data-a="next" aria-label="Semana siguiente" style="visibility:${iso(wk) >= iso(todayMon) ? 'hidden' : 'visible'}">▶</button></div>`;
    return h;
  }

  function calRow() {
    let h = weekNav() + '<div class="cal">';
    for (let i = 0; i < 7; i++) h += `<button data-day="${i}" class="${i === sel ? 'sel' : ''}"><span class="d">${DN[i]}</span><span class="n">${addDays(wk, i).getDate()}</span><span class="s">${status(wk, i)}</span></button>`;
    return h + '</div>';
  }
  function viewDia() {
    const A = agendaFor(sel), r = peek(wk, sel) || {}, B = agChecks(sel), n = B.filter(b => r.ag && r.ag[b.id]).length;
    let h = calRow();
    if (!A) return h + `<div class="panel"><p class="hint" style="margin:0">Este día no tiene horario.</p></div>`;
    h += `<div class="dayhead" style="background:#fdeceb"><h2>📋 ${A.nombre}</h2><p>${DNL[sel]} ${fecha(addDays(wk, sel))} · ${n} de ${B.length} metas del horario</p>${A.nota ? `<p>${A.nota}</p>` : ''}<div class="bar"><i style="width:${B.length ? Math.round(n / B.length * 100) : 0}%;background:#e5534b"></i></div></div>
      <div class="panel agenda">`;
    A.bloques.forEach(b => {
      const ok = b.id && r.ag && r.ag[b.id];
      h += `<div class="ag ${b.id ? 'meta' : ''} ${ok ? 'on' : ''}"><span class="hr">${b.h || ''}</span><span class="tx">${b.t}${b.s ? `<small>${b.s}</small>` : ''}</span>${b.id ? `<button class="agc" data-ag="${b.id}" aria-label="Marcar">${ok ? '✓' : ''}</button>` : ''}</div>`;
    });
    return h + `</div><p class="hint" style="margin:0 4px 10px">${C.tabComida ? 'Los ejercicios se marcan en "Entreno" y las comidas en "Comida"' : 'Las comidas y los ejercicios se marcan en "Hoy"'}. Aquí marcas lo demás de tu horario.</p>`;
  }

  function viewHoy() {
    const PL = planOf(wk, sel), di = PL.di, D = C.dias[di], r = peek(wk, sel) || { c: {}, w: 0, k: '', p: {} }, dayIso = iso(addDays(wk, sel));
    const done = doneCount(r, di), total = D.items.length, isT = TRAIN.includes(di);
    let h = weekNav() + '<div class="cal">';
    for (let i = 0; i < 7; i++) h += `<button data-day="${i}" class="${i === sel ? 'sel' : ''}"><span class="d">${DN[i]}</span><span class="n">${addDays(wk, i).getDate()}</span><span class="s">${status(wk, i)}</span></button>`;
    h += `</div><div class="legend"><span>✅ completo</span><span>🟡 a medias</span><span>⏸️ avisé que no pude</span><span>❌ no lo hice</span><span>⬜ pendiente</span></div>
      ${C.ayuda ? `<details class="panel glos ayuda"><summary>❓ Cómo usar mi app</summary>${C.ayuda.map(([t, x]) => `<p><b>${t}</b><br>${x}</p>`).join('')}</details>` : ''}
      ${C.modoCasa === false ? '' : `<div class="seg"><button data-mode="gym" class="${mode === 'gym' ? 'on' : ''}">🏋️ En el gym</button><button data-mode="casa" class="${mode === 'casa' ? 'on' : ''}">🏠 Sin máquinas</button></div>`}
      <div class="dayhead hasring" style="background:${D.color}"><div class="mini" title="Metas del día">${(() => { const P = dayParts(wk, sel); return ring([{ c: BRAND, d: P.reduce((a, p) => a + ratio(p), 0), t: P.length }], 66, 7, pct(P) + '%'); })()}</div><h2>${titleOf(di)}</h2>
      <p>${DNL[sel]} ${fecha(addDays(wk, sel))} · ${done} de ${total} hechos ${done === total ? '🎉' : ''}</p>
      ${PL.how === 'recorrido' ? '<p>🔄 Este entreno se recorrió porque no se hizo en su día.</p>' : PL.how === 'adelantado' ? '<p>✅ El entreno de este día ya lo adelantaste. Hoy descansas.</p>' : PL.how === 'mano' ? '<p>✋ Este entreno lo elegiste tú.</p>' : ''}
      ${D.nota ? `<p>${D.nota}</p>` : ''}<div class="bar"><i style="width:${Math.round(done / total * 100)}%"></i></div></div>`;
    if (ROT) {
      h += `<button class="skipbtn" data-a="pick">🔄 Cambiar entreno de este día</button>`;
      if (pickOpen) h += `<div class="panel"><h3>🔄 ¿Qué entreno hiciste o harás este día?</h3><div class="reasons">
        ${TRAIN.map(x => `<button data-pick="${x}" class="${r.di === x && !r.dif ? 'on' : ''}">${cleanT(C.dias[x].titulo)}</button>`).join('')}
        <button data-pick="${REST}" class="${r.di === REST && !r.dif ? 'on' : ''}">😴 Descanso</button><button data-pick="auto">🔄 Que se acomode solo</button></div></div>`;
    }
    if (C.descarga && isT && weeksSince() >= C.descarga) h += `<div class="panel deload"><h3>🪫 Te toca semana de descarga</h3><p class="hint">Llevas ${weeksSince()} semanas entrenando fuerte. Esta semana usa la <b>mitad del peso</b> y <b>no llegues al fallo</b>. Tu cuerpo se recupera y después rindes más.${C.fase2 && !F2on() ? " Al marcarla empieza la <b>fase 2</b> 🚀 (+1 serie en los principales)." : ""}</p><div class="btns"><button data-a="deload">✅ Ya hice mi descarga</button></div></div>`;
    if (r.skip) {
      h += `<div class="panel skip"><h3>⏸️ Hoy no pude entrenar</h3>
        <p class="hint">Motivo: <b>${motivo(r.skip)}</b>. Está bien descansar cuando lo necesitas, y avisar es de personas responsables. 💚 Si puedes, haz 5 minutos de estiramiento.</p>
        <div class="btns"><button data-a="unskip">↩️ Sí voy a entrenar</button></div></div>`;
    } else if (skipOpen) {
      h += `<div class="panel skip"><h3>⏸️ ¿Por qué no puedes hoy?</h3><div class="reasons">
        ${MOTIVOS.map(([v, t]) => `<button data-skip="${v}">${t}</button>`).join('')}</div>
        <div class="btns" style="margin-top:8px"><button data-a="skipcancel">Cancelar</button></div></div>`;
    } else if (done < total) {
      h += `<button class="skipbtn" data-a="skipopen">⏸️ Hoy no puedo entrenar</button>`;
    }
    const GUIA = C.guia || window.GUIA_CALENTAR;
    if (C.explicar && GUIA && isT) h += `<details class="panel glos"><summary>🔥 Guía: cómo calentar y hacer aproximaciones</summary>${GUIA.map(([t, x]) => `<p><b>${t}</b><br>${x}</p>`).join('')}</details>`;
    D.items.forEach((_, j) => {
      const e = item(di, j), ok = !!r.c[e.key];
      h += `<div class="ex ${ok ? 'done' : ''}">${pic(e)}
        <div class="body"><div class="txt"><div class="name">${e.n}</div><div class="dose">${e.d || ''}</div>${e.tip ? `<div class="tip">💡 ${e.tip}</div>` : ''}${e.como ? `<details class="como"><summary>📖 Cómo se hace</summary><ol>${e.como.p.map(x => `<li>${x}</li>`).join('')}</ol>${e.como.r ? `<p>⏱️ ${e.como.r}</p>` : ''}${e.como.e ? `<p>⚠️ <b>Error común:</b> ${e.como.e}</p>` : ''}</details>` : ''}${e.VL && mode === 'gym' ? `<button class="vbtn" data-vopen="${e.key}">🔁 Cambiar máquina${e.tag ? ' · ' + e.tag : ''}</button>${vOpen === e.key ? `<div class="vlist">${e.VL.filter(id => !NOHAY(id)).map(id => `<div class="vrow"><button data-vr="${e.key}|${id}" class="${e.cur === id ? 'on' : ''}">${e.cur === id ? '✓ ' : ''}${EQT[(id === D.items[j].id && D.items[j].eq) || EJ[id].eq] || ''} · ${id === D.items[j].id && D.items[j].n ? D.items[j].n : EJ[id].n}</button>${EJ[id].eq !== 'casa' ? `<button class="nohay" data-nohay="${id}" title="No hay en mi gym">🚫</button>` : ''}</div>`).join('')}${e.VL.some(NOHAY) ? `<p class="hint">🚫 No hay en tu gym: ${e.VL.filter(NOHAY).map(id => `<button class="tbtn" data-sihay="${id}">↩️ ${EJ[id].n}</button>`).join(' ')}</p>` : ''}<p class="hint">Cada opción guarda sus propios pesos y se queda para las siguientes veces. Si una máquina no está en tu gym, toca 🚫 y ya no te sale en ningún día. No te muestra lo que ya hace otro ejercicio de hoy.</p></div>` : ''}` : ''}</div>
        <button class="check" data-k="${e.key}" aria-label="Marcar hecho">${ok ? '✓' : ''}</button></div>`;
      if (e.pesas && mode === 'gym' && SER) h += setRows(e, r, dayIso);
      else if (e.pesas && mode === 'gym') {
        const last = lastSet(e.key, dayIso), q = r.q || {};
        h += `<div class="peso">🏋️ Peso <input inputmode="decimal" data-p="${e.key}" value="${r.p[e.key] || ''}" placeholder="${UNI}">${C.reps ? ` × <input class="reps" inputmode="numeric" data-q="${e.key}" value="${q[e.key] || ''}" placeholder="reps">` : ''} ${last ? `<span>La vez pasada: <b>${setTxt(last)}</b></span>` : ''}</div>`;
        if (C.progresion) h += `<div class="prog" data-sug="${e.key}">${sugerencia(e, dayIso, r)}</div>`;
      }
      h += `</div>`;
    });
    if (C.glosario && isT) h += `<details class="panel glos"><summary>📖 ¿Qué significa aprox., al fallo, ⭐ y →?</summary>${C.glosario.map(([t, x]) => `<p><b>${t}</b>: ${x}</p>`).join('')}</details>`;
    if (ROT) h += weekPlan();
    if (!C.tabComida && !SOLO) h += planSemana() + nutricion(r);
    h += `<div class="panel"><h3>🩹 ¿Te dolió algo este día?</h3><div class="pick bad">
        ${[['no', '😊 No'], ['poco', '😐 Poquito'], ['si', '😣 Sí']].map(([v, t]) => `<button data-pain="${v}" data-v="${v}" class="${r.k === v ? 'on' : ''}">${t}</button>`).join('')}
      </div></div>`;
    if (C.precauciones && C.precauciones.length) h += `<div class="warn">⚠️ <b>Cuídate:</b><ul>${C.precauciones.map(p => `<li>${p}</li>`).join('')}</ul></div>`;
    if (C.reglas && C.reglas.length) h += `<div class="panel"><h3>📏 Reglas</h3><div class="rules">${C.reglas.map(x => `<div>${x}</div>`).join('')}</div></div>`;
    return h;
  }
  function viewComida() {
    const r = peek(wk, sel) || { c: {}, w: 0, k: '', p: {} }, P = dayParts(wk, sel).filter(p => !p.k.includes('Entreno') && !p.k.includes('Mi día'));
    return calRow() + `<div class="dayhead hasring" style="background:#fff1e3"><div class="mini">${ring([{ c: '#f2994a', d: P.reduce((a, p) => a + ratio(p), 0), t: P.length }], 66, 7, pct(P) + '%')}</div><h2>🍽️ Comida y hábitos</h2><p>${DNL[sel]} ${fecha(addDays(wk, sel))}</p></div>` + planSemana() + nutricion(r);
  }
  // ---------- 🧮 Calculadora de comida (armar con lo que hay) ----------
  const ARM = C.armar && window.ALIM ? C.armar : null;
  const AL = Object.assign({}, window.ALIM || {}, mem.alim || {});   // + alimentos propios guardados en el teléfono
  const fracTxt = n => { let w = Math.floor(n + 1e-9), q = Math.round((n - w) * 4); if (q === 4) { w++; q = 0; } return ((w ? w : '') + ['', '¼', '½', '¾'][q]) || '0'; };
  const stepG = a => a.u ? a.u[2] * (a.paso || 1) : (a.g === 'grasa' ? 5 : 10);
  const roundG = (a, g) => { const st = stepG(a); return Math.max(a.u ? st : 0, Math.round(g / st) * st); };
  const armIds = (r, i) => ((r && r.ar && r.ar[i]) || (ARM.sugerida || [])[i] || []).filter(id => AL[id]);
  const armOv = (r, i) => (r && r.aq && r.aq[i]) || {};
  const fixedG = a => a.u ? a.u[2] * (a.fijo || 1) : (a.fijoG || (a.g === 'verdura' ? 100 : 100));
  // ov = cantidades que la persona movió con + / − (se respetan y lo demás se ajusta)
  function armar(i, ids, ov, T0, PT0) {
    ov = ov || {};
    const T = T0 != null ? T0 : (ARM.metas || [])[i] || 500, PT = PT0 != null ? PT0 : (ARM.prot || [])[i] || 25, out = {};
    let k = 0, p = 0;
    const kcal = () => { let s = 0; for (const id in out) s += AL[id].k * out[id] / 100; return s; };
    const sum = () => { k = 0; p = 0; for (const id in out) { k += AL[id].k * out[id] / 100; p += AL[id].p * out[id] / 100; } };
    const free = ids.filter(id => ov[id] === undefined);
    ids.forEach(id => { if (ov[id] !== undefined) out[id] = ov[id]; });
    const by = g => free.filter(id => AL[id].g === g);
    const ver = by('verdura'); ver.forEach(id => { out[id] = Math.max(50, Math.round(120 / ver.length / 10) * 10); });
    ['fruta', 'lacteo', 'grasa'].forEach(g => by(g).forEach(id => { out[id] = fixedG(AL[id]); }));
    sum();
    const pr = by('prot');
    if (pr.length) { const need = Math.max(0, PT - p) / pr.length; pr.forEach(id => { const a = AL[id]; out[id] = roundG(a, Math.max(a.u ? a.u[2] : 60, Math.min(a.max || 250, need / Math.max(a.p, 1) * 100))); }); sum(); }
    // completar las calorías: primero carbohidratos; si no hay, proteína, fruta, leche o grasa
    let last = null;
    for (const g of ['carb', 'prot', 'fruta', 'lacteo', 'grasa']) {
      const L = by(g); if (!L.length) continue;
      if (T - k < 40 && g !== 'carb') break;
      L.forEach(id => delete out[id]); sum();
      const rest = Math.max(0, T - k) / L.length;
      L.forEach(id => { const a = AL[id]; out[id] = roundG(a, Math.min(a.max || 600, rest / Math.max(a.k, 1) * 100)); }); sum();
      last = L;
      if (T - k < 40) break;
    }
    // afinar el redondeo: probar un paso más o menos en lo que se ajustó y quedarse con lo más cercano a la meta
    if (last && last.length <= 5) {
      const base = last.map(id => out[id]); let best = Math.abs(kcal() - T), bestV = base.slice();
      const combos = Math.pow(3, last.length);
      for (let c = 0; c < combos; c++) {
        let x = c; const v = base.map((b, n) => { const d = x % 3 - 1; x = Math.floor(x / 3); const a = AL[last[n]], st = stepG(a); return Math.max(a.u ? st : 0, b + d * st); });
        last.forEach((id, n) => { out[id] = v[n]; });
        const e = Math.abs(kcal() - T); if (e < best - 0.5) { best = e; bestV = v; }
      }
      last.forEach((id, n) => { out[id] = bestV[n]; });
    }
    sum();
    return { out, k: Math.round(k), p: Math.round(p), T, PT };
  }
  function cantTxt(id, g) {
    const a = AL[id];
    if (a.u) { const n = g / a.u[2]; return `${fracTxt(n)} ${n > 1 ? a.u[1] : a.u[0]}${a.g === 'lacteo' ? '' : ` (${Math.round(g)} g)`}`; }
    return `${Math.round(g)} g${a.coc ? ' cocido' : ''}${a.taza ? ` (≈ ${fracTxt(g / a.taza)} taza${g / a.taza > 1.1 ? 's' : ''})` : ''}`;
  }
  // Metas que se ajustan: lo que ya comiste (comidas marcadas) se resta y lo que falta del día se reparte entre las comidas que quedan.
  const MET = i => (ARM.metas || [])[i] || 0, PRO = i => (ARM.prot || [])[i] || 0;
  const DAYK = () => COMIDAS.reduce((a, _, i) => a + MET(i), 0), DAYP = () => COMIDAS.reduce((a, _, i) => a + PRO(i), 0);
  const eaten = (r, i) => r && r.f && r.f[i] ? ((r.ak && r.ak[i]) || { k: MET(i), p: PRO(i) }) : null;
  function dayTargets(r) {
    let ek = 0, ep = 0, mk = 0, mp = 0; const T = [], PT = [];
    COMIDAS.forEach((_, i) => { const e = eaten(r, i); if (e) { ek += e.k; ep += e.p; } else { mk += MET(i); mp += PRO(i); } });
    const lk = DAYK() - ek, lp = DAYP() - ep;
    COMIDAS.forEach((_, i) => { const e = eaten(r, i); T[i] = e ? (e.T != null ? e.T : MET(i)) : Math.max(0, Math.round(lk * MET(i) / (mk || 1))); PT[i] = e ? (e.PT != null ? e.PT : PRO(i)) : Math.max(0, Math.round(lp * PRO(i) / (mp || 1))); });
    return { T, PT, ek: Math.round(ek), ep: Math.round(ep), lk: Math.round(lk), lp: Math.round(lp) };
  }
  const armRes = (r, i) => { const D = dayTargets(r); return armar(i, armIds(r, i), armOv(r, i), D.T[i], D.PT[i]); };
  const mealKcal = (r, i) => { const e = ARM && eaten(r, i); return e ? e.k : 0; };
  const snapMeal = (R, i) => { const x = armRes(R, i); R.ak = R.ak || {}; R.ak[i] = { k: x.k, p: x.p, T: x.T, PT: x.PT }; };
  const GRP = () => window.ALIM_GRUPOS || [];
  function armPanel(r, i, done) {
    const D = dayTargets(r), ids = armIds(r, i), ov = armOv(r, i), res = armar(i, ids, ov, D.T[i], D.PT[i]), ok = Math.abs(res.k - res.T) <= Math.max(25, res.T * 0.05);
    const nota = !done && res.T !== MET(i) ? `<p class="hint">🎯 Meta ajustada: normalmente esta comida es de ${MET(i)} kcal y ${PRO(i)} g de proteína; se movió por lo que ya comiste hoy.</p>` : '';
    if (!done && res.T < 80) {
      const sc = Math.min(2, Math.round(res.PT / 24 * 2) / 2);
      return `<div class="arm"><div class="armtot"><b>✅ Ya llegaste a tus calorías de hoy</b>${D.lk < 0 ? ` (te pasaste ${-D.lk} kcal)` : ''}.</div>
        <p>${res.PT >= 10 && sc > 0 ? `🥤 Te faltan <b>${res.PT} g de proteína</b>: toma <b>${fracTxt(sc)} scoop${sc > 1 ? 's' : ''} de proteína con agua</b> (~${Math.round(sc * 120)} kcal). Si te toca, aquí también va tu creatina.` : '💧 En esta comida solo <b>agua</b> (o té o café sin azúcar).'}</p>
        <div class="armbtns"><button data-armok="${i}" class="okb">✓ Listo</button></div></div>`;
    }
    const all = Object.keys(AL);
    const rows = Object.keys(res.out).map(id => {
      const g = res.out[id], a = AL[id];
      const btns = `<span class="aq"><button data-aq="${i}|${id}|-1" aria-label="Menos">−</button><button data-aq="${i}|${id}|1" aria-label="Más">+</button></span>`;
      return g > 0 ? `<li>${btns}${a.e} <b>${a.n}:</b> ${cantTxt(id, g)}${ov[id] !== undefined ? ' ✋' : ''} <small>· ${Math.round(a.k * g / 100)} kcal · ${Math.round(a.p * g / 100)} g prot.</small></li>`
        : `<li class="no">${btns}${a.e} ${a.n}: ya no cabe en esta comida</li>`;
    }).join('');
    return `<div class="arm">
      ${nota}<div class="armtot"><b>${res.k} de ${res.T} kcal</b> ${ok ? '✅' : res.k < res.T ? '⬇️ te faltan ' + (res.T - res.k) : '⬆️ te pasas ' + (res.k - res.T)} · 🥩 ${res.p} g de proteína (meta ${res.PT})
        <div class="bar"><i style="width:${Math.min(100, Math.round(res.k / res.T * 100))}%;background:${ok ? '#27ae60' : '#f2994a'}"></i></div></div>
      ${rows ? `<ul class="armres">${rows}</ul>` : '<p class="hint">Escoge abajo lo que vas a comer.</p>'}
      ${Object.keys(ov).length ? `<p class="hint">✋ = cantidad que tú moviste; lo demás se ajusta solo. <button class="tbtn" data-aqreset="${i}">↩️ Quitar mis cambios</button></p>` : `<p class="hint">Toca lo que vas a comer y la app pone las cantidades. Con <b>+ / −</b> mueves una cantidad y lo demás se ajusta para llegar a tus calorías.</p>`}
      <input class="armq" data-armq="${i}" placeholder="🔎 Buscar alimento (ej. aguacate)" autocomplete="off">
      ${GRP().map(([g, t]) => { const L = all.filter(id => AL[id].g === g).sort((x, y) => (ids.includes(y) - ids.includes(x)) || AL[x].n.localeCompare(AL[y].n)); return L.length ? `<div class="armg"><b>${t}</b><div class="chips">${L.map(id => `<button data-ali="${i}:${id}" data-nm="${AL[id].n.toLowerCase()}" class="${ids.includes(id) ? 'on' : ''}">${AL[id].e} ${AL[id].n}${id.startsWith('mi_') ? ' ⭐' : ''}</button>`).join('')}</div></div>` : ''; }).join('')}
      <details class="mialim"><summary>➕ Agregar un alimento que no está</summary>
        <p class="hint">Copia los datos de la etiqueta (o búscalos). ⭐ = alimento tuyo.</p>
        <div class="mform">
          <input data-mf="n" placeholder="Nombre (ej. Pan de centeno)">
          <select data-mf="g">${GRP().map(([g, t]) => `<option value="${g}">${t}</option>`).join('')}</select>
          <label>Los datos son por <select data-mf="por"><option value="100">100 g</option><option value="u">1 pieza / porción</option></select></label>
          <input data-mf="ug" inputmode="decimal" placeholder="Gramos de 1 pieza o porción (si escogiste pieza)">
          <input data-mf="k" inputmode="decimal" placeholder="Calorías (kcal)">
          <input data-mf="p" inputmode="decimal" placeholder="Proteína (g)">
          <input data-mf="c" inputmode="decimal" placeholder="Carbohidratos (g) · opcional">
          <input data-mf="f" inputmode="decimal" placeholder="Grasa (g) · opcional">
          <button data-mfsave="${i}" class="okb">Guardar alimento</button>
        </div>
        ${all.filter(id => id.startsWith('mi_')).map(id => `<div class="mimine">${AL[id].e} ${AL[id].n} <small>${Math.round(AL[id].k)} kcal / 100 g</small> <button class="tbtn" data-midel="${id}">🗑️</button></div>`).join('')}
      </details>
      <div class="armbtns"><button data-armsug="${i}">⭐ Recomendada</button><button data-armok="${i}" class="okb">${done ? '✓ Ya la marqué' : '✓ Comí esto'}</button></div>
    </div>`;
  }
  // 🗓️ Planear la semana: ver lo elegido cada día y copiar un día a otros
  function planSemana() {
    if (!ARM) return '';
    const tot = (ARM.metas || []).reduce((a, b) => a + b, 0);
    const rows = [0, 1, 2, 3, 4, 5, 6].map(d => {
      const r = peek(wk, d), has = r && r.ar && Object.keys(r.ar).length;
      const kc = COMIDAS.reduce((a, _, i) => a + armRes(r, i).k, 0);
      const em = COMIDAS.map((_, i) => armIds(r, i).slice(0, 3).map(id => AL[id].e).join('')).join(' · ');
      return `<button data-day="${d}" class="pday ${d === sel ? 'sel' : ''}"><b>${DNL[d]} ${addDays(wk, d).getDate()}</b><span>${has ? '📝 Planeado' : '⭐ Recomendado'} · ~${kc.toLocaleString('en-US')} kcal</span><small>${em}</small></button>`;
    }).join('');
    return `<details class="panel glos plan7"${planOpen ? ' open' : ''}><summary data-a="planopen">🗓️ Planear mi semana de comidas</summary>
      <p class="hint">Escoge un día arriba (o aquí), arma sus comidas con 🧮 y luego cópialas a otros días. Es opcional: si no planeas, se usa la combinación recomendada. Meta: ~${tot.toLocaleString('en-US')} kcal al día.</p>
      <div class="plist">${rows}</div>
      <p style="margin:10px 0 4px"><b>📋 Copiar las comidas del ${DNL[sel]} a:</b></p>
      <div class="chips copyd">${[0, 1, 2, 3, 4, 5, 6].filter(d => d !== sel).map(d => `<button data-copia="${d}">${DN[d]}</button>`).join('')}<button data-copia="all">Toda la semana</button></div>
    </details>`;
  }

  function nutricion(r) {
    let h;
    if (LIT) {
      const L = waterOf(r), w = Math.min(100, Math.round(L / LIT.max * 100));
      h = `<div class="panel"><h3>💧 Agua de este día (meta: ${LIT.min} a ${LIT.max} litros)</h3>
        <div class="lit"><b>${+L.toFixed(2)} L</b> de ${LIT.min}–${LIT.max} L ${L >= LIT.min ? '✅' : ''}</div>
        <div class="bar lbar"><i style="width:${w}%;background:#4a90e2"></i></div>
        <div class="litbtns">${[[0.25, '🥛 Vaso ¼ L'], [0.5, '🧴 Botella ½ L'], [0.75, '🥤 Termo ¾ L'], [1, '💧 1 L']].map(([v, t]) => `<button data-lit="${v}">+ ${t}</button>`).join('')}<button data-lit="-0.25" class="minus">↩️ −¼ L</button></div>
        <div class="peso" style="padding:8px 0 0">O escribe el total: <input inputmode="decimal" data-litros value="${L ? +L.toFixed(2) : ''}" placeholder="L"> litros</div><div>`;
    } else {
      h = `<div class="panel"><h3>💧 Agua de este día (meta: ${AGUA.min} a ${AGUA.max} vasos)</h3><div class="water">`;
      for (let i = 1; i <= AGUA.max; i++) h += `<button data-water="${i}" class="${i <= r.w ? 'on' : ''}">🥛</button>`;
    }
    const f = r.f || {}, nm = mealsCount(r), DT = ARM ? dayTargets(r) : null;
    h += `</div></div>
      <div class="panel"><h3>🍽️ Mis comidas de hoy (${nm} de ${COMIDAS.length})</h3>
        <p class="hint">Marca cada comida que hiciste. Comer las ${COMIDAS.length} te da energía para crecer y entrenar.${ARM ? ' Toca 🧮 para calcular tu comida con lo que tengas.' : ''}</p>${ARM ? (() => { const D = dayTargets(r), tot = DAYK(), tp = DAYP(); return `<div class="kcalday">🔥 Calorías de hoy: <b>${D.ek.toLocaleString('en-US')} de ${tot.toLocaleString('en-US')}</b> · 🥩 Proteína: <b>${D.ep} de ${tp} g</b><div class="bar"><i style="width:${Math.min(100, Math.round(D.ek / tot * 100))}%;background:#f2994a"></i></div><small>${D.lk > 0 ? `Te faltan ${D.lk.toLocaleString('en-US')} kcal y ${Math.max(0, D.lp)} g de proteína; se reparten solas entre las comidas que no has marcado.` : `✅ Ya llegaste a tus calorías${D.lp > 10 ? `; te faltan ${D.lp} g de proteína (un batido con agua)` : ''}.`}</small></div>`; })() : ''}${C.medidas ? `<p class="hint">${C.medidas}</p>` : ''}
        <div class="meals">${COMIDAS.map((m, i) => {
          const op = MENU[i] || [];
          const kt = ARM ? (f[i] ? `<small class="mk">${(eaten(r, i) || {}).k} kcal · ${(eaten(r, i) || {}).p} g ✓</small>` : `<small class="mk">🎯 ${DT.T[i]} kcal · ${DT.PT[i]} g</small>`) : '';
          return `<div class="mrow"><button data-meal="${i}" class="${f[i] ? 'on' : ''}"><span class="mc">${f[i] ? '✓' : ''}</span>${m}${kt}</button>${op.length ? `<button class="mopt" data-menu="${i}" aria-label="Ver opciones">${menuOpen === i ? '▲' : '📖'}</button>` : ''}${ARM ? `<button class="mopt" data-arm="${i}" aria-label="Armar con lo del refri">${armOpen === i ? '▲' : '🧮'}</button>` : ''}</div>${ARM && armOpen === i ? armPanel(r, i, f[i]) : ''}${menuOpen === i && op.length ? `<div class="mlist">${op.map((o, j) => `<button data-op="${i}:${j}" class="${r.mo && r.mo[i] === j ? 'on' : ''}">${r.mo && r.mo[i] === j ? '✓ ' : ''}${o}</button>`).join('')}</div>` : ''}`;
        }).join('')}</div>
      </div>
      ${HAB.length ? `<div class="panel"><h3>✅ Mis hábitos de hoy (${HAB.filter(x => r.h && r.h[x[0]]).length} de ${HAB.length})</h3><div class="habs">${HAB.map(([id, t]) => `<button data-hab="${id}" class="${r.h && r.h[id] ? 'on' : ''}"><span class="mc">${r.h && r.h[id] ? '✓' : ''}</span>${t}</button>`).join('')}</div></div>` : ''}
      ${C.pesoCorporal ? `<div class="panel"><h3>⚖️ Mi peso de hoy</h3><p class="hint">En la mañana, en ayunas, después del baño. Lo que cuenta es el promedio de la semana, no un día.</p><div class="peso" style="padding:0">Peso <input inputmode="decimal" data-bw value="${r.bw || ''}" placeholder="${UNIC}"> ${UNIC}</div></div>` : ''}`;
    return h;
  }

  function summary() {
    const end = addDays(wk, 6), s = weekStats(wk), ci = mem.ci[iso(wk)] || {};
    let t = `💪 ${C.nombre ? 'Semana de ' + C.nombre : 'Mi semana'} (${fecha(wk)} – ${fecha(end)})\n`;
    for (let i = 0; i < 7; i++) {
      const r = peek(wk, i), pain = r && r.k ? (r.k === 'no' ? '' : r.k === 'poco' ? ' · dolor: poquito' : ' · dolor: sí') : '';
      const di = DI(wk, i), ent = r && r.skip && doneCount(r, di) < C.dias[di].items.length ? `no pudo (${motivo(r.skip).replace(/^\S+\s/, '').toLowerCase()})` : `${doneCount(r, di)}/${C.dias[di].items.length}`;
      t += `${status(wk, i)} ${DNL[i]}${ROT ? ' (' + cleanT(C.dias[di].titulo) + ')' : ''}: ${ent}${SOLO ? '' : ` · 🍽️${mealsCount(r)}/${COMIDAS.length} · 💧${LIT ? +waterOf(r).toFixed(2) + ' L' : (r ? r.w : 0) + ' vasos'}`}${pain}\n`;
    }
    t += `\nDías completos: ${s.full} (meta ${META})${SOLO ? '' : ` · Comidas completas: ${s.meals}/7 días`} · Racha: ${streak()} semanas`;
    t += `\n🎯 Metas de la semana: ${pct(sumParts(weekDays(wk)))}%`;
    if (C.pesoCorporal) { const a = bwAvg(wk); if (a) t += ` · ⚖️ Promedio: ${a} ${UNIC}`; }
    const lab = { 1: '😴', 2: '😐', 3: '🙂', 4: '😄' };
    if (ci.e || ci.s || ci.a) t += `\nEnergía ${lab[ci.e] || '–'} · Sueño ${lab[ci.s] || '–'} · Ánimo ${lab[ci.a] || '–'}`;
    if (ci.nota) t += `\nNota: ${ci.nota}`;
    return t;
  }

  function viewSemana() {
    const s = weekStats(wk), ci = mem.ci[iso(wk)] || {};
    const pick = (f, label) => `<p class="hint" style="margin:8px 0 4px">${label}</p><div class="pick">${[1, 2, 3, 4].map(v => `<button data-ci="${f}" data-v="${v}" class="${ci[f] === v ? 'on' : ''}">${['😴', '😐', '🙂', '😄'][v - 1]}</button>`).join('')}</div>`;
    const PW = sumParts(weekDays(wk)), PM = sumParts(monthDays()), PT = sumParts(daysIn(fromIso(mem.start), today));
    let h = weekNav() + `
      <div class="panel"><h3>🎯 Mis metas de la semana</h3>
        <div class="ringbox">${ring(PW || dayParts(wk, 0).map(p => ({ ...p, d: 0 })), 160, 11, pct(PW) + '%')}
          <div class="rleg">${(PW || dayParts(wk, 0).map(p => ({ ...p, d: 0, t: 0 }))).map(p => `<div><i style="background:${p.c}"></i>${p.k}<b>${Math.round(ratio(p) * 100)}%</b></div>`).join('')}</div></div>
        <div class="periods"><div><b>${pct(PW)}%</b>esta semana</div><div><b>${pct(PM)}%</b>este mes</div><div><b>${pct(PT)}%</b>desde que empecé</div></div>
        <p class="hint" style="margin:8px 0 0">Cada casilla que marcas llena tu círculo. Cuenta solo los días que ya pasaron.</p></div>
      <div class="panel"><h3>📊 Mi semana</h3><div class="stats">
        <div><b>${s.full}/${META}</b>días completos</div>${SOLO ? `<div><b>${Object.keys(weights()).length}</b>ejercicios con peso</div>` : `<div><b>${s.meals}/7</b>días con ${COMIDAS.length} comidas</div>
        <div><b>${s.hyd}/7</b>días con agua</div>`}<div><b>${streak()}</b>semanas seguidas</div>
      </div></div>
      <div class="panel"><h3>📝 ¿Cómo me fue esta semana?</h3>
        ${pick('e', '⚡ Mi energía')}${pick('s', '😴 Cómo dormí')}${pick('a', '😊 Mi ánimo')}
        <p class="hint" style="margin:10px 0 4px">✍️ Algo que quiera contarle a mi coach</p>
        <textarea data-ci-nota placeholder="Opcional">${ci.nota || ''}</textarea>
      </div>
      <div class="panel"><h3>📲 Manda tu semana</h3><p class="hint">Envíale tu resumen a tu coach o a tu familia.</p>
        <div class="btns"><a class="wa" data-a="wa" href="https://wa.me/?text=${encodeURIComponent(summary())}">🟢 WhatsApp</a><button data-a="copy">📋 Copiar</button></div>
        <div class="msg" id="msg"></div></div>
      <div class="panel"><h3>🏅 Mis logros</h3><div class="badges">
        ${badges().map(([e, t, g]) => `<div class="badge ${g ? 'got' : ''}"><span>${e}</span>${t}</div>`).join('')}
      </div></div>
      <div class="panel"><h3>🔐 Respaldo</h3><p class="hint">Tus marcas viven solo en este teléfono. Copia tu respaldo y guárdalo en WhatsApp. Si cambias de teléfono, pégalo aquí y toca Recuperar.</p>
        <div class="btns"><button data-a="backup">📦 Copiar respaldo</button><button data-a="restore">♻️ Recuperar</button></div>
        <textarea id="bk" placeholder="Pega aquí tu respaldo para recuperarlo"></textarea><div class="msg" id="bkmsg"></div></div>`;
    return h;
  }

  const weeksSince = () => Math.floor((today - fromIso(mem.deload || mem.start)) / (7 * 864e5));
  function spark(v) {
    if (v.length < 2) return '';
    const mn = Math.min(...v), mx = Math.max(...v), W = 80, H = 26;
    const pts = v.map((x, i) => `${(i / (v.length - 1) * W).toFixed(1)},${(H - 3 - (mx === mn ? 0.5 : (x - mn) / (mx - mn)) * (H - 6)).toFixed(1)}`).join(' ');
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${BRAND}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  }
  // filas de peso × reps por serie
  function setRows(e, r, dayIso) {
    const K = e.ek, U = e.U, uni = K.endsWith('~u'), last = lastSet(K, dayIso);
    const saved = (r.ps && r.ps[K]) || (r.p && r.p[K] !== undefined ? [[r.p[K], (r.q || {})[K] || '']] : []);
    const n = Math.max(e.ns || 1, saved.length);
    let h = '<div class="sets">';
    for (let s = 0; s < n; s++) {
      const sv = saved[s] || [], lv = last ? (last.sets[s] || last.sets[last.sets.length - 1] || []) : [];
      const ph = o => { const x = lv[o]; if (x === undefined || x === '') return o % 2 ? 'reps' : U; if (o % 2 === 0 && last.u !== U && !isNaN(parseFloat(x))) return fmt(conv(parseFloat(x), last.u, U)); return x; };
      const inp = (o, cls) => `<input class="${cls}" inputmode="${o % 2 ? 'numeric' : 'decimal'}" data-ps="${K}|${s}|${o}" value="${sv[o] !== undefined ? sv[o] : ''}" placeholder="${ph(o)}">`;
      h += uni ? `<div class="srow uni"><b>S${s + 1}</b><span>Izq</span>${inp(0, 'w')}×${inp(1, 'reps')}<span>Der</span>${inp(2, 'w')}×${inp(3, 'reps')}</div>`
        : `<div class="srow"><b>Serie ${s + 1}</b>${inp(0, 'w')}<span>${U} ×</span>${inp(1, 'reps')}<span>reps</span></div>`;
    }
    const rests = e.rest ? [e.rest] : (C.descansos || [60, 90]);
    h += `<div class="stools">${rests.map(t => `<button class="tbtn" data-t="${t}">⏱️ ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</button>`).join('')}<button data-addset="${K}|${n}">➕ Serie</button><button data-uni="${e.key}" class="${uni ? 'on' : ''}">↔️ Un lado a la vez</button><button data-unit="${e.key}">⚖️ ${U === 'kg' ? '<b>kg</b> · lb' : 'kg · <b>lb</b>'}</button></div>`;
    if (last) h += `<div class="lastt">La vez pasada: <b>${setsTxt(last)}</b></div>`;
    h += '</div>';
    if (C.progresion) h += `<div class="prog" data-sug="${e.key}">${sugerencia(e, dayIso, r)}</div>`;
    return h;
  }
  function weekPlan() {
    let h = `<div class="panel"><h3>🗓️ Cómo queda tu semana</h3><div class="wplan">`;
    for (let i = 0; i < 7; i++) {
      const p = planOf(wk, i), m = { recorrido: ' 🔄', mano: ' ✋', adelantado: ' ✅' }[p.how] || '';
      h += `<button data-day="${i}" class="${i === sel ? 'on' : ''}"><b>${DN[i]} ${addDays(wk, i).getDate()}</b><span>${cleanT(C.dias[p.di].titulo)}${m}</span><i>${status(wk, i)}</i></button>`;
    }
    return h + `</div><p class="hint" style="margin:6px 0 0">🔄 se recorrió · ✋ lo elegí yo · ✅ ya lo adelanté</p></div>`;
  }

  function viewFuerza() {
    const h = weights(), ids = Object.keys(h);
    let out = `<div class="panel"><h3>📈 Mi fuerza</h3><p class="hint">Así se mide tu progreso: por lo que levantas, no por la báscula. Anota el peso en cada ejercicio cuando estés en el gym.</p>`;
    if (!ids.length) out += `<p style="font-size:13.5px">Todavía no hay pesos anotados. 💪 Cuando anotes el peso de un ejercicio, aquí verás cómo vas subiendo.</p>`;
    ids.forEach(id => {
      const base = baseKey(id), vv = (id.match(/@([^~]+)/) || [])[1], U = unitOf(base), v = h[id].map(x => fmt(conv(x.v, x.u, U))), lx = h[id][h[id].length - 1];
      const first = v[0], last = v[v.length - 1], max = Math.max(...v), diff = fmt(last - first);
      const name = (vv && EJ[vv] ? EJ[vv].n : (NAME[base] || (EJ[base] || {}).n || base)) + (id.endsWith('~u') ? ' (un lado)' : '');
      out += `<div class="str"><span>${name}<br><small style="color:var(--muted)">Inicio ${first} · Ahora ${last} ${U}${lx.r ? ' × ' + lx.r : ''} · Récord ${max} ${U}</small></span>${SER ? spark(v) : ''}<span class="${diff > 0 ? 'up' : ''}">${diff > 0 ? '▲ +' + diff : diff < 0 ? diff : '='}</span></div>`;
    });
    if (C.fase2) out += `<p class="hint" style="margin:8px 0 0">${F2on() ? `🚀 <b>${C.fase2.nombre || 'Fase 2'}</b> activa. <button class="tbtn" data-fase="1">Regresar a fase 1</button>` : `🚀 La <b>fase 2</b> (+1 serie en los principales) empieza sola cuando marques tu descarga. <button class="tbtn" data-fase="2">Empezar ya</button>`}</p>`;
    if (C.descarga) { const n = Math.max(0, C.descarga - weeksSince()); out += `<p class="hint" style="margin:8px 0 0">🪫 ${n ? 'Próxima semana de descarga en <b>' + n + '</b> semana' + (n > 1 ? 's' : '') : 'Esta semana te toca <b>descarga</b>: mitad de peso y sin fallo.'}</p>`; }
    out += `</div><div class="panel"><h3>🧠 ¿Cuándo subo de peso?</h3><p style="font-size:13px;margin:0">${C.fuerzaTexto || 'Si terminas tus series y te sobran <b>más de 3 repeticiones</b> dos entrenos seguidos, sube <b>un poquito</b> con ayuda de tu instructor. Si no puedes terminar con buena técnica, baja el peso. Nunca al fallo.'}</p></div>`;
    if (C.pesoCorporal) out += viewPesoCorporal();
    return out;
  }

  // promedio semanal del peso corporal
  function bwAvg(w) {
    const v = []; for (let i = 0; i < 7; i++) { const r = peek(w, i), x = r && parseFloat(r.bw); if (x && !isNaN(x)) v.push(x); }
    return v.length ? +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : null;
  }
  function viewPesoCorporal() {
    const rows = []; let w = todayMon;
    for (let n = 0; n < 12 && iso(addDays(w, 6)) >= mem.start; n++, w = addDays(w, -7)) { const a = bwAvg(w); if (a) rows.push([w, a]); }
    let h = `<div class="panel"><h3>⚖️ Mi peso corporal (promedio por semana)</h3>${C.ritmoPeso ? `<p class="hint">${C.ritmoPeso}</p>` : ''}
      <div class="peso" style="padding:0 0 8px">🎯 Mi meta <input inputmode="decimal" data-goal value="${mem.goal || ''}" placeholder="${UNIC}"> ${UNIC}</div>`;
    if (!rows.length) h += `<p style="font-size:13.5px;margin:0">Todavía no hay pesos. Anótalo en "Hoy" cada mañana.</p>`;
    rows.forEach(([w, a], j) => {
      const prev = rows[j + 1] ? rows[j + 1][1] : null, d = prev !== null ? +(a - prev).toFixed(1) : null;
      h += `<div class="str"><span>${fecha(w)} – ${fecha(addDays(w, 6))}<br><small style="color:var(--muted)">${mem.goal ? 'Faltan ' + Math.abs(+(parseFloat(mem.goal) - a).toFixed(1)) + ' ' + UNIC : ''}</small></span><span><b>${a} ${UNIC}</b> ${d !== null ? `<small class="${d > 0 ? 'up' : ''}">${d > 0 ? '▲ +' : d < 0 ? '▼ ' : '= '}${d !== 0 ? d : ''}</small>` : ''}</span></div>`;
    });
    return h + '</div>';
  }

  function render() {
    const views = { hoy: viewHoy, comida: viewComida, dia: viewDia, semana: viewSemana, fuerza: viewFuerza };
    app.innerHTML = `<div class="wrap">
      <header>${C.marca && C.marca.nombre ? `<div class="brand">${C.marca.nombre}</div>` : ''}<h1>💪 Mi rutina${C.nombre ? ', ' + C.nombre : ''}</h1><p>${C.subtitulo || 'Marca cada ejercicio cuando lo termines.'}</p></header>
      ${views[tab]()}
      <footer>Tus datos se guardan solo en este teléfono.<br>Material educativo; no sustituye la consulta médica.</footer></div>
      <nav class="tabs"><div>
        ${(C.tabComida ? [['hoy', '🏋️', 'Entreno'], ['comida', '🍽️', 'Comida']] : [['hoy', '📅', 'Hoy']]).concat(AG.length ? [['dia', '📋', 'Mi día']] : [], [['semana', '🏅', 'Mi semana'], ['fuerza', '📈', 'Mi fuerza']]).map(([t, e, l]) => `<button data-tab="${t}" class="${tab === t ? 'on' : ''}"><span>${e}</span>${l}</button>`).join('')}
        <button data-a="timer"><span>⏱️</span>Descanso</button>
      </div></nav>
      <div class="timer" id="timer"><div class="sheet"><h3 style="margin:0">⏱️ Descanso</h3><div class="big" id="tt">0:00</div>
        <div class="btns">${(C.descansos || [60, 90]).map(t => `<button data-t="${t}">${t % 60 ? t + ' seg' : t / 60 + ' min'}</button>`).join('')}<button data-a="tclose">Cerrar</button></div></div></div>`;
  }

  // ---------- eventos ----------
  let tInt = null;
  function startTimer(sec) {
    clearInterval(tInt); let left = sec; const el = $('#tt');
    const show = () => { el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); };
    show();
    tInt = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(tInt); el.textContent = '¡Listo! 💪'; try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) {} } }, 1000);
  }
  function copy(text, msgId, ok) {
    const m = document.getElementById(msgId);
    const fallback = () => { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); m.textContent = ok; } catch (e) { m.textContent = 'No se pudo copiar.'; } t.remove(); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { m.textContent = ok; }, fallback); else fallback();
  }

  app.addEventListener('click', ev => {
    const b = ev.target.closest('button, a'); if (!b) return;
    const d = b.dataset;
    if (d.a === 'prev') { wk = addDays(wk, -7); }
    else if (d.a === 'next') { if (iso(wk) < iso(todayMon)) wk = addDays(wk, 7); }
    else if (d.day !== undefined) { sel = +d.day; skipOpen = false; menuOpen = -1; pickOpen = false; armOpen = -1; }
    else if (d.menu !== undefined) { menuOpen = menuOpen === +d.menu ? -1 : +d.menu; armOpen = -1; }
    else if (d.nohay) { mem.nohay = mem.nohay || {}; mem.nohay[d.nohay] = true; Object.keys(mem.vr || {}).forEach(k => { if (mem.vr[k] === d.nohay) delete mem.vr[k]; }); save(); }
    else if (d.sihay) { if (mem.nohay) delete mem.nohay[d.sihay]; save(); }
    else if (d.vopen) { vOpen = vOpen === d.vopen ? '' : d.vopen; }
    else if (d.vr) { const [k, id] = d.vr.split('|'), di = DI(wk, sel), it = C.dias[di].items.find((x, n) => keyOf(x, n) === k); mem.vr = mem.vr || {}; if (it && id === it.id) delete mem.vr[k]; else mem.vr[k] = id; vOpen = ''; save(); }
    else if (d.arm !== undefined) { armOpen = armOpen === +d.arm ? -1 : +d.arm; menuOpen = -1; }
    else if (d.ali) { const [i, id] = d.ali.split(':'), R = rec(wk, sel); R.ar = R.ar || {}; const cur = armIds(R, i).slice(), x = cur.indexOf(id); if (x >= 0) cur.splice(x, 1); else cur.push(id); R.ar[i] = cur; save(); }
    else if (d.armsug !== undefined) { const R = rec(wk, sel); if (R.ar) delete R.ar[d.armsug]; if (R.aq) delete R.aq[d.armsug]; save(); }
    else if (d.aq) { const [i, id, dir] = d.aq.split('|'), R = rec(wk, sel), res = armRes(R, i), a = AL[id], st = stepG(a);
      R.aq = R.aq || {}; R.aq[i] = R.aq[i] || {}; R.aq[i][id] = Math.max(0, Math.round(((res.out[id] || 0) + (+dir) * st) * 10) / 10); save(); }
    else if (d.aqreset !== undefined) { const R = rec(wk, sel); if (R.aq) delete R.aq[d.aqreset]; save(); }
    else if (d.a === 'planopen') { ev.preventDefault(); planOpen = !planOpen; }
    else if (d.copia) { const S = peek(wk, sel) || {}, to = d.copia === 'all' ? [0, 1, 2, 3, 4, 5, 6].filter(x => x !== sel) : [+d.copia];
      to.forEach(x => { const R = rec(wk, x); R.ar = JSON.parse(JSON.stringify(S.ar || {})); R.aq = JSON.parse(JSON.stringify(S.aq || {})); }); save();
      alert('✅ Copiado a ' + (d.copia === 'all' ? 'toda la semana' : DNL[+d.copia])); }
    else if (d.mfsave !== undefined) {
      const box = b.closest('.mform'), v = k => (box.querySelector(`[data-mf="${k}"]`) || {}).value || '', num = k => parseFloat(String(v(k)).replace(',', '.'));
      const n = v('n').trim(), por = v('por'), ug = num('ug'), K = num('k'), P = num('p') || 0, Cc = num('c') || 0, F = num('f') || 0;
      if (!n || !(K > 0) || (por === 'u' && !(ug > 0))) { alert('Escribe el nombre, las calorías y (si es por pieza) cuántos gramos pesa.'); return; }
      const f = por === 'u' ? 100 / ug : 1, g = v('g') || 'carb', id = 'mi_' + n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '_').slice(0, 24) + '_' + Date.now().toString(36).slice(-3);
      const it = { n, e: '🍽️', g, k: K * f, p: P * f, c: Cc * f, f: F * f };
      if (por === 'u') { it.u = ['pieza', 'piezas', ug]; it.fijo = 1; }
      mem.alim = mem.alim || {}; mem.alim[id] = it; AL[id] = it;
      const R = rec(wk, sel), i = d.mfsave; R.ar = R.ar || {}; const cur = armIds(R, i).slice(); cur.push(id); R.ar[i] = cur; save(); }
    else if (d.midel) { if (confirm('¿Borrar este alimento tuyo?')) { if (mem.alim) delete mem.alim[d.midel]; delete AL[d.midel]; save(); } }
    else if (d.armok !== undefined) { const R = rec(wk, sel), i = d.armok; const D = dayTargets(R); R.ar = R.ar || {}; R.ar[i] = armIds(R, i).slice();
      if (D.T[i] < 80) { const sc = D.PT[i] >= 10 ? Math.min(2, Math.round(D.PT[i] / 24 * 2) / 2) : 0; R.ak = R.ak || {}; R.ak[i] = { k: Math.round(sc * 120), p: Math.round(sc * 24), T: D.T[i], PT: D.PT[i] }; }
      else snapMeal(R, i);
      R.f = R.f || {}; R.f[i] = true; if (R.mo) delete R.mo[i]; armOpen = -1; save(); }
    else if (d.op) { const [i, j] = d.op.split(':').map(Number), R = rec(wk, sel); R.mo = R.mo || {}; R.f = R.f || {};
      if (R.mo[i] === j) { delete R.mo[i]; }
      else { R.mo[i] = j; R.f[i] = true;
        if (ARM) { const m = String((MENU[i] || [])[j] || '').match(/~\s*([\d,]+)\s*kcal\s*·\s*(\d+)\s*g/); R.ak = R.ak || {}; if (m) R.ak[i] = { k: +m[1].replace(',', ''), p: +m[2] }; else snapMeal(R, i); } }
      save(); }
    else if (d.meal !== undefined) { const R = rec(wk, sel); R.f = R.f || {}; if (R.f[d.meal]) { delete R.f[d.meal]; if (R.mo) delete R.mo[d.meal]; if (R.ak) delete R.ak[d.meal]; } else { if (ARM) snapMeal(R, d.meal); R.f[d.meal] = true; } save(); }
    else if (d.a === 'pick') { pickOpen = !pickOpen; }
    else if (d.pick !== undefined) { const R = rec(wk, sel); if (d.pick === 'auto') { delete R.di; delete R.dif; } else { R.di = +d.pick; delete R.dif; } pickOpen = false; save(); }
    else if (d.a === 'deload') { mem.deload = iso(today); save(); }
    else if (d.fase) { mem.fase = +d.fase; save(); }
    else if (d.addset) { const [K, n] = d.addset.split('|'), R = rec(wk, sel), wd = K.endsWith('~u') ? 4 : 2; R.ps = R.ps || {};
      const arr = R.ps[K] || (R.ps[K] = R.p[K] !== undefined ? [[R.p[K], (R.q || {})[K] || '']] : []); while (arr.length < +n) arr.push(Array(wd).fill('')); arr.push(Array(wd).fill('')); save(); }
    else if (d.uni) { mem.uni = mem.uni || {}; if (mem.uni[d.uni]) delete mem.uni[d.uni]; else mem.uni[d.uni] = true; save(); }
    else if (d.unit) { mem.un = mem.un || {}; mem.un[d.unit] = unitOf(d.unit) === 'lb' ? 'kg' : 'lb'; save(); }
    else if (d.a === 'skipopen') { skipOpen = true; }
    else if (d.a === 'skipcancel') { skipOpen = false; }
    else if (d.skip) { const R = rec(wk, sel); R.skip = d.skip; skipOpen = false; save(); }
    else if (d.a === 'unskip') { const R = rec(wk, sel); delete R.skip; save(); }
    else if (d.mode) { mode = d.mode; mem.mode = mode; save(); }
    else if (d.tab) { tab = d.tab; window.scrollTo(0, 0); }
    else if (d.ag) { const R = rec(wk, sel); R.ag = R.ag || {}; if (R.ag[d.ag]) delete R.ag[d.ag]; else R.ag[d.ag] = true; save(); }
    else if (d.hab) { const R = rec(wk, sel); R.h = R.h || {}; if (R.h[d.hab]) delete R.h[d.hab]; else R.h[d.hab] = true; save(); }
    else if (d.k) { const R = rec(wk, sel); freeze(R); R.c[d.k] = !R.c[d.k]; if (!R.c[d.k]) delete R.c[d.k]; save(); }
    else if (d.lit) { const R = rec(wk, sel); R.l = Math.max(0, Math.round((waterOf(R) + +d.lit) * 100) / 100); save(); }
    else if (d.water) { const R = rec(wk, sel), i = +d.water; R.w = R.w === i ? i - 1 : i; save(); }
    else if (d.pain) { const R = rec(wk, sel); R.k = R.k === d.pain ? '' : d.pain; save(); }
    else if (d.ci) { const k = iso(wk); mem.ci[k] = mem.ci[k] || {}; mem.ci[k][d.ci] = mem.ci[k][d.ci] === +d.v ? 0 : +d.v; save(); }
    else if (d.a === 'wa') { mem.sent = true; save(); return; }
    else if (d.a === 'copy') { mem.sent = true; save(); copy(summary(), 'msg', '¡Copiado! Pégalo en WhatsApp.'); return; }
    else if (d.a === 'backup') { copy('RUTINA1:' + btoa(unescape(encodeURIComponent(JSON.stringify(mem)))), 'bkmsg', '¡Respaldo copiado! Guárdalo en un chat de WhatsApp.'); return; }
    else if (d.a === 'restore') {
      const m = $('#bkmsg'), v = ($('#bk').value || '').trim();
      try { if (!v.startsWith('RUTINA1:')) throw 0; const o = JSON.parse(decodeURIComponent(escape(atob(v.slice(8))))); if (!o.w) throw 0; mem = o; mem.ci = mem.ci || {}; save(); render(); $('#bkmsg') && ($('#bkmsg').textContent = '✅ ¡Recuperado!'); }
      catch (e) { m.textContent = 'Ese texto no es un respaldo válido.'; }
      return;
    }
    else if (d.a === 'timer') { $('#timer').classList.add('open'); $('#tt').textContent = 'Elige'; return; }
    else if (d.t) { $('#timer').classList.add('open'); startTimer(+d.t); return; }
    else if (d.a === 'tclose') { clearInterval(tInt); $('#timer').classList.remove('open'); return; }
    else return;
    render();
  });
  app.addEventListener('change', ev => {
    const t = ev.target;
    if (t.dataset.ps) {
      const [K, s, o] = t.dataset.ps.split('|'), R = rec(wk, sel), base = baseKey(K), wd = K.endsWith('~u') ? 4 : 2;
      freeze(R); R.ps = R.ps || {}; R.q = R.q || {}; R.un = R.un || {};
      const arr = R.ps[K] || (R.ps[K] = R.p[K] !== undefined ? [[R.p[K], R.q[K] || '']] : []);
      while (arr.length <= +s) arr.push(Array(wd).fill(''));
      while (arr[+s].length < wd) arr[+s].push('');
      arr[+s][+o] = t.value.replace(',', '.').trim();
      const b = bestOf(arr);
      if (b) { R.p[K] = String(b[0]); if (b[1]) R.q[K] = String(b[1]); else delete R.q[K]; R.un[K] = unitOf(base); }
      else { delete R.p[K]; delete R.q[K]; delete R.un[K]; if (!arr.some(x => x.some(v => v !== ''))) delete R.ps[K]; }
      save();
      if (C.autoDescanso && +o % 2 === 1 && t.value.trim()) {
        const it = C.dias[DI(wk, sel)].items.find((x, n) => keyOf(x, n) === base);
        $('#timer').classList.add('open'); startTimer((it && it.descanso) || (C.descansos || [60, 90])[0]);
      }
    }
    if (t.dataset.q) { const R = rec(wk, sel); freeze(R); R.q = R.q || {}; const v = t.value.trim(); if (v) R.q[t.dataset.q] = v; else delete R.q[t.dataset.q]; save(); }
    if (t.hasAttribute('data-bw')) { const R = rec(wk, sel); const v = t.value.replace(',', '.').trim(); if (v) R.bw = v; else delete R.bw; save(); render(); }
    if (t.hasAttribute('data-litros')) { const R = rec(wk, sel), v = parseFloat(t.value.replace(',', '.')); if (!isNaN(v) && v >= 0) R.l = Math.round(v * 100) / 100; else delete R.l; save(); render(); }
    if (t.hasAttribute('data-goal')) { const v = t.value.replace(',', '.').trim(); if (v) mem.goal = v; else delete mem.goal; save(); render(); }
    if (t.dataset.p) { const R = rec(wk, sel); freeze(R); const v = t.value.replace(',', '.').trim(); if (v) R.p[t.dataset.p] = v; else delete R.p[t.dataset.p]; save(); }
    if (C.progresion && (t.dataset.p || t.dataset.q || t.dataset.ps)) {
      const k = baseKey(t.dataset.p || t.dataset.q || t.dataset.ps.split('|')[0]), di = DI(wk, sel);
      const j = C.dias[di].items.findIndex((it, n) => keyOf(it, n) === k), box = app.querySelector(`[data-sug="${k}"]`);
      if (j >= 0 && box) box.innerHTML = sugerencia(item(di, j), iso(addDays(wk, sel)), peek(wk, sel) || {});
    }
    if (t.hasAttribute('data-ci-nota')) { const k = iso(wk); mem.ci[k] = mem.ci[k] || {}; mem.ci[k].nota = t.value.trim(); save(); render(); }
  });

  // 🔎 buscador de alimentos (sin volver a dibujar la página)
  app.addEventListener('input', ev => {
    const t = ev.target; if (!t.hasAttribute('data-armq')) return;
    const q = t.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), box = t.closest('.arm');
    box.querySelectorAll('.armg').forEach(g => { let any = false; g.querySelectorAll('[data-nm]').forEach(b => { const ok = !q || b.dataset.nm.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q); b.style.display = ok ? '' : 'none'; if (ok) any = true; }); g.style.display = any ? '' : 'none'; });
  });

  // Si la página se quedó abierta y ya cambió el día, recarga para mostrar el día de hoy
  const nuevoDia = () => { if (iso(new Date()) !== iso(today)) location.reload(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) nuevoDia(); });
  window.addEventListener('focus', nuevoDia); window.addEventListener('pageshow', nuevoDia);
  setInterval(nuevoDia, 60000);

  render();
})();
