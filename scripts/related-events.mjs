// Agenda mundial de seguridad de la IA para events.html: todos los eventos de la API pública de AISafety.com
// (no solo los de mujeres) más las cumbres, congresos y citas de mujeres en IA de src/data/agenda-manual.json,
// con la ruta de viajes ya calculada. Los eventos para mujeres y personas no binarias llevan `women: true`:
// se destacan arriba y pesan más al elegir la ruta. Guarda src/data/related-events.json.
// Se ejecuta antes de cada build («npm run build»), igual que scripts/update-events.mjs, y Vercel redespliega cada día.
// Si la API falla, el archivo se queda como estaba y el build sigue: la web nunca se cae por esto.
// Mismo núcleo que la agenda de aisafety.es (scripts/agenda/core.mjs).
//
// Pruebas sin red: node scripts/related-events.mjs --fixture=scripts/agenda/fixture-aisafety.json --target=/tmp/related.json
import { readFileSync } from 'node:fs';
import { fetchAISafety, normalizeAISafety, loadManual, merge, route, writeIfChanged } from './agenda/core.mjs';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const TARGET = arg('target') ?? new URL('../src/data/related-events.json', import.meta.url);
const MANUAL = new URL('../src/data/agenda-manual.json', import.meta.url);
// Búsquedas en la API: lo que devuelvan se marca como evento para mujeres, aunque el título no lo diga.
const QUERIES = ['women', 'gender', 'non-binary', 'WiML'];

try {
  const fixture = arg('fixture') ? JSON.parse(readFileSync(arg('fixture'), 'utf8')) : null;
  const { raw, meta, matched } = await fetchAISafety({ queries: QUERIES, fixture });
  const api = raw.map((ev) => normalizeAISafety(ev, matched)).filter(Boolean);
  if (api.length === 0) throw new Error(`the AISafety.com API returned ${raw.length} records, none with a name and a date`);

  const manual = loadManual(MANUAL);
  const events = merge([manual, api]);
  const data = {
    generatedAt: new Date().toISOString(),
    sources: [
      { name: 'AISafety.com', url: 'https://aisafety.com/events', count: api.length, license: meta.license ?? null, attribution: meta.attribution ?? null },
      { name: 'list checked by hand', url: 'https://github.com/hitchhikergalactic/w4ais_es/blob/main/src/data/agenda-manual.json', count: manual.length },
    ],
    events,
    route: route(events, { womenBonus: 3 }),
  };
  console.log(`related-events: ${api.length} events from AISafety.com, ${manual.length} from the manual list, ${events.filter((e) => e.women).length} for women; route of ${data.route.length} legs.`);
  console.log(writeIfChanged(TARGET, data) ? 'related-events.json updated.' : 'No changes in related events.');
} catch (error) {
  console.warn(`related-events: could not update (${error.message}); keeping the saved events.`);
}
