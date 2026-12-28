/* Real DuckDB with its spatial extension, running in the browser. Nothing is sent anywhere. */
const V = '1.33.1-dev57.0', CDN = `https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@${V}`;
const NEEDLE = 'ST_Point(-122.3493, 47.6205)';
/* want = the reference answer. Each of its columns has to turn up in yours, whatever you call it. */
const TASKS = [
  { t: 'Open the table', ask: 'The table <code>shops</code> holds 792 Seattle coffee shops. Look at the first 10. Just press Run.', start: 'SELECT name, confidence, geometry\nFROM shops\nLIMIT 10;', want: null, need: r => r.rows.length > 0 && r.rows.length <= 50,
    why: "<code>SELECT</code> picks columns and <code>FROM</code> picks the table. That's opening an attribute table and hiding fields. The dots appear because you asked for <code>geometry</code>." },
  { t: 'Filter', ask: 'Find every shop with “roast” in its name.', start: "SELECT name, geometry\nFROM shops\nWHERE name ILIKE '%___%';", fill: ['roast'], want: "SELECT name FROM shops WHERE name ILIKE '%roast%'",
    why: '<code>WHERE</code> is Select By Attributes. <code>ILIKE</code> ignores upper and lower case, and <code>%</code> means “anything here”.' },
  { t: 'Count by group', ask: 'Count the shops for each name and show the top 3, biggest first.', start: 'SELECT name, count(*) AS shops\nFROM shops\nGROUP BY ___\nORDER BY shops ___\nLIMIT 3;', fill: ['name', 'DESC'], want: 'SELECT name, count(*) AS n FROM shops GROUP BY name ORDER BY n DESC LIMIT 3', order: true,
    why: '<code>GROUP BY</code> is Summary Statistics with a case field. Look closely: Starbucks is in there under two names. Real data is messy, and counting is how you catch it.' },
  { t: 'Find the nearest', ask: `Find the 5 shops nearest the Space Needle, in <b>metres</b>. The Needle is at <code>${NEEDLE}</code>.`, start: `SELECT name, geometry,\n  ST_Distance_Sphere(geometry, ___) AS metres\nFROM shops\nORDER BY ___\nLIMIT 5;`, fill: [NEEDLE, 'metres'], want: `SELECT name, ST_Distance_Sphere(geometry, ${NEEDLE}) AS m FROM shops ORDER BY m LIMIT 5`, order: true,
    why: 'This is the Near tool. <code>ST_Distance_Sphere</code> measures over the round Earth. Swap in plain <code>ST_Distance</code> and you get degrees, and shops 2 and 3 trade places. <a href="/degrees/">Here\'s why</a>.' },
  { t: 'Search within a distance', ask: 'List every shop within <b>500 metres</b> of the Space Needle.', start: `SELECT name, geometry\nFROM shops\nWHERE ST_Distance_Sphere(geometry, ${NEEDLE}) ___;`, fill: ['< 500'], want: `SELECT name FROM shops WHERE ST_Distance_Sphere(geometry, ${NEEDLE}) < 500`,
    why: 'Select By Location, with no buffer layer left lying around afterwards.' },
  { t: 'The spatial join', ask: 'Now there are two tables. <code>districts</code> holds 20 parts of Seattle. Count the shops in each one.', start: 'SELECT d.name, count(*) AS shops,\n  any_value(d.geometry) AS geometry\nFROM districts d\nJOIN shops s\n  ON ST_Contains(___, ___)\nGROUP BY d.name\nORDER BY shops DESC;', fill: ['d.geometry', 's.geometry'], want: 'SELECT d.name, count(*) AS n FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) GROUP BY d.name',
    why: 'Spatial Join plus Summary Statistics in one sentence. The container goes first: the district contains the shop. This one pattern covers a huge share of everyday GIS work.' },
  { t: 'Compare fairly', ask: 'Big districts win on count. Show shops <b>per square kilometre</b>, top 5. Area needs a projection in metres, so use UTM zone 10N, <code>EPSG:32610</code>.', start: "SELECT d.name,\n  count(*) / (ST_Area(ST_Transform(\n    any_value(d.geometry), 'EPSG:4326', '___')) / 1e6) AS per_km2,\n  any_value(d.geometry) AS geometry\nFROM districts d\nJOIN shops s ON ST_Contains(d.geometry, s.geometry)\nGROUP BY d.name\nORDER BY per_km2 DESC\nLIMIT 5;", fill: ['EPSG:32610'], want: "SELECT d.name, count(*) / (ST_Area(ST_Transform(any_value(d.geometry), 'EPSG:4326', 'EPSG:32610')) / 1e6) AS k FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) GROUP BY d.name ORDER BY k DESC LIMIT 5", order: true,
    why: 'Normalize before you map. Greater Duwamish falls right out of the running and the University District climbs. Same data, fairer question.' },
  { t: 'Few giants or many gardens?', at: 'hawaii', ask: 'Off to Hawaii. <code>farms</code> holds all 710 coffee fields mapped by the state. For each <code>island</code>, show how many fields there are and the <b>average</b> <code>acres</code>.', start: 'SELECT island,\n  count(*) AS fields,\n  ___(acres) AS average_acres,\n  ST_Union_Agg(geometry) AS geometry\nFROM farms\nGROUP BY ___;', fill: ['avg', 'island'], want: 'SELECT island, count(*) AS n, avg(acres) AS a FROM farms GROUP BY island',
    why: 'Kauai has 10 fields averaging about 380 acres. The Big Island has 681 averaging about 9. Two completely different kinds of farming, and one line of SQL shows it.' },
  { t: 'Where does coffee like to live?', at: 'kona', ask: 'Each Kona field has an average <code>elevation_m</code>. Count the fields in each 100 metre step, lowest first. <code>//</code> divides and drops the remainder.', start: 'SELECT elevation_m // ___ * 100 AS step,\n  count(*) AS fields\nFROM farms\nWHERE elevation_m IS NOT NULL\nGROUP BY step\nORDER BY ___;', fill: ['100', 'step'], want: 'SELECT elevation_m // 100 * 100 AS b, count(*) AS n FROM farms WHERE elevation_m IS NOT NULL GROUP BY b ORDER BY b', order: true, map: 'SELECT geometry FROM farms WHERE elevation_m BETWEEN 300 AND 499',
    why: 'You just made a histogram. More than half the fields sit between 300 and 500 metres, and the map shows them: a thin belt along the mountain. The <a href="/cloud-native/#cloud-6">cloud-native track</a> shows where the elevations came from.' },
  { t: 'The loneliest coffee', ask: 'Last one. Which Seattle shop is farthest from its nearest neighbor? Return that one shop and the distance in metres. No blanks this time, just a hint: join <code>shops</code> to itself.', start: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS metres\nFROM shops a\nJOIN shops b ON a.geometry <> b.geometry\n-- finish it\n', want: 'SELECT max(m) AS m FROM (SELECT min(ST_Distance_Sphere(a.geometry, b.geometry)) AS m FROM shops a JOIN shops b ON a.geometry <> b.geometry GROUP BY a.name, a.geometry)', order: true,
    answer: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS metres\nFROM shops a\nJOIN shops b ON a.geometry <> b.geometry\nGROUP BY a.name, a.geometry\nORDER BY metres DESC\nLIMIT 1;',
    why: 'Three shops tie for this one, so any of them is right. You compared every shop with every other shop, more than 600,000 pairs, in a web page. You can write spatial SQL now. Go and pull your own town.' }
];
const answerOf = i => { if (TASKS[i].answer) return TASKS[i].answer; let k = 0; return TASKS[i].start.replace(/___/g, () => TASKS[i].fill[k++]); };

const $ = id => document.getElementById(id);
const el = (t, p, ...k) => { const n = Object.assign(document.createElement(t), p); n.append(...k); return n; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const solved = new Set(store.get('gis-lab') || []), drafts = {};
let conn, at = Math.max(0, TASKS.findIndex((_, i) => !solved.has(i))), under = {}, busy = false;

function open(i) {
  drafts[at] = $('sql').value; at = i; const o = TASKS[i];
  $('taskTitle').textContent = o.t; $('task').innerHTML = o.ask; $('sql').value = drafts[i] || o.start;
  say(''); grow(); $('nextTask').hidden = !solved.has(i) || i === TASKS.length - 1; tabs(); draw([]); $('grid').replaceChildren(); $('count').textContent = '';
}
const grow = () => { const t = $('sql'); t.style.height = 'auto'; t.style.height = Math.max(168, t.scrollHeight + 4) + 'px'; };
function tabs() {
  $('tasks').replaceChildren(...TASKS.map((o, i) => el('button', { type: 'button', textContent: i + 1, title: o.t, ariaLabel: `Exercise ${i + 1}: ${o.t}${solved.has(i) ? ', done' : ''}`, className: solved.has(i) ? 'done' : '', ariaCurrent: String(i === at), onclick: () => { open(i); $('tasks').children[i].focus(); } })));
}
function say(html, kind = '') { const s = $('say'); s.className = 'say ' + kind; s.innerHTML = html; s.hidden = !html; }
const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const plain = v => typeof v === 'bigint' ? Number(v) : v;
async function ask(sql) { const r = await conn.query(sql); return { cols: r.schema.fields.map(f => f.name), rows: r.toArray().map(x => Object.values(x.toJSON()).map(plain)) }; }

/* run one statement; geometry comes back as text for the table and GeoJSON for the map */
async function cook(sql) {
  const types = await conn.query('DESCRIBE ' + sql), geo = types.toArray().map(x => x.toJSON()).filter(c => String(c.column_type).startsWith('GEOMETRY')).map(c => c.column_name);
  const q = c => '"' + c.replace(/"/g, '""') + '"', first = geo[0];
  const swap = geo.length ? ` REPLACE (${geo.map(c => `ST_AsText(${q(c)}) AS ${q(c)}`).join(', ')})` : '';
  const r = await ask(`SELECT *${swap}${first ? `, ST_AsGeoJSON(${q(first)}) AS __map` : ''} FROM (${sql}\n) LIMIT 2000`);
  if (first) { r.shapes = r.rows.map(x => x.pop()).filter(Boolean).map(s => JSON.parse(s)); r.cols.pop(); }
  return r;
}
const same = (a, b) => typeof b !== 'number' ? String(a) === String(b) : Number.isInteger(b) ? Number(a) === b : Math.abs(Number(a) - b) <= Math.max(Math.abs(b) * .005, b >= 10 ? .51 : .06);
async function judge(o, r) {
  if (!o.want) return o.need(r) ? null : 'That ran, but try it with the LIMIT left in.';
  const w = await ask(o.want);
  if (r.rows.length !== w.rows.length) return `That ran, but gave ${r.rows.length} row${r.rows.length === 1 ? '' : 's'}. This one needs ${w.rows.length}.`;
  const col = (t, k) => t.rows.map(x => x[k]), sort = l => o.order ? l : [...l].sort((a, b) => typeof a === 'number' ? a - b : String(a) < String(b) ? -1 : 1);
  if (w.rows[0].some(v => typeof v === 'number' && v > 10) && r.cols.some((_, j) => col(r, j).every(v => typeof v === 'number' && v < .5))) return 'Those tiny numbers are degrees, not metres. Use ST_Distance_Sphere.';
  for (let k = 0; k < w.cols.length; k++) {
    const target = sort(col(w, k));
    if (!r.cols.some((_, j) => { const mine = sort(col(r, j)); return mine.every((v, i) => same(v, target[i])); })) return typeof target[0] === 'number' ? "Close. The numbers aren't what this asks for. Check the units, and the order if there is one." : 'Right number of rows, but not the right places. Check the condition and the order.';
  }
  return null;
}
async function run() {
  if (!conn || busy) return;
  /* phones like to type curly quotes and long dashes */
  let sql = $('sql').value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/—/g, '--').trim();
  $('sql').value = sql; sql = sql.replace(/;(?:\s|--[^\n]*(?:\n|$))*$/, '');
  if (/___/.test(sql)) return say('Fill in the <code>___</code> first. Stuck? “Show me” is free.', 'bad');
  if (!/^(--.*\n\s*)*(select|with|from)\b/i.test(sql)) return say('This lab only runs questions, so start with <code>SELECT</code>.', 'bad');
  busy = true; $('go').ariaDisabled = 'true'; $('go').textContent = 'Running…';
  try {
    const t = performance.now(), r = await cook(sql), ms = Math.max(1, Math.round(performance.now() - t)), wrong = await judge(TASKS[at], r);
    table(r); draw(r.shapes || []);
    if (!wrong && TASKS[at].map) draw((await cook(TASKS[at].map)).shapes);
    if (wrong) say(esc(wrong), 'bad');
    else { solved.add(at); store.set('gis-lab', [...solved]); tabs(); $('nextTask').hidden = at === TASKS.length - 1; say(`<b>Correct, in ${ms} ms.</b> ${TASKS[at].why}`, 'good'); }
  } catch (e) { say("DuckDB couldn't read that. Its message usually points at the exact spot:<pre>" + esc(String(e.message || e).slice(0, 420)) + '</pre>', 'bad'); }
  busy = false; $('go').ariaDisabled = null; $('go').textContent = 'Run';
}
function table(r) {
  const cell = v => v === null || v === undefined ? '' : typeof v === 'number' ? (Number.isInteger(v) ? v.toLocaleString() : v.toLocaleString(undefined, { maximumFractionDigits: 2 })) : String(v).slice(0, 80);
  $('count').textContent = `${r.rows.length.toLocaleString()} row${r.rows.length === 1 ? '' : 's'}${r.rows.length > 100 ? ', first 100 shown' : ''}`;
  $('grid').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...r.cols.map((c, i) => el('th', { className: typeof r.rows[0]?.[i] === 'number' ? 'n' : '', textContent: c })))), el('tbody', {}, ...r.rows.slice(0, 100).map(x => el('tr', {}, ...x.map(v => el('td', { className: typeof v === 'number' ? 'n' : '', textContent: cell(v) })))))));
}
/* a small map: the land underneath, your answer on top */
const VIEW = { seattle: [-122.44, 47.49, -122.235, 47.74], hawaii: [-159.95, 18.8, -154.7, 22.35], kona: [-156.12, 19.15, -155.6, 19.8] };
let last = [];
function draw(shapes) {
  last = shapes; const c = $('map'), w = c.clientWidth, k = Math.min(3, devicePixelRatio || 1); if (!w) return; c.width = c.height = w * k;
  const place = TASKS[at].at || 'seattle', B = VIEW[place], g = c.getContext('2d'); g.scale(k, k);
  const sq = Math.cos((B[1] + B[3]) / 2 * Math.PI / 180), s = w / Math.max((B[2] - B[0]) * sq, B[3] - B[1]), ox = (w - (B[2] - B[0]) * sq * s) / 2, oy = (w - (B[3] - B[1]) * s) / 2;
  const xy = p => [ox + (p[0] - B[0]) * sq * s, oy + (B[3] - p[1]) * s];
  const rings = o => o.type === 'Polygon' ? o.coordinates : o.type === 'MultiPolygon' ? o.coordinates.flat() : o.type === 'GeometryCollection' ? o.geometries.flatMap(rings) : [];
  const area = (o, fill, line, lw = 1) => { g.beginPath(); for (const r of rings(o)) r.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...xy(p))); g.fillStyle = fill; g.fill('evenodd'); g.strokeStyle = line; g.lineWidth = lw; g.stroke(); };
  (under[place] || []).forEach(h => area(h, '#073642', '#586e75'));
  const n = shapes.length, farms = place !== 'seattle'; let i = 0;
  for (const o of shapes) { if (o.type !== 'Point') area(o, farms ? '#a9bf1c' : `rgb(42 161 152/${n > 1 ? .95 - .8 * i / n : .95})`, farms ? '#a9bf1c' : '#eee8d5', farms ? 1.4 : 1); i++; }
  const pts = shapes.filter(o => o.type === 'Point'), rad = pts.length > 300 ? 2.2 : pts.length > 40 ? 3.4 : 5;
  for (const o of pts) { const [x, y] = xy(o.coordinates); g.beginPath(); g.arc(x, y, rad, 0, 7); g.fillStyle = '#d6a51d'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#002b36'; g.stroke(); }
  g.font = '700 13px Overpass,sans-serif'; g.lineJoin = 'round';
  const label = (p, t, dx = 9) => { const [x, y] = xy(p); g.strokeStyle = '#00212a'; g.lineWidth = 4; g.strokeText(t, x + dx, y + 4); g.fillStyle = '#fdf6e3'; g.fillText(t, x + dx, y + 4); return [x, y]; };
  if (!farms) { const [x, y] = label([-122.3493, 47.6205], 'Space Needle'); g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 6, y + 5); g.lineTo(x - 6, y + 5); g.closePath(); g.fillStyle = '#f0716e'; g.fill(); }
  else if (place === 'hawaii') { label([-159.95, 21.62], 'Kauai', 0); label([-157.75, 21.75], 'Oahu', 0); label([-156.1, 21.1], 'Maui', 0); label([-155.6, 19.6], 'Big Island', -20); }
  else { label([-155.99, 19.64], 'Kailua-Kona', -58); label([-155.72, 19.48], 'Mauna Loa', -20); }
}
addEventListener('resize', () => draw(last));

async function start() {
  const b = $('start'), step = t => { $('status').textContent = t; };
  b.disabled = true; b.textContent = 'Starting…';
  try {
    step('Fetching the database, about 6 MB…');
    const duck = await import(CDN + '/+esm');
    const w = new Worker(URL.createObjectURL(new Blob([`importScripts("${CDN}/dist/duckdb-browser-eh.worker.js")`], { type: 'text/javascript' })));
    const db = new duck.AsyncDuckDB(new duck.VoidLogger(), w); await db.instantiate(CDN + '/dist/duckdb-eh.wasm');
    step('Adding the spatial tools…'); conn = await db.connect();
    await conn.query('INSTALL spatial'); await conn.query('LOAD spatial'); await conn.query('SET geometry_always_xy = true');
    step('Loading the coffee data…');
    for (const t of ['shops', 'districts', 'farms', 'land']) { const f = await fetch(`/data/${t}.parquet`); if (!f.ok) throw Error('data missing'); await db.registerFileBuffer(t + '.parquet', new Uint8Array(await f.arrayBuffer())); await conn.query(`CREATE TABLE ${t} AS SELECT * EXCLUDE wkb, ST_GeomFromWKB(wkb) AS geometry FROM '${t}.parquet'`); }
    for (const [k, t] of [['seattle', 'districts'], ['hawaii', 'land']]) under[k] = (await ask(`SELECT ST_AsGeoJSON(geometry) FROM ${t}`)).rows.map(r => JSON.parse(r[0])); under.hawaii.forEach(o => { if (o.type === 'MultiPolygon') o.coordinates = o.coordinates.map(p => [p[0]]); else o.coordinates = [o.coordinates[0]]; }); under.kona = under.hawaii;
    $('door').hidden = true; $('room').hidden = false; $('sql').value = ''; open(at); $('taskTitle').focus();
  } catch (e) { console.error(e); conn = null; b.disabled = false; b.textContent = 'Try again'; step("It didn't load. Check your connection, or try another browser."); }
}
$('sql').oninput = grow; $('start').onclick = start; $('go').onclick = run;
$('sql').onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } };
$('show').onclick = () => { $('sql').value = at ? answerOf(at) : TASKS[0].start; grow(); say('There it is. Read it line by line before you press Run, then try changing one thing.'); };
$('reset').onclick = () => { $('sql').value = TASKS[at].start; grow(); say(''); };
$('nextTask').onclick = () => { open(at + 1); $('taskTitle').focus({ preventScroll: true }); $('taskTitle').scrollIntoView({ block: 'center' }); };
$('keys').onclick = e => { const k = e.target.dataset.k; if (!k) return; const t = $('sql'), a = t.selectionStart; t.setRangeText(k, a, t.selectionEnd, 'end'); t.focus(); };
