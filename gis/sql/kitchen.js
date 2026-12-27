/* Real DuckDB with its spatial extension, running in the browser. Nothing is sent anywhere. */
const V = '1.33.1-dev57.0', CDN = `https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@${V}`;
const NEEDLE = 'ST_Point(-122.3493, 47.6205)';
/* want = the reference answer. Each of its columns has to turn up in yours, whatever you call it. */
const ORDERS = [
  { t: 'Taste it', ask: 'The table <code>coffee</code> holds 792 Seattle coffee shops. Look at the first 10. Just press Run.', start: 'SELECT name, confidence, geometry\nFROM coffee\nLIMIT 10;', want: null, need: r => r.rows.length > 0 && r.rows.length <= 50,
    why: "<code>SELECT</code> picks columns, <code>FROM</code> picks the table. That's opening an attribute table and hiding fields. The dots on the map appear because you asked for <code>geometry</code>." },
  { t: 'Only the roasters', ask: 'Find every shop with “roast” in its name.', start: "SELECT name, geometry\nFROM coffee\nWHERE name ILIKE '%___%';", want: "SELECT name FROM coffee WHERE name ILIKE '%roast%'",
    why: '<code>WHERE</code> is Select By Attributes. <code>ILIKE</code> ignores upper and lower case, and <code>%</code> means “anything here”.' },
  { t: 'Who is everywhere?', ask: 'Count the shops for each name and show the top 3, biggest first.', start: 'SELECT name, count(*) AS shops\nFROM coffee\nGROUP BY ___\nORDER BY shops ___\nLIMIT 3;', want: 'SELECT name, count(*) AS shops FROM coffee GROUP BY name ORDER BY shops DESC LIMIT 3', order: true,
    why: "<code>GROUP BY</code> is Summary Statistics with a case field. Look closely: Starbucks is in there under two different names. Real data is messy, and counting is how you catch it." },
  { t: 'Closest to the Space Needle', ask: `Find the 5 nearest shops, in <b>metres</b>. The Needle is at <code>${NEEDLE}</code>.`, start: `SELECT name, geometry,\n  ST_Distance_Sphere(geometry, ___) AS metres\nFROM coffee\nORDER BY ___\nLIMIT 5;`, want: `SELECT name, ST_Distance_Sphere(geometry, ${NEEDLE}) AS m FROM coffee ORDER BY m LIMIT 5`, order: true,
    why: 'This is the Near tool. <code>ST_Distance_Sphere</code> measures over the round Earth. Swap in plain <code>ST_Distance</code> and you get degrees, and shops 2 and 3 trade places. <a href="../degrees/">Here\'s why</a>.' },
  { t: 'A five-minute walk', ask: 'List every shop within <b>500 metres</b> of the Space Needle.', start: `SELECT name, geometry\nFROM coffee\nWHERE ST_Distance_Sphere(geometry, ${NEEDLE}) ___;`, want: `SELECT name FROM coffee WHERE ST_Distance_Sphere(geometry, ${NEEDLE}) < 500`,
    why: 'Select By Location, with no buffer layer left lying around afterwards.' },
  { t: 'The spatial join', ask: 'Now there are two tables. <code>hoods</code> holds 20 Seattle districts. Count the shops in each one.', start: 'SELECT h.name, count(*) AS shops,\n  any_value(h.geometry) AS geometry\nFROM hoods h\nJOIN coffee c\n  ON ST_Contains(___, ___)\nGROUP BY h.name\nORDER BY shops DESC;', want: 'SELECT h.name, count(*) AS shops FROM hoods h JOIN coffee c ON ST_Contains(h.geometry, c.geometry) GROUP BY h.name',
    why: 'Spatial Join plus Summary Statistics in one sentence. The container goes first: the district contains the shop, not the other way round. This one pattern covers a huge share of everyday GIS work.' },
  { t: 'Fair comparison', ask: 'Big districts win on count. Show shops <b>per square kilometre</b>, top 5. Area needs a projection in metres, so use UTM zone 10N, <code>EPSG:32610</code>.', start: "SELECT h.name,\n  count(*) / (ST_Area(ST_Transform(\n    any_value(h.geometry), 'EPSG:4326', '___')) / 1e6) AS per_km2,\n  any_value(h.geometry) AS geometry\nFROM hoods h\nJOIN coffee c ON ST_Contains(h.geometry, c.geometry)\nGROUP BY h.name\nORDER BY per_km2 DESC\nLIMIT 5;", want: "SELECT h.name, count(*) / (ST_Area(ST_Transform(any_value(h.geometry), 'EPSG:4326', 'EPSG:32610')) / 1e6) AS d FROM hoods h JOIN coffee c ON ST_Contains(h.geometry, c.geometry) GROUP BY h.name ORDER BY d DESC LIMIT 5", order: true,
    why: 'Normalize before you map. Greater Duwamish falls right out of the running, and the University District climbs. Same data, fairer question.' },
  { t: 'The loneliest coffee', ask: 'Boss level. Which shop is farthest from its nearest neighbor? Return that one shop and the distance in metres. No blanks this time, just a hint: join <code>coffee</code> to itself.', start: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS metres\nFROM coffee a\nJOIN coffee b ON a.geometry <> b.geometry\n-- finish it\n', want: 'SELECT a.name, min(ST_Distance_Sphere(a.geometry, b.geometry)) AS m FROM coffee a JOIN coffee b ON a.geometry <> b.geometry GROUP BY a.name, a.geometry ORDER BY m DESC LIMIT 1', order: true,
    answer: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS metres\nFROM coffee a\nJOIN coffee b ON a.geometry <> b.geometry\nGROUP BY a.name, a.geometry\nORDER BY metres DESC\nLIMIT 1;',
    why: 'You compared every shop with every other shop, more than 600,000 pairs, in a web page. You can now write spatial SQL. Go pull your own town.' }
];
const ANSWERS = { 1: ['___', 'roast'], 2: ['___', 'name', 'DESC'], 3: ['___', NEEDLE, 'metres'], 4: ['___', '< 500'], 5: ['___', 'h.geometry', 'c.geometry'], 6: ['___', 'EPSG:32610'] };
const answerOf = i => { if (ORDERS[i].answer) return ORDERS[i].answer; let k = 1; return ORDERS[i].start.replace(/___/g, () => ANSWERS[i][k++]); };

const $ = id => document.getElementById(id);
const el = (t, p, ...k) => { const n = Object.assign(document.createElement(t), p); n.append(...k); return n; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const solved = new Set(store.get('gis-kitchen') || []), drafts = {};
let conn, at = Math.max(0, ORDERS.findIndex((_, i) => !solved.has(i))), hoods = [], busy = false;

function open(i) {
  drafts[at] = $('sql').value; at = i; const o = ORDERS[i];
  $('orderTitle').textContent = o.t; $('order').innerHTML = o.ask; $('sql').value = drafts[i] || o.start;
  say(''); grow(); $('nextOrder').hidden = !solved.has(i) || i === ORDERS.length - 1; tabs();
}
const grow = () => { const t = $('sql'); t.style.height = 'auto'; t.style.height = Math.max(168, t.scrollHeight + 4) + 'px'; };
function tabs() {
  $('orders').replaceChildren(...ORDERS.map((o, i) => el('button', { type: 'button', textContent: i + 1, title: o.t, ariaLabel: `Order ${i + 1}: ${o.t}${solved.has(i) ? ', done' : ''}`, className: solved.has(i) ? 'done' : '', ariaCurrent: String(i === at), onclick: () => open(i) })));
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
  const r = await ask(`SELECT *${swap}${first ? `, ST_AsGeoJSON(${q(first)}) AS __map` : ''} FROM (${sql}) LIMIT 2000`);
  if (first) { r.shapes = r.rows.map(x => x.pop()).filter(Boolean).map(s => JSON.parse(s)); r.cols.pop(); }
  return r;
}
const same = (a, b) => typeof b !== 'number' ? String(a) === String(b) : Number.isInteger(b) ? Number(a) === b : Math.abs(Number(a) - b) <= Math.max(Math.abs(b) * .005, b >= 10 ? .51 : .06);
async function judge(o, r) {
  if (!o.want) return o.need(r) ? null : 'That ran, but try it with the LIMIT left in.';
  const w = await ask(o.want);
  if (r.rows.length !== w.rows.length) return `That ran, but gave ${r.rows.length} row${r.rows.length === 1 ? '' : 's'}. This order needs ${w.rows.length}.`;
  const col = (t, k) => t.rows.map(x => x[k]), sort = l => o.order ? l : [...l].sort((a, b) => typeof a === 'number' ? a - b : String(a) < String(b) ? -1 : 1);
  if (w.rows[0].some(v => typeof v === 'number' && v > 10) && r.cols.some((_, j) => col(r, j).every(v => typeof v === 'number' && v < .5))) return 'Those tiny numbers are degrees, not metres. Use ST_Distance_Sphere.';
  for (let k = 0; k < w.cols.length; k++) {
    const target = sort(col(w, k));
    if (!r.cols.some((_, j) => { const mine = sort(col(r, j)); return mine.every((v, i) => same(v, target[i])); })) return typeof target[0] === 'number' ? "Close. The numbers aren't what this order asks for. Check the units, and the order if there is one." : 'Right number of rows, but not the right places. Check the condition and the order.';
  }
  return null;
}
async function run() {
  if (!conn || busy) return;
  /* phones like to type curly quotes and long dashes */
  let sql = $('sql').value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/—/g, '--').trim();
  $('sql').value = sql; sql = sql.replace(/;\s*$/, '');
  if (/___/.test(sql)) return say('Fill in the <code>___</code> first. Stuck? “Show me” is free.', 'bad');
  if (!/^(--.*\n\s*)*(select|with|from)\b/i.test(sql)) return say('This kitchen only serves questions, so start with <code>SELECT</code>.', 'bad');
  busy = true; $('go').disabled = true; $('go').textContent = 'Cooking…';
  try {
    const t = performance.now(), r = await cook(sql), ms = Math.max(1, Math.round(performance.now() - t)), wrong = await judge(ORDERS[at], r);
    table(r); draw(r.shapes || []);
    if (wrong) say(esc(wrong), 'bad');
    else { solved.add(at); store.set('gis-kitchen', [...solved]); tabs(); $('nextOrder').hidden = at === ORDERS.length - 1; say(`Order up, in ${ms} ms. <span style="font-weight:500">${ORDERS[at].why}</span>`, 'good'); }
  } catch (e) { say("DuckDB couldn't read that. Its message usually points at the exact spot:<pre>" + esc(String(e.message || e).slice(0, 420)) + '</pre>', 'bad'); }
  busy = false; $('go').disabled = false; $('go').textContent = 'Run';
}
function table(r) {
  const cell = v => v === null || v === undefined ? '' : typeof v === 'number' ? (Number.isInteger(v) ? v.toLocaleString() : v.toLocaleString(undefined, { maximumFractionDigits: 2 })) : String(v).slice(0, 80);
  $('count').textContent = `${r.rows.length.toLocaleString()} row${r.rows.length === 1 ? '' : 's'}${r.rows.length > 100 ? ', first 100 shown' : ''}`;
  $('grid').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...r.cols.map(c => el('th', { textContent: c })))), el('tbody', {}, ...r.rows.slice(0, 100).map(x => el('tr', {}, ...x.map(v => el('td', { className: typeof v === 'number' ? 'n' : '', textContent: cell(v) })))))));
}
/* a small map: districts underneath, your answer on top */
let last = [];
function draw(shapes) {
  last = shapes; const c = $('map'), w = c.clientWidth, k = Math.min(3, devicePixelRatio || 1); if (!w) return; c.width = c.height = w * k;
  const g = c.getContext('2d'); g.scale(k, k);
  const B = [-122.44, 47.49, -122.235, 47.74], sq = Math.cos(47.6 * Math.PI / 180), s = w / Math.max((B[2] - B[0]) * sq, B[3] - B[1]), ox = (w - (B[2] - B[0]) * sq * s) / 2;
  const xy = p => [ox + (p[0] - B[0]) * sq * s, (B[3] - p[1]) * s];
  const rings = o => o.type === 'Polygon' ? o.coordinates : o.type === 'MultiPolygon' ? o.coordinates.flat() : o.type === 'GeometryCollection' ? o.geometries.flatMap(rings) : [];
  const area = (o, fill, line) => { g.beginPath(); for (const r of rings(o)) r.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...xy(p))); g.fillStyle = fill; g.fill('evenodd'); g.strokeStyle = line; g.lineWidth = 1; g.stroke(); };
  hoods.forEach(h => area(h, '#1d1a31', '#4a4468'));
  const n = shapes.length; let i = 0;
  for (const o of shapes) { if (o.type !== 'Point') area(o, `rgb(255 180 58/${n > 1 ? .85 - .7 * i / n : .85})`, '#fff1d6'); i++; }
  const pts = shapes.filter(o => o.type === 'Point'), rad = pts.length > 300 ? 2.2 : pts.length > 40 ? 3.4 : 5;
  for (const o of pts) { const [x, y] = xy(o.coordinates); g.beginPath(); g.arc(x, y, rad, 0, 7); g.fillStyle = '#ffb43a'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#0b0a14'; g.stroke(); }
  const [x, y] = xy([-122.3493, 47.6205]); g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 6, y + 5); g.lineTo(x - 6, y + 5); g.closePath(); g.fillStyle = '#45e0d0'; g.fill(); g.font = '700 12px Overpass,sans-serif'; g.strokeStyle = '#0b0a14'; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeText('Space Needle', x + 9, y + 4); g.fillText('Space Needle', x + 9, y + 4);
}
addEventListener('resize', () => draw(last));

async function start() {
  const b = $('start'), step = t => { $('status').textContent = t; };
  b.disabled = true; b.textContent = 'Heating up…';
  try {
    step('Fetching the database, about 6 MB…');
    const duck = await import(CDN + '/+esm');
    const w = new Worker(URL.createObjectURL(new Blob([`importScripts("${CDN}/dist/duckdb-browser-eh.worker.js")`], { type: 'text/javascript' })));
    const db = new duck.AsyncDuckDB(new duck.VoidLogger(), w); await db.instantiate(CDN + '/dist/duckdb-eh.wasm');
    step('Adding the spatial tools…'); conn = await db.connect();
    await conn.query('INSTALL spatial'); await conn.query('LOAD spatial'); await conn.query('SET geometry_always_xy = true');
    step('Pouring 792 coffee shops…');
    for (const t of ['coffee', 'hoods']) { const f = await fetch(`../data/${t}.parquet`); if (!f.ok) throw Error('data missing'); await db.registerFileBuffer(t + '.parquet', new Uint8Array(await f.arrayBuffer())); await conn.query(`CREATE TABLE ${t} AS SELECT * EXCLUDE wkb, ST_GeomFromWKB(wkb) AS geometry FROM '${t}.parquet'`); }
    hoods = (await ask('SELECT ST_AsGeoJSON(geometry) FROM hoods')).rows.map(r => JSON.parse(r[0]));
    $('door').hidden = true; $('room').hidden = false; $('sql').value = ''; open(at); draw([]);
  } catch (e) { console.error(e); conn = null; b.disabled = false; b.textContent = 'Try again'; step("It didn't load. Check your connection, or try another browser."); }
}
$('sql').oninput = grow; $('start').onclick = start; $('go').onclick = run;
$('sql').onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } };
$('show').onclick = () => { $('sql').value = at ? answerOf(at) : ORDERS[0].start; grow(); say('There it is. Read it line by line before you press Run, then try changing one thing.'); };
$('reset').onclick = () => { $('sql').value = ORDERS[at].start; grow(); say(''); };
$('nextOrder').onclick = () => { open(at + 1); $('orderTitle').scrollIntoView({ block: 'center' }); };
$('keys').onclick = e => { const k = e.target.dataset.k; if (!k) return; const t = $('sql'), a = t.selectionStart; t.setRangeText(k, a, t.selectionEnd, 'end'); t.focus(); };
