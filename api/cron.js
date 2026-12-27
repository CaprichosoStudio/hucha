// Lo llama Vercel cada 30 minutos (ver "schedules" en vercel.json).
// Recorre las suscripciones y manda los avisos que tocan en la hora local de cada persona.
// Se puede llamar más veces sin problema: cada aviso se manda como mucho una vez al día.
// Cada aviso lleva un texto genérico y su tipo (kind); el móvil lo reescribe con el nombre
// y los datos de la persona (ver nmsg.js), que nunca llegan al servidor.
const { db, ready, send } = require('../lib/push');

const M = require('../lib/msgs');
const days = (a, b) => (a && b ? Math.round((Date.parse(b) - Date.parse(a)) / 864e5) : 0);

function local(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23',
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute, dow: p.weekday };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready()) return res.status(503).json({ error: 'not-configured' });
  const ids = (await db(['SMEMBERS', 'push:subs'])) || [];
  let sent = 0, gone = 0;
  for (const id of ids) {
    const key = 'push:sub:' + id;
    const r = JSON.parse((await db(['GET', key])) || 'null');
    if (!r) { await db(['SREM', 'push:subs', id]); continue; }
    const L = local(r.tz || 'Europe/Madrid'), P = r.prefs || {}, S = r.sent || (r.sent = {});
    const did = r.act === L.date;
    const out = [];
    // 1) recordatorio diario a la hora elegida (si ya apuntó algo hoy y lo pidió así, no molesta).
    //    Si lleva días sin apuntar, Nerito se pone cada vez más dramático; a partir de 2 semanas
    //    solo insiste los días 21 y 30, y después se calla para no ser pesado.
    const away = r.act ? days(r.act, L.date) : 0;
    const quiet = away > 14 && away !== 21 && away !== 30;
    if (P.daily && L.min >= P.time && S.daily !== L.date && !(P.skip && did) && !quiet) {
      const [title, body] = M.daily(id, L.date, away);
      out.push(['daily', { title, body, tag: 'daily', url: '/?add=out', kind: away >= 2 ? 'miss' : 'daily', d: away, n: r.streak || 0 }]);
    }
    // 2) racha en peligro a las 21:30 si no ha apuntado nada hoy
    if (P.streak && r.streak >= 2 && !did && L.min >= 1290 && S.streak !== L.date && S.daily !== L.date) {
      const [title, body] = M.streak(id, L.date, r.streak);
      out.push(['streak', { title, body, tag: 'streak', url: '/?add=out', kind: 'streak', n: r.streak }]);
    }
    // 3) domingo a las 19:00: repaso de la semana
    if (P.weekly && L.dow === 'Sun' && L.min >= 1140 && S.weekly !== L.date) {
      const [title, body] = M.weekly(id, L.date);
      out.push(['weekly', { title, body, tag: 'weekly', url: '/?go=stats', kind: 'weekly' }]);
    }
    // 4) 25 de diciembre, desde las 9:00: Nerito ha dejado un regalo en la app (solo por la mañana)
    if ((P.daily || P.streak || P.weekly) && L.date.endsWith('-12-25') && L.min >= 540 && L.min < 870 && S.xmas !== L.date) {
      const [title, body] = M.xmas();
      out.push(['xmas', { title, body, tag: 'xmas', url: '/?go=xmas', kind: 'xmas' }]);
    }
    // 5) 1 de enero, desde las 9:00: feliz año, el propósito y las uvas (solo por la mañana)
    if ((P.daily || P.streak || P.weekly) && L.date.endsWith('-01-01') && L.min >= 540 && L.min < 870 && S.ny !== L.date) {
      const [title, body] = M.ny(L.date.slice(0, 4));
      out.push(['ny', { title, body, tag: 'ny', url: '/?go=ny', kind: 'ny' }]);
    }
    if (!out.length) continue;
    let dead = false;
    for (const [k, payload] of out) {
      const x = await send(r.sub, payload);
      if (x === 'gone') { dead = true; break; }
      S[k] = L.date; if (x === 'ok') sent++;
    }
    if (dead) { gone++; await db(['DEL', key]); await db(['SREM', 'push:subs', id]); }
    else await db(['SET', key, JSON.stringify(r)]);
  }
  res.json({ ok: true, subs: ids.length, sent, gone });
};
