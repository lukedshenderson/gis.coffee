{
/* ---------- places: one for each of the 38 midnights ---------- */
const STOPS = [
  ['Pacific/Kiritimati', 'Kiritimati, Kiribati', '', 'First on Earth. The date line bends far east to include these islands.'],
  ['Pacific/Chatham', 'Chatham Islands', 'Ngā mihi o te tau hou!', 'Set 45 minutes ahead of the rest of New Zealand. Fewer than 1,000 people live here.'],
  ['Pacific/Auckland', 'Auckland, New Zealand', 'Ngā mihi o te tau hou!', 'Fireworks launch from the Sky Tower, 328 metres tall.'],
  ['Pacific/Fiji', 'Suva, Fiji', '', 'The 180° line runs right through Fiji, so the date line swerves around it.'],
  ['Australia/Sydney', 'Sydney, Australia', '', 'Fireworks over the harbour, in the middle of summer.'],
  ['Australia/Adelaide', 'Adelaide, Australia', '', 'A half-hour zone plus summer time makes UTC+10:30.'],
  ['Australia/Brisbane', 'Brisbane, Australia', '', 'Queensland skips daylight saving, so it runs an hour behind Sydney.'],
  ['Australia/Darwin', 'Darwin, Australia', '', 'No daylight saving here either, so it runs an hour behind Adelaide.'],
  ['Asia/Tokyo', 'Tokyo, Japan', 'Akemashite omedetō!', 'Temple bells ring 108 times around midnight.'],
  ['Australia/Eucla', 'Eucla, Australia', '', 'A 45-minute zone used by a few roadhouses in the outback.'],
  ['Asia/Shanghai', 'Beijing, China', 'Xīnnián kuàilè!', 'China is wide enough for five time zones but uses one.', [116.4, 39.9]],
  ['Asia/Bangkok', 'Bangkok, Thailand', 'Sawasdee pee mai!', 'The first of three: Lunar New Year and Songkran come later.'],
  ['Asia/Yangon', 'Yangon, Myanmar', '', "Myanmar's own New Year comes in April, with a giant water fight."],
  ['Asia/Dhaka', 'Dhaka, Bangladesh', '', 'Bangladesh sits on the biggest river delta in the world.'],
  ['Asia/Kathmandu', 'Kathmandu, Nepal', 'Naya barsha ko shubhakamana!', 'Nepal set its clock by a mountain, Gaurishankar. That gives UTC+5:45.'],
  ['Asia/Kolkata', 'New Delhi, India', 'Naya saal mubarak!', 'One clock for a country about 2,900 km wide.', [77.2, 28.6]],
  ['Asia/Tashkent', 'Tashkent, Uzbekistan', 'Yangi yilingiz bilan!', "You'd cross at least two countries to reach the sea from here."],
  ['Asia/Kabul', 'Kabul, Afghanistan', '', 'Cross from Afghanistan into China and clocks jump 3½ hours.'],
  ['Asia/Dubai', 'Dubai, UAE', "Sana sa'ida!", 'Fireworks burst from the Burj Khalifa, 828 metres tall.'],
  ['Asia/Tehran', 'Tehran, Iran', '', "Iran's own New Year, Nowruz, starts with spring in March."],
  ['Africa/Nairobi', 'Nairobi, Kenya', 'Heri ya mwaka mpya!', 'Kenya grows famous coffee, just south of the Equator.'],
  ['Europe/Athens', 'Athens, Greece', 'Kalí chroniá!', 'Families smash a pomegranate at the door for luck.'],
  ['Europe/Madrid', 'Madrid, Spain', '¡Feliz año nuevo!', 'Twelve grapes, one for each strike of the clock.'],
  ['Europe/London', 'London, UK', '', 'Big Ben strikes twelve, just west of the 0° line at Greenwich.'],
  ['Atlantic/Cape_Verde', 'Praia, Cabo Verde', 'Feliz ano novo!', 'Ten volcanic islands off West Africa.'],
  ['America/Nuuk', 'Nuuk, Greenland', 'Ukiortaami pilluaritsi!', 'Greenland moved its clocks an hour closer to Europe in 2023.'],
  ['America/Sao_Paulo', 'Rio de Janeiro, Brazil', 'Feliz ano novo!', 'Wear white and jump seven waves at the beach.', [-43.2, -22.9]],
  ['America/St_Johns', "St. John's, Newfoundland", '', 'Half an hour ahead of Halifax, and proud of it.'],
  ['America/Havana', 'Havana, Cuba', '¡Feliz año nuevo!', 'Cuba kept its summer clocks this winter, so it beats Miami by an hour.'],
  ['America/New_York', 'New York, USA', '', 'A ball first dropped in Times Square in 1907.'],
  ['America/Chicago', 'Chicago, USA', '', 'Up north, Manitoba changed its clocks this fall. It went an hour ago.'],
  ['America/Denver', 'Denver, USA', '', 'The Mile High City starts its fireworks 1,609 metres up.'],
  ['America/Los_Angeles', 'Los Angeles, USA', '', 'Vancouver changed its clocks this year, so it went an hour ago.'],
  ['America/Anchorage', 'Anchorage, Alaska', '', 'January 1 gets under six hours of daylight here.'],
  ['Pacific/Marquesas', 'Marquesas Islands', '', 'A half-hour zone all their own in the middle of the Pacific.'],
  ['Pacific/Honolulu', 'Honolulu, Hawaii', 'Hauʻoli Makahiki Hou!', 'Hawaii grows coffee, so this toast can be a mug.'],
  ['Pacific/Pago_Pago', 'Pago Pago, American Samoa', 'Ia manuia le Tausaga Fou!', 'Independent Samoa, next door, had its New Year a full day ago.'],
  ['Etc/GMT+12', 'Baker Island', '', 'Nobody lives here. The last midnight on Earth is for the seabirds.', [-176.48, .19]]
].map(([tz, name, hi, fact, at]) => ({ tz, name, hi: hi || 'Happy New Year!', fact, at }));

/* ---------- small helpers ---------- */
const $ = id => document.getElementById(id), HOUR = 36e5, R = 6371e3;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nap = ms => new Promise(ok => setTimeout(ok, ms));
const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const keep = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let skew = 0;
const now = () => Date.now() + skew;
const put = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
const utc = o => { const a = Math.abs(o), m = Math.round(a % 1 * 60); return 'UTC' + (o < 0 ? '−' : '+') + Math.floor(a) + (m ? ':' + m : ''); };
const clockFmt = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: 'short' });
function span(ms, secs) {
  const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
  return d ? `${d}d ${h}h ${m}m` : h ? `${h}h ${m}m` + (secs ? ` ${s % 60}s` : '') : `${m}m ${s % 60}s`;
}
/* 11.5 -> "11½ hours" */
function hours(h) { const w = Math.floor(h), f = { .25: '¼', .5: '½', .75: '¾' }[h - w] || ''; return `${w || !f ? w : ''}${f} hour${h > 1 || !h ? 's' : ''}`; }

/* ---------- when is midnight, and where? ---------- */
let data, zones = [], Y, mid, party, home;
function intlOffset(tz, t) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t);
  const g = k => +p.find(x => x.type === k).value;
  return Math.round((Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - t) / 9e5) / 4;
}
/* Our file carries the newest rules for its own year, because phones can be months behind.
   Any other year falls back to what the phone knows. */
function offsetOf(tz, baked, year) {
  if (year === data.year && baked !== undefined) return baked;
  try { return intlOffset(tz, Date.UTC(year, 0, 1)); } catch { return baked ?? 0; }
}
const pours = o => Date.UTC(Y, 0, 1) - o * HOUR;
const limit = t => (Date.UTC(Y, 0, 1) - t) / HOUR;   /* offsets at or above this are in the new year */
function season() {
  const t = now(), u = new Date(t).getUTCFullYear(), was = Y + ':' + party;
  for (const y of [u, u + 1]) {
    const o = home.known ? offsetOf(home.tz, home.baked, y) : -new Date(y, 0, 1).getTimezoneOffset() / 60, m = Date.UTC(y, 0, 1) - o * HOUR;
    if (t >= m + 7 * 24 * HOUR) continue;
    [Y, mid, party, home.o] = [y, m, t >= m, o]; break;
  }
  return was !== Y + ':' + party;
}
function newYear() {   /* everything that depends on which year we are waiting for */
  for (const s of STOPS) { const p = data.places[s.tz]; s.at ??= p?.slice(0, 2); s.o = offsetOf(s.tz, p ? p[2] : -12, Y); }
  STOPS.sort((a, b) => b.o - a.o);
  for (const z of zones) z.o = offsetOf(z.tz, z.baked, Y);
  $('you').style.left = (14 - home.o) / 26 * 100 + '%';
  $('epsg').hidden = Y !== 2027;
}
const nextStop = t => STOPS.find(s => pours(s.o) > t);
/* which zone is this point in? */
function inside([x, y], rings) {
  let hit = false;
  for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) hit = !hit;
  return hit;
}
const zoneAt = p => zones.find(z => inside(p, z.rings));

/* ---------- what the page says ---------- */
let mode = 'loading', at = null, run = 0, vt = 0, showing = null;   /* mode: live, look (a chosen moment), play, tap, drop */
function say(kicker, title, text) { put('kicker', kicker); put('title', title); put('text', text); }
function buttons() {
  $('play').textContent = mode === 'play' ? 'Pause' : at === STOPS.length - 1 ? 'Déjà brew' : mode === 'look' ? 'Keep going' : 'Chase midnight';
  $('other').textContent = mode === 'live' ? 'Practice midnight' : 'Back to now';
}
function tick() {
  if (season()) { newYear(); board(); }
  const t = now(), left = Math.max(0, Math.ceil((mid - t) / 1000));
  $('clock').hidden = party; $('happy').hidden = !party;
  if (party) { put('heroText', 'Grounds for celebration'); put('happy', `Happy ${Y}!`); }
  else {
    put('heroText', `${Y} is brewing. Your midnight is in`);
    for (const [k, v] of [['d', Math.floor(left / 86400)], ['h', Math.floor(left / 3600) % 24], ['m', Math.floor(left / 60) % 60], ['s', left % 60]]) {
      const text = String(v).padStart(2, '0');
      if ($(k).textContent !== text) $(k).replaceChildren(...[...text].map(c => el('i', { textContent: c })));
    }
    if (left <= 10 && left > 0 && mode !== 'drop' && mode !== 'loading') drop(mid, true);
  }
  if (mode === 'live') {
    const s = nextStop(t); vt = t;
    if (s) { if (showing !== s) { if (showing && !calm) pop(showing); showing = s; if (sv) look(opening(s)); } say(`Next pour in ${span(pours(s.o) - t, true)}`, s.name, s.fact); }
    else say('All 38 midnights are done', `Everyone's in ${Y}`, `The last drop fell on Baker Island. Chase midnight to see it all again.`);
    paint();
  }
}
let painted;
function paint() {
  const lim = limit(vt), h = Math.max(0, Math.min(26, 14 - lim));
  $('poured').style.width = h / 26 * 100 + '%';
  if (document.activeElement !== $('slide') || mode !== 'look') $('slide').value = h;
  const s = nextStop(vt); $('slide').setAttribute('aria-valuetext', s ? `Next midnight: ${s.name}` : 'Every zone is in the new year');
  const key = [Y, STOPS.filter(s => s.o >= lim).length].join();
  if (key === painted) return;
  painted = key; colour(lim, s?.o); if ($('board').open) board();
}
function board() {
  const t = now(), nx = nextStop(t);
  $('boardText').textContent = `When ${Y} lands around the world, on your clock. Tap one to go there.`;
  $('rows').replaceChildren(...STOPS.map((s, i) => {
    const when = pours(s.o), st = when <= t ? 'in' : s === nx ? 'next' : 'wait';
    return el('li', {}, el('button', { type: 'button', className: 'is-' + st, onclick() { $('board').close(); visit(i); } },
      el('time', { dateTime: new Date(when).toISOString(), textContent: dayFmt.format(when) + ' ' + clockFmt.format(when) }),
      el('span', {}, el('b', { textContent: s.name }), el('small', { textContent: utc(s.o) + (s.o === home.o ? ', same as you' : '') })),
      el('em', { textContent: { in: 'Poured', next: 'Next', wait: 'Brewing' }[st] })));
  }));
}

/* ---------- going places ---------- */
function visit(i, playing) {
  const s = STOPS[i]; at = i; mode = playing ? 'play' : 'look'; if (!playing) run++;
  vt = pours(s.o); showing = null;
  say(`${utc(s.o)}, midnight ${i + 1} of ${STOPS.length}`, s.name, `${s.hi} ${s.fact}`);
  buttons(); paint(); look(s.at, playing ? 900 : 1200);
  setTimeout(() => { if (at === i) celebrate(s); }, calm ? 0 : 450);
}
function celebrate(s) {
  pop(s, 1.25); sound('pop');
  const same = Object.values(data.places).filter(p => p[2] === s.o).sort(() => Math.random() - .5).slice(0, 9);
  same.forEach((p, k) => burst(p, .55, 80 + k * 90));
}
const pop = (s, size = 1) => burst(s.at, size);
async function play() {
  const r = ++run, from = at === null || at >= STOPS.length - 1 ? 0 : at + 1;
  for (let i = from; i < STOPS.length; i++) {
    visit(i, true); await nap(i === from ? 2200 : 1500); if (r !== run) return;
  }
  mode = 'look'; say(`${STOPS.length} midnights in 26 hours`, 'And the pot is empty', `${Y} has reached every zone on Earth. Thanks a latte, ${Y - 1}.`); buttons();
}
function goLive() { run++; mode = 'live'; at = null; showing = null; spot = null; painted = null; buttons(); tick(); }
$('play').onclick = () => { if (mode === 'play') { run++; mode = 'look'; buttons(); } else play(); };
$('other').onclick = () => mode === 'live' ? drop(now() + 10900) : goLive();
$('slide').oninput = e => {
  const h = +e.target.value; let i = 0;
  STOPS.forEach((s, k) => { if (14 - s.o <= h) i = k; });
  if (i !== at || mode !== 'look') visit(i);
};
async function tapped(p) {
  const z = zoneAt(p); if (!z || mode === 'drop') return;
  run++; mode = 'tap'; at = null; spot = p; showing = null; buttons(); burst(p, .5); sound('tick');
  const [x, y] = p, r = run, when = pours(z.o), gap = (when - mid) / HOUR, t = now();
  const there = Math.abs(t - mid) < 14 * 24 * HOUR ? z.o : offsetNow(z.tz, z.o);
  const clock = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(t + there * HOUR);
  const body = `${utc(z.o)}. It's ${clock} there. ` + (when <= t ? `${Y} is already poured.` : gap ? `${Y} arrives ${hours(Math.abs(gap))} ${gap < 0 ? 'before' : 'after'} yours, ${dayFmt.format(when)} ${clockFmt.format(when)} your time.` : `Midnight arrives with yours.`);
  const spotText = `Latte-tude ${Math.abs(y).toFixed(1)}° ${y < 0 ? 'S' : 'N'}, longitude ${Math.abs(x).toFixed(1)}° ${x < 0 ? 'W' : 'E'}`;
  vt = t; paint();
  if (Math.hypot(x, y) < 3) return say(spotText, 'Null Island', 'Zero, zero. Population: every address that ever failed to geocode.');
  say(spotText, z.tz.startsWith('Etc/') ? 'Out at sea' : 'Looking it up…', body);
  if (z.tz.startsWith('Etc/')) return;
  const country = await Promise.race([borders?.queryFeatures({ geometry: { type: 'point', longitude: x, latitude: y }, outFields: ['COUNTRY'], returnGeometry: false }).then(q => q.features[0]?.attributes.COUNTRY).catch(() => null), nap(4000)]);
  if (r === run) put('title', country || 'Out at sea');
}
const offsetNow = (tz, o) => { try { return intlOffset(tz, now()); } catch { return o; } };

/* ---------- the last ten seconds: the globe is the ball, the count is a map scale ---------- */
async function drop(end, real) {
  if (mode === 'drop') return;
  const r = ++run; mode = 'drop'; at = null; spot = null; document.body.classList.add('drop');
  const big = $('big'); $('bigNum').textContent = ''; $('bigText').textContent = real ? `${Y} is almost ready` : 'Practice pour'; big.hidden = false;
  if (!real) { vt = mid - 1000; paint(); }
  look(home.at, 700); let last = 0, falling = false;
  while (now() < end) {
    const n = Math.ceil((end - now()) / 1000);
    if (n !== last && n <= 10) {
      last = n; $('bigNum').textContent = '1:' + n; $('bigText').textContent = n === 1 ? 'Full scale!' : n > 7 ? `Zooming in on ${home.name}` : '';
      big.classList.remove('beat'); void big.offsetWidth; big.classList.add('beat'); sound('tick');
      if (!falling) { falling = true; look(home.at, end - now(), .13); }
    }
    await nap(50);
  }
  season(); vt = real ? now() : mid; showing = null; paint();
  $('bigNum').textContent = Y; $('bigText').textContent = 'Happy New Year! Grounds for celebration.';
  big.classList.remove('beat'); void big.offsetWidth; big.classList.add('beat'); sound('cheer');
  look(home.at, 2600);
  for (let k = 0; k < 26; k++) { burst(null, .8 + Math.random() * .9, k * 260); }
  await nap(calm ? 5000 : 8200); if (r !== run) return;
  big.hidden = true; document.body.classList.remove('drop'); goLive();
}

/* ---------- fireworks, some of them made of map pins ---------- */
const sky = $('sky'), sx = sky.getContext('2d'), COLOURS = ['#ffb43a', '#fff1d6', '#45e0d0', '#ff6b5e', '#ffd98a'];
let shells = [], spot = null, drawing = false, box = { x: 0, y: 0, w: 1, h: 1 };
function burst(place, size = 1, wait = 0) {
  if (document.hidden || (calm && place)) return;
  const n = calm ? 14 : Math.round(34 * size) + 8, a = COLOURS[Math.random() * 5 | 0], b = COLOURS[Math.random() * 5 | 0], pins = Math.random() < .3;
  const xy = place ? null : [box.x + Math.random() * box.w, box.y + Math.random() * box.h * .8];
  shells.push({ place, xy, born: performance.now() + wait, size, bits: Array.from({ length: n }, (_, i) => ({ t: i / n * 6.283 + Math.random() * .2, v: (.45 + Math.random() * .55) * 74 * size, c: i % 2 ? a : b, pin: pins && i % 4 === 0 })) });
  if (!drawing) { drawing = true; requestAnimationFrame(draw); }
}
function draw(t) {
  sx.clearRect(0, 0, innerWidth, innerHeight); sx.lineCap = 'round';
  shells = shells.filter(s => t - s.born < 1700);
  for (const s of shells) {
    const q = (t - s.born) / 1000; if (q < 0) continue;
    const o = s.xy || project(s.place); if (!o) continue;
    const far = k => k <= 0 ? 0 : 1 - Math.exp(-3.2 * k), fall = 26 * s.size * q * q;
    sx.globalAlpha = Math.max(0, 1 - (q / 1.7) ** 2);
    for (const b of s.bits) {
      const c = Math.cos(b.t), d = Math.sin(b.t), e = b.v * far(q), g = b.v * far(q - .11), x = o[0] + c * e, y = o[1] + d * e + fall;
      if (b.pin) { sx.fillStyle = b.c; sx.beginPath(); sx.arc(x, y - 5, 3.4, Math.PI, 0); sx.lineTo(x, y + 3); sx.closePath(); sx.fill(); continue; }
      sx.strokeStyle = b.c; sx.lineWidth = 1.2 + s.size; sx.beginPath(); sx.moveTo(o[0] + c * g, o[1] + d * g + fall * .85); sx.lineTo(x, y); sx.stroke();
    }
  }
  sx.globalAlpha = 1;
  if (shells.length) requestAnimationFrame(draw); else drawing = false;
}
/* a sparkle now and then while nothing else is going on */
setInterval(() => { if (mode !== 'live' || calm || !data) return; const near = STOPS.filter(s => project(s.at)); if (near.length) pop(near[Math.random() * near.length | 0], .5); }, 3800);

/* ---------- sound, off until asked for ---------- */
let audio, loud = keep.get('roast-sound') === 'on';
function showSound() {
  $('sound').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/>${loud ? '<path d="M15.500 9q2.500 3 0 6M18.500 6.500q4.500 5.500 0 11"/>' : '<path d="m16 9.500 5 5m0-5-5 5"/>'}</svg>`;
  $('sound').ariaLabel = loud ? 'Turn sound off' : 'Turn sound on';
}
$('sound').onclick = () => { loud = !loud; keep.set('roast-sound', loud ? 'on' : 'off'); showSound(); sound('pop'); }; showSound();
function sound(kind) {
  if (!loud) return;
  try {
    audio ??= new AudioContext(); audio.resume(); const t0 = audio.currentTime;
    const note = (f, t, len, vol, type = 'sine', to) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0 + t); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + t + len); g.gain.setValueAtTime(vol, t0 + t); g.gain.exponentialRampToValueAtTime(.0001, t0 + t + len); o.connect(g).connect(audio.destination); o.start(t0 + t); o.stop(t0 + t + len); };
    if (kind === 'tick') note(880, 0, .12, .12, 'triangle');
    if (kind === 'pop') { note(190, 0, .25, .3, 'sine', 45); note(1400 + Math.random() * 500, .05, .5, .05); }
    if (kind === 'cheer') [523, 659, 784, 1047, 1319].forEach((f, i) => { note(f, i * .11, 1.3, .11, 'triangle'); note(170, .5 + i * .45, .3, .28, 'sine', 42); });
  } catch {}
}

/* ---------- the globe ---------- */
let kit, sv, borders, tints, FAR = 1.4e7;
const NIGHT = 'https://tiles.arcgis.com/tiles/P3ePLMYs2RVChkJx/arcgis/rest/services/Earth_at_Night_2016/MapServer';
const COUNTRIES = 'https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/World_Countries_(Generalized)/FeatureServer/0';
const fillOf = (color, line, width) => ({ type: 'simple-fill', color, outline: { color: line, width } });
function colour(lim, next) {
  if (tints) tints.renderer = { type: 'class-breaks', field: 'o', defaultSymbol: fillOf([0, 0, 0, 0], [255, 241, 214, .1], .5), classBreakInfos: [
    ...(next === undefined ? [] : [{ minValue: next - .01, maxValue: next + .01, symbol: fillOf([69, 224, 208, .3], [69, 224, 208, .95], 1.6) }]),
    { minValue: lim - .001, maxValue: 15, symbol: fillOf([255, 132, 0, .55], [255, 205, 110, .7], .7) }] };
  if (!$('flat').hidden) drawFlat(lim, next);
}
/* find the part of the screen the words leave open, and fit the globe to it */
function fit() {
  const W = innerWidth, H = innerHeight, b = $('dock').getBoundingClientRect(), side = b.right < W * .7, top = $('hero').getBoundingClientRect().bottom;
  const pad = side ? { top: 40, right: 0, bottom: 0, left: b.right } : { top: Math.min(top + 2, H * .4), right: 0, bottom: H - b.top, left: 0 };
  const w = W - pad.left - pad.right, h = H - pad.top - pad.bottom, f = Math.hypot(w, h) / 2 / Math.tan(27.5 * Math.PI / 180), r = Math.min(w * .47, h * .475);
  FAR = R * (1 / Math.sin(Math.atan(r / f)) - 1); box = { x: pad.left, y: pad.top, w, h };
  const k = Math.min(2, devicePixelRatio); sky.width = W * k; sky.height = H * k; sx.setTransform(k, 0, 0, k, 0, 0);
  if (sv) sv.padding = pad;
  if (!$('flat').hidden) { painted = null; paint(); }
}
let turning = null;
addEventListener('resize', () => { fit(); clearTimeout(turning); turning = setTimeout(() => { if (sv && mode !== 'drop') look([sv.camera.position.longitude, sv.camera.position.latitude], 0, 1, true); }, 150); });
function look([x, y], ms = 1200, zoom = 1, exact) {
  if (!sv) return;
  sv.goTo(new kit.Camera({ position: { longitude: x, latitude: exact || zoom < 1 ? y : y * .6, z: FAR * zoom }, heading: 0, tilt: 0 }), { duration: ms, maxDuration: 12000, animate: !calm && ms > 0, easing: zoom < 1 ? 'linear' : 'ease-in-out' }).catch(() => {});
}
/* look a little west of the next midnight, so its islands share the view with some land */
const opening = s => s ? [s.at[0] - (s.o > 11 ? 24 : 0), s.at[1]] : home.at;
const rad = Math.PI / 180;
function project([x, y]) {
  if (!sv) { if ($('flat').hidden) return null; return [box.x + (x + 180) / 360 * box.w, flatTop + (90 - y) / 180 * box.w / 2]; }
  const c = sv.camera.position, cos = Math.sin(y * rad) * Math.sin(c.latitude * rad) + Math.cos(y * rad) * Math.cos(c.latitude * rad) * Math.cos((x - c.longitude) * rad);
  if (cos < R / (R + c.z) + .02) return null;
  const s = sv.toScreen(new kit.Point({ longitude: x, latitude: y, z: 0 })); return s && [s.x, s.y];
}
async function buildScene() {
  await new Promise((ok, no) => document.head.append(el('script', { type: 'module', src: 'https://js.arcgis.com/5.2/', onload: ok, onerror: no }))); brew(2);
  const names = ['Map', 'Basemap', 'Camera', 'layers/TileLayer', 'layers/FeatureLayer', 'geometry/Point', 'core/reactiveUtils'];
  const mods = await $arcgis.import(names.map(n => `@arcgis/core/${n}.js`)); brew(3);
  kit = Object.fromEntries(names.map((n, i) => [n.split('/').pop(), mods[i]]));
  borders = new kit.FeatureLayer({ url: COUNTRIES, popupEnabled: false, elevationInfo: { mode: 'on-the-ground' }, renderer: { type: 'simple', symbol: fillOf([0, 0, 0, 0], [255, 241, 214, .55], .7) } });
  tints = new kit.FeatureLayer({ objectIdField: 'id', geometryType: 'polygon', spatialReference: { wkid: 4326 }, fields: [{ name: 'id', type: 'oid' }, { name: 'o', type: 'double' }], popupEnabled: false, elevationInfo: { mode: 'on-the-ground' },
    source: zones.map((z, i) => ({ attributes: { id: i + 1, o: z.o }, geometry: { type: 'polygon', rings: z.rings, spatialReference: { wkid: 4326 } } })) });
  painted = null; paint(); fit();
  const scene = document.createElement('arcgis-scene'), s = nextStop(now()) || STOPS[0];
  Object.assign(scene, {
    map: new kit.Map({ basemap: new kit.Basemap({ baseLayers: [new kit.TileLayer({ url: NIGHT })] }), layers: [tints, borders] }), popupDisabled: true, hideAttribution: true,
    qualityProfile: innerWidth < 760 ? 'low' : 'medium',
    environment: { background: { type: 'color', color: '#0b0a14' }, starsEnabled: true, atmosphereEnabled: true, lighting: { type: 'virtual' } },
    camera: new kit.Camera({ position: { longitude: opening(s)[0], latitude: opening(s)[1] * .6, z: FAR }, heading: 0, tilt: 0 })
  });
  $('scene').append(scene); await scene.viewOnReady(); brew(4);
  const v = scene.view; v.constraints.altitude = { min: 4e5, max: 5e7 };
  v.on('click', e => { if (e.mapPoint) tapped([e.mapPoint.longitude, e.mapPoint.latitude]); });
  v.on(['drag', 'mouse-wheel', 'double-click'], () => { if (mode === 'play') $('play').click(); });
  let rescues = 0;
  kit.reactiveUtils.watch(() => v.fatalError, bad => { if (bad) if (rescues++ < 2) v.tryFatalErrorRecovery(); else useFlat(); });
  sv = v; fit(); look(opening(s), 0);
  await Promise.race([kit.reactiveUtils.whenOnce(() => !v.updating), nap(6000)]);
}
const brew = n => { $('fill').style.transform = `translateY(${56 - n * 11}px)`; };
for (const [b, k] of [['zin', .6], ['zout', 1.6]]) $(b).onclick = () => { if (!sv) return; const c = sv.camera.position; look([c.longitude, c.latitude], 400, Math.max(.1, Math.min(2, c.z / FAR * k)), true); };

/* ---------- flat map, only if the 3D globe can't load ---------- */
let flatTop = 0;
function useFlat() { sv = null; tints = null; $('scene').hidden = true; $('flat').hidden = false; document.querySelector('.zoom').hidden = true; fit(); credits(); }
function drawFlat(lim, next) {
  const c = $('flat'), k = Math.min(2, devicePixelRatio), w = box.w, h = w / 2, g = c.getContext('2d'); flatTop = box.y + (box.h - h) / 2;
  Object.assign(c.style, { left: box.x + 'px', top: flatTop + 'px', width: w + 'px', height: h + 'px' }); c.width = w * k; c.height = h * k; g.scale(k, k);
  for (const z of zones) {
    g.beginPath(); for (const r of z.rings) r.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo']((x + 180) / 360 * w, (90 - y) / 180 * h));
    g.fillStyle = z.o >= lim ? '#c9821c' : z.o === next ? '#1f8f86' : z.tz.startsWith('Etc/') ? '#15132a' : '#3a3357'; g.fill('evenodd'); g.strokeStyle = 'rgb(255 241 214/.25)'; g.lineWidth = .5; g.stroke();
  }
}
$('flat').onclick = e => tapped([e.offsetX / box.w * 360 - 180, 90 - e.offsetY / (box.w / 2) * 180]);
const credits = () => { $('credits').textContent = (sv ? 'Powered by Esri | City lights: NASA | Borders: Esri, Garmin, CIA World Factbook | ' : '') + 'Zones: © OpenStreetMap contributors'; };
$('credits').onclick = () => $('credits').classList.toggle('open');

/* ---------- start ---------- */
$('openBoard').onclick = () => { if (data) { board(); $('board').showModal(); } };
$('board').onclick = e => { if (e.target === $('board') || e.target.closest('[data-close]')) $('board').close(); };
/* keep the phone awake for the last ten minutes */
let awake;
setInterval(async () => { if (!awake && !party && mid - now() < 6e5 && !document.hidden) try { awake = await navigator.wakeLock?.request('screen'); awake?.addEventListener('release', () => { awake = null; }); } catch {} }, 20000);
function ringsOf(g) {   /* Esri wants outer rings clockwise and holes the other way */
  const turn = r => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + (q[0] - p[0]) * (q[1] + p[1]); }, 0) > 0;
  return (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).flatMap(poly => poly.map((r, i) => turn(r) === !i ? r : [...r].reverse()));
}
async function start() {
  fit(); brew(1);
  data = await fetch('zones.json').then(r => r.json());
  zones = topojson.feature(data.topo, data.topo.objects.zones).features.map(f => ({ tz: f.properties.z, baked: f.properties.o, rings: ringsOf(f.geometry) }));
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch {}
  const id = data.places[tz] ? tz : data.alias[tz], p = data.places[id];
  home = { tz: id, baked: p?.[2], known: !!p, at: p?.slice(0, 2), name: p ? id.split('/').pop().replace(/_/g, ' ') : 'you' };
  season(); newYear();
  if (!p) home.at = (STOPS.find(s => s.o === home.o) || STOPS[0]).at;
  vt = now(); tick(); (function beat() { setTimeout(() => { tick(); beat(); }, 1000 - now() % 1000 + 5); })();
  try { await Promise.race([buildScene(), nap(30000).then(() => { if (!sv) throw Error('took too long'); })]); $('scene').classList.add('ready'); }
  catch (e) { console.warn('Using the flat map:', e); useFlat(); }
  brew(5); $('brew').classList.add('gone'); credits();
  $('play').disabled = $('other').disabled = false; if (mode === 'loading') goLive();
}
start().catch(e => { console.error(e); say('Spilled it', "The time zones didn't load", 'Check your connection, then refresh the page.'); });
}
