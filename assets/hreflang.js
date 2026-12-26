/* hreflang planner. Writes alternate link tags from market rows. */
(function () {
  const form = document.getElementById('href-form');
  if (!form) return;

  const rowsWrap = document.getElementById('href-rows');
  const status = document.getElementById('href-status');
  const results = document.getElementById('href-results');
  const output = document.getElementById('href-output');
  const cta = document.getElementById('tool-cta');
  let rowCount = 0;

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Each market needs a URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Invalid URL: ' + raw); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be used.');
    if (!url.hostname) throw new Error('Invalid URL: ' + raw);
    return url.href;
  }

  function validLang(code) {
    return /^(?:[a-z]{2,3})(?:-[A-Za-z0-9]{2,8})*$/.test(code);
  }

  function addRow(url, lang) {
    rowCount += 1;
    const row = document.createElement('div');
    row.className = 'hreflangrow';
    row.innerHTML = '<div><label>Market URL</label><input type="url" inputmode="url" placeholder="https://example.com/uk/"></div><div><label>Language code</label><input type="text" placeholder="en-GB"></div><button class="btn s" type="button">Remove</button>';
    const inputs = row.querySelectorAll('input');
    inputs[0].id = 'href-url-' + rowCount;
    inputs[1].id = 'href-lang-' + rowCount;
    row.querySelector('label').setAttribute('for', inputs[0].id);
    row.querySelectorAll('label')[1].setAttribute('for', inputs[1].id);
    if (url) inputs[0].value = url;
    if (lang) inputs[1].value = lang;
    row.querySelector('button').addEventListener('click', function () {
      if (rowsWrap.children.length <= 2) {
        setStatus('Keep at least two market rows.', true);
        return;
      }
      row.remove();
    });
    rowsWrap.appendChild(row);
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

  addRow('https://example.com/uk/', 'en-GB');
  addRow('https://example.com/us/', 'en-US');

  document.getElementById('href-add').addEventListener('click', function () { addRow('', ''); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      const markets = [];
      const codes = {};
      const urls = {};
      Array.prototype.forEach.call(rowsWrap.querySelectorAll('.hreflangrow'), function (row) {
        const inputs = row.querySelectorAll('input');
        const href = parseHttpUrl(inputs[0].value);
        const lang = inputs[1].value.trim();
        if (!lang) throw new Error('Each market needs a language code.');
        if (!validLang(lang)) throw new Error('Use a language code such as en, en-GB or zh-Hans. Invalid: ' + lang);
        const key = lang.toLowerCase();
        if (codes[key]) throw new Error('Language code ' + lang + ' is used more than once.');
        if (urls[href]) throw new Error('The same URL is used for more than one market: ' + href);
        codes[key] = true;
        urls[href] = true;
        markets.push({ href: href, lang: lang });
      });
      const fallback = document.getElementById('href-default').value.trim();
      const lines = markets.map(function (market) {
        return '<link rel="alternate" hreflang="' + market.lang + '" href="' + market.href + '">';
      });
      if (fallback) {
        const defaultUrl = parseHttpUrl(fallback);
        lines.push('<link rel="alternate" hreflang="x-default" href="' + defaultUrl + '">');
      }
      output.value = lines.join('\n');
      results.hidden = false;
      cta.hidden = false;
      setStatus(markets.length + ' market tag' + (markets.length === 1 ? '' : 's') + ' built in this browser. Copy the same set onto each matching page.', false);
    } catch (err) {
      setStatus(err.message || 'The hreflang tags could not be built.', true);
    }
  });

  document.getElementById('href-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Build the tags first.', true); return; }
    copyText(output.value).then(function () { setStatus('hreflang tags copied.', false); }).catch(function () { setStatus('Could not copy the tags.', true); });
  });
})();
