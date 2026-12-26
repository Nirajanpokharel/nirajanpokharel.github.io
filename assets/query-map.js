/* Search Console query mapper. Parses pasted or uploaded rows in the browser. */
(function () {
  const form = document.getElementById('query-form');
  if (!form) return;

  const status = document.getElementById('query-status');
  const results = document.getElementById('query-results');
  const overlapBody = document.querySelector('#query-overlap tbody');
  const pagesWrap = document.getElementById('query-pages');
  const cta = document.getElementById('tool-cta');
  const fileInput = document.getElementById('query-file');
  let overlapText = '';

  const RULES = [
    { intent: 'navigational', name: 'login or account wording', test: /\b(log[\s-]?in|sign[\s-]?in|signin|login|account|dashboard|portal)\b/i },
    { intent: 'navigational', name: 'official site or homepage wording', test: /\b(official(\s+site)?|home\s?page|website)\b/i },
    { intent: 'navigational', name: 'domain-style keyword', test: /\b[a-z0-9-]+\.(com|co\.uk|org|net|io|np)\b/i },
    { intent: 'transactional', name: 'buy, order or checkout wording', test: /\b(buy|purchase|order|checkout|add to cart|for sale)\b/i },
    { intent: 'transactional', name: 'price, deal or coupon wording', test: /\b(price|pricing|cheap|discount|coupon|deal|deals|cost)\b/i },
    { intent: 'transactional', name: 'demo, trial or signup wording', test: /\b(free trial|sign[\s-]?up|signup|subscribe|book|hire|quote|demo|download)\b/i },
    { intent: 'transactional', name: 'near me wording', test: /\bnear me\b/i },
    { intent: 'commercial', name: 'best, top or review wording', test: /\b(best|top|review|reviews|rating|ratings|recommended)\b/i },
    { intent: 'commercial', name: 'compare or alternative wording', test: /\b(vs|versus|compare|comparison|alternative|alternatives)\b/i },
    { intent: 'informational', name: 'question or guide wording', test: /\b(what|how|why|when|who|where|guide|tutorial|examples?|definition|meaning|ideas?|tips?)\b/i }
  ];

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function classify(keyword) {
    for (let i = 0; i < RULES.length; i++) {
      if (RULES[i].test.test(keyword)) return { intent: RULES[i].intent, rule: RULES[i].name };
    }
    return { intent: 'informational', rule: 'No stronger signal; treated as informational' };
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let quoted = false;
    const src = String(text || '').replace(/^\uFEFF/, '');
    for (let i = 0; i < src.length; i++) {
      const ch = src.charAt(i);
      if (quoted) {
        if (ch === '"') {
          if (src.charAt(i + 1) === '"') { cell += '"'; i++; }
          else quoted = false;
        } else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',' || ch === '\t') { row.push(cell.trim()); cell = ''; }
      else if (ch === '\n') { row.push(cell.trim()); rows.push(row); row = []; cell = ''; }
      else if (ch !== '\r') cell += ch;
    }
    if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
    return rows.filter(function (item) { return item.some(Boolean); });
  }

  function headerIndex(headers, names) {
    for (let i = 0; i < headers.length; i++) {
      const value = headers[i].toLowerCase().replace(/[_-]+/g, ' ').trim();
      if (names.indexOf(value) !== -1) return i;
    }
    return -1;
  }

  function looksLikeHeader(row) {
    const joined = row.join(' ').toLowerCase();
    return /query|page|url|clicks|impressions|position/.test(joined);
  }

  function parseRows(text) {
    const table = parseCsv(text);
    if (!table.length) throw new Error('Paste at least one query and page row.');
    let start = 0;
    let queryIdx = 0;
    let pageIdx = 1;
    let clicksIdx = -1;
    let impressionsIdx = -1;
    let positionIdx = -1;
    if (looksLikeHeader(table[0])) {
      start = 1;
      queryIdx = headerIndex(table[0], ['query', 'queries', 'top queries', 'keyword']);
      pageIdx = headerIndex(table[0], ['page', 'pages', 'top pages', 'landing page', 'url']);
      clicksIdx = headerIndex(table[0], ['clicks']);
      impressionsIdx = headerIndex(table[0], ['impressions']);
      positionIdx = headerIndex(table[0], ['position', 'avg position', 'average position']);
      if (queryIdx < 0) throw new Error('The header needs a Query column.');
    }
    const rows = [];
    for (let i = start; i < table.length; i++) {
      const query = (table[i][queryIdx] || '').replace(/\s+/g, ' ').trim();
      const page = pageIdx >= 0 ? (table[i][pageIdx] || '').trim() : '';
      if (!query) continue;
      rows.push({
        query: query,
        page: page,
        clicks: clicksIdx >= 0 ? table[i][clicksIdx] : '',
        impressions: impressionsIdx >= 0 ? table[i][impressionsIdx] : '',
        position: positionIdx >= 0 ? table[i][positionIdx] : ''
      });
    }
    if (!rows.length) throw new Error('No query rows were found.');
    return rows;
  }

  function mapRows(rows) {
    const byQuery = {};
    const byPage = {};
    rows.forEach(function (row) {
      const qKey = row.query.toLowerCase();
      if (!byQuery[qKey]) byQuery[qKey] = { query: row.query, pages: {} };
      if (row.page) byQuery[qKey].pages[row.page] = true;
      const pageKey = row.page || 'No page column';
      if (!byPage[pageKey]) byPage[pageKey] = [];
      byPage[pageKey].push(row);
    });
    return { byQuery: byQuery, byPage: byPage };
  }

  function fillOverlap(byQuery) {
    overlapBody.replaceChildren();
    const lines = [];
    Object.keys(byQuery).sort().forEach(function (key) {
      const item = byQuery[key];
      const pages = Object.keys(item.pages);
      if (pages.length < 2) return;
      const row = document.createElement('tr');
      const q = document.createElement('td');
      q.textContent = item.query;
      const p = document.createElement('td');
      p.textContent = pages.join(' | ');
      row.appendChild(q);
      row.appendChild(p);
      overlapBody.appendChild(row);
      lines.push(item.query + '\t' + pages.join(' | '));
    });
    if (!overlapBody.children.length) {
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 2;
      cell.textContent = 'No query in this list lands on more than one page.';
      row.appendChild(cell);
      overlapBody.appendChild(row);
    }
    overlapText = lines.join('\n');
  }

  function fillPages(byPage) {
    pagesWrap.replaceChildren();
    Object.keys(byPage).sort().forEach(function (page) {
      const block = document.createElement('div');
      block.className = 'querypage';
      const heading = document.createElement('h3');
      heading.textContent = page;
      block.appendChild(heading);
      const wrap = document.createElement('div');
      wrap.className = 'intentwrap';
      const table = document.createElement('table');
      table.className = 'intenttable';
      table.innerHTML = '<thead><tr><th>Query</th><th>Likely intent</th><th>Clicks</th><th>Impressions</th><th>Position</th></tr></thead>';
      const body = document.createElement('tbody');
      byPage[page].forEach(function (row) {
        const guess = classify(row.query);
        const tr = document.createElement('tr');
        [row.query, guess.intent, row.clicks || '—', row.impressions || '—', row.position || '—'].forEach(function (value, index) {
          const td = document.createElement('td');
          td.textContent = value;
          if (index === 1) {
            const small = document.createElement('small');
            small.textContent = 'Rule: ' + guess.rule;
            td.appendChild(small);
          }
          tr.appendChild(td);
        });
        body.appendChild(tr);
      });
      table.appendChild(body);
      wrap.appendChild(table);
      block.appendChild(wrap);
      pagesWrap.appendChild(block);
    });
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

  fileInput.addEventListener('change', function () {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      document.getElementById('query-input').value = String(reader.result || '');
      setStatus('Loaded ' + file.name + ' in this browser. Map the queries when you are ready.', false);
    };
    reader.onerror = function () { setStatus('The file could not be read in this browser.', true); };
    reader.readAsText(file);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      const rows = parseRows(document.getElementById('query-input').value);
      const mapped = mapRows(rows);
      fillOverlap(mapped.byQuery);
      fillPages(mapped.byPage);
      results.hidden = false;
      cta.hidden = false;
      const overlapCount = overlapText ? overlapText.split('\n').length : 0;
      setStatus(rows.length + ' row' + (rows.length === 1 ? '' : 's') + ' mapped in this browser. ' + overlapCount + ' quer' + (overlapCount === 1 ? 'y lands' : 'ies land') + ' on more than one page.', false);
    } catch (err) {
      setStatus(err.message || 'The queries could not be mapped.', true);
    }
  });

  document.getElementById('query-copy').addEventListener('click', function () {
    if (!overlapText) { setStatus('There is no overlap list to copy.', true); return; }
    copyText(overlapText).then(function () { setStatus('Overlap list copied.', false); }).catch(function () { setStatus('Could not copy the overlap list.', true); });
  });
})();
