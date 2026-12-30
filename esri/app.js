/* Hawaii Coffee Explorer. ArcGIS Maps SDK for JavaScript 5.2 and Calcite, both from Esri's CDN. */
const [GeoJSONLayer, FeatureLayer, GroupLayer, Graphic, Basemap, LocalBasemapsSource, Viewpoint, centroid] = await $arcgis.import([
  '@arcgis/core/layers/GeoJSONLayer.js', '@arcgis/core/layers/FeatureLayer.js', '@arcgis/core/layers/GroupLayer.js', '@arcgis/core/Graphic.js',
  '@arcgis/core/Basemap.js', '@arcgis/core/basemapGallery/LocalBasemapsSource.js', '@arcgis/core/Viewpoint.js',
  '@arcgis/core/geometry/operators/centroidOperator.js'
]);
const $ = id => document.getElementById(id), map = $('map'), number = (n, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d });
const small = matchMedia('(max-width: 700px)');

/* the layer: field shapes up close, counted clusters when zoomed out */
const BLUE = [0, 122, 194], SWAP = 400000;
const fields = [
  { name: 'fid', alias: 'Object ID', type: 'oid' }, { name: 'id', alias: 'Field', type: 'integer' }, { name: 'island', alias: 'Island', type: 'string' },
  { name: 'acres', alias: 'Acres', type: 'double' }, { name: 'elevation_m', alias: 'Elevation (m)', type: 'integer' }
];
const popupTemplate = {
  title: 'Coffee field {id}', outFields: ['*'],
  expressionInfos: [{ name: 'elevation', title: 'Average elevation', expression: "IIf(IsEmpty($feature.elevation_m), 'Not measured', $feature.elevation_m + ' m')" }],
  content: [{ type: 'fields', fieldInfos: [{ fieldName: 'island', label: 'Island' }, { fieldName: 'acres', label: 'Acres', format: { places: 2, digitSeparator: true } }, { fieldName: 'expression/elevation' }] }]
};
const shapes = new GeoJSONLayer({
  url: new URL('fields.geojson', import.meta.url).href, title: 'Coffee fields', copyright: 'Perroy & Collier (2021), Hawaii State Department of Agriculture',
  fields, objectIdField: 'fid', popupTemplate, minScale: SWAP,
  renderer: { type: 'simple', symbol: { type: 'simple-fill', color: [...BLUE, 0.45], outline: { color: BLUE, width: 1.25 } } }
});

/* tools on the left: one panel open at a time */
const actions = [...document.querySelectorAll('[data-panel]')];
function openPanel(id) {
  for (const a of actions) { a.active = a.dataset.panel === id; $(a.dataset.panel).hidden = a.dataset.panel !== id; }
  if (id) $(id).closed = false;
  $('side').collapsed = !id;
}
for (const a of actions) {
  a.onclick = () => openPanel(a.active ? null : a.dataset.panel);
  $(a.dataset.panel).addEventListener('calcitePanelClose', () => { openPanel(null); a.setFocus(); });
}
function openTable(on) { $('tablePanel').hidden = !on; $('tableAction').active = on; $('tableBox').closed = false; if (on && small.matches) openPanel(null); }
$('tableAction').onclick = () => openTable($('tablePanel').hidden);
$('tableBox').addEventListener('calcitePanelClose', () => { openTable(false); $('tableAction').setFocus(); });
const fit = () => { $('side').displayMode = small.matches ? 'overlay' : 'dock'; };
small.addEventListener('change', fit); fit(); if (small.matches) openPanel(null);

document.querySelector('arcgis-basemap-gallery').source = new LocalBasemapsSource({
  basemaps: ['topo-vector', 'streets-vector', 'gray-vector', 'dark-gray-vector', 'satellite', 'hybrid', 'oceans', 'osm'].map(id => Basemap.fromId(id))
});

/* filters */
const slider = $('elevation'), narrowed = () => slider.minValue > slider.min || slider.maxValue < slider.max;
const where = (skipIsland) => [
  !skipIsland && $('island').value && `island = '${$('island').value}'`, $('size').value,
  narrowed() && `elevation_m >= ${slider.minValue} AND elevation_m <= ${slider.maxValue}`
].filter(Boolean).join(' AND ') || '1=1';
const totals = [
  { statisticType: 'count', onStatisticField: 'fid', outStatisticFieldName: 'n' }, { statisticType: 'sum', onStatisticField: 'acres', outStatisticFieldName: 'total' }
];
const byIsland = async w => (await shapes.queryFeatures({ where: w, outStatistics: totals, groupByFieldsForStatistics: ['island'] })).features.map(f => f.attributes).sort((a, b) => b.total - a.total);
let clusters, turn = 0;
async function apply() {
  const mine = ++turn, w = where();
  shapes.definitionExpression = clusters.definitionExpression = w;
  $('reset').disabled = w === '1=1';
  const rows = await byIsland(w); if (mine !== turn) return;
  const n = rows.reduce((s, r) => s + r.n, 0), total = rows.reduce((s, r) => s + r.total, 0);
  $('count').textContent = number(n); $('acres').textContent = number(total); $('average').textContent = n ? number(total / n, 1) : '–';
  $('islands').replaceChildren(...rows.map(r => Object.assign(document.createElement('calcite-list-item'), { label: r.island, value: r.island, description: `${number(r.n)} ${r.n === 1 ? 'field' : 'fields'}, ${number(r.total)} acres` })));
}
async function zoomTo(w) {
  const { extent } = await shapes.queryExtent({ where: w }); if (!extent) return;
  if (small.matches) openPanel(null);
  await map.goTo(extent.expand(1.3)).catch(() => {});
}
$('island').addEventListener('calciteSelectChange', async () => { await apply(); zoomTo(where()); });
$('size').addEventListener('calciteSelectChange', apply);
slider.addEventListener('calciteSliderChange', apply);
$('islands').addEventListener('calciteListItemSelect', e => zoomTo(`(${where(true)}) AND island = '${e.target.value}'`));
$('reset').onclick = () => { $('island').value = $('size').value = ''; slider.minValue = slider.min; slider.maxValue = slider.max; apply(); };

try {
  await map.viewOnReady(); map.constraints = { snapToZoom: false }; await shapes.load();
  const all = (await shapes.queryFeatures({ where: '1=1', outFields: ['*'], returnGeometry: true })).features;
  clusters = new FeatureLayer({
    title: 'Coffee fields, counted', source: all.map(f => new Graphic({ geometry: centroid.centroidExecute(f.geometry), attributes: f.attributes })), objectIdField: 'fid', geometryType: 'point', spatialReference: all[0].geometry.spatialReference,
    fields, popupTemplate, maxScale: SWAP, renderer: { type: 'simple', symbol: { type: 'simple-marker', size: 9, color: BLUE, outline: { color: 'white', width: 1 } } },
    featureReduction: {
      type: 'cluster', clusterRadius: 70, clusterMinSize: 22, clusterMaxSize: 52, popupTemplate: { title: 'Coffee fields', content: 'This circle stands for <b>{cluster_count}</b> fields. Zoom in to see them.' },
      labelingInfo: [{ deconflictionStrategy: 'none', labelPlacement: 'center-center', labelExpressionInfo: { expression: "Text($feature.cluster_count, '#,###')" }, symbol: { type: 'text', color: 'white', font: { family: 'Noto Sans', weight: 'bold', size: 10 } } }]
    }
  });
  map.map.add(new GroupLayer({ title: 'Coffee fields', listMode: 'hide-children', layers: [shapes, clusters] }));

  const steps = Array(36).fill(0); for (const { attributes: { elevation_m: m } } of all) if (m !== null) steps[Math.floor(m / 25)]++;
  slider.histogram = steps.flatMap((n, i) => [[i * 25, n], [i * 25 + 25, n]]);
  $('island').append(...[...new Set(all.map(f => f.attributes.island))].sort().map(v => Object.assign(document.createElement('calcite-option'), { value: v, label: v })));

  $('table').view = map.view; $('table').layer = shapes;
  $('table').tableTemplate = { columnTemplates: ['id', 'island', 'acres', 'elevation_m'].map(fieldName => ({ type: 'field', fieldName, label: fields.find(f => f.name === fieldName).alias })) };
  await apply();
  const { extent } = await shapes.queryExtent({ where: '1=1' });
  await map.goTo(extent.expand(1.3), { animate: false });
  document.querySelector('arcgis-home').viewpoint = new Viewpoint({ targetGeometry: extent.expand(1.3) });
} catch (e) { console.error(e); $('failed').hidden = false; $('failed').open = true; }
