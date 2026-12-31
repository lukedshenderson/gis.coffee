/* Imagery Globe. ArcGIS Maps SDK for JavaScript 5.2 and Calcite, both from Esri's CDN.
   Every extra (labels, buildings, older imagery, measuring) loads on its own, so if one fails the globe still works. */
import PLACES from './places.js';
import { loadReleases, localReleases, captureInfo, timeTravel } from './imagery.js';

const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)], scene = $('scene');
const phone = matchMedia('(max-width: 599px)'), touch = matchMedia('(pointer: coarse), (max-width: 599px), (max-height: 479px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const lost = () => { $('wait').hidden = true; $('failed').hidden = false; };
const say = text => { $('toastText').textContent = text; $('toast').open = true; };
const day = d => new Date(d + 'T12:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

if (!window.$arcgis || !document.createElement('canvas').getContext('webgl2')) lost();
else { panels(); start().catch(e => { console.error(e); lost(); }); }

/* ---- panels: one open at a time ---- */
let open = null;
const changed = {}; // panel name: function told when it opens or closes
function show(id, focus = false) {
  const was = open, from = all('[data-panel]').find(a => a.dataset.panel === was);
  if (id === was) return;
  open = id;
  for (const a of all('[data-panel]')) {
    const on = a.dataset.panel === id, p = $(a.dataset.panel);
    a.active = on; a.aria = { expanded: on, controlsElements: [p] }; p.hidden = !on; if (on && 'closed' in p) p.closed = false;
  }
  $('panels').hidden = !id || id === 'dates';
  if (was) changed[was]?.(false); if (id) changed[id]?.(true);
  if (focus) (id ? $(id) : from)?.setFocus?.();
}
function panels() {
  const tools = $('tools'), actions = all('[data-panel]');
  for (const a of actions) {
    a.addEventListener('click', () => a.dataset.panel !== open ? show(a.dataset.panel) : open === 'dates' ? leaveDates() : show(null));
    $(a.dataset.panel).addEventListener('calcitePanelClose', () => show(null, true));
  }
  for (const id of ['rail', 'panels']) $(id).addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) open === 'dates' ? leaveDates() : show(null, true); });
  const tips = actions.map(a => Object.assign(document.createElement('calcite-tooltip'), { textContent: a.getAttribute('text'), placement: 'trailing', closeOnClick: true }));
  document.body.append(...tips);
  const tip = () => tips.forEach((t, i) => { t.referenceElement = tools.expanded || touch.matches ? undefined : actions[i]; });
  /* arcgis-search has no size of its own, so reach in: 44px tall, and 16px text stops iPhones zooming in on it */
  const sizeSearch = () => { const box = $('search').shadowRoot?.querySelector('calcite-autocomplete'); if (box) box.scale = touch.matches ? 'l' : 'm'; };
  const fit = () => {
    tools.layout = phone.matches ? 'horizontal' : 'vertical'; tools.overflowMode = phone.matches ? 'none' : 'collapse';
    tools.expandToggleDisabled = touch.matches; tools.expanded = !touch.matches && innerWidth >= 1200;
    for (const a of actions) a.textEnabled = tools.expanded;
    for (const el of all('calcite-action, calcite-panel, calcite-button, calcite-segmented-control, calcite-input-text, calcite-slider')) el.scale = touch.matches ? 'l' : 'm';
    for (const el of $('controls').children) if (el.id !== 'tilt') el.visualScale = touch.matches ? 'l' : 'm';
    sizeSearch(); tip();
  };
  $('search').addEventListener('arcgisReady', sizeSearch); tools.addEventListener('calciteActionBarToggle', tip);
  for (const q of [phone, touch]) q.addEventListener('change', fit); fit();
}
let leaveDates = () => show(null);

/* ---- the globe ---- */
async function start() {
  const [esriConfig, Camera, Point, Graphic, GraphicsLayer, SceneLayer, VectorTileLayer, reactive] = await $arcgis.import([
    '@arcgis/core/config.js', '@arcgis/core/Camera.js', '@arcgis/core/geometry/Point.js', '@arcgis/core/Graphic.js', '@arcgis/core/layers/GraphicsLayer.js',
    '@arcgis/core/layers/SceneLayer.js', '@arcgis/core/layers/VectorTileLayer.js', '@arcgis/core/core/reactiveUtils.js']);
  esriConfig.request.useIdentity = false; // never show a sign-in box: a service that wants one just fails
  let up = false; // one failed layer leaves a working globe, so only give up if nothing appears
  scene.addEventListener('arcgisLoadError', () => setTimeout(() => up ? say("Part of the globe couldn't be loaded. Reload the page to try again.") : lost(), 5000));
  setTimeout(() => { if (!up) lost(); }, 30000);
  await scene.viewOnReady(); up = true;
  const view = scene.view, map = view.map;
  $('wait').hidden = $('failed').hidden = true; scene.aria = { label: 'Globe' };
  map.ground.navigationConstraint = { type: 'stay-above' }; view.environment.lighting = { type: 'virtual' };

  /* one place decides how every flight looks. A drag, scroll or key press ends it. */
  const cameraAt = (lat, lon, z, heading = 0, tilt = 0) => new Camera({ position: new Point({ latitude: lat, longitude: lon, z }), heading, tilt });
  let frame = 0, last = 0;
  const stopSpin = () => { cancelAnimationFrame(frame); frame = 0; };
  async function fly(target, options) {
    stopSpin();
    try { await view.goTo(target, { animate: !calm.matches, animationMode: 'always', maxDuration: 7000, ...options }); return true; }
    catch (e) { if (e.name !== 'AbortError') console.error(e); return false; }
  }

  /* the view, and any older imagery, live in the address: #@lat,lon,1234m,30h,60t,2019-06-26 */
  let release = null;
  const HASH = /^#@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(\d+(?:\.\d+)?)m(?:,(\d+(?:\.\d+)?)h)?(?:,(\d+(?:\.\d+)?)t)?(?:,(\d{4}-\d\d-\d\d))?$/;
  function readHash() {
    const m = HASH.exec(location.hash); if (!m) return null;
    const [lat, lon, z, h, t] = m.slice(1, 6).map(v => Number(v ?? 0));
    return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && z <= view.constraints.altitude.max && t <= 179 ? { camera: cameraAt(lat, lon, z, h % 360, t), date: m[6] } : null;
  }
  function writeHash() {
    const { position: p, heading, tilt } = view.camera, d = p.z < 1e5 ? 6 : 3;
    history.replaceState(null, '', `#@${p.latitude.toFixed(d)},${p.longitude.toFixed(d)},${Math.max(0, Math.round(p.z))}m,${+(heading.toFixed(1) % 360).toFixed(1)}h,${+tilt.toFixed(1)}t${release ? ',' + release.date : ''}`);
    $('link').value = location.href;
  }

  /* a slow spin until the first touch, click, scroll or key */
  let used = false;
  const turn = now => {
    const { position: p, heading, tilt } = view.camera, dt = last ? Math.min(now - last, 100) : 0; last = now;
    view.camera = cameraAt(p.latitude, (p.longitude + dt * .0015 + 540) % 360 - 180, p.z, heading, tilt);
    frame = requestAnimationFrame(turn);
  };
  const onInput = () => { if (!used) { used = true; stopSpin(); if (view.stationary) writeHash(); } };
  for (const type of ['pointerdown', 'wheel', 'keydown']) addEventListener(type, onInput, { capture: true, passive: true });
  const wholeGlobe = () => { // the height at which the globe fills most of the shorter side
    const R = 6378137, f = Math.hypot(view.width, view.height) / 2 / Math.tan(view.camera.fov * Math.PI / 360);
    return Math.min(R / Math.sin(Math.atan(.42 * Math.min(view.width, view.height) / f)) - R, 2.5e7);
  };
  const home = () => cameraAt(20, Math.max(-180, new Date().getTimezoneOffset() / -4), wholeGlobe());
  document.querySelector('arcgis-home').goToOverride = () => fly(home());
  document.querySelector('arcgis-locate').goToOverride = (v, { target }) => fly({ target: target.target ?? target, scale: 5000, heading: 0, tilt: 55 });
  document.querySelector('arcgis-locate').addEventListener('arcgisError', () => say("Your location isn't available. Check that this site is allowed to use it."));

  /* look straight down, or tilt in for 3D */
  const flat = () => view.camera.tilt < 15;
  $('tilt').onclick = () => fly({ target: view.center, tilt: flat() ? 60 : 0 }, { maxDuration: 1500 });

  /* bottom bar */
  const US = navigator.language === 'en-US', n = x => Math.round(x).toLocaleString('en-US');
  const height = m => US ? (m < 3000 ? `${n(m * 3.28084)} ft` : `${n(m / 1609.344)} mi`) : (m < 1e4 ? `${n(m)} m` : `${n(m / 1000)} km`);
  const deg = (v, pos, neg) => `${Math.abs(v).toFixed(4)}° ${v < 0 ? neg : pos}`;
  let pointer = null, queued = 0;
  const readout = () => {
    queued = 0; if (!view.ready) return;
    const at = view.toMap(pointer ?? { x: view.width / 2, y: view.height / 2 });
    $('stPos').textContent = at ? `${deg(at.latitude, 'N', 'S')}, ${deg(at.longitude, 'E', 'W')}` : '–';
    $('stElev').textContent = at?.z == null ? '–' : US ? `${n(at.z * 3.28084)} ft` : `${n(at.z)} m`;
    $('stCam').textContent = height(view.camera.position.z);
    const text = flat() ? '3D' : '2D'; if ($('tilt').textContent !== text) { $('tilt').textContent = text; $('tilt').ariaLabel = $('tilt').title = flat() ? 'Tilt for a 3D view' : 'Look straight down'; }
  };
  const later = () => { queued ||= requestAnimationFrame(readout); };
  view.on('pointer-move', e => { pointer = e.pointerType === 'touch' ? null : { x: e.x, y: e.y }; later(); });
  view.on('pointer-leave', () => { pointer = null; later(); });
  reactive.watch(() => [view.camera, view.updating], later, { initial: true });

  /* the picture's own date. Older releases answer slowly or not at all, so nothing waits for this. */
  let asking = null;
  async function taken() {
    asking?.abort(); const { signal } = asking = new AbortController(), c = view.center, box = $('stTaken');
    if (!c || view.zoom < 10) { box.textContent = 'Many dates'; return; }
    box.textContent = 'Checking…';
    try { const i = await captureInfo(c.longitude, c.latitude, view.zoom, release, { signal }); if (!signal.aborted) box.textContent = i?.date ? day(i.date) : 'Many dates'; }
    catch { if (!signal.aborted) box.textContent = 'Not available'; }
  }

  /* ---- things that happen when the view comes to rest, and recovery if the graphics card resets ---- */
  let safe = null, resting = 0;
  reactive.when(() => view.ready && view.stationary && view.camera, camera => {
    safe = camera; clearTimeout(resting); if (frame) return;
    resting = setTimeout(() => { if (used) writeHash(); taken(); if (open === 'dates') findDates(); }, 400);
  });
  let tries = 0;
  reactive.when(() => view.fatalError, async () => {
    if (++tries > 3) return lost();
    const back = safe; await new Promise(r => setTimeout(r, 1000)); view.tryFatalErrorRecovery();
    await reactive.whenOnce(() => view.ready); view.camera = back;
    setTimeout(() => { if (!view.fatalError) tries = 0; }, 30000);
  });

  /* ---- search ---- */
  const pins = new GraphicsLayer({ title: 'Search result', listMode: 'hide', elevationInfo: { mode: 'relative-to-scene' } }); map.add(pins);
  $('search').addEventListener('arcgisSearchClear', () => pins.removeAll());
  $('search').addEventListener('arcgisSelectResult', ({ detail: { result } }) => {
    pins.removeAll(); if (!result?.feature) return;
    let point = result.feature.geometry, e = result.extent;
    /* people type latitude first. The search service reads some pairs, like "45.5, -73.5", the other way round. */
    const typed = /^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/.exec($('search').searchTerm ?? '');
    if (result.feature.attributes?.Addr_type === 'LatLong') {
      if (typed && Math.abs(typed[1]) <= 90) point = new Point({ latitude: +typed[1], longitude: +typed[2] });
      else if (Math.abs(point.longitude) <= 90) point = new Point({ latitude: point.longitude, longitude: point.latitude });
      e = null;
    }
    const wide = e ? Math.max(e.width, e.height) * Math.cos(point.latitude * Math.PI / 180) : 0;
    fly(wide > 1.5e6 ? { target: point, heading: 0, tilt: 0, scale: wide / .45 } : wide > 1.5e5 ? { target: e, heading: 0, tilt: 35 } : { target: point, heading: 0, tilt: 60, scale: Math.max(wide / .45, 3500) });
    pins.add(new Graphic({ geometry: point, symbol: { type: 'point-3d', symbolLayers: [{ type: 'icon', resource: { primitive: 'circle' }, material: { color: '#007ac2' }, outline: { color: 'white', size: 2 }, size: 14 }], verticalOffset: { screenLength: 44, maxWorldLength: 200000, minWorldLength: 10 }, callout: { type: 'line', size: 1.5, color: 'white', border: { color: '#007ac2' } } } }));
  });

  /* ---- places ---- */
  const visit = ([, , , , , , ...camera]) => fly(cameraAt(...camera));
  const picture = ([, , , x, y, w]) => `https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=${x - w},${y - w * .6},${x + w},${y + w * .6}&bboxSR=4326&imageSR=3857&size=144,96&format=jpg&f=image`;
  $('placeList').append(...[...new Set(PLACES.map(p => p[2]))].map(heading => {
    const group = Object.assign(document.createElement('calcite-list-item-group'), { heading });
    group.append(...PLACES.filter(p => p[2] === heading).map(p => {
      const item = Object.assign(document.createElement('calcite-list-item'), { label: p[0], description: p[1], value: p[0] });
      item.append(Object.assign(new Image(144, 96), { loading: 'lazy', alt: '', slot: 'content-start', src: picture(p) }));
      item.addEventListener('calciteListItemSelect', () => visit(p)); return item;
    }));
    return group;
  }));
  let luck = -1;
  $('lucky').onclick = () => { let i; do i = Math.floor(Math.random() * PLACES.length); while (i === luck); luck = i; visit(PLACES[i]); say(`${PLACES[i][0]}, ${PLACES[i][1]}`); };

  /* ---- layers: Esri's own open data, each one optional ---- */
  const item = (id, title, visible) => new SceneLayer({ portalItem: { id }, title, visible, popupEnabled: false });
  const make = {
    lines: async () => { // Esri's hybrid reference map without its flat text, which leaves borders and roads
      const style = await (await fetch('https://www.arcgis.com/sharing/rest/content/items/30d6b8271e1849cd9c3042060001f425/resources/styles/root.json')).json();
      style.layers = style.layers.filter(l => l.type !== 'symbol');
      const layer = new VectorTileLayer({ title: 'Borders and roads' }); await layer.loadStyle(style); return layer;
    },
    buildings: async () => item('b8fec5af7dfe4866b1b8ac2d2800f282', '3D buildings', true),
    names: async () => item('bce02f8a3a5048688a64f0e6d5f139c7', 'Place names', true)
  };
  const layers = {};
  async function setLayer(box) {
    const key = box.dataset.layer;
    try {
      if (box.checked) { layers[key] ??= make[key]().then(async l => { await l.load(); map.add(l); return l; }); }
      const layer = await layers[key]; if (layer) layer.visible = box.checked;
    } catch (e) { console.warn(e); delete layers[key]; box.checked = false; say(`${box.label} couldn't be loaded. Try again later.`); }
  }
  for (const box of all('[data-layer]')) { box.addEventListener('calciteSwitchChange', () => setLayer(box)); setLayer(box); }

  /* ---- measuring: the tool exists only while its panel is open ---- */
  let tool = null;
  async function measure(on) {
    tool?.remove(); tool = null; if (!on) return;
    const el = tool = document.createElement($('measureKind').value === 'area' ? 'arcgis-area-measurement-3d' : 'arcgis-direct-line-measurement-3d');
    el.referenceElement = scene; el.unit = US ? 'imperial' : 'metric'; $('measureTool').append(el);
    try { await el.componentOnReady(); if (tool === el) await el.start(); } catch (e) { if (e.name !== 'AbortError') console.error(e); }
  }
  changed.measure = measure; $('measureKind').addEventListener('calciteSegmentedControlChange', () => { if (open === 'measure') measure(true); });

  /* ---- share ---- */
  changed.share = on => { if (on) writeHash(); };
  $('copy').onclick = async () => {
    writeHash(); try { await navigator.clipboard.writeText(location.href); $('copy').textContent = 'Copied'; } catch { $('link').selectText?.(); $('copy').textContent = 'Press Ctrl+C to copy'; }
    setTimeout(() => { $('copy').textContent = 'Copy link'; }, 2000);
  };

  /* ---- older imagery: only the dates when the picture changed here ---- */
  const slider = $('dateSlider'), travel = timeTravel(view); // not awaited: the globe must not wait for this
  travel.catch(() => {}); // reported when someone picks a date
  let list = [], looking = null, waiting = 0; // oldest first. The last one is the same as today's imagery.
  slider.labelFormatter = v => list[v] && day(list[v].date);
  function drawDates(note) {
    const end = list.length - 1, i = slider.value, usable = end > 0;
    slider.disabled = !usable; $('datePrev').disabled = !usable || i === 0; $('dateNext').disabled = !usable || i === end;
    $('dateNow').textContent = release ? day(release.date) : 'Latest imagery';
    $('dateNote').textContent = note ?? (release ? 'Date Esri published it' : usable ? `${end} older ${end === 1 ? 'picture' : 'pictures'} here` : 'No older pictures here');
    all('[data-panel]').find(a => a.dataset.panel === 'dates').indicator = !!release;
  }
  function drawYears() {
    const end = list.length - 1; let seen = '';
    $('dateYears').replaceChildren(...(end > 0 ? list : []).flatMap((r, i) => { const y = r.date.slice(0, 4); if (y === seen) return []; seen = y; return Object.assign(document.createElement('span'), { textContent: y, style: `left:${i / end * 100}%` }); }));
    let edge = -99; for (const s of $('dateYears').children) { const r = s.getBoundingClientRect(); if (r.left < edge + 6) s.style.visibility = 'hidden'; else edge = r.right; }
  }
  new ResizeObserver(drawYears).observe($('dateTrack'));
  async function findDates() {
    looking?.abort(); const { signal } = looking = new AbortController(), c = view.center;
    if (!c || view.zoom < 10) { list = []; drawYears(); return drawDates('Zoom in to see older pictures'); }
    drawDates('Finding dates…');
    try {
      const found = (await localReleases(c.longitude, c.latitude, view.zoom, { signal })).reverse(); if (signal.aborted) return;
      clearTimeout(waiting); list = found; const end = Math.max(1, list.length - 1), at = release ? list.findLastIndex(r => r.date <= release.date) : list.length - 1;
      slider.max = end; slider.ticks = 1; slider.value = Math.max(0, at); drawYears(); drawDates();
    } catch (e) { if (!signal.aborted) { list = []; drawYears(); drawDates("Older imagery isn't available right now"); } }
  }
  async function useRelease(next) {
    if (next?.num === release?.num) return; release = next; writeHash(); taken();
    if (next) $('dateNote').textContent = 'Loading…';
    const ok = await travel.then(go => go(next)).catch(e => {
      if (release !== next) return false; // a later pick has taken over
      console.error(e); release = null; travel.then(go => go(null)).catch(() => {}); // never leave an old date on today's picture
      slider.value = Math.max(0, list.length - 1); writeHash(); taken(); say("That picture couldn't be loaded."); return true;
    });
    if (ok) drawDates();
  }
  function pick(i) {
    slider.value = i; const next = i === list.length - 1 ? null : list[i];
    $('dateNow').textContent = next ? day(next.date) : 'Latest imagery'; clearTimeout(waiting); waiting = setTimeout(() => useRelease(next), 250);
  }
  slider.addEventListener('calciteSliderInput', () => pick(slider.value));
  $('datePrev').onclick = () => { if (slider.value > 0) pick(slider.value - 1); };
  $('dateNext').onclick = () => { if (slider.value < list.length - 1) pick(slider.value + 1); };
  changed.dates = on => { if (on) findDates(); else looking?.abort(); };
  leaveDates = () => { clearTimeout(waiting); useRelease(null); show(null, true); }; // like Google Earth: closing it brings back today
  $('dateClose').onclick = () => leaveDates();
  $('dates').addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) leaveDates(); });

  /* ---- opening view ---- */
  async function goToHash(wanted, jump) {
    used = true; stopSpin(); if (jump) view.camera = wanted.camera; else fly(wanted.camera);
    if (wanted.date === release?.date) return;
    const next = wanted.date ? (await loadReleases().catch(() => [])).find(r => r.date === wanted.date) : null;
    if (wanted.date && !next) return say("The older imagery in this link isn't available.");
    await useRelease(next ?? null); if (next && release === next && !open) show('dates');
  }
  addEventListener('hashchange', () => { const wanted = readHash(); if (wanted) goToHash(wanted); });
  const wanted = readHash();
  if (open) { used = true; changed[open]?.(true); } // a panel opened before the globe was ready
  if (wanted) goToHash(wanted, true);
  else if (calm.matches) view.camera = home();
  else {
    const end = home(); view.camera = cameraAt(0, (end.position.longitude + 270) % 360 - 180, 2.5e7);
    fly(end, { duration: 3500, easing: 'out-cubic' }).then(ok => { if (ok && !used) { last = 0; frame = requestAnimationFrame(turn); } });
  }
  window.globe = { view, map, layers, get release() { return release; }, get dates() { return list; } }; // handy in the console
}
