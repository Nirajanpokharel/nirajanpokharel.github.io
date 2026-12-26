/* Title and meta description length checker. Runs entirely in the browser. */
(function () {
  const titleEl = document.getElementById('meta-title');
  if (!titleEl) return;

  const descEl = document.getElementById('meta-desc');
  const titleCard = document.getElementById('meta-title-card');
  const descCard = document.getElementById('meta-desc-card');
  const titleCount = document.getElementById('meta-title-count');
  const descCount = document.getElementById('meta-desc-count');
  const titleGuide = document.getElementById('meta-title-guide');
  const descGuide = document.getElementById('meta-desc-guide');
  const status = document.getElementById('meta-status');
  const cta = document.getElementById('tool-cta');

  function titleState(n) {
    if (!n) return { tone: '', text: 'Add a title to see length guidance.' };
    if (n < 30) return { tone: 'mid', text: 'Short. Aim for about 30 to 60 characters so the title can carry the offer.' };
    if (n <= 60) return { tone: 'good', text: 'In the usual range. Google often shows about 50 to 60 characters.' };
    if (n <= 70) return { tone: 'mid', text: 'A little long. The end may be cut on some results.' };
    return { tone: 'poor', text: 'Likely to be truncated. Shorten the title if the last words matter.' };
  }

  function descState(n) {
    if (!n) return { tone: '', text: 'Add a meta description to see length guidance.' };
    if (n < 70) return { tone: 'mid', text: 'Short. Aim for about 70 to 160 characters so the snippet can explain the page.' };
    if (n <= 160) return { tone: 'good', text: 'In the usual range. Google often shows about 150 to 160 characters.' };
    if (n <= 180) return { tone: 'mid', text: 'A little long. The last sentence may be cut.' };
    return { tone: 'poor', text: 'Likely to be truncated. Keep the main point near the start.' };
  }

  function paint(card, countEl, guideEl, n, state) {
    countEl.textContent = String(n);
    guideEl.textContent = state.text;
    card.classList.remove('good', 'mid', 'poor');
    if (state.tone) card.classList.add(state.tone);
  }

  function update() {
    const titleLen = titleEl.value.trim().length;
    const descLen = descEl.value.trim().length;
    paint(titleCard, titleCount, titleGuide, titleLen, titleState(titleLen));
    paint(descCard, descCount, descGuide, descLen, descState(descLen));
    const ready = titleLen || descLen;
    status.textContent = ready
      ? 'Counts updated in this browser. Nothing was sent to a server.'
      : '';
    cta.hidden = !ready;
  }

  titleEl.addEventListener('input', update);
  descEl.addEventListener('input', update);
  update();
})();
