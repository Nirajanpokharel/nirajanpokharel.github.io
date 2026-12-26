/* Single-page link extractor. Fetches HTML in the browser; never invents links. */
(function () {
  const form = document.getElementById('extract-form');
  if (!form) return;

  const input = document.getElementById('extract-url');
  const status = document.getElementById('extract-status');
  const results = document.getElementById('extract-results');
  const cta = document.getElementById('tool-cta');
  let lastExport = { internal: [], external: [], page: '' };

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Enter a landing-page URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid http or https URL.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be extracted.');
    if (!url.hostname) throw new Error('Enter a valid http or https URL.');
    return url;
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function looksLikeHtml(text) {
    return /<(?:!doctype\s+html|html|head|body|a\s)/i.test(text);
  }

  async function readText(res) {
    const text = await res.text();
    if (!res.ok) {
      const snippet = text.replace(/\s+/g, ' ').trim().slice(0, 180);
      throw new Error('HTTP ' + res.status + (snippet ? ': ' + snippet : ''));
    }
    return text;
  }

  async function fetchDirect(url) {
    const res = await fetch(url.href, { credentials: 'omit', redirect: 'follow' });
    const html = await readText(res);
    if (!looksLikeHtml(html)) throw new Error('The response was not HTML.');
    return { html: html, finalUrl: res.url || url.href, via: 'direct' };
  }

  async function fetchCorsDev(url) {
    const res = await fetch('https://proxy.cors.dev/' + url.href, { credentials: 'omit' });
    const err = res.headers.get('X-Cors-Error');
    const html = await readText(res);
    if (err) throw new Error('cors.dev error: ' + err);
    if (!looksLikeHtml(html)) throw new Error('cors.dev did not return HTML.');
    return { html: html, finalUrl: url.href, via: 'cors.dev' };
  }

  async function fetchCorsfix(url) {
    const res = await fetch('https://proxy.corsfix.com/?' + url.href, { credentials: 'omit' });
    const html = await readText(res);
    if (!looksLikeHtml(html)) throw new Error('Corsfix did not return HTML.');
    return { html: html, finalUrl: url.href, via: 'Corsfix' };
  }

  async function fetchAllOrigins(url) {
    const res = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(url.href), { credentials: 'omit' });
    const html = await readText(res);
    if (!looksLikeHtml(html)) throw new Error('AllOrigins did not return HTML.');
    return { html: html, finalUrl: url.href, via: 'AllOrigins' };
  }

  async function retrieveHtml(url) {
    const errors = [];
    const sameOrigin = url.origin === location.origin;
    const attempts = sameOrigin
      ? [fetchDirect, fetchCorsDev, fetchCorsfix, fetchAllOrigins]
      : [fetchCorsDev, fetchCorsfix, fetchAllOrigins];
    for (let i = 0; i < attempts.length; i++) {
      try {
        return await attempts[i](url);
      } catch (e) {
        errors.push((e && e.message) ? e.message : String(e));
      }
    }
    throw new Error('The page HTML could not be retrieved. ' + errors.join(' | '));
  }

  function extractLinks(html, pageUrl) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const baseEl = doc.querySelector('base[href]');
    let base = pageUrl.href;
    if (baseEl) {
      try { base = new URL(baseEl.getAttribute('href'), pageUrl.href).href; } catch (e) { /* keep page URL */ }
    }
    const host = pageUrl.hostname.toLowerCase();
    const internal = [];
    const external = [];
    const seen = { internal: {}, external: {} };
    doc.querySelectorAll('a[href]').forEach(function (a) {
      const raw = (a.getAttribute('href') || '').trim();
      if (!raw || raw.charAt(0) === '#' || /^(javascript|mailto|tel|data):/i.test(raw)) return;
      let resolved;
      try { resolved = new URL(raw, base); } catch (e) { return; }
      if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return;
      const item = {
        href: resolved.href,
        text: (a.textContent || '').replace(/\s+/g, ' ').trim()
      };
      const bucket = resolved.hostname.toLowerCase() === host ? 'internal' : 'external';
      if (seen[bucket][item.href]) {
        if (!seen[bucket][item.href].text && item.text) seen[bucket][item.href].text = item.text;
        return;
      }
      seen[bucket][item.href] = item;
      (bucket === 'internal' ? internal : external).push(item);
    });
    return { internal: internal, external: external };
  }

  function fillList(list, items) {
    list.replaceChildren();
    if (!items.length) {
      const li = document.createElement('li');
      li.textContent = 'None found on this page.';
      list.appendChild(li);
      return;
    }
    items.forEach(function (item) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
      a.textContent = item.href;
      li.appendChild(a);
      const small = document.createElement('small');
      small.textContent = item.text ? 'Anchor text: ' + item.text : 'No anchor text';
      li.appendChild(small);
      list.appendChild(li);
    });
  }

  function linesFor(items) {
    return items.map(function (item) {
      return item.href + (item.text ? '\t' + item.text : '');
    }).join('\n');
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

  function downloadCsv() {
    const rows = [['type', 'href', 'anchor_text']];
    lastExport.internal.forEach(function (item) { rows.push(['internal', item.href, item.text]); });
    lastExport.external.forEach(function (item) { rows.push(['external', item.href, item.text]); });
    const csv = rows.map(function (row) {
      return row.map(function (cell) {
        const value = String(cell || '');
        return /[",\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
      }).join(',');
    }).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'extracted-links.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  document.getElementById('copy-internal').addEventListener('click', function () {
    copyText(linesFor(lastExport.internal)).then(function () { setStatus('Internal links copied.', false); }).catch(function () { setStatus('Could not copy the internal links.', true); });
  });
  document.getElementById('copy-external').addEventListener('click', function () {
    copyText(linesFor(lastExport.external)).then(function () { setStatus('External links copied.', false); }).catch(function () { setStatus('Could not copy the external links.', true); });
  });
  document.getElementById('download-links').addEventListener('click', downloadCsv);

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    let url;
    try { url = parseHttpUrl(input.value); }
    catch (err) { setStatus(err.message, true); return; }

    const button = form.querySelector('button');
    button.disabled = true;
    setStatus('Retrieving HTML for ' + url.href + '. Only this one page is read.', false);

    try {
      const fetched = await retrieveHtml(url);
      const pageUrl = new URL(fetched.finalUrl);
      const links = extractLinks(fetched.html, pageUrl);
      lastExport = { internal: links.internal, external: links.external, page: pageUrl.href };
      document.getElementById('internal-count').textContent = links.internal.length + ' internal link' + (links.internal.length === 1 ? '' : 's');
      document.getElementById('external-count').textContent = links.external.length + ' external link' + (links.external.length === 1 ? '' : 's');
      fillList(document.getElementById('internal-list'), links.internal);
      fillList(document.getElementById('external-list'), links.external);
      results.hidden = false;
      cta.hidden = false;
      const via = fetched.via === 'direct'
        ? 'The HTML was read directly from this website.'
        : 'The HTML was retrieved through ' + fetched.via + '.';
      setStatus('Extracted links from ' + pageUrl.href + '. ' + via, false);
    } catch (err) {
      lastExport = { internal: [], external: [], page: '' };
      setStatus(err.message || 'The page HTML could not be retrieved.', true);
      cta.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();
