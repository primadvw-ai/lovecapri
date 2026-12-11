import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'marine' | 'anacapri';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['marine', 'anacapri'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  marine: { label: {"it": "Capri e le Marine", "de": "Capri und die Marinen", "en": "Capri and the harbours"}, claim: {"it": "Dal porto ai paesi, curva dopo curva", "de": "Vom Hafen zu den Orten, Kurve um Kurve", "en": "From the harbour to the towns, bend after bend"}, intro: {"it": "La strada da Marina Grande ad Anacapri e la discesa da Capri a Marina Piccola: brevi, ripide e panoramiche.", "de": "Die Straße von Marina Grande nach Anacapri und die Abfahrt von Capri nach Marina Piccola: kurz, steil und mit Aussicht.", "en": "The road from Marina Grande to Anacapri and the descent from Capri to Marina Piccola: short, steep and scenic."}, map: '' },
  anacapri: { label: {"it": "Anacapri e la costa ovest", "de": "Anacapri und die Westküste", "en": "Anacapri and the west coast"}, claim: {"it": "Il lato più tranquillo dell’isola", "de": "Die ruhigste Seite der Insel", "en": "The quietest side of the island"}, intro: {"it": "Da Anacapri al Faro di Punta Carena e alla Grotta Azzurra, tra ulivi, ville e mare aperto.", "de": "Von Anacapri zum Leuchtturm Punta Carena und zur Blauen Grotte, zwischen Olivenbäumen, Villen und offenem Meer.", "en": "From Anacapri to the Punta Carena lighthouse and the Blue Grotto, among olive trees, villas and open sea."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  mpiccola: {"it": "Discesa ripida su strada stretta con bus e taxi. Sola andata; il ritorno è in salita, meglio in e-bike.", "de": "Steile Abfahrt auf schmaler Straße mit Bussen und Taxis. Einfache Strecke; zurück geht es bergauf, besser mit E-Bike.", "en": "A steep descent on a narrow road with buses and taxis. One way; the return is uphill, best by e-bike."},
  mganacapri: {"it": "Salita di quasi 300 metri su strada stretta, con bus e taxi: in e-bike, meglio fuori stagione e di mattina presto. Sola andata.", "de": "Anstieg von fast 300 Metern auf schmaler Straße mit Bussen und Taxis: mit E-Bike, am besten außerhalb der Saison und früh morgens. Einfache Strecke.", "en": "A climb of almost 300 metres on a narrow road with buses and taxis: by e-bike, best out of season and early in the morning. One way."},
  faro: {"it": "Discesa di oltre 250 metri; il ritorno ad Anacapri è tutto in salita. Sola andata, adatta all’e-bike.", "de": "Abfahrt von über 250 Metern; zurück nach Anacapri geht es nur bergauf. Einfache Strecke, gut mit E-Bike.", "en": "A descent of over 250 metres; the way back to Anacapri is all uphill. One way, suited to e-bikes."},
  grotta: {"it": "Discesa a tornanti di circa 200 metri. Sola andata; il ritorno è in salita.", "de": "Abfahrt in Serpentinen von etwa 200 Metern. Einfache Strecke; zurück geht es bergauf.", "en": "A hairpin descent of about 200 metres. One way; the return is uphill."},
  tiberio: {"it": "Brevissimo, con una breve salita. Strada stretta, si va piano. Sola andata.", "de": "Sehr kurz, mit einem kurzen Anstieg. Schmale Straße, langsam fahren. Einfache Strecke.", "en": "Very short, with one brief climb. Narrow lane, ride slowly. One way."},
  mgmp: {"it": "Salita di circa 130 metri e discesa ripida, su strade strette con bus e taxi. Meglio in e-bike, fuori stagione. Sola andata.", "de": "Etwa 130 Meter Anstieg und steile Abfahrt auf schmalen Straßen mit Bussen und Taxis. Besser mit E-Bike, außerhalb der Saison. Einfache Strecke.", "en": "About 130 metres of climbing and a steep descent on narrow roads with buses and taxis. Better on an e-bike, out of season. One way."},
  anamp: {"it": "Quasi tutto in discesa all’andata; il ritorno sale di quasi 300 metri. Sola andata.", "de": "Hinweg fast nur bergab; zurück fast 300 Meter Anstieg. Einfache Strecke.", "en": "Almost all downhill on the way there; the way back climbs almost 300 metres. One way."},
  migliera: {"it": "Via stretta, frequentata da pedoni: si va a passo lento. Il ritorno sale di circa 100 metri. Sola andata.", "de": "Schmale Gasse mit Fußgängern: nur langsam fahren. Zurück etwa 100 Meter Anstieg. Einfache Strecke.", "en": "A narrow lane shared with walkers: ride slowly. The way back climbs about 100 metres. One way."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
