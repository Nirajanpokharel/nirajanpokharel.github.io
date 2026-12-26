/* robots.txt helper. Writes a draft in the browser and warns on a site-wide disallow. */
(function () {
  const form = document.getElementById('robots-form');
  if (!form) return;

  const status = document.getElementById('robots-status');
  const results = document.getElementById('robots-results');
  const output = document.getElementById('robots-output');
  const cta = document.getElementById('tool-cta');

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid sitemap URL.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('The sitemap URL must be http or https.');
    if (!url.hostname) throw new Error('Enter a valid sitemap URL.');
    return url.href;
  }

  function normalisePath(value) {
    let path = String(value || '').trim();
    if (!path) return '';
    path = path.replace(/^Disallow:\s*/i, '');
    if (path.charAt(0) !== '/') path = '/' + path;
    return path;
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
      const mode = document.getElementById('robots-mode').value;
      const sitemap = parseHttpUrl(document.getElementById('robots-sitemap').value);
      const paths = document.getElementById('robots-paths').value.split(/\r?\n/).map(normalisePath).filter(Boolean);
      if (mode === 'custom' && !paths.length) throw new Error('Add at least one path to disallow, or choose Allow all crawlers.');
      const lines = ['User-agent: *', 'Allow: /'];
      const usedPaths = mode === 'custom' ? paths : [];
      let siteWide = false;
      usedPaths.forEach(function (path) {
        lines.push('Disallow: ' + path);
        if (path === '/') siteWide = true;
      });
      if (sitemap) lines.push('Sitemap: ' + sitemap);
      output.value = lines.join('\n') + '\n';
      results.hidden = false;
      cta.hidden = false;
      if (siteWide) setStatus('Draft built, but Disallow: / would block the whole site.', true);
      else setStatus('robots.txt draft built in this browser. It is not published for you.', false);
    } catch (err) {
      setStatus(err.message || 'The robots.txt draft could not be built.', true);
    }
  });

  document.getElementById('robots-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Build a draft first.', true); return; }
    copyText(output.value).then(function () { setStatus('robots.txt draft copied.', false); }).catch(function () { setStatus('Could not copy the draft.', true); });
  });

  document.getElementById('robots-download').addEventListener('click', function () {
    if (!output.value) { setStatus('Build a draft first.', true); return; }
    const blob = new Blob([output.value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'robots.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  });
})();
