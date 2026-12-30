/* menu, search, copy buttons and lesson ticks. No build step, no libraries. */
{
const MENU = [
  ['Start here', [['/education/sql/', 'SQL lab', 'Press Run. Nothing to install'], ['/education/tools/', 'Modern tools for ArcGIS users', 'New to this? Eleven tools, in terms you know'], ['/education/', 'Tracks home', 'Pick a path, and see how the tracks fit together']]],
  ['Tracks', [['/education/cloud-native/', '1. Cloud-native GIS', 'Query big open data, then publish a one-file map'], ['/education/rack/', '2. GeoServer on a mini rack', 'Private apps inside, safe copies outside'], ['/education/linux/', '3. GIS on Linux', 'The command line, scripts and timers'], ['/education/field/', '4. Field to finish', 'Field Maps, ArcGIS Online, Pro and your own copy'], ['/education/ship/', '5. Ship with an AI agent', 'Small scope, house rules, automatic checks'], ['/education/project/', 'Your own project', 'Finish one map that somebody uses']]],
  ['Practice and look up', [['/education/stacks/', 'Which GIS stack?', 'Eight proven sets of tools, and who each one suits'], ['/education/map-servers/', 'Which map server?', 'GeoServer, MapServer, QGIS Server and the rest'], ['/education/cheatsheet/', 'Cheat sheet', 'DuckDB, PostGIS, GDAL and ArcPy side by side'], ['/education/glossary/', 'Glossary', 'Plain words for the jargon'], ['/education/resources/', 'Where to go next', 'Twenty-four good places to keep learning']]],
  ['Short reads', [['/education/approach/', 'The approach', 'How a small shop does big work'], ['/education/range-requests/', 'The file that answers questions', 'Reading about 65 MB of a 13 GB dataset'], ['/education/degrees/', 'A degree is not a distance', 'Why measuring in degrees gives wrong answers'], ['/education/apps/coffee-belt/', 'Example app: the Kona coffee belt', 'What the tracks lead to']]],
  ['More on this domain', [['/', 'gis.coffee front page', 'The other sites that live here']]]
];
const $ = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, p, ...k) => { const n = Object.assign(document.createElement(t), p); n.append(...k); return n; };

/* progress stays on this device */
const load = () => { try { return new Set(JSON.parse(localStorage.getItem('gis-steps') || '[]')); } catch { return new Set(); } };
const done = load(), save = () => { try { localStorage.setItem('gis-steps', JSON.stringify([...done])); } catch {} };
function show() {
  all('[data-step]').forEach(n => n.classList.toggle('done', done.has(n.dataset.step)));
  all('[data-track]').forEach(n => { const of = +n.dataset.of, k = [...done].filter(d => d.startsWith(n.dataset.track + '-')).length; n.textContent = k >= of ? 'Finished' : k ? `${k} of ${of} done` : `${of} stops`; });
  const go = $('#resume');
  if (go) {
    go.hidden = true;
    for (const last of [...done].reverse()) {
      const t = last.replace(/-\d+$/, ''), tag = $(`[data-track="${t}"]`), card = tag?.closest('a'); if (!card) continue;
      let i = 1; while (i <= +tag.dataset.of && done.has(`${t}-${i}`)) i++;
      if (i > +tag.dataset.of) continue;
      go.hidden = false; go.href = card.getAttribute('href') + `#${t}-${i}`; go.textContent = `Continue ${card.querySelector('h3').textContent.replace(/^\d\. /, '')}: stop\u00a0${i}`; break;
    }
    let lab = []; try { lab = JSON.parse(localStorage.getItem('gis-lab') || '[]').filter(n => n < 10); } catch {}
    if (go.hidden && lab.length && lab.length < 10) { go.hidden = false; go.href = '/education/sql/'; go.textContent = `Continue the SQL lab: ${lab.length} of 10 solved`; }
    $('#begin')?.classList.toggle('line', !go.hidden);
  }
  const first = $('.head .btns .btn[href^="#"]'), steps = all('.stop');
  if (first && steps.length) { first.dataset.was ??= first.textContent; const i = steps.some(s => done.has(s.id)) ? steps.findIndex(s => !done.has(s.id)) : -1; first.href = '#' + steps[Math.max(0, i)].id; first.textContent = i < 0 ? first.dataset.was : `Continue at stop ${i + 1}`; }
}
/* old questions come back after about 2, 7 and 30 days. They're read from the lessons, so they live in one place. */
const GAPS = [2, 7, 30], PAGE = { cloud: '/education/cloud-native/', rack: '/education/rack/', linux: '/education/linux/', field: '/education/field/', ship: '/education/ship/' };
const today = () => Math.floor(Date.now() / 864e5), kind = id => PAGE[id.split('-')[0]];
const when = () => { try { return JSON.parse(localStorage.getItem('gis-when')) || {}; } catch { return {}; } };
const keep = w => { try { localStorage.setItem('gis-when', JSON.stringify(w)); } catch {} };
function stamp(id, on) { if (!kind(id)) return; const w = when(); if (on) w[id] = [today(), 0]; else delete w[id]; keep(w); }
async function warm() {
  const box = $('#warm'); if (!box) return;
  const w = when(), pages = {};
  for (const id of done) if (kind(id) && !w[id]) w[id] = [today(), 0];
  keep(w);
  const due = Object.keys(w).filter(id => done.has(id) && kind(id) && w[id][1] < GAPS.length && today() - w[id][0] >= GAPS[w[id][1]]).sort((a, b) => w[a][0] - w[b][0]).slice(0, 3);
  for (const id of due) {
    try {
      const href = kind(id); pages[href] ??= new DOMParser().parseFromString(await (await fetch(href)).text(), 'text/html');
      const q = pages[href].querySelector('#' + id + ' .q:not(.guess)'); if (!q) continue;
      const card = document.importNode(q, true), set = n => { const x = when(); x[id] = [today(), n]; keep(x); };
      card.append(el('div', { className: 'btns' },
        el('button', { type: 'button', className: 'btn line', textContent: 'Knew it', onclick() { set((when()[id]?.[1] || 0) + 1); card.remove(); const next = $('#warmq summary'); if (next) next.focus(); else box.hidden = true; } }),
        el('a', { className: 'btn line', href: href + '#' + id, textContent: 'Show me that stop', onclick() { set(0); } })));
      $('#warmq').append(card); box.hidden = false;
    } catch {}
  }
}

/* another tab, or the Back button, may have newer ticks than this page */
const sync = () => { try { const now = JSON.parse(localStorage.getItem('gis-steps') || '[]'); done.clear(); now.forEach(d => done.add(d)); } catch {} };
const refresh = () => { sync(); all('.check input').forEach(i => { i.checked = done.has(i.value); }); show(); };
addEventListener('pageshow', e => { if (e.persisted) refresh(); });
addEventListener('storage', e => { if (e.key === 'gis-steps') refresh(); });
all('.check input').forEach(i => { i.checked = done.has(i.value); i.onchange = () => { sync(); done.delete(i.value); if (i.checked) done.add(i.value); save(); stamp(i.value, i.checked); show(); }; });
show();

warm();

all('.code').forEach(box => {
  const pre = $('pre', box), label = $('p', box)?.textContent || '', b = el('button', { type: 'button', textContent: 'Copy', ariaLabel: 'Copy ' + (label || 'this code') }), code = $('code', pre);
  /* dim whole-line comments so they don't look like commands */
  if (!/\.md$/.test(label)) code.innerHTML = code.innerHTML.replace(/^([ \t]*(?:#|--|\/\/) .*)$/gm, '<span class="cm">$1</span>');
  if (pre.scrollWidth <= pre.clientWidth + 1) pre.removeAttribute('tabindex');
  const name = b.ariaLabel, tell = (t, l) => { b.textContent = t; b.ariaLabel = l; };
  b.onclick = async () => { try { await navigator.clipboard.writeText(pre.innerText.trimEnd() + '\n'); tell('Copied', 'Copied'); } catch { getSelection().selectAllChildren(pre); tell('Selected', 'Selected'); } setTimeout(() => tell('Copy', name), 1600); };
  box.append(b);
});

/* menu and search. The index is simply the pages themselves, read the first time you search. */
const box = el('dialog', { ariaLabel: 'Menu and search' }), input = el('input', { type: 'search', placeholder: 'Search every lesson', ariaLabel: 'Search every lesson', autocomplete: 'off' }), list = el('div');
const link = ([href, name, about]) => el('li', {}, el('a', { href, ariaCurrent: href === location.pathname ? 'page' : null }, name, el('small', { textContent: about })));
const menu = () => list.replaceChildren(...MENU.flatMap(([h, l]) => [el('h2', { textContent: h }), el('ul', {}, ...l.map(link))]));
let index;
async function read() {
  const pages = MENU.flatMap(([, l]) => l).filter(([h]) => h.startsWith('/education/') && h !== '/education/' && !h.startsWith('/education/apps/'));
  return (await Promise.all(pages.map(async ([href, name]) => {
    try {
      const doc = new DOMParser().parseFromString(await (await fetch(href)).text(), 'text/html'), out = []; let cur = { href, name, head: name, text: '' };
      for (const n of all('main h2,main h3,main p,main summary,main li,main td,main dt,main dd,main pre', doc)) {
        const t = (n.tagName === 'SUMMARY' && $('span', n) || n).textContent.replace(/\s+/g, ' ').trim();
        if (/^H[23]$|^DT$/.test(n.tagName)) { out.push(cur); const id = n.id || n.closest('[id]')?.id; cur = { href: href + (id ? '#' + id : ''), name, head: t, text: '' }; } else cur.text += ' ' + t;
      }
      return out.concat(cur);
    } catch { index = null; return []; }
  }))).flat();
}
async function search() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean); if (!words.length) return menu();
  index ??= read(); const all = await index; if (input.value.toLowerCase().split(/\s+/).filter(Boolean).join() !== words.join()) return;
  const hits = all.map(s => { const h = s.head.toLowerCase(), t = s.text.toLowerCase(); return { s, score: words.every(w => h.includes(w) || t.includes(w)) ? words.reduce((n, w) => n + (h.includes(w) ? 10 : 0) + Math.min(4, t.split(w).length - 1), 1) : 0 }; }).filter(x => x.score).sort((a, b) => b.score - a.score).slice(0, 14);
  list.replaceChildren(el('h2', { textContent: hits.length ? 'Best matches' : !index ? 'Search could not load. Check your connection.' : `Nothing for “${input.value}”. Try a shorter word.` }), el('ul', {}, ...hits.map(({ s }) => {
    const t = s.text, i = Math.max(0, t.toLowerCase().indexOf(words[0]) - 40), bit = t.slice(i, i + 130), k = bit.toLowerCase().indexOf(words[0]), small = el('small', {}, s.name + ': ');
    if (k < 0) small.append(bit); else small.append((i ? '…' : '') + bit.slice(0, k), el('mark', { textContent: bit.slice(k, k + words[0].length) }), bit.slice(k + words[0].length) + '…');
    return el('li', {}, el('a', { href: s.href, onclick: () => box.close() }, s.head, small));
  })));
}
input.oninput = search;
box.append(el('div', { className: 'mhead' }, input, el('button', { type: 'button', textContent: 'Close', onclick: () => box.close() })), list);
box.onclick = e => { if (e.target === box) box.close(); }; document.body.append(box);
const open = e => { e?.preventDefault(); input.value = ''; menu(); box.showModal(); (matchMedia('(pointer:coarse)').matches ? $('.mhead button', box) : input).focus(); };
all('[data-menu]').forEach(b => { b.onclick = open; });
addEventListener('keydown', e => { if (e.key === '/' && !box.open && !e.ctrlKey && !e.metaKey && !document.activeElement.matches('textarea,select,input:not([type=checkbox])')) open(e); });
all('.bar a').forEach(a => { if (a.pathname === location.pathname && !a.hash && location.pathname !== '/education/') a.ariaCurrent = 'page'; });

/* show which stop you're reading in the list beside the lesson */
const links = new Map(all('.toc a').map(a => [a.hash.slice(1), a]));
if (links.size && 'IntersectionObserver' in window) {
  const seen = new Set();
  const watch = new IntersectionObserver(list => {
    list.forEach(x => x.isIntersecting ? seen.add(x.target.id) : seen.delete(x.target.id));
    const now = [...links.keys()].find(id => seen.has(id));
    links.forEach((a, id) => { a.ariaCurrent = id === now ? 'step' : null; });
  }, { rootMargin: '-20% 0px -70% 0px' });
  all('.stop').forEach(s => watch.observe(s));
}
}
