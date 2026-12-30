/* Real DuckDB with its spatial extension, running in the browser. Nothing is sent anywhere. */
const V = '1.33.1-dev57.0', CDN = `https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@${V}`;
const NEEDLE = 'ST_Point(-122.3493, 47.6205)';
/* want = the reference answer. Each of its columns has to turn up in yours, whatever you call it. */
const TASKS = [
  { t: 'Open the table', ask: 'The table <code>shops</code> holds 792 Seattle coffee shops. Look at the first 10. Just press Run.', start: 'SELECT name, confidence, geometry\nFROM shops\nLIMIT 10;', want: null, need: r => r.rows.length > 0 && r.rows.length <= 50,
    why: "<code>SELECT</code> picks columns and <code>FROM</code> picks the table. That's opening an attribute table and hiding fields. The dots appear because you asked for <code>geometry</code>." },
  { t: 'Filter', ask: 'Find every shop with “roast” in its name.', start: "SELECT name, geometry\nFROM shops\nWHERE name ILIKE '%___%';", fill: ['roast'], want: "SELECT name FROM shops WHERE name ILIKE '%roast%'",
    why: '<code>WHERE</code> is Select By Attributes. <code>ILIKE</code> ignores upper and lower case, and <code>%</code> means “anything here”.' },
  { t: 'Count by group', ask: 'Count the shops for each name and show the top 3, biggest first. <code>DESC</code> after a column means biggest first.', start: 'SELECT name, count(*) AS shops\nFROM shops\nGROUP BY ___\nORDER BY shops ___\nLIMIT 3;', fill: ['name', 'DESC'], want: 'SELECT name, count(*) AS n FROM shops GROUP BY name ORDER BY n DESC LIMIT 3', order: true,
    why: '<code>GROUP BY</code> is Summary Statistics with a case field. Look closely: Starbucks is in there under two names. Real data is messy, and counting is how you catch it.' },
  { t: 'Find the nearest', ask: `Find the 5 shops nearest the Space Needle, in <b>meters</b>. The Needle is at <code>${NEEDLE}</code>.`, start: `SELECT name, geometry,\n  ST_Distance_Sphere(geometry, ___) AS meters\nFROM shops\nORDER BY ___\nLIMIT 5;`, fill: [NEEDLE, 'meters'], want: `SELECT name, ST_Distance_Sphere(geometry, ${NEEDLE}) AS m FROM shops ORDER BY m LIMIT 5`, order: true,
    why: 'This is the Near tool. <code>ST_Distance_Sphere</code> measures over the round Earth. Swap in plain <code>ST_Distance</code> and you get degrees, and shops 2 and 3 trade places. <a href="/education/degrees/">Here\'s why</a>.' },
  { t: 'Search within a distance', ask: 'List every shop within <b>500 meters</b> of the Space Needle.', start: `SELECT name, geometry\nFROM shops\nWHERE ST_Distance_Sphere(geometry, ${NEEDLE}) ___;`, fill: ['< 500'], want: `SELECT name FROM shops WHERE ST_Distance_Sphere(geometry, ${NEEDLE}) < 500`,
    why: 'Select By Location, with no buffer layer left lying around afterwards.' },
  { t: 'The spatial join', ask: 'Now there are two tables. <code>districts</code> holds 20 parts of Seattle. Count the shops in each one.', start: 'SELECT d.name, count(*) AS shops,\n  any_value(d.geometry) AS geometry\nFROM districts d\nJOIN shops s\n  ON ST_Contains(___, ___)\nGROUP BY d.name\nORDER BY shops DESC;', fill: ['d.geometry', 's.geometry'], want: 'SELECT d.name, count(*) AS n FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) GROUP BY d.name',
    why: 'Spatial Join plus Summary Statistics in one sentence. The container goes first: the district contains the shop. <code>any_value</code> just keeps one copy of the district shape, because every row in the group has the same one. This one pattern covers a huge share of everyday GIS work.' },
  { t: 'Compare fairly', ask: 'Big districts win on count. Show shops <b>per square kilometer</b>, top 5. Area needs a projection in meters, so use UTM zone 10N, <code>EPSG:32610</code>.', start: "SELECT d.name,\n  count(*) / (ST_Area(ST_Transform(\n    any_value(d.geometry), 'EPSG:4326', '___')) / 1e6) AS per_km2,\n  any_value(d.geometry) AS geometry\nFROM districts d\nJOIN shops s ON ST_Contains(d.geometry, s.geometry)\nGROUP BY d.name\nORDER BY per_km2 DESC\nLIMIT 5;", fill: ['EPSG:32610'], want: "SELECT d.name, count(*) / (ST_Area(ST_Transform(any_value(d.geometry), 'EPSG:4326', 'EPSG:32610')) / 1e6) AS k FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) GROUP BY d.name ORDER BY k DESC LIMIT 5", order: true,
    why: 'Normalize before you map. Greater Duwamish falls right out of the running and the University District climbs. Same data, fairer question.' },
  { t: 'Few giants or many gardens?', at: 'hawaii', ask: 'Off to Hawaii. <code>farms</code> holds all 710 coffee fields mapped by the state. For each <code>island</code>, show how many fields there are and the <b>average</b> <code>acres</code>. The function is <code>avg</code>. <code>ST_Union_Agg</code> is Dissolve, so the map has one shape per island.', start: 'SELECT island,\n  count(*) AS fields,\n  ___(acres) AS average_acres,\n  ST_Union_Agg(geometry) AS geometry\nFROM farms\nGROUP BY ___;', fill: ['avg', 'island'], want: 'SELECT island, count(*) AS n, avg(acres) AS a FROM farms GROUP BY island',
    why: 'Kauai has 10 fields averaging about 380 acres. The Big Island has 681 averaging about 9. The total hides that, and the average shows it.' },
  { t: 'Where does coffee like to live?', at: 'kona', ask: 'Each Kona field has an average <code>elevation_m</code>. Count the fields in each 100-meter step, lowest first. <code>//</code> divides and drops the remainder.', start: 'SELECT elevation_m // ___ * 100 AS step,\n  count(*) AS fields\nFROM farms\nWHERE elevation_m IS NOT NULL\nGROUP BY step\nORDER BY ___;', fill: ['100', 'step'], want: 'SELECT elevation_m // 100 * 100 AS b, count(*) AS n FROM farms WHERE elevation_m IS NOT NULL GROUP BY b ORDER BY b', order: true, map: 'SELECT geometry FROM farms WHERE elevation_m BETWEEN 300 AND 499',
    why: 'You just made a histogram. More than half the fields sit between 300 and 500 meters, and the map shows them: a thin belt along the mountain. The <a href="/education/cloud-native/#cloud-6">cloud-native track</a> shows where the elevations came from.' },
  { t: 'The loneliest coffee', ask: 'Which Seattle shop is farthest from its nearest neighbor? Return that one shop and the distance in meters. No blanks this time, just a hint: join <code>shops</code> to itself.', start: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS meters\nFROM shops a\nJOIN shops b ON a.geometry <> b.geometry\n-- finish it\n', want: 'SELECT max(m) AS m FROM (SELECT min(ST_Distance_Sphere(a.geometry, b.geometry)) AS m FROM shops a JOIN shops b ON a.geometry <> b.geometry GROUP BY a.name, a.geometry)', order: true,
    answer: 'SELECT a.name, a.geometry,\n  min(ST_Distance_Sphere(a.geometry, b.geometry)) AS meters\nFROM shops a\nJOIN shops b ON a.geometry <> b.geometry\nGROUP BY a.name, a.geometry\nORDER BY meters DESC\nLIMIT 1;',
    why: 'You compared every shop with every other shop, more than 600,000 pairs, in a web page. Three shops tie, and the lab accepts any of them. But two of those aren\'t really alone. Can you see why?' }
];
/* the ladder for each exercise: what you need, a hint, named mistakes, a question, then a twist on your own query */
const LADDER = [
  { uses: '<code>shops</code>, with <code>name</code>, <code>confidence</code> and <code>geometry</code>', hint: 'Just press Run.',
    q: 'The table has 792 shops. Why look at only ten first?', a: "To see what the columns hold before you ask anything big. It's the same reason you open an attribute table before you run a tool.",
    twist: { ask: 'Which shops is the data least sure about? List every shop with a <code>confidence</code> below 0.5.', want: 'SELECT name FROM shops WHERE confidence < 0.5', why: '28 of 792. Those are the ones to check before you trust the map.' } },
  { uses: '<code>WHERE</code>, <code>ILIKE</code>, and <code>%</code> for “anything”', hint: 'The word goes between the two percent signs.', slips: [[q => /\blike\b/i.test(q), 'LIKE cares about capitals, so it misses Roasters. Try ILIKE.']],
    q: 'What would you miss if you used LIKE instead of ILIKE here?', a: 'Almost everything. LIKE cares about capitals, so it skips Roasters and Roasting. It finds 1 shop instead of 46, and gives no warning.',
    twist: { ask: 'Now find every shop with <b>espresso</b> in its name.', want: "SELECT name FROM shops WHERE name ILIKE '%espresso%'", why: "One word changed and you have a new map. That's why people save queries." } },
  { uses: '<code>count(*)</code>, <code>GROUP BY</code>, <code>ORDER BY</code>, and <code>DESC</code> for biggest first', hint: 'Group by the same column you want one row for.', slips: [[(q, x) => x.rows.length === 3 && !/\bdesc\b/i.test(q), 'Those are the three smallest groups. Add DESC after the column you sort by.']],
    q: 'Your count says Starbucks has 107 shops. Would you put that number in a report?', a: 'Not yet. Another 29 are listed as Starbucks Coffee Company, and a few more under other versions of the name. Grouping only joins names that match exactly.',
    twist: { ask: 'How many shops have <b>starbucks</b> anywhere in their name? Return one number.', want: "SELECT count(*) AS n FROM shops WHERE name ILIKE '%starbucks%'", why: '140, not 107. Cleaning a name changed the answer by about a third.' } },
  { uses: '<code>ST_Distance_Sphere(a, b)</code>, which gives meters, and <code>ORDER BY</code>', hint: 'Both blanks are already in the question. One is the point, and one is the name you gave the distance.', slips: [[q => !/order\s+by/i.test(q), 'Those are any five shops. Sort by the distance to get the nearest five.']],
    q: 'What do you get if you leave out ORDER BY but keep LIMIT 5?', a: "Any five shops, with correct distances. LIMIT only stops after five rows. It's ORDER BY that makes them the nearest five.",
    twist: { ask: 'Which shop is <b>farthest</b> from the Space Needle? Return that one shop and its distance.', want: 'SELECT name, ST_Distance_Sphere(geometry, ST_Point(-122.3493, 47.6205)) AS m FROM shops ORDER BY m DESC LIMIT 1', order: true, why: 'One word, DESC, turned nearest into farthest.' } },
  { uses: '<code>ST_Distance_Sphere(a, b)</code> and <code>&lt;</code>', hint: 'The function already gives meters, so compare it with a number of meters.', always: true, slips: [[q => /ST_Distance\s*\(/i.test(q), 'Plain ST_Distance gives degrees, and everything here is less than 500 degrees away. Use ST_Distance_Sphere.']],
    q: 'If you double the distance to 1,000 meters, will you get twice as many shops?', a: 'Usually more than twice, because twice the distance covers four times the area. Here it goes from 25 to 77, about three times.',
    twist: { ask: 'Check it. List every shop within <b>1,000 meters</b> of the Space Needle.', want: 'SELECT name FROM shops WHERE ST_Distance_Sphere(geometry, ST_Point(-122.3493, 47.6205)) < 1000', why: 'From 25 to 77. Keep that in mind when someone asks you to make the buffer a bit bigger.' } },
  { uses: '<code>ST_Contains(container, thing)</code>, <code>districts d</code> and <code>shops s</code>', hint: 'Say it aloud: the district contains the shop.', slips: [[(q, x) => x.rows.length === 0, 'Nothing matched. The container goes first: the district contains the shop.']],
    q: 'Add up the counts for all 20 districts and you get 775. There are 792 shops. Where did 17 go?', a: "They aren't inside any district, because the box we used to collect shops is bigger than the district map. This kind of join drops what doesn't match, without saying so. Always compare the total with what you started with.",
    twist: { ask: 'Show only the districts with <b>more than 50</b> shops. <code>WHERE</code> filters rows before counting. <code>HAVING</code> filters groups after, and goes right after <code>GROUP BY</code>.', want: 'SELECT d.name, count(*) AS n FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) GROUP BY d.name HAVING count(*) > 50', why: 'Three districts hold more than 40% of the shops.' } },
  { uses: '<code>ST_Area</code>, <code>ST_Transform(shape, from, to)</code>, and UTM zone 10N, which is <code>EPSG:32610</code>', hint: "The blank is the projection you're going to.", always: true, slips: [[q => /3857/.test(q), 'Web Mercator calls them meters but stretches them. Use UTM zone 10N, EPSG:32610.']],
    q: 'Use Web Mercator, EPSG:3857, instead, and the same five districts come out in the same order. So is it fine?', a: 'No. The numbers are wrong by more than half: Downtown shows about 20 shops per square kilometer instead of 43. The order survives only because every district is stretched by nearly the same amount.',
    twist: { ask: 'Which <b>three</b> districts have the most <b>Starbucks</b> per square kilometer?', want: "SELECT d.name, count(*) / (ST_Area(ST_Transform(any_value(d.geometry), 'EPSG:4326', 'EPSG:32610')) / 1e6) AS k FROM districts d JOIN shops s ON ST_Contains(d.geometry, s.geometry) WHERE s.name ILIKE '%starbucks%' GROUP BY d.name ORDER BY k DESC LIMIT 3", order: true, why: 'A filter, a join and a fair comparison, in one question.' } },
  { uses: '<code>avg()</code> for an average, and <code>GROUP BY</code>', hint: 'The second blank is the column you want one row for.',
    q: "Kauai's average is about 380 acres. Is that what a typical Kauai field looks like?", a: 'No. Half of its fields are smaller than about 115 acres, and a few huge ones pull the average up. When sizes are this uneven, show the median as well.',
    twist: { ask: 'Show the <b>median</b> acres for each island instead. The function is called <code>median</code>.', want: 'SELECT island, median(acres) AS m FROM farms GROUP BY island', why: 'Kauai 115, Big Island 4. Still very different, but a fairer picture of a normal field.' } },
  { uses: '<code>//</code>, which divides and drops the remainder', hint: 'Divide by the step, then multiply by the same step.', slips: [[q => /elevation_m\s*\/(?!\/)/i.test(q), 'One slash keeps the decimals, so nearly every field gets its own step. Use two.']],
    q: "A field at 199 meters and one at 200 land in different bars. Does that mean they're different?", a: "No. The edges are ours, not the mountain's. Change the step and the shape of the chart can change, so try two sizes before you tell a story about it.",
    twist: { ask: 'Use <b>50-meter</b> steps instead, lowest first.', want: 'SELECT elevation_m // 50 * 50 AS b, count(*) AS n FROM farms WHERE elevation_m IS NOT NULL GROUP BY b ORDER BY b', order: true, why: 'Now you can see the busiest band is 450 to 499 meters, with 93 fields. The wider bars hid that.' } },
  { uses: '<code>min()</code>, <code>GROUP BY</code>, <code>ORDER BY</code> and <code>LIMIT</code>', hint: "You want one row for each shop, so group by the shop's name and shape. Then sort and keep one.",
    q: 'Two of the three shops that tie for loneliest share one address point. How did they both get called lonely?', a: 'The line <code>a.geometry &lt;&gt; b.geometry</code> was meant to stop a shop matching itself. It also skipped any other shop at exactly the same spot. Only BedHead Coffee is really alone.',
    twist: { ask: 'Fix it. DuckDB gives every row a hidden number called <code>rowid</code>. Compare those instead, and show the <b>3 loneliest</b> shops.', want: 'SELECT a.name, min(ST_Distance_Sphere(a.geometry, b.geometry)) AS m FROM shops a JOIN shops b ON a.rowid <> b.rowid GROUP BY a.rowid, a.name ORDER BY m DESC LIMIT 3', order: true, why: 'Same data, honest answer. This is what a primary key is for.' } }
];
LADDER.forEach((l, i) => Object.assign(TASKS[i], l));
/* a bonus, with no starter. Saved numbers depend on the order, so add new exercises at the end. */
TASKS.push({ t: 'Bonus: the missing espresso machine', ask: "A company that makes espresso machines runs a cafe near the Space Needle. Find it from three clues. It's in the <b>Queen Anne</b> district. It's between <b>500 and 600 meters</b> from the Needle. Its name includes the word <b>cafe</b>. Return its name. There's no starter this time.", start: '',
  want: "SELECT s.name FROM shops s JOIN districts d ON ST_Contains(d.geometry, s.geometry) WHERE d.name = 'Queen Anne' AND s.name ILIKE '%cafe%' AND ST_Distance_Sphere(s.geometry, ST_Point(-122.3493, 47.6205)) BETWEEN 500 AND 600",
  answer: "SELECT s.name, s.geometry\nFROM shops s\nJOIN districts d\n  ON ST_Contains(d.geometry, s.geometry)\nWHERE d.name = 'Queen Anne'\n  AND s.name ILIKE '%cafe%'\n  AND ST_Distance_Sphere(s.geometry, ST_Point(-122.3493, 47.6205))\n      BETWEEN 500 AND 600;",
  uses: 'exercise 6 to join, exercise 5 to measure and exercise 2 to match words', hint: 'Put <code>AND</code> between the clues.',
  q: 'Which clue would you check first if you got no rows?', a: 'Take the clues out one at a time and watch the count. The one that brings rows back is the one to look at. Changing three things at once tells you nothing.',
  why: 'La Marzocco Cafe. You read a question in plain words and wrote the SQL yourself. Now do it with <a href="/education/cloud-native/">your own town</a>.' });
const answerOf = i => { if (TASKS[i].answer) return TASKS[i].answer; let k = 0; return TASKS[i].start.replace(/___/g, () => TASKS[i].fill[k++]); };

const $ = id => document.getElementById(id);
const el = (t, p, ...k) => { const n = Object.assign(document.createElement(t), p); n.append(...k); return n; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const solved = new Set(store.get('gis-lab') || []), half = new Set(store.get('gis-lab-half') || []), drafts = store.get('gis-lab-drafts') || {}, shown = new Set();
let help = 0, twist = null;   /* help: 0 nothing yet, 1 hint given, 2 answer given */
let conn, at = Math.max(0, TASKS.findIndex((_, i) => !solved.has(i))), under = {}, busy = false;

const draft = () => { if (twist) return; drafts[at] = $('sql').value; store.set('gis-lab-drafts', drafts); };
const ladder = n => { help = n; $('show').textContent = n ? 'Show me' : 'Hint'; };
function open(i, first) {
  if (!first) draft(); twist = null; at = i; const o = TASKS[i];
  $('taskTitle').textContent = o.t; $('task').innerHTML = o.ask; $('uses').innerHTML = "<b>You'll need:</b> " + o.uses; $('sql').value = drafts[i] ?? o.start;
  ladder(0); $('think').replaceChildren(); say(''); grow(); $('nextTask').hidden = !solved.has(i) || i === TASKS.length - 1; tabs(); draw([]); $('grid').replaceChildren(); $('count').textContent = '';
}
const grow = () => { const t = $('sql'); t.style.height = 'auto'; t.style.height = Math.max(168, t.scrollHeight + 4) + 'px'; };
function tabs() {
  $('tasks').replaceChildren(...TASKS.map((o, i) => el('button', { type: 'button', textContent: i + 1, title: o.t, ariaLabel: `Exercise ${i + 1}: ${o.t}${solved.has(i) ? ', done' : half.has(i) ? ', half done' : ''}`, className: solved.has(i) ? 'done' : half.has(i) ? 'half' : '', ariaCurrent: String(i === at), onclick: () => { open(i); $('tasks').children[i].focus(); } })));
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
  if (w.rows[0].some(v => typeof v === 'number' && v > 10) && r.cols.some((_, j) => col(r, j).every(v => typeof v === 'number' && v < .5))) return 'Those tiny numbers are degrees, not meters. Use ST_Distance_Sphere.';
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
  if (/___/.test(sql)) return say('Fill in the <code>___</code> first. Stuck? Press Hint.', 'bad');
  if (!/^(--.*\n\s*)*(select|with|from)\b/i.test(sql)) return say('This lab only runs questions, so start with <code>SELECT</code>.', 'bad');
  busy = true; $('go').ariaDisabled = 'true'; $('go').textContent = 'Running…';
  try {
    const t = performance.now(), r = await cook(sql), ms = Math.max(1, Math.round(performance.now() - t)), task = TASKS[at], goal = twist || task;
    const slip = (!twist || task.always) && (task.slips || []).find(([test]) => test(sql, r));
    const wrong = slip ? slip[1] : await judge(goal, r);
    table(r); draw(r.shapes || []);
    if (!wrong && !twist && task.map) draw((await cook(TASKS[at].map)).shapes);
    if (wrong) say(esc(wrong), 'bad');
    else if (twist) { say(`<b>Correct, in ${ms} ms.</b> ${twist.why}`, 'good'); }
    else {
      const own = !shown.has(at); $('nextTask').hidden = at === TASKS.length - 1;
      if (own) { solved.add(at); half.delete(at); } else if (!solved.has(at)) half.add(at);
      store.set('gis-lab', [...solved]); store.set('gis-lab-half', [...half]); tabs();
      if (own || solved.has(at)) { say(`<b>Correct, in ${ms} ms.</b> ${task.why}`, 'good'); think(task); }
      else say("<b>That works, and it's our answer.</b> Press Reset and write it yourself to finish this one.", 'good');
    }
  } catch (e) { say("DuckDB couldn't read that. Its message usually points at the exact spot:<pre>" + esc(String(e.message || e).slice(0, 420)) + '</pre>', 'bad'); }
  busy = false; $('go').ariaDisabled = null; $('go').textContent = 'Run';
}
/* after a solve: one question, then the same query with a twist */
function think(o) {
  const box = el('details', { className: 'q' }, el('summary', {}, el('b', { textContent: 'Check yourself' }), el('span', { innerHTML: o.q })), el('p', { innerHTML: o.a }));
  const go = o.twist && el('button', { type: 'button', className: 'btn line', textContent: 'Now change it', onclick() {
    twist = o.twist; $('task').innerHTML = twist.ask; $('uses').innerHTML = 'Start from your own query and change only what you need. There is no hint for this one.'; say(''); $('think').replaceChildren(); $('taskTitle').focus({ preventScroll: true }); $('taskTitle').scrollIntoView({ block: 'center' });
  } });
  $('think').replaceChildren(box, ...(go ? [el('div', { className: 'btns' }, go)] : []));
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
    for (const t of ['shops', 'districts', 'farms', 'land']) { const f = await fetch(`/education/data/${t}.parquet`); if (!f.ok) throw Error('data missing'); await db.registerFileBuffer(t + '.parquet', new Uint8Array(await f.arrayBuffer())); await conn.query(`CREATE TABLE ${t} AS SELECT * EXCLUDE wkb, ST_GeomFromWKB(wkb) AS geometry FROM '${t}.parquet'`); }
    for (const [k, t] of [['seattle', 'districts'], ['hawaii', 'land']]) under[k] = (await ask(`SELECT ST_AsGeoJSON(geometry) FROM ${t}`)).rows.map(r => JSON.parse(r[0])); under.hawaii.forEach(o => { if (o.type === 'MultiPolygon') o.coordinates = o.coordinates.map(p => [p[0]]); else o.coordinates = [o.coordinates[0]]; }); under.kona = under.hawaii;
    $('door').hidden = true; $('room').hidden = false; open(at, true); $('taskTitle').focus();
  } catch (e) { console.error(e); conn = null; b.disabled = false; b.textContent = 'Try again'; step("It didn't load. Check your connection, or try another browser."); }
}
$('sql').oninput = () => { grow(); draft(); }; $('start').onclick = start; $('go').onclick = run;
$('sql').onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } };
$('show').onclick = () => {
  if (twist) return say('This one is yours to work out. Look back at your last query: what is the smallest change that answers the new question?');
  if (!help) { ladder(1); return say('<b>Hint:</b> ' + TASKS[at].hint); }
  ladder(2); if (at) shown.add(at); $('sql').value = answerOf(at); grow(); say('There it is. Read it line by line, then press Run. After that, press Reset and write it from memory. That second time is when it sticks.');
};
$('reset').onclick = () => { shown.delete(at); twist = null; delete drafts[at]; open(at, true); };
$('nextTask').onclick = () => { open(at + 1); $('taskTitle').focus({ preventScroll: true }); $('taskTitle').scrollIntoView({ block: 'center' }); };
$('keys').onclick = e => { const k = e.target.dataset.k; if (!k) return; const t = $('sql'), a = t.selectionStart; t.setRangeText(k, a, t.selectionEnd, 'end'); t.focus(); };
