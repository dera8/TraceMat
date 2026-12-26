document.getElementById('launchDemo').addEventListener('click', () => {
  const stage = document.getElementById('demoStage'), frame = document.createElement('iframe');
  frame.title = 'TraceMat interactive urban scene and knowledge graph';
  frame.src = 'viewer/?embed=1';
  stage.replaceChildren(frame);
  frame.addEventListener('load', () => frame.focus(), { once: true });
});
document.getElementById('copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(document.getElementById('bibtex').textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Select the text above'; }
  setTimeout(() => b.textContent = 'Copy BibTeX', 1800);
});
// Visitors by country: put the Flag Counter handle ("s05/XXXX") in data-counter. Loads on the public site only.
(() => {
  const c = document.getElementById('counter');
  if (!c || !c.dataset.counter || (location.hostname !== 'dera8.github.io' && location.search !== '?counter')) return;
  const [host, id] = c.dataset.counter.split('/'), i = new Image();
  i.alt = 'Visitors by country, with flags'; i.loading = 'lazy';
  i.src = `https://${host}.flagcounter.com/count2/${id}/bg_FFFFFF/txt_111111/border_FFFFFF/columns_3/maxflags_12/viewers_3/labels_0/pageviews_0/flags_0/percent_0/`;
  c.replaceChildren(i);
})();
