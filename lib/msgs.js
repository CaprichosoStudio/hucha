// Textos de los recordatorios de Nerito: gracioso, insistente y un poco dramático.
// {n} = días de racha, {d} = días sin apuntar nada. Cada aviso elige una variante
// distinta según el día y la persona, para que no se repitan.

const DAILY = [
  ['Nerito', '¿Has gastado algo hoy? No me mientas, que te veo cara de café ☕'],
  ['Nerito', 'Toc, toc. Soy tu hucha. Vengo a por los gastos de hoy 🐷'],
  ['Nerito', 'Diez segundos. Eso cuesta apuntar lo de hoy. Menos que un anuncio.'],
  ['Hora de la hucha', 'Cuéntame lo de hoy y te dejo en paz. Palabra de cerdito.'],
  ['Nerito', 'Las monedas no se apuntan solas. Lo he intentado. No tengo dedos.'],
  ['Nerito', 'Pequeño recordatorio de tu hucha favorita (soy la única, lo sé).'],
  ['Pregunta seria', '¿Ese capricho de hoy cuenta como gasto? Spoiler: sí. Apúntalo.'],
  ['Nerito', 'Tu yo del futuro me ha escrito. Dice que apuntes lo de hoy.'],
  ['Nerito', 'Me aburro. Dame un gasto que apuntar, aunque sea pequeñito.'],
  ['Hucha a la vista', 'Si lo apuntas ahora, esta noche duermes como un cerdito.'],
  ['Nerito', 'He hecho estiramientos para recibir tus gastos de hoy. No me hagas quedar mal.'],
  ['Nerito', 'Un día más, una moneda más. ¿Me cuentas cómo ha ido?'],
];

// racha en peligro, por la noche
const STREAK = [
  ['🔥 {n} días de racha en peligro', 'Quedan horas. Un gasto, un ingreso, lo que sea. ¡Sálvala!'],
  ['Nerito está sudando', 'Tu racha de {n} días cuelga de un hilo. Y yo no sé coser.'],
  ['Alerta roja 🚨', '{n} días seguidos y hoy aún nada. No me hagas esto a medianoche.'],
  ['Tu racha pregunta por ti', '{n} días juntos. ¿De verdad lo vamos a dejar así?'],
  ['🔥 {n} días', 'Apunta una cosa antes de las 12 y tu racha sigue viva. Fácil.'],
  ['Nerito no puede dormir', 'Pensando en tu racha de {n} días. Apunta algo y nos vamos a la cama.'],
];

// cuando lleva días sin abrir la app (de menos a más drama)
const MISS = [
  [2, [
    ['Nerito', 'Ayer no supe nada de ti. Hoy tampoco. Empiezo a preocuparme 🥺'],
    ['Nerito', '¿Todo bien? Tu hucha te echa de menos (y tus gastos también).'],
    ['Nerito', 'Dos días sin apuntar. Prometo no juzgar. Bueno, un poquito.'],
  ]],
  [3, [
    ['Nerito', 'Llevo {d} días mirando la puerta. Vuelve, aunque sea para apuntar un chicle.'],
    ['Nerito está triste', 'He contado mis monedas {d} veces para no aburrirme. Te necesito.'],
    ['Nerito', '{d} días sin ti. He empezado a hablar con la calculadora.'],
  ]],
  [7, [
    ['Nerito', 'Una semana sin saber de ti. He puesto tu foto en mi monedero 💔'],
    ['Nerito ha dejado una nota', '"Me fui a buscar tus gastos. Si vuelves, apunta algo." Firmado: tu hucha.'],
    ['Nerito', '{d} días. Ya no sé si estoy vacío por fuera o por dentro.'],
  ]],
  [14, [
    ['Nerito', 'Vale. Lo entiendo. Solo quería decirte que sigo aquí. Con mis monedas. Solo.'],
    ['Último intento de Nerito', 'No volveré a escribirte... hasta la semana que viene. Te espero 🐷'],
  ]],
];

// domingo
const WEEKLY = [
  ['Tu semana, resumida', 'He hecho cuentas. Ven a ver en qué se ha ido el dinero esta semana 📊'],
  ['Domingo de hucha', 'Café, peli y repaso de la semana. Yo pongo los gráficos.'],
  ['Nerito ha hecho los deberes', 'Tu semana en números te espera. Hay sorpresas (buenas, creo).'],
  ['Domingo 🐷', 'Cinco minutos para mirar la semana y empiezas el lunes como un crack.'],
];

const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
const pick = (list, seed) => list[hash(seed) % list.length];
const fill = ([t, b], v) => [t.replace('{n}', v.n).replace('{d}', v.d), b.replace('{n}', v.n).replace('{d}', v.d)];

// d = días desde el último día con algo apuntado (0 = hoy, 1 = ayer…)
function daily(id, date, d) {
  let list = DAILY;
  for (const [min, L] of MISS) if (d >= min) list = L;
  return fill(pick(list, id + date), { d, n: 0 });
}
const streak = (id, date, n) => fill(pick(STREAK, id + date), { n, d: 0 });
const weekly = (id, date) => pick(WEEKLY, id + date);

module.exports = { daily, streak, weekly, DAILY, STREAK, MISS, WEEKLY };
