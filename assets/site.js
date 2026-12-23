// Filtros y copiar cita. El sitio se lee completo sin JavaScript.
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

document.querySelectorAll('[data-list]').forEach(list => {
  const input = list.querySelector('[data-q]');
  const chips = [...list.querySelectorAll('[data-k]')];
  const items = [...list.querySelectorAll('article')];
  let kind = '';
  const apply = () => {
    const words = plain(input.value).split(/\s+/).filter(Boolean);
    items.forEach(a => {
      const text = plain(a.textContent);
      a.hidden = (kind && a.dataset.kind !== kind) || !words.every(w => text.includes(w));
    });
    list.querySelectorAll('[data-group]').forEach(g => { g.hidden = !g.querySelector('article:not([hidden])'); });
    list.querySelector('.none').hidden = items.some(a => !a.hidden);
  };
  input.addEventListener('input', apply);
  chips.forEach(c => c.addEventListener('click', () => {
    kind = c.dataset.k;
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    apply();
  }));
});

document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const pre = b.parentElement.querySelector('pre'), label = b.textContent;
  try {
    await navigator.clipboard.writeText(pre.textContent);
    b.textContent = b.dataset.copy;
    setTimeout(() => { b.textContent = label; }, 1600);
  } catch { getSelection().selectAllChildren(pre); }
}));
