{
const $ = id => document.getElementById(id);
function show() {
  const a = +$('lat').value, r = a * Math.PI / 180, km = 111.32 * Math.cos(r) - .0935 * Math.cos(3 * r);
  $('latv').textContent = a + '°'; $('ew').setAttribute('width', Math.max(2, 300 * km / 111.2)); $('ewt').textContent = '1° east: ' + (km < 10 ? km.toFixed(1) : Math.round(km)) + ' km';
  $('lat').setAttribute('aria-valuetext', a + ' degrees. ' + $('ewt').textContent);
  $('latsay').textContent = a < 5 ? 'Near the Equator they match. This is the only place degrees behave.' : a < 35 ? 'Already drifting. This is about as far north as ' + (a < 15 ? 'Costa Rica.' : a < 26 ? 'Mexico City or Mumbai.' : 'Texas or Cairo.') : a < 55 ? 'One degree east is now about ' + Math.round(km / 1.112) + '% of a degree north. Most of the US and Europe live here.' : a < 75 ? 'Less than ' + (Math.ceil(km / 1.112 / 5) * 5) + '% now. Hello, Scandinavia and Alaska.' : 'Only ' + Math.round(km / 1.112) + '% now. At the pole itself, a degree east is no distance at all.';
}
$('lat').oninput = show; show();
}
