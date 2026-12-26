/* PageSpeed Insights check. Calls Google's public API from the browser with no API key. */
(function () {
  const form = document.getElementById('audit-form');
  if (!form) return;

  const input = document.getElementById('audit-url');
  const status = document.getElementById('audit-status');
  const results = document.getElementById('audit-results');
  const cta = document.getElementById('tool-cta');
  const PSI = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
  const CATS = [
    ['performance', 'Performance'],
    ['accessibility', 'Accessibility'],
    ['best-practices', 'Best practices'],
    ['seo', 'SEO']
  ];

  function parseHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) throw new Error('Enter a landing-page URL.');
    const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : 'https://' + raw;
    let url;
    try { url = new URL(withScheme); } catch (e) { throw new Error('Enter a valid http or https URL.'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs can be checked.');
    if (!url.hostname) throw new Error('Enter a valid http or https URL.');
    return url.href;
  }

  function scoreClass(n) {
    if (n >= 90) return 'good';
    if (n >= 50) return 'mid';
    return 'poor';
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function googleError(data, fallback) {
    const err = data && data.error;
    if (!err) return fallback;
    const bits = [err.message || fallback];
    if (err.status) bits.push('Status: ' + err.status + '.');
    if (err.code) bits.push('Code: ' + err.code + '.');
    return bits.join(' ');
  }

  async function runPsi(url, strategy) {
    const params = new URLSearchParams();
    params.set('url', url);
    params.set('strategy', strategy);
    CATS.forEach(function (pair) { params.append('category', pair[0]); });
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 90000);
    try {
      const res = await fetch(PSI + '?' + params.toString(), { signal: controller.signal });
      let data = null;
      try { data = await res.json(); } catch (e) { data = null; }
      if (!res.ok) {
        throw new Error(googleError(data, 'PageSpeed Insights returned HTTP ' + res.status + '.'));
      }
      if (!data || !data.lighthouseResult) {
        throw new Error(googleError(data, 'PageSpeed Insights did not return Lighthouse results.'));
      }
      return data;
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('PageSpeed Insights took too long to respond. Try again.');
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  function renderScores(target, data, label) {
    const cats = (data.lighthouseResult && data.lighthouseResult.categories) || {};
    const wrap = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = label;
    wrap.appendChild(heading);
    const grid = document.createElement('div');
    grid.className = 'scores';
    CATS.forEach(function (pair) {
      const cat = cats[pair[0]] || {};
      const raw = typeof cat.score === 'number' ? Math.round(cat.score * 100) : null;
      const card = document.createElement('div');
      card.className = 'score' + (raw === null ? '' : ' ' + scoreClass(raw));
      const name = document.createElement('span');
      name.textContent = pair[1];
      const value = document.createElement('strong');
      value.textContent = raw === null ? '—' : String(raw);
      card.appendChild(name);
      card.appendChild(value);
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    target.appendChild(wrap);
  }

  function failingAudits(data) {
    const audits = (data.lighthouseResult && data.lighthouseResult.audits) || {};
    const refs = [];
    const cats = (data.lighthouseResult && data.lighthouseResult.categories) || {};
    CATS.forEach(function (pair) {
      ((cats[pair[0]] && cats[pair[0]].auditRefs) || []).forEach(function (ref) {
        refs.push({ id: ref.id, weight: ref.weight || 0, category: pair[1] });
      });
    });
    const seen = {};
    const items = [];
    refs.forEach(function (ref) {
      if (seen[ref.id]) return;
      seen[ref.id] = true;
      const audit = audits[ref.id];
      if (!audit) return;
      const mode = audit.scoreDisplayMode;
      if (mode === 'informative' || mode === 'notApplicable' || mode === 'manual' || mode === 'error') return;
      if (typeof audit.score !== 'number' || audit.score >= 1) return;
      items.push({
        title: audit.title || ref.id,
        score: audit.score,
        weight: ref.weight,
        category: ref.category,
        display: audit.displayValue || ''
      });
    });
    items.sort(function (a, b) {
      if (a.score !== b.score) return a.score - b.score;
      return b.weight - a.weight;
    });
    return items.slice(0, 10);
  }

  function renderAudits(target, data) {
    const items = failingAudits(data);
    const heading = document.createElement('h3');
    heading.textContent = 'Main failing or warning audits';
    target.appendChild(heading);
    if (!items.length) {
      const p = document.createElement('p');
      p.className = 'note';
      p.textContent = 'No failing or warning audits were returned for this run.';
      target.appendChild(p);
      return;
    }
    const list = document.createElement('ul');
    list.className = 'auditlist';
    items.forEach(function (item) {
      const li = document.createElement('li');
      const title = document.createElement('b');
      title.textContent = item.title;
      const meta = document.createElement('small');
      const pct = Math.round(item.score * 100);
      meta.textContent = item.category + ' · score ' + pct + (item.display ? ' · ' + item.display : '');
      li.appendChild(title);
      li.appendChild(meta);
      list.appendChild(li);
    });
    target.appendChild(list);
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    results.hidden = true;
    results.replaceChildren();
    cta.hidden = true;
    let url;
    try { url = parseHttpUrl(input.value); }
    catch (err) { setStatus(err.message, true); return; }

    const button = form.querySelector('button');
    button.disabled = true;
    setStatus('Checking ' + url + ' with Google PageSpeed Insights. This can take up to a minute.', false);

    try {
      const mobile = await runPsi(url, 'mobile');
      renderScores(results, mobile, 'Mobile scores');
      renderAudits(results, mobile);
      setStatus('Mobile results for ' + url + '. Fetching desktop scores.', false);
      try {
        const desktop = await runPsi(url, 'desktop');
        renderScores(results, desktop, 'Desktop scores');
        setStatus('PageSpeed Insights results for ' + url + '.', false);
      } catch (deskErr) {
        const note = document.createElement('p');
        note.className = 'note';
        note.textContent = 'Desktop scores could not be loaded. ' + deskErr.message;
        results.appendChild(note);
        setStatus('Mobile results for ' + url + '. Desktop check failed.', false);
      }
      const limit = document.createElement('p');
      limit.className = 'note';
      limit.textContent = 'This is a PageSpeed and on-page check from Google Lighthouse. It is not a full rankings, content, or backlink review.';
      results.appendChild(limit);
      results.hidden = false;
      cta.hidden = false;
    } catch (err) {
      setStatus(err.message || 'The PageSpeed check failed.', true);
      cta.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();
