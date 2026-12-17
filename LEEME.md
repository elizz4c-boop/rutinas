# Mi Rutina: plantilla para clientes

Cada cliente tiene su propia carpeta con su link personal. Todos comparten la misma app (`app/`).

```
rutinas/
├── app/                  ← la app (no se toca por cliente)
│   ├── app.js            ← lógica: calendario, casillas, logros, respaldo
│   ├── app.css           ← diseño
│   ├── ejercicios.js     ← biblioteca de ejercicios y sus suplentes sin máquina
│   └── dibujos.js        ← dibujos propios animados de cada ejercicio
├── c/
│   └── p-8w4n2v/         ← un cliente = una carpeta
│       ├── index.html    ← igual para todos
│       └── config.js     ← SU rutina y precauciones
├── plantilla-cliente/    ← copia esta carpeta para cada cliente nuevo
├── index.html            ← portada genérica (no muestra a ningún cliente)
└── robots.txt            ← en esta ubicación los buscadores no lo leen; lo que cuenta es la etiqueta noindex de cada página
```

## Agregar un cliente nuevo (5 minutos)

1. Copia la carpeta `plantilla-cliente` dentro de `c/`.
2. Renómbrala `p-` + 6 letras o números al azar, por ejemplo `p-p3x9rt`. **Sin nombre.**
   Ojo: el repositorio es público, así que cualquiera puede ver las carpetas. No pongas nada que identifique a la persona.
3. Abre `config.js` y cambia:
   - `nombre`: déjalo vacío.
   - `dias`: los ejercicios de cada día. Los `id` están en `app/ejercicios.js`.
   - `precauciones` y `reglas` según la persona.
4. Súbela a GitHub. Su link queda así:
   `https://TU-USUARIO.github.io/rutinas/c/p-p3x9rt/`

### Opcional en `config.js`

- `comidas`: lista de comidas para marcar. Si no la pones, usa las 5 del plan (desayuno, colación, comida, snack antes del gym, cena).
- `medidas`: texto que sale arriba de las comidas para explicar cómo medir (báscula, tamaño de taza).
- `armar`: botón 🧮 en cada comida para armarla con lo del refri. `metas` = kcal por comida, `prot` = gramos de proteína por comida, `sugerida` = combinación recomendada por comida, `refri` = ids de `app/alimentos.js` que hay en casa. La app calcula las cantidades para llegar a las calorías (si cambias tortillas por pan, ajusta las rebanadas). Hay que cargar `app/alimentos.js` en el index.
  - Metas que se ajustan: al marcar una comida se guardan sus kcal y proteína reales (`r.ak`); lo que falta del día se reparte entre las comidas no marcadas. Si ya no quedan calorías, sugiere agua o un batido de proteína con agua. `+ / −` mueve una cantidad (`r.aq`). Alimentos propios en el teléfono (`mem.alim`). 🗓️ Planear la semana: copiar las comidas de un día a otros.
- `variantes: true`: botón 🔁 "Cambiar máquina" en cada ejercicio con pesas (máquina, polea, mancuerna, barra o sin máquina). Los grupos están en `VARIANTES` de `app/ejercicios.js`; en la rutina, `vg` fuerza el grupo y `eq` la etiqueta. Cada variante guarda sus propios pesos.
- `fase2`: `{ nombre, d: { key: "dosis nueva" } }`. Empieza sola cuando la persona marca su descarga; en Mi fuerza se puede activar o regresar a fase 1.
- `soloRutina: true`: la página muestra solo la rutina (sin comidas, agua ni hábitos). `ayuda: [[título, texto]]`: panel "❓ Cómo usar mi app" en Hoy.
- `menu`: opciones de cada comida, por número (0 = la primera comida). Si está vacío, solo salen las casillas.
- `motivos`: motivos del botón "Hoy no puedo entrenar". Ejemplo: `[['trabajo','💼 Trabajo'], ['otro','🤷 Otro']]`.
- `habitos`: casillas diarias extra, como `[['creatina','💊 Creatina 5 g'], ['sueno','😴 Dormí 7–9 h']]`.
- `pesoCorporal: true`: muestra "Mi peso de hoy" y, en "Mi fuerza", el promedio semanal con su meta. La meta la escribe el cliente en su teléfono.
- `unidad` (peso de los ejercicios) y `unidadCuerpo` (báscula): `'kg'` o `'lb'`.
- `reps: true`: pide las repeticiones junto al peso.
- `modoCasa: false`: oculta el botón "Sin máquinas".
- `descansos`: segundos del cronómetro, por ejemplo `[120, 180]`.
- `fuerzaTexto` y `ritmoPeso`: textos de "¿Cuándo subo de peso?" y del peso corporal.

### Círculo de metas
Sale solo en "Mi semana" (grande) y en "Hoy" (chico). Junta ejercicios, comidas, agua (hasta la meta mínima) y hábitos. Cuenta solo los días que ya pasaron desde que la persona empezó, y muestra la semana, el mes y el total.

## Reglas de privacidad

En `config.js` **solo** van:
- Su rutina, reglas y precauciones generales (por ejemplo, "nada de saltos").

**Nunca** pongas: nombre, apellido, edad, peso, estatura, escuela, dirección, teléfono, fotos ni diagnósticos.
Esos datos guárdalos tú, fuera de GitHub.

Las marcas de cada cliente (casillas, agua, pesos, dolor) **no se suben a internet**: se quedan en su teléfono.
Para que tú las veas, el cliente te manda su resumen semanal por WhatsApp.

## Agregar un ejercicio nuevo

En `app/ejercicios.js` agrega una línea:

```js
mi_ejercicio: { n:'Nombre en español', emo:'🤸', tip:'Consejo corto', sub:'otro_id' },
```

- `emo`: un emoji, si no tiene dibujo.
- `img`: solo si su dibujo ya está en `dibujos.js`.
- `pesas:true`: muestra la casilla para anotar el peso.
- `sub`: el ejercicio que se usa en modo "Sin máquinas".

## Ideas que vienen de otras apps

| App | Qué tomamos | Cómo lo adaptamos |
|---|---|---|
| Trainerize / TrueCoach / Everfit | Rutina asignada por el coach + check-in semanal | `config.js` por cliente + "¿Cómo me fue esta semana?" en el resumen |
| My PT Hub | App con tu marca | `marca.nombre` y `marca.color` |
| Hevy / Strong | Anotar el peso y ver el récord, cronómetro de descanso | "Peso usado", pestaña "Mi fuerza", botón ⏱️ 60/90 seg |
| Fitbod | Progresión automática | Regla sencilla: si te sobran más de 3 repeticiones dos veces, sube un poquito |
| Streaks | Rachas | "Semanas seguidas" (por semana, no por día, para no presionar) |
| Loop Habit Tracker | Sin cuenta, con exportación de datos | Datos solo en el teléfono + respaldo copiable |
| Habitica | Logros y juego | 9 insignias en "Mi semana" |

Lo que **no** copiamos a propósito: contar calorías, pesarse, rankings contra otras personas y chats dentro de la app (por privacidad y porque hay menores de edad).

### Carga progresiva (opcional)
- `progresion: true` (junto con `reps: true`): debajo de cada ejercicio con pesas dice qué levantar hoy. Usa la vez pasada y el rango de reps de `d` (el último "6–10" que aparezca):
  - Si llegó al tope del rango, sube ~2.5% (redondeado a 2.5 lb o 1 kg).
  - Si quedó dentro del rango, repite el peso con 1 rep más.
  - Si quedó 2 veces bajo el mínimo, baja ~10%.
  - Si hoy le gana a la vez pasada, muestra 🏆.
- `k` en un ejercicio de `dias`: guarda su historial aparte cuando el mismo `id` se usa en otra variante. Ejemplo: `{ id: 'jalon', k: 'jalon_cerrado', ... }`.

### Funciones avanzadas (opcionales, solo con su opción en config.js)
- `rotativa: true`: el entreno que no se hizo se recorre solo. Hay un botón "🔄 Cambiar entreno de este día" y el panel "🗓️ Cómo queda tu semana". El entreno de cada día se guarda en `r.di`; `r.dif` significa que se congeló solo.
- `series: true`: anotas peso × reps por serie (`r.ps`), un lado a la vez (clave `~u`, en `mem.uni`) y kg o lb por ejercicio (`mem.un`, `r.un`). El ejercicio puede llevar `series: n`.
- `casa: 'id'` y `dc` en cada ejercicio: su alternativa en modo "Sin máquinas" (requiere que `modoCasa` no sea false).
- `glosario: [[término, explicación]]`, `descarga: 7` (semanas) y `autoDescanso: true`.
- `ciclo: { descanso: 1 }` (con `rotativa`): en vez de días fijos, los entrenos van en rotación. Toca el que lleva más tiempo sin hacerse, con N días de descanso mínimo entre entrenos (al estilo de la rutina ideal de Heavy Duty).
- `heavyDuty: true`: si te estancas 2 veces, la app te pide descansar un día más en vez de bajar el peso.
- `tabComida: true`: la comida, el agua, los hábitos y el peso se mueven a la pestaña "🍽️ Comida", y "Hoy" se llama "🏋️ Entreno".
- `descanso: seg` en un ejercicio: su botón ⏱️ y el descanso automático usan ese tiempo (por ejemplo, 40 en el finisher).
- `aguaLitros: { min, max }`: el agua se lleva en litros, con botones de vaso, botella, termo y 1 L, o escribiendo el total. Los vasos ya marcados cuentan como ¼ L.
