/* copy buttons, and lesson ticks that stay on this device */
{
const read = () => { try { return new Set(JSON.parse(localStorage.getItem('gis-done') || '[]')); } catch { return new Set(); } };
const done = read(), save = () => { try { localStorage.setItem('gis-done', JSON.stringify([...done])); } catch {} };
document.querySelectorAll('.code').forEach(box => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Copy';
  b.onclick = async () => { try { await navigator.clipboard.writeText(box.querySelector('pre').innerText.trimEnd() + '\n'); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(box.querySelector('pre')); b.textContent = 'Selected'; } setTimeout(() => { b.textContent = 'Copy'; }, 1600); };
  box.append(b);
});
function show() {
  document.querySelectorAll('[data-step]').forEach(n => n.classList.toggle('done', done.has(n.dataset.step)));
  document.querySelectorAll('[data-track]').forEach(n => {
    const all = +n.dataset.of, k = [...done].filter(d => d.startsWith(n.dataset.track + '-')).length;
    n.textContent = k ? k >= all ? 'Finished. Refill?' : `${k} of ${all} done` : `${all} stops`;
  });
}
document.querySelectorAll('.check input').forEach(i => {
  i.checked = done.has(i.value);
  i.onchange = () => { i.checked ? done.add(i.value) : done.delete(i.value); save(); show(); };
});
show();
}
