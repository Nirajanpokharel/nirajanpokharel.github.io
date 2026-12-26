/* Open Graph preview. Draws a share card from typed fields. */
(function () {
  const form = document.getElementById('og-form');
  if (!form) return;

  const status = document.getElementById('og-status');
  const results = document.getElementById('og-results');
  const image = document.getElementById('og-preview-image');
  const host = document.getElementById('og-preview-host');
  const title = document.getElementById('og-preview-title');
  const desc = document.getElementById('og-preview-desc');
  const cta = document.getElementById('tool-cta');

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function parseHttpUrl(value, label) {
    const raw = String(value || '').trim();
    if (!raw) return null;
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid ' + label + '.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('The ' + label + ' must be http or https.');
    if (!url.hostname) throw new Error('Enter a valid ' + label + '.');
    return url;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      const titleText = document.getElementById('og-title').value.trim();
      const descText = document.getElementById('og-desc').value.trim();
      const pageUrl = parseHttpUrl(document.getElementById('og-url').value, 'page URL');
      const imageUrl = parseHttpUrl(document.getElementById('og-image').value, 'image URL');
      if (!titleText) throw new Error('Enter a title for the share card.');
      title.textContent = titleText;
      desc.textContent = descText || 'No description entered.';
      host.textContent = pageUrl ? pageUrl.hostname.replace(/^www\./, '') : 'example.com';
      if (imageUrl) {
        image.hidden = false;
        image.alt = titleText;
        image.src = imageUrl.href;
      } else {
        image.hidden = true;
        image.removeAttribute('src');
        image.alt = '';
      }
      results.hidden = false;
      cta.hidden = false;
      const notes = [];
      if (titleText.length > 70) notes.push('The title is longer than about 70 characters and may be clipped.');
      if (descText.length > 200) notes.push('The description is longer than about 200 characters and may be clipped.');
      if (imageUrl) notes.push('The browser requested the image URL you entered.');
      setStatus('Share card updated in this browser.' + (notes.length ? ' ' + notes.join(' ') : ''), false);
    } catch (err) {
      setStatus(err.message || 'The preview could not be updated.', true);
    }
  });

  image.addEventListener('error', function () {
    if (!image.getAttribute('src')) return;
    setStatus('The share card is shown, but the image URL could not be loaded.', true);
  });
})();
