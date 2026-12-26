/* UTM campaign URL builder. Runs entirely in the browser. */
(function () {
  const form = document.getElementById('utm-form');
  if (!form) return;

  const status = document.getElementById('utm-status');
  const results = document.getElementById('utm-results');
  const output = document.getElementById('utm-output');
  const cta = document.getElementById('tool-cta');
  const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Enter a base URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid http or https URL.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be tagged.');
    if (!url.hostname) throw new Error('Enter a valid http or https URL.');
    return url;
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      const url = parseHttpUrl(document.getElementById('utm-base').value);
      const source = document.getElementById('utm-source').value.trim();
      const medium = document.getElementById('utm-medium').value.trim();
      const campaign = document.getElementById('utm-campaign').value.trim();
      if (!source || !medium || !campaign) throw new Error('Enter utm_source, utm_medium and utm_campaign.');
      KEYS.forEach(function (key) { url.searchParams.delete(key); });
      url.searchParams.set('utm_source', source);
      url.searchParams.set('utm_medium', medium);
      url.searchParams.set('utm_campaign', campaign);
      const term = document.getElementById('utm-term').value.trim();
      const content = document.getElementById('utm-content').value.trim();
      if (term) url.searchParams.set('utm_term', term);
      if (content) url.searchParams.set('utm_content', content);
      output.value = url.href;
      results.hidden = false;
      cta.hidden = false;
      setStatus('Tagged URL built in this browser. Nothing was sent to a server.', false);
    } catch (err) {
      setStatus(err.message || 'The tagged URL could not be built.', true);
    }
  });

  document.getElementById('utm-copy').addEventListener('click', function () {
    const text = output.value;
    if (!text) { setStatus('Build a tagged URL first.', true); return; }
    copyText(text).then(function () { setStatus('Tagged URL copied.', false); }).catch(function () { setStatus('Could not copy the tagged URL.', true); });
  });
})();
