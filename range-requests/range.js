{
const $ = id => document.getElementById(id), c = $('chunks'), g = c.getContext('2d'), NX = 32, NY = 16;
/* rough land boxes, only to make the picture read as a world */
const LAND = [[-168,-52,72,50],[-125,-60,50,30],[-115,-82,30,15],[-80,-35,10,-20],[-73,-50,-20,-52],[-55,-20,82,60],[-17,50,36,5],[8,42,5,-34],[-10,40,70,36],[40,180,75,50],[60,145,50,20],[70,88,24,8],[95,125,20,-8],[113,154,-12,-38],[131,150,-1,-10],[166,178,-35,-46]];
let x = .22, y = .24, size = 14, sorted = true;
const land = (lon, lat) => LAND.some(b => lon > b[0] && lon < b[1] && lat < b[2] && lat > b[3]);
function draw() {
  const w = c.clientWidth, h = w / 2, k = devicePixelRatio || 1; if (!w) return; c.width = w * k; c.height = h * k; g.scale(k, k);
  const bw = size / 360 * w, bh = size / 180 * h * .8, l = x * w - bw / 2, t = y * h - bh / 2, cw = w / NX, ch = h / NY; let n = 0;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const hit = !sorted || (i * cw < l + bw && (i + 1) * cw > l && j * ch < t + bh && (j + 1) * ch > t); if (hit) n++;
    g.fillStyle = hit ? '#d6a51d' : land((i + .5) / NX * 360 - 180, 90 - (j + .5) / NY * 180) ? '#35606b' : '#073642'; g.fillRect(i * cw + .7, j * ch + .7, cw - 1.4, ch - 1.4);
  }
  g.strokeStyle = '#fdf6e3'; g.lineWidth = 3; g.strokeRect(l, t, bw, bh);
  const all = NX * NY; $('readout').textContent = n + ' of ' + all + ' chunks'; $('why').textContent = sorted ? 'About ' + (n / all * 100).toFixed(n / all < .1 ? 1 : 0) + '% of the file. Everything else stays on the server.' : 'The whole file. No label can rule anything out.';
}
const move = e => { const r = c.getBoundingClientRect(); x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); draw(); };
c.onpointerdown = e => { c.setPointerCapture(e.pointerId); move(e); }; c.onpointermove = e => { if (c.hasPointerCapture(e.pointerId)) move(e); };
c.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); x = Math.max(0, Math.min(1, x + d[0] / NX)); y = Math.max(0, Math.min(1, y + d[1] / NY)); draw(); };
$('size').oninput = e => { size = +e.target.value; draw(); };
for (const [id, v] of [['sorted', true], ['shuffled', false]]) $(id).onclick = () => { sorted = v; $('sorted').ariaPressed = String(v); $('shuffled').ariaPressed = String(!v); draw(); };
addEventListener('resize', draw); draw();
}
