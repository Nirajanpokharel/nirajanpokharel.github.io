/* Redirect map builder. Pairs old and new URLs in the browser. */
(function () {
  const form = document.getElementById('redir-form');
  if (!form) return;

  const status = document.getElementById('redir-status');
  const results = document.getElementById('redir-results');
  const body = document.getElementById('redir-body');
  const output = document.getElementById('redir-output');
  const cta = document.getElementById('tool-cta');
  let lastCsv = '';

  function parseHttpUrl(value, label) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Each ' + label + ' line needs a URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Invalid ' + label + ' URL: ' + raw); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be mapped.');
    if (!url.hostname) throw new Error('Invalid ' + label + ' URL: ' + raw);
    return url.href;
  }

  function lines(value) {
    return String(value || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function csvCell(value) {
    const text = String(value || '');
    return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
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
      const oldUrls = lines(document.getElementById('redir-old').value);
      const newUrls = lines(document.getElementById('redir-new').value);
      if (!oldUrls.length || !newUrls.length) throw new Error('Paste at least one old URL and one new URL.');
      if (oldUrls.length !== newUrls.length) {
        throw new Error('The lists must have the same number of URLs. Old list: ' + oldUrls.length + '. New list: ' + newUrls.length + '.');
      }
      body.replaceChildren();
      const mapLines = [];
      const csvRows = [['old_url', 'new_url', 'status']];
      let sameCount = 0;
      oldUrls.forEach(function (oldRaw, index) {
        const oldUrl = parseHttpUrl(oldRaw, 'old');
        const newUrl = parseHttpUrl(newUrls[index], 'new');
        const same = oldUrl === newUrl;
        if (same) sameCount++;
        const statusText = same ? 'Same URL' : 'Ready to map';
        const row = document.createElement('tr');
        [oldUrl, newUrl, statusText].forEach(function (value) {
          const td = document.createElement('td');
          td.textContent = value;
          row.appendChild(td);
        });
        body.appendChild(row);
        mapLines.push(oldUrl + ' -> ' + newUrl);
        csvRows.push([oldUrl, newUrl, statusText]);
      });
      output.value = mapLines.join('\n');
      lastCsv = csvRows.map(function (row) { return row.map(csvCell).join(','); }).join('\n');
      results.hidden = false;
      cta.hidden = false;
      setStatus(oldUrls.length + ' redirect' + (oldUrls.length === 1 ? '' : 's') + ' mapped in this browser.' + (sameCount ? ' ' + sameCount + ' pair' + (sameCount === 1 ? '' : 's') + ' use the same URL on both sides.' : ''), false);
    } catch (err) {
      setStatus(err.message || 'The redirect map could not be built.', true);
    }
  });

  document.getElementById('redir-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Build a map first.', true); return; }
    copyText(output.value).then(function () { setStatus('Redirect map copied.', false); }).catch(function () { setStatus('Could not copy the map.', true); });
  });

  document.getElementById('redir-download').addEventListener('click', function () {
    if (!lastCsv) { setStatus('Build a map first.', true); return; }
    const blob = new Blob([lastCsv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'redirect-map.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
})();
