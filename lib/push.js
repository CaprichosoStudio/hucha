// Utilidades de los recordatorios: base de datos (Upstash Redis por REST) y envío Web Push.
// Variables de entorno: las crea Vercel al conectar Upstash Redis al proyecto
// (KV_REST_API_URL y KV_REST_API_TOKEN, o UPSTASH_REDIS_REST_URL y UPSTASH_REDIS_REST_TOKEN).
// Las claves VAPID se generan solas la primera vez y se guardan en la base de datos.
const webpush = require('web-push');

const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const CONTACT = process.env.PUSH_CONTACT || 'https://hucha-bay.vercel.app';

const ready = () => !!(DB_URL && DB_TOKEN);

async function db(cmd) {
  const r = await fetch(DB_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${DB_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

let vapid = null;
async function getVapid() {
  if (vapid) return vapid;
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    vapid = { pub: process.env.VAPID_PUBLIC_KEY, priv: process.env.VAPID_PRIVATE_KEY };
  } else {
    const saved = await db(['GET', 'push:vapid']);
    if (saved) vapid = JSON.parse(saved);
    else {
      const k = webpush.generateVAPIDKeys();
      // NX: si dos peticiones llegan a la vez, gana la primera
      await db(['SET', 'push:vapid', JSON.stringify({ pub: k.publicKey, priv: k.privateKey }), 'NX']);
      vapid = JSON.parse(await db(['GET', 'push:vapid']));
    }
  }
  const subject = CONTACT.startsWith('http') || CONTACT.startsWith('mailto:') ? CONTACT : 'mailto:' + CONTACT;
  webpush.setVapidDetails(subject, vapid.pub, vapid.priv);
  return vapid;
}

async function send(sub, payload) {
  await getVapid();
  try {
    await webpush.sendNotification(sub, JSON.stringify(payload), { TTL: 6 * 3600, urgency: 'normal' });
    return 'ok';
  } catch (e) {
    // 404/410: la suscripción ya no existe (app borrada o permiso quitado)
    if (e.statusCode === 404 || e.statusCode === 410) return 'gone';
    console.error('push error', e.statusCode, e.body);
    return 'error';
  }
}

const validId = (id) => typeof id === 'string' && /^[a-z0-9]{8,40}$/i.test(id);

module.exports = { db, ready, getVapid, send, validId };
