/* remember which languages to show */
{
let off = []; try { off = JSON.parse(localStorage.getItem('gis-langs') || '[]'); } catch {}
const all = [...document.querySelectorAll('[data-l]')], show = () => all.forEach(b => { const no = off.includes(b.dataset.l); b.ariaPressed = String(!no); document.body.classList.toggle('no-' + b.dataset.l, no); });
all.forEach(b => { b.onclick = () => { const l = b.dataset.l; off = off.includes(l) ? off.filter(x => x !== l) : [...off, l]; try { localStorage.setItem('gis-langs', JSON.stringify(off)); } catch {} show(); }; });
show();
}
