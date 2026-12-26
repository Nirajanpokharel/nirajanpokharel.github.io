/* SERP snippet preview. Runs entirely in the browser. */
(function () {
  const titleEl = document.getElementById('serp-title');
  if (!titleEl) return;

  const urlEl = document.getElementById('serp-url');
  const descEl = document.getElementById('serp-desc');
  const boxUrl = document.getElementById('serp-preview-url');
  const boxTitle = document.getElementById('serp-preview-title');
  const boxDesc = document.getElementById('serp-preview-desc');
  const titleHint = document.getElementById('serp-title-hint');
  const descHint = document.getElementById('serp-desc-hint');
  const status = document.getElementById('serp-status');
  const cta = document.getElementById('tool-cta');
  const TITLE_LIMIT = 60;
  const DESC_LIMIT = 160;

  function clip(text, limit) {
    const value = String(text || '').trim();
    if (value.length <= limit) return value;
    return value.slice(0, limit - 1).replace(/\s+\S*$/, '') + '…';
  }

  function displayUrl(raw) {
    const value = String(raw || '').trim();
    if (!value) return 'https://example.com/page';
    try {
      const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value) ? value : 'https://' + value;
      const url = new URL(withScheme);
      const path = url.pathname === '/' ? '' : url.pathname.replace(/\/$/, '');
      return url.hostname.replace(/^www\./, '') + path;
    } catch (e) {
      return value;
    }
  }

  function setHint(el, length, limit, label) {
    if (!length) {
      el.textContent = label + ' is empty.';
      el.classList.remove('warn');
      return;
    }
    if (length > limit) {
      el.textContent = label + ' is ' + length + ' characters. Google often truncates around ' + limit + ' characters.';
      el.classList.add('warn');
      return;
    }
    el.textContent = label + ' is ' + length + ' characters. Likely to show in full.';
    el.classList.remove('warn');
  }

  function update() {
    const title = titleEl.value;
    const desc = descEl.value;
    const url = urlEl.value;
    boxUrl.textContent = displayUrl(url);
    boxTitle.textContent = clip(title, TITLE_LIMIT) || 'Page title appears here';
    boxDesc.textContent = clip(desc, DESC_LIMIT) || 'The meta description appears here as a search snippet.';
    setHint(titleHint, title.trim().length, TITLE_LIMIT, 'Title');
    setHint(descHint, desc.trim().length, DESC_LIMIT, 'Description');
    const ready = title.trim() || desc.trim() || url.trim();
    status.textContent = ready
      ? 'Preview updated in this browser. Nothing was sent to a server.'
      : '';
    cta.hidden = !ready;
  }

  [titleEl, urlEl, descEl].forEach(function (el) {
    el.addEventListener('input', update);
  });
  update();
})();
