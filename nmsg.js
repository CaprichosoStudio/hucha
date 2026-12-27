/* Avisos personalizados de Nerito.
   El servidor solo dice QUÉ tipo de aviso toca (diario, racha, domingo…) y manda
   un texto genérico de reserva. El texto con tu nombre y tus números se escribe
   aquí, en el propio móvil, con una ficha que la app guarda en la caché del
   navegador («nerito-me»). Ni tu nombre ni tus importes salen del móvil.
   Lo usan el service worker (al recibir el aviso) y la app (para las muestras). */
(function (G) {
  const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const pad = (n) => String(n).padStart(2, '0');
  const ds = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const eur = (x) => `${Math.round(Math.abs(x)).toLocaleString('es-ES')}\u00a0€`;
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // «{N}» es el nombre. Sin nombre, la frase se queda bien escrita igualmente.
  function nm(t, name) {
    if (name) return t.replace(/\{N\}/g, name);
    const lead = /^\{N\}, /.test(t);
    t = t.replace(/\{N\}, /g, '').replace(/,? \{N\}/g, '').replace(/\{N\}/g, '');
    return lead ? cap(t) : t;
  }
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

  // Ideas que salen de tus datos. Cada una devuelve [título, texto] o nada.
  function dataIdeas(me, now) {
    const L = [];
    const mon = ds(now).slice(0, 7);
    const fresh = me.mon === mon; // presupuestos y mes solo si la ficha es de este mes
    const dom = now.getDate(), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const pace = (dom / dim) * 100;
    if (fresh) for (const b of me.bud || []) {
      const v = { cat: b.n, pc: Math.round(b.pc), left: eur(b.left), dom, sp: eur(b.sp), b: eur(b.b) };
      if (b.pc >= 100) L.push(['{N}, {cat} se ha pasado un poco 😬', 'Llevas {sp} de {b}. Sin dramas: apunta lo de hoy y recolocamos el resto del mes.', v]);
      else if (b.pc >= 80) L.push(['Ojo, {N} 👀', 'Ya llevas el {pc}\u00a0% de tu presupuesto de {cat}. Te quedan {left} hasta fin de mes.', v]);
      else if (b.pc > 0 && b.pc <= pace - 10) L.push(['¡Enhorabuena, {N}! 🎉', 'Llevas solo el {pc}\u00a0% de tu presupuesto de {cat} y ya vamos por el día {dom}. Así sí.', v]);
      else if (b.pc <= pace) L.push(['Vas bien, {N} 👌', 'Llevas el {pc}\u00a0% de tu presupuesto de {cat} y te quedan {left}. Sigue así.', v]);
    }
    for (const g of me.goals || []) {
      const v = { g: g.n, pc: Math.round(g.pc), left: eur(g.left) };
      if (g.pc >= 75) L.push(['¡Ya casi, {N}! 🏁', 'Tu hucha «{g}» va por el {pc}\u00a0%. Solo te faltan {left}.', v]);
      else L.push(['{N}, «{g}» va al {pc}\u00a0%', 'Te faltan {left}. Cada día que apuntas estás un poco más cerca 💰', v]);
    }
    if (fresh && me.mi > 0 && me.mi > me.mo) L.push(['{N}, este mes vas en verde 💚', 'Llevas {s} ahorrados en {m}. Apunta lo de hoy y que siga así.', { s: eur(me.mi - me.mo), m: MES[now.getMonth()] }]);
    return L;
  }

  const GENERIC = [
    ['Toc, toc, {N} 💰', 'Soy tu hucha. Vengo a por los gastos de hoy 🪙'],
    ['Psst… {N} 👀', 'Diez segundos y lo de hoy queda apuntado. Menos que un anuncio.'],
    ['¿Qué tal hoy, {N}?', 'Un día más, una moneda más. ¿Me cuentas cómo ha ido?'],
    ['Pillado, {N} ☕', '¿Has gastado algo hoy? No me mientas, que te veo cara de café.'],
  ];

  function compose(kind, info, me, now) {
    me = me || {}; info = info || {}; now = now || new Date();
    const name = (me.name || '').trim();
    const seed = hash((me.id || '') + ds(now) + kind);
    const n = +info.n || +me.streak || 0, d = +info.d || 0;
    const goal = (me.goals || []).slice().sort((a, b) => b.pc - a.pc)[0];
    const gv = goal ? { g: goal.n, pc: Math.round(goal.pc), left: eur(goal.left) } : null;
    let L = [];

    if (kind === 'daily') {
      const ideas = dataIdeas(me, now);
      if (n >= 3) ideas.push(['🔥 {n} días seguidos, {N}', 'Apunta lo de hoy y van {n1}. Nadie te para.', { n, n1: n + 1 }]);
      // casi siempre algo con tus datos; de vez en cuando, un saludo simple
      L = ideas.length && seed % 5 ? ideas : GENERIC;
    } else if (kind === 'miss') {
      if (d >= 14) L = [['Sigo aquí, {N}', 'Solo quería decirte que sigo aquí. Con mis monedas. Esperándote.'], ['Último intento, {N}', 'No volveré a escribirte… hasta la semana que viene. Te espero 💰']];
      else if (d >= 7) L = [['Una semana, {N} 💔', 'Una semana sin saber de ti. He puesto tu foto en mi monedero.'], ['{N}, te he dejado una nota 📝', '«Me fui a buscar tus gastos. Si vuelves, apunta algo.» Firmado: tu hucha.']];
      else if (d >= 3) L = [['{N}, {d} días sin ti', 'Llevo {d} días mirando la puerta. Vuelve, aunque sea para apuntar un chicle.'], ['Modo triste, {N} 😢', 'He contado mis monedas {d} veces para no aburrirme. Te necesito.']];
      else L = [['Te echo de menos, {N} 🥺', 'Ayer no supe nada de ti. ¿Todo bien? Apunta algo y me quedo tranquilo.'], ['Dos días, {N}…', 'Dos días sin apuntar. Prometo no juzgar. Bueno, un poquito.']];
      if (gv && gv.pc < 100) L.push(['{N}, «{g}» te espera', 'Tu hucha va por el {pc}\u00a0% y sin ti no avanza. ¿Volvemos?', gv]);
    } else if (kind === 'streak') {
      L = [['🔥 {N}, tu racha de {n} días', 'Quedan horas para salvarla. Un gasto, un ingreso, lo que sea.'], ['Alerta roja, {N} 🚨', '{n} días seguidos y hoy aún nada. No me hagas esto a medianoche.']];
      if (gv && gv.pc < 100) L.push(['No lo tires ahora, {N}', '{n} días de racha y tu hucha «{g}» al {pc}\u00a0%. Apunta algo y seguimos.', gv]);
    } else if (kind === 'weekly') {
      const w = me.wk, mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
      if (w && w.k === ds(mon) && w.o > 0) {
        if (w.p > 0 && w.o < w.p) L = [['¡Bravo, {N}! 👏', 'Esta semana llevas {o} gastados, {x} menos que la anterior. Ven a ver el resumen 📊', { o: eur(w.o), x: eur(w.p - w.o) }]];
        else L = [['Tu semana, {N}', 'Llevas {o} gastados esta semana. Ven a ver en qué se ha ido 📊', { o: eur(w.o) }]];
      } else L = [['Domingo de hucha, {N}', 'Café, peli y repaso de la semana. Yo pongo los gráficos 📊']];
    } else if (kind === 'xmas') {
      L = [['¡Feliz Navidad, {N}! 🎄', 'Te he dejado un regalo debajo del árbol. Es solo para hoy: ven a abrirlo 🎁']];
    } else if (kind === 'ny') {
      // la ficha dice si ya tomó las uvas (g) y si ya eligió propósito (p)
      const y = now.getFullYear(), r = me.ny && me.ny.y === y ? me.ny : {}, v = { y, g: r.p };
      L = [['¡Feliz {y}, {N}! 🎆', r.p ? '«{g}» ya está en marcha. ¿Le echamos la primera moneda?'
        : r.g ? '¿Cuál es tu propósito? Cuéntamelo y te preparo la hucha.'
        : '¿Cuál es tu propósito? Ven a contármelo. Y si no has tomado mis uvas, hoy aún estás a tiempo 🍇', v]];
    } else if (kind === 'test') {
      // un ejemplo que se entienda solo: presupuesto o mes; si no, la hucha
      const ideas = dataIdeas(me, now).filter((x) => /\{(cat|s)\}/.test(x[1]));
      const ex = ideas.length ? ideas[seed % ideas.length] : null;
      const body = ex ? 'Así te escribiré: ' + nm(fill(ex[1], ex[2] || {}), name).replace(/^./, (c) => c.toLowerCase())
        : gv ? fill('Así te escribiré: tu hucha «{g}» va por el {pc}\u00a0% y te faltan {left}. ¡A por ello!', gv)
        : 'Así te llegarán mis avisos: con tu nombre y tus números. Prometo ser pesado solo lo justo 💰';
      return [nm('¡Hola, {N}! 👋', name), body];
    }
    if (!L.length) return null;
    // las muestras de la app pueden pedir un tipo concreto (p. ej. «Enhorabuena»)
    const pref = info.prefer ? L.filter((x) => info.prefer.some((r) => x[0].includes(r))) : [];
    const [t, b, v] = pref.length ? pref[0] : L[seed % L.length];
    const vv = Object.assign({ n, d }, v || {});
    return [nm(fill(t, vv), name), nm(fill(b, vv), name)];
  }

  G.NMSG = { compose, CACHE: 'nerito-me', KEY: '/__nerito-me' };
})(self);
