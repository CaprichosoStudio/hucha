// Recordatorios de Nerito: guarda o borra la suscripción de cada móvil.
// GET  /api/push            -> { key } clave pública VAPID
// POST /api/push {action:'save', id, sub, tz, prefs, act, streak}
// POST /api/push {action:'ping', id, act, streak}   (el móvil avisa de que ha apuntado algo)
// POST /api/push {action:'test', id}                (notificación de prueba)
// POST /api/push {action:'del', id}
// No se guarda ningún dato de dinero: solo la suscripción, la zona horaria, las
// preferencias de aviso, el último día con actividad y la racha.
const { db, ready, getVapid, send, validId } = require('../lib/push');

const clean = (p = {}) => ({
  daily: !!p.daily,
  time: Math.max(0, Math.min(1410, Math.round((Number.isFinite(+p.time) && p.time !== null && p.time !== '' ? +p.time : 1260) / 30) * 30)),
  skip: p.skip !== false,
  streak: !!p.streak,
  weekly: !!p.weekly,
});
const okDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready()) return res.status(503).json({ error: 'not-configured' });
  try {
    if (req.method === 'GET') return res.json({ key: (await getVapid()).pub });
    if (req.method !== 'POST') return res.status(405).end();
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (!validId(b.id)) return res.status(400).json({ error: 'bad-id' });
    const key = 'push:sub:' + b.id;

    if (b.action === 'del') {
      await db(['DEL', key]);
      await db(['SREM', 'push:subs', b.id]);
      return res.json({ ok: true });
    }

    const cur = JSON.parse((await db(['GET', key])) || 'null');

    if (b.action === 'save') {
      const s = b.sub;
      if (!s || typeof s.endpoint !== 'string' || !s.endpoint.startsWith('https://') || !s.keys || !s.keys.p256dh || !s.keys.auth)
        return res.status(400).json({ error: 'bad-sub' });
      let tz = 'Europe/Madrid';
      try { if (b.tz) { new Intl.DateTimeFormat('es', { timeZone: b.tz }); tz = b.tz; } } catch (e) {}
      const rec = {
        sub: { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } },
        tz, prefs: clean(b.prefs), act: okDate(b.act), streak: Math.max(0, +b.streak || 0),
        sent: (cur && cur.sent) || {}, upd: Date.now(),
      };
      await db(['SET', key, JSON.stringify(rec)]);
      await db(['SADD', 'push:subs', b.id]);
      return res.json({ ok: true });
    }

    if (!cur) return res.status(404).json({ error: 'unknown' });

    if (b.action === 'ping') {
      cur.act = okDate(b.act) || cur.act;
      cur.streak = Math.max(0, +b.streak || 0);
      cur.upd = Date.now();
      await db(['SET', key, JSON.stringify(cur)]);
      return res.json({ ok: true });
    }

    if (b.action === 'test') {
      const r = await send(cur.sub, { title: '¡Hola! 👋', body: 'Así te llegarán mis recordatorios. Prometo ser pesado solo lo justo 💰', tag: 'test', url: '/', kind: 'test' });
      if (r === 'gone') { await db(['DEL', key]); await db(['SREM', 'push:subs', b.id]); }
      return res.json({ ok: r === 'ok', result: r });
    }

    return res.status(400).json({ error: 'bad-action' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server' });
  }
};
