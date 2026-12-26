/* On-page snapshot. Fetches one page of HTML; never invents tags. */
(function () {
  const form = document.getElementById('snap-form');
  if (!form) return;

  const input = document.getElementById('snap-url');
  const status = document.getElementById('snap-status');
  const results = document.getElementById('snap-results');
  const list = document.getElementById('snap-list');
  const cta = document.getElementById('tool-cta');

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Enter a landing-page URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid http or https URL.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be read.');
    if (!url.hostname) throw new Error('Enter a valid http or https URL.');
    return url;
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function looksLikeHtml(text) {
    return /<(?:!doctype\s+html|html|head|body|a\s|title)/i.test(text);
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

  function textOf(el) {
    return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  }

  function metaContent(doc, selector) {
    const el = doc.querySelector(selector);
    return el ? String(el.getAttribute('content') || '').trim() : '';
  }

  function jsonLdTypes(doc) {
    const types = [];
    doc.querySelectorAll('script[type="application/ld+json"]').forEach(function (script) {
      const raw = script.textContent || '';
      try {
        const data = JSON.parse(raw);
        collectTypes(data, types);
      } catch (e) {
        types.push('Invalid JSON-LD block');
      }
    });
    return types;
  }

  function collectTypes(node, types) {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(function (item) { collectTypes(item, types); });
      return;
    }
    if (typeof node !== 'object') return;
    const type = node['@type'];
    if (Array.isArray(type)) type.forEach(function (item) { if (item) types.push(String(item)); });
    else if (type) types.push(String(type));
    if (node['@graph']) collectTypes(node['@graph'], types);
  }

  function unique(items) {
    const seen = {};
    return items.filter(function (item) {
      if (seen[item]) return false;
      seen[item] = true;
      return true;
    });
  }

  function addRow(label, value) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value || 'Not published on this page.';
    if (!value) dd.classList.add('missing');
    list.appendChild(dt);
    list.appendChild(dd);
  }

  function snapshot(html, pageUrl) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const h1s = Array.prototype.map.call(doc.querySelectorAll('h1'), textOf).filter(Boolean);
    const types = unique(jsonLdTypes(doc));
    list.replaceChildren();
    addRow('Final URL used', pageUrl);
    addRow('html lang', (doc.documentElement && doc.documentElement.getAttribute('lang')) || '');
    addRow('Title', textOf(doc.querySelector('title')));
    addRow('Meta description', metaContent(doc, 'meta[name="description"]'));
    addRow('Robots', metaContent(doc, 'meta[name="robots"]'));
    const canonical = doc.querySelector('link[rel="canonical"]');
    addRow('Canonical', canonical ? String(canonical.getAttribute('href') || '').trim() : '');
    addRow('H1' + (h1s.length === 1 ? '' : 's') + (h1s.length ? ' (' + h1s.length + ')' : ''), h1s.join(' | '));
    addRow('Open Graph title', metaContent(doc, 'meta[property="og:title"]'));
    addRow('Open Graph description', metaContent(doc, 'meta[property="og:description"]'));
    addRow('Open Graph URL', metaContent(doc, 'meta[property="og:url"]'));
    addRow('Open Graph image', metaContent(doc, 'meta[property="og:image"]'));
    addRow('Twitter card', metaContent(doc, 'meta[name="twitter:card"]'));
    addRow('JSON-LD types', types.join(', '));
  }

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
      snapshot(fetched.html, fetched.finalUrl || url.href);
      results.hidden = false;
      cta.hidden = false;
      const via = fetched.via === 'direct'
        ? 'The HTML was read directly from this website.'
        : 'The HTML was retrieved through ' + fetched.via + '.';
      setStatus('Read published tags from ' + (fetched.finalUrl || url.href) + '. ' + via, false);
    } catch (err) {
      list.replaceChildren();
      setStatus(err.message || 'The page HTML could not be retrieved.', true);
      cta.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();
