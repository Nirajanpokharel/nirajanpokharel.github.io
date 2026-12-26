/* FAQPage JSON-LD generator. Runs entirely in the browser. */
(function () {
  const list = document.getElementById('faq-pairs');
  if (!list) return;

  const status = document.getElementById('faq-status');
  const results = document.getElementById('faq-results');
  const output = document.getElementById('faq-output');
  const cta = document.getElementById('tool-cta');
  let pairCount = 0;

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

  function addPair(question, answer) {
    pairCount += 1;
    const wrap = document.createElement('div');
    wrap.className = 'faqpair';
    wrap.innerHTML =
      '<div class="toolrow"><strong>Question ' + pairCount + '</strong>' +
      '<button class="btn s" type="button" data-remove>Remove</button></div>' +
      '<label for="faq-q-' + pairCount + '">Question</label>' +
      '<input id="faq-q-' + pairCount + '" type="text" data-q maxlength="300" placeholder="What does this service include?">' +
      '<label for="faq-a-' + pairCount + '">Answer</label>' +
      '<textarea id="faq-a-' + pairCount + '" data-a maxlength="2000" placeholder="Write the answer a visitor should see on the page."></textarea>';
    wrap.querySelector('[data-q]').value = question || '';
    wrap.querySelector('[data-a]').value = answer || '';
    wrap.querySelector('[data-remove]').addEventListener('click', function () {
      if (list.children.length < 2) {
        setStatus('Keep at least one question.', true);
        return;
      }
      wrap.remove();
    });
    list.appendChild(wrap);
  }

  function collect() {
    const items = [];
    list.querySelectorAll('.faqpair').forEach(function (pair) {
      const q = (pair.querySelector('[data-q]').value || '').trim();
      const a = (pair.querySelector('[data-a]').value || '').trim();
      if (!q && !a) return;
      if (!q || !a) throw new Error('Each used pair needs both a question and an answer.');
      items.push({ q: q, a: a });
    });
    if (!items.length) throw new Error('Add at least one question and answer.');
    return items;
  }

  function buildJson(items) {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map(function (item) {
        return {
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        };
      })
    };
    return '<script type="application/ld+json">\n' + JSON.stringify(data, null, 2) + '\n</script>';
  }

  document.getElementById('faq-add').addEventListener('click', function () { addPair(); });
  document.getElementById('faq-form').addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      output.value = buildJson(collect());
      results.hidden = false;
      cta.hidden = false;
      setStatus('FAQPage JSON-LD built in this browser. Paste it only if the same questions appear on the page.', false);
    } catch (err) {
      setStatus(err.message || 'The schema could not be built.', true);
    }
  });
  document.getElementById('faq-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Generate the JSON-LD first.', true); return; }
    copyText(output.value).then(function () { setStatus('JSON-LD copied.', false); }).catch(function () { setStatus('Could not copy the JSON-LD.', true); });
  });

  addPair();
  addPair();
})();
