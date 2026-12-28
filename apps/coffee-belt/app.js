import * as maplibregl from 'https://cdn.jsdelivr.net/npm/maplibre-gl@6.23.1/dist/maplibre-gl.mjs';

/* pmtiles comes from the script tag in index.html */
// how many fields sit in each 25 meter step, starting at sea level
const BINS = [0,0,0,0,3,1,1,5,14,17,27,21,35,35,32,41,35,47,37,56,35,29,32,23,11,21,11,8,10,3,1,1,0,2,0,0];
const $ = id => document.getElementById(id), lo = $('lo'), hi = $('hi');
$('bars').innerHTML = BINS.map(n => `<i style="height:${n / Math.max(...BINS) * 100}%"></i>`).join('');

maplibregl.addProtocol('pmtiles', new pmtiles.Protocol().tile);
const map = new maplibregl.Map({
  container: 'map', style: 'https://tiles.openfreemap.org/styles/dark',
  center: [-155.9, 19.52], zoom: 9.6, minZoom: 8
});
map.addControl(new maplibregl.NavigationControl({ showCompass: false }));

map.on('load', () => {
  map.addSource('farms', { type: 'vector', url: 'pmtiles://' + new URL('farms.pmtiles', location.href) });
  map.addLayer({
    id: 'farms', type: 'fill', source: 'farms', 'source-layer': 'farms',
    paint: { 'fill-color': '#a9bf1c', 'fill-opacity': 0.95, 'fill-outline-color': '#a9bf1c' }
  });
  show();
});
map.on('click', 'farms', e => {
  const f = e.features[0].properties;
  new maplibregl.Popup().setLngLat(e.lngLat).setText(`${f.acres.toFixed(1)} acres at ${f.elevation_m} m`).addTo(map);
});

function show(e) {
  // the handles can't cross
  if (+lo.value > +hi.value - 25) { if (e?.target === lo) lo.value = +hi.value - 25; else hi.value = +lo.value + 25; }
  const a = +lo.value, b = +hi.value;
  $('n').textContent = `${BINS.reduce((n, k, i) => n + (i * 25 >= a && i * 25 < b ? k : 0), 0)} of ${BINS.reduce((n, k) => n + k, 0)}`;
  $('range').textContent = `${a} and ${b} m`;
  [...$('bars').children].forEach((bar, i) => bar.classList.toggle('on', i * 25 >= a && i * 25 < b));
  if (map.getLayer('farms')) map.setFilter('farms', ['all', ['>=', ['get', 'elevation_m'], a], ['<', ['get', 'elevation_m'], b]]);
}
lo.oninput = hi.oninput = show;
show();
