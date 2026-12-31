// Esri World Imagery Wayback for a SceneView. No dependencies, no key.
// The tilemap walk follows Esri/wayback-core (Apache 2.0), reworked to run in parallel.
const CONFIG = "https://s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com/waybackconfig.json";
const HOSTS = ["wayback", "wayback-a", "wayback-b"];
const base = (i = 0) => `https://${HOSTS[i % 3]}.maptiles.arcgis.com/arcgis/rest/services/World_Imagery`;
const CURRENT = "https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer";
export const ATTRIBUTION = "Esri, Vantor, Earthstar Geographics, and the GIS User Community";
const tilePath = "/WMTS/1.0.0/default028mm/MapServer/tile";

// fetch JSON with a time limit and retries: the metadata server sometimes never answers
async function getJson(url, { signal, timeout = 8000, tries = 2 } = {}) {
  for (let n = 1; ; n++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.any([AbortSignal.timeout(timeout), ...(signal ? [signal] : [])]) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      if (j.error) throw new Error(j.error.message);
      return j;
    } catch (e) { if (signal?.aborted || n >= tries) throw e; }
  }
}

// every release, newest first: {num, date:"2026-12-17", metadataUrl}
let releases;
export const loadReleases = () => releases ??= getJson(CONFIG).then((c) => Object.entries(c)
  .map(([num, r]) => ({ num: +num, date: r.itemTitle.match(/\d{4}-\d\d-\d\d/)[0], metadataUrl: r.metadataLayerUrl }))
  .sort((a, b) => b.date.localeCompare(a.date))).catch((e) => { releases = null; throw e; });

export function tileAt(lon, lat, z) {
  const r = lat * Math.PI / 180, n = 2 ** z, c = (v) => Math.min(n - 1, Math.max(0, Math.floor(v)));
  return { z, row: c((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n), col: c((lon + 180) / 360 * n) };
}
const tilemap = (num, t, signal, i) =>
  getJson(`${base(i)}/MapServer/tilemap/${num}/${t.z}/${t.row}/${t.col}`, { signal });

// deepest tile at or above zoom that this release really has here (remote land stops at 17, open ocean at 13)
async function deepestTile(num, lon, lat, zoom, signal) {
  for (let z = Math.max(0, Math.min(23, Math.round(zoom))); ; z--) {
    const t = tileAt(lon, lat, z), m = await tilemap(num, t, signal);
    if (m.data[0] || !z) return { ...t, from: +(m.select?.[0] ?? num) };  // from: the release that last changed it
  }
}

// only the releases whose tile at this point differs from the release before it, newest first
export async function localReleases(lon, lat, zoom, { signal, walkers = 8 } = {}) {
  const all = await loadReleases(), index = new Map(all.map((r, i) => [r.num, i]));
  const t = await deepestTile(all[0].num, lon, lat, zoom, signal);
  const found = new Map(), step = Math.ceil(all.length / walkers);
  await Promise.all(Array.from({ length: walkers }, async (_, w) => {
    const end = Math.min(all.length, (w + 1) * step);
    for (let i = w * step; i < end;) {
      const m = await tilemap(all[i].num, t, signal, w);
      if (!m.data[0]) break;                                   // no tile this far back
      const at = index.get(+m.select?.[0]) ?? i;               // the release that last changed the tile
      found.set(at, m.size?.[0] ?? 0);
      i = at + 1;
    }
  }));
  const hits = [...found].sort((a, b) => a[0] - b[0]).map(([i, size]) => ({ ...all[i], size }));
  // same byte count twice in a row usually means the same picture republished: compare the bytes, keep the older
  const bytes = async (h) => new Uint8Array(await (await fetch(`${base()}${tilePath}/${h.num}/${t.z}/${t.row}/${t.col}`, { signal })).arrayBuffer());
  const same = await Promise.all(hits.map(async (h, i) => {
    const o = hits[i + 1];
    if (!o || o.size !== h.size) return false;
    const [a, b] = await Promise.all([bytes(h), bytes(o)]);
    return a.length === b.length && a.every((v, k) => v === b[k]);
  }));
  return Object.assign(hits.filter((_, i) => !same[i]), { zoom: t.z });
}

const tidy = (a, zoom) => a && {
  date: a.SRC_DATE2 == null ? null : new Date(a.SRC_DATE2).toISOString().slice(0, 10),  // UTC, so the day never shifts
  provider: a.NICE_DESC, product: a.NICE_NAME, sensor: a.SRC_DESC,
  resolution: a.SRC_RES, accuracy: a.SRC_ACC, zoom };  // metres
const query = (url, lon, lat, opts) => getJson(`${url}/query?` + new URLSearchParams({
  geometry: `${lon},${lat}`, geometryType: "esriGeometryPoint", inSR: 4326, spatialRel: "esriSpatialRelIntersects",
  outFields: "SRC_DATE2,NICE_DESC,NICE_NAME,SRC_DESC,SRC_RES,SRC_ACC,MinMapLevel,MaxMapLevel,DrawOrder",
  returnGeometry: false, f: "json" }), opts).then((j) => j.features.map((f) => f.attributes));
// the release metadata server is slow (0.3 to 25 s) and sometimes silent: one patient try, one repeat, and keep the answer
const seen = new Map();
async function releaseRows(release, t, lon, lat, signal) {
  const key = `${t.from}/${t.z}/${t.row}/${t.col}`;
  if (!seen.has(key)) seen.set(key, await query(`${release.metadataUrl}/${Math.min(13, 23 - t.z)}`, lon, lat, { signal, timeout: 20000, tries: 1 }));
  return seen.get(key);
}

// when and by whom the picture at this point was taken. release null = the live World Imagery basemap.
// date is null below about zoom 12, where the picture is a global mosaic with no single date.
// release null or unchanged since: answered in about 0.1 s. An older release: seconds, and it can reject.
export async function captureInfo(lon, lat, zoom, release, { signal } = {}) {
  const z = Math.round(zoom);
  if (release) {
    const newest = (await loadReleases())[0].num;
    const [t, now] = await Promise.all([deepestTile(release.num, lon, lat, z, signal), deepestTile(newest, lon, lat, z, signal)]);
    if (t.z !== now.z || t.from !== now.from) {
      const rows = await releaseRows(release, t, lon, lat, signal);
      return tidy([...rows].sort((a, b) => b.DrawOrder - a.DrawOrder)[0], t.z) ?? null;
    }
  }
  const rows = await query(`${CURRENT}/4`, lon, lat, { signal });
  const level = Math.min(z, Math.max(...rows.map((r) => r.MaxMapLevel)));
  return tidy(rows.filter((r) => r.MinMapLevel <= level && level <= r.MaxMapLevel).sort((a, b) => b.DrawOrder - a.DrawOrder)[0], level) ?? null;
}

// show(release) lays a release over the globe; show(null) goes back to today's basemap.
// The new layer loads at opacity 0 above the old one, then takes over in one step, so there is no black or blurred
// frame. Resolves false if a later call overtook it.
export async function timeTravel(view, hidden = 0) {
  const [WebTileLayer, reactiveUtils] = await $arcgis.import([
    "@arcgis/core/layers/WebTileLayer.js", "@arcgis/core/core/reactiveUtils.js"]);
  let turn = 0, shown = null, next = null;
  const remove = (l) => { if (l) { view.map.remove(l); l.destroy(); } };
  return async function show(release, { timeout = 15000 } = {}) {
    const mine = ++turn;
    remove(next); next = null;                                 // drop one that was still loading
    if (!release) { remove(shown); shown = null; return true; }
    const r = await fetch(`${base()}${tilePath}/${release.num}/0/0/0`, { signal: AbortSignal.timeout(8000) }); // tiles that fail later do so silently
    if (mine !== turn) return false;
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const layer = next = new WebTileLayer({
      title: `World Imagery ${release.date}`, copyright: ATTRIBUTION, listMode: "hide", opacity: hidden, subDomains: HOSTS,
      urlTemplate: `https://{subDomain}.maptiles.arcgis.com/arcgis/rest/services/World_Imagery${tilePath}/${release.num}/{level}/{row}/{col}` });
    view.map.add(layer, shown ? 1 : 0);                        // just above the old release, under every other layer
    const lv = await view.whenLayerView(layer).catch(() => null);
    if (mine !== turn) return false;
    if (lv) await reactiveUtils.whenOnce(() => !lv.updating, AbortSignal.timeout(timeout)).catch(() => {});
    if (mine !== turn) return false;
    layer.opacity = 1;
    const old = shown; shown = layer; next = null;
    setTimeout(() => remove(old), 300);                        // let the new one paint first
    return true;
  };
}
