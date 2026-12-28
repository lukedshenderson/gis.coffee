/* menu, search, copy buttons and lesson ticks. No build step, no libraries. */
{
const MENU = [
  ['Start here', [['/', 'Home', 'The whole picture on one page'], ['/approach/', 'The approach', 'How a small shop does big work']]],
  ['Tracks', [['/cloud-native/', '1. Cloud-native GIS', 'New tools for ArcGIS users, one-file maps'], ['/rack/', '2. PostgreSQL + GeoServer on a mini rack', 'Private apps inside, safe copies outside'], ['/linux/', '3. GIS on Linux', 'The command line, scripts and timers'], ['/field/', '4. Field to finish', 'Field Maps, ArcGIS Online, Pro and your own copy'], ['/ship/', '5. Ship a map with an AI agent', 'Small scope, house rules, automatic checks']]],
  ['Practice and look up', [['/tools/', 'Modern tools for ArcGIS users', 'Ten apps, in terms you know'], ['/sql/', 'SQL lab', 'Write spatial SQL in your browser'], ['/cheatsheet/', 'Cheat sheet', 'DuckDB, PostGIS, GDAL and ArcPy side by side'], ['/glossary/', 'Glossary', 'Plain words for the jargon']]],
  ['Short reads', [['/range-requests/', 'The file that answers questions', 'Reading 14 MB of a 13 GB file'], ['/degrees/', 'A degree is not a distance', 'The mistake everyone makes once'], ['/apps/coffee-belt/', 'Example app: the Kona coffee belt', 'What the tracks lead to']]]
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
  if (go) { const last = [...done].pop(); if (last) { const [t, n] = last.split(/-(?=\d+$)/), of = +$(`[data-track="${t}"]`)?.dataset.of; let i = 1; while (i <= of && done.has(`${t}-${i}`)) i++; go.hidden = !(i <= of); go.href = `/${t}/#${t}-${i}`; go.textContent = `Pick up at stop ${i}`; } }
}
all('.check input').forEach(i => { i.checked = done.has(i.value); i.onchange = () => { done.delete(i.value); if (i.checked) done.add(i.value); save(); show(); }; });
show();

all('.code').forEach(box => {
  const pre = $('pre', box), b = el('button', { type: 'button', textContent: 'Copy' });
  b.onclick = async () => { try { await navigator.clipboard.writeText(pre.innerText.trimEnd() + '\n'); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected'; } setTimeout(() => { b.textContent = 'Copy'; }, 1600); };
  box.append(b);
});

/* menu and search. The index is simply the pages themselves, read the first time you search. */
const box = el('dialog', { ariaLabel: 'Menu and search' }), input = el('input', { type: 'search', placeholder: 'Search every lesson', ariaLabel: 'Search every lesson', autocomplete: 'off' }), list = el('div');
const link = ([href, name, about]) => el('li', {}, el('a', { href, ariaCurrent: href === location.pathname ? 'page' : null }, name, el('small', { textContent: about })));
const menu = () => list.replaceChildren(...MENU.flatMap(([h, l]) => [el('h2', { textContent: h }), el('ul', {}, ...l.map(link))]));
let index;
async function read() {
  const pages = MENU.flatMap(([, l]) => l).filter(([h]) => h !== '/' && !h.startsWith('/apps/'));
  return (await Promise.all(pages.map(async ([href, name]) => {
    try {
      const doc = new DOMParser().parseFromString(await (await fetch(href)).text(), 'text/html'), out = []; let cur = { href, name, head: name, text: '' };
      for (const n of all('main h2,main h3,main p,main li,main td,main dt,main dd,main pre', doc)) {
        const t = n.textContent.replace(/\s+/g, ' ').trim();
        if (/^H[23]$|^DT$/.test(n.tagName)) { out.push(cur); const id = n.id || n.closest('[id]')?.id; cur = { href: href + (id ? '#' + id : ''), name, head: t, text: '' }; } else cur.text += ' ' + t;
      }
      return out.concat(cur);
    } catch { return []; }
  }))).flat();
}
async function search() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean); if (!words.length) return menu();
  index ??= read(); const all = await index; if (input.value.toLowerCase().split(/\s+/).filter(Boolean).join() !== words.join()) return;
  const hits = all.map(s => { const h = s.head.toLowerCase(), t = s.text.toLowerCase(); return { s, score: words.every(w => h.includes(w) || t.includes(w)) ? words.reduce((n, w) => n + (h.includes(w) ? 10 : 0) + Math.min(4, t.split(w).length - 1), 1) : 0 }; }).filter(x => x.score).sort((a, b) => b.score - a.score).slice(0, 14);
  list.replaceChildren(el('h2', { textContent: hits.length ? 'Best matches' : `Nothing for “${input.value}”. Try a shorter word.` }), el('ul', {}, ...hits.map(({ s }) => {
    const t = s.text, i = Math.max(0, t.toLowerCase().indexOf(words[0]) - 40), bit = t.slice(i, i + 130), k = bit.toLowerCase().indexOf(words[0]), small = el('small', {}, s.name + ': ');
    if (k < 0) small.append(bit); else small.append((i ? '…' : '') + bit.slice(0, k), el('mark', { textContent: bit.slice(k, k + words[0].length) }), bit.slice(k + words[0].length) + '…');
    return el('li', {}, el('a', { href: s.href, onclick: () => box.close() }, s.head, small));
  })));
}
input.oninput = search;
box.append(el('div', { className: 'mhead' }, input, el('button', { type: 'button', textContent: 'Close', onclick: () => box.close() })), list);
box.onclick = e => { if (e.target === box) box.close(); }; document.body.append(box);
const open = e => { e?.preventDefault(); input.value = ''; menu(); box.showModal(); };
all('[data-menu]').forEach(b => { b.onclick = open; });
addEventListener('keydown', e => { if (e.key === '/' && !box.open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { open(e); input.focus(); } });
}
