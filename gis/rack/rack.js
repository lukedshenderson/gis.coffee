{
const slots = [...document.querySelectorAll('#mr button')];
function pick(b) { slots.forEach(s => { s.ariaPressed = String(s === b); }); document.getElementById('mrT').textContent = b.dataset.n; document.getElementById('mrD').textContent = b.dataset.d; }
slots.forEach(b => { b.ariaLabel = b.dataset.n; b.onclick = () => pick(b); });
pick(slots[2]);
}
