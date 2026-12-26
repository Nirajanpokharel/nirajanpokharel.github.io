/* Keyword-intent sorter. Transparent rules; labels can be corrected. */
(function () {
  const form = document.getElementById('intent-form');
  if (!form) return;

  const status = document.getElementById('intent-status');
  const results = document.getElementById('intent-results');
  const body = document.getElementById('intent-body');
  const cta = document.getElementById('tool-cta');
  const LABELS = ['informational', 'commercial', 'transactional', 'navigational'];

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
      if (RULES[i].test.test(keyword)) {
        return { intent: RULES[i].intent, rule: RULES[i].name };
      }
    }
    return { intent: 'informational', rule: 'No stronger signal; treated as informational' };
  }

  function linesFor() {
    return Array.prototype.map.call(body.querySelectorAll('tr'), function (row) {
      return row.getAttribute('data-keyword') + '\t' + row.querySelector('select').value;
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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    const keywords = document.getElementById('intent-input').value.split(/\r?\n/).map(function (line) {
      return line.replace(/\s+/g, ' ').trim();
    }).filter(Boolean);
    if (!keywords.length) {
      setStatus('Paste at least one keyword, one per line.', true);
      return;
    }
    body.replaceChildren();
    keywords.forEach(function (keyword) {
      const guess = classify(keyword);
      const row = document.createElement('tr');
      row.setAttribute('data-keyword', keyword);
      const keyCell = document.createElement('td');
      keyCell.textContent = keyword;
      const intentCell = document.createElement('td');
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'Intent for ' + keyword);
      LABELS.forEach(function (label) {
        const option = document.createElement('option');
        option.value = label;
        option.textContent = label;
        if (label === guess.intent) option.selected = true;
        select.appendChild(option);
      });
      const note = document.createElement('small');
      note.textContent = 'Rule: ' + guess.rule;
      intentCell.appendChild(select);
      intentCell.appendChild(note);
      row.appendChild(keyCell);
      row.appendChild(intentCell);
      body.appendChild(row);
    });
    results.hidden = false;
    cta.hidden = false;
    setStatus(keywords.length + ' keyword' + (keywords.length === 1 ? '' : 's') + ' sorted in this browser. You can correct any label.', false);
  });

  document.getElementById('intent-copy').addEventListener('click', function () {
    if (!body.children.length) { setStatus('Sort keywords first.', true); return; }
    copyText(linesFor()).then(function () { setStatus('Keyword labels copied.', false); }).catch(function () { setStatus('Could not copy the labels.', true); });
  });
})();
