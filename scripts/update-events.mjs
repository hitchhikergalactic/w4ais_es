// Guarda los próximos eventos del calendario de Luma de W4AIS en src/data/events.json.
// Se ejecuta antes de cada build («npm run build»), así que cada despliegue de Vercel trae los eventos del momento.
// Vercel redespliega cada día solo (api/redeploy.js, programado en «crons» de vercel.json).
// Si Luma falla, el archivo se queda como estaba y el build sigue: la web nunca se cae por esto.
// Basado en scripts/actualizar-eventos.mjs de aisafety.es.
//
// Se lee la página pública del calendario (no hace falta la API de pago de Luma).
// Entran los eventos creados en el calendario y también los destacados en él (por ejemplo, el de Madrid),
// porque son los que el propio calendario de W4AIS muestra.
// Los eventos de W4AIS creados en otro calendario (por ejemplo, el de BlueDot Impact) no salen en esa página:
// se añaden a mano en src/data/events-extra.mjs (solo el enlace de Luma) y se leen de su propia página.
import { readFileSync, writeFileSync } from 'node:fs';
import extra from '../src/data/events-extra.mjs';

const CALENDAR = 'cal-XhJ7azfTJM4lIWV';
const PAGE = 'https://luma.com/Women4AISafety';
const TARGET = new URL('../src/data/events.json', import.meta.url);

// Datos que Luma incluye en el HTML de sus páginas (calendario o evento).
async function lumaData(url) {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (women4aisafety.com)' } });
  if (!response.ok) throw new Error(`Luma respondió ${response.status} en ${url}`);
  const json = (await response.text()).match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  if (!json) throw new Error(`La página ${url} no trae los datos de Luma`);
  return JSON.parse(json)?.props?.pageProps?.initialData?.data;
}

try {

const data = await lumaData(PAGE);
if (data?.calendar?.api_id !== CALENDAR) throw new Error('La página no corresponde al calendario de W4AIS');

// Los eventos están repartidos en varias listas (próximos, destacados…): se recorren todas y se quitan duplicados.
const seen = new Map();
const walk = (node) => {
  if (Array.isArray(node)) return node.forEach(walk);
  if (!node || typeof node !== 'object') return;
  const ev = node.event;
  if (ev && typeof ev === 'object' && ev.start_at && ev.api_id && !seen.has(ev.api_id)) seen.set(ev.api_id, ev);
  Object.values(node).forEach(walk);
};
walk(data);

// Eventos de otros calendarios: si uno falla, se avisa y se sigue con el resto.
for (const url of extra) {
  try {
    const ev = (await lumaData(url))?.event;
    if (ev?.api_id && !seen.has(ev.api_id)) seen.set(ev.api_id, ev);
  } catch (error) {
    console.warn(`update-events: no se ha podido leer ${url} (${error.message}).`);
  }
}

const now = Date.now();
const events = [...seen.values()]
  .filter((ev) => ev.visibility === 'public')
  .filter((ev) => new Date(ev.end_at ?? ev.start_at).getTime() > now)
  .map((ev) => {
    const place = ev.geo_address_info ?? {};
    const inPerson = ev.location_type === 'offline';
    return {
      id: ev.api_id,
      name: ev.name.trim(),
      url: `https://luma.com/${ev.url}`,
      start: ev.start_at,
      end: ev.end_at ?? null,
      timezone: ev.timezone ?? 'Europe/Madrid',
      inPerson,
      city: inPerson ? (place.city ?? null) : null,
      venue: inPerson ? (place.address ?? null) : null,
      cover: ev.cover_url ?? null,
    };
  })
  .sort((a, b) => a.start.localeCompare(b.start));

const next = `${JSON.stringify(events, null, 2)}\n`;
let current = '';
try { current = readFileSync(TARGET, 'utf8'); } catch {}
if (next === current) {
  console.log('Sin cambios en los eventos.');
} else {
  writeFileSync(TARGET, next);
  console.log(`Próximos eventos: ${events.length}`);
  events.forEach((e) => console.log(`- ${e.start} ${e.name}`));
}

} catch (error) {
  console.warn(`update-events: no se han podido actualizar los eventos (${error.message}); se usan los guardados.`);
}
