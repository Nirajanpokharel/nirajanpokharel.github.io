/* Tracking plan sheet. Builds a copyable event list in the browser. */
(function () {
  const form = document.getElementById('track-form');
  if (!form) return;

  const rowsWrap = document.getElementById('track-rows');
  const status = document.getElementById('track-status');
  const results = document.getElementById('track-results');
  const output = document.getElementById('track-output');
  const cta = document.getElementById('tool-cta');
  let rowCount = 0;

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function addRow(name, eventName, where, note) {
    rowCount += 1;
    const row = document.createElement('div');
    row.className = 'trackrow';
    row.innerHTML = '<div><label>Conversion</label><input type="text" placeholder="Enquiry"></div><div><label>GA4 event</label><input type="text" placeholder="generate_lead"></div><div><label>Where it fires</label><input type="text" placeholder="Thank-you page or form submit"></div><div><label>Note</label><input type="text" placeholder="Count only a real enquiry"></div><button class="btn s" type="button">Remove</button>';
    const inputs = row.querySelectorAll('input');
    const labels = row.querySelectorAll('label');
    inputs.forEach(function (input, index) {
      input.id = 'track-' + rowCount + '-' + index;
      labels[index].setAttribute('for', input.id);
    });
    inputs[0].value = name || '';
    inputs[1].value = eventName || '';
    inputs[2].value = where || '';
    inputs[3].value = note || '';
    row.querySelector('button').addEventListener('click', function () {
      if (rowsWrap.children.length <= 1) {
        setStatus('Keep at least one event.', true);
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

  addRow('Enquiry', 'generate_lead', 'Form submit or WhatsApp click', 'Count only a real enquiry');
  addRow('Demo request', 'generate_lead', 'Demo form', 'Separate from a general contact');
  addRow('Purchase', 'purchase', 'Order confirmation', 'Use the paid order, not a cart view');

  document.getElementById('track-add').addEventListener('click', function () { addRow('', '', '', ''); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    const rows = [];
    Array.prototype.forEach.call(rowsWrap.querySelectorAll('.trackrow'), function (row) {
      const inputs = row.querySelectorAll('input');
      const item = {
        name: inputs[0].value.trim(),
        eventName: inputs[1].value.trim(),
        where: inputs[2].value.trim(),
        note: inputs[3].value.trim()
      };
      if (item.name || item.eventName || item.where || item.note) rows.push(item);
    });
    if (!rows.length) {
      setStatus('Add at least one event.', true);
      return;
    }
    const incomplete = rows.filter(function (row) { return !row.name || !row.eventName || !row.where; });
    if (incomplete.length) {
      setStatus('Each used row needs a conversion name, a GA4 event and where it fires.', true);
      return;
    }
    const lines = ['| Conversion | GA4 event | Where it fires | Note |', '| --- | --- | --- | --- |'];
    rows.forEach(function (row) {
      lines.push('| ' + row.name + ' | ' + row.eventName + ' | ' + row.where + ' | ' + (row.note || '—') + ' |');
    });
    output.value = lines.join('\n');
    results.hidden = false;
    cta.hidden = false;
    setStatus(rows.length + ' event' + (rows.length === 1 ? '' : 's') + ' drafted in this browser. Nothing was sent to Google Analytics.', false);
  });

  document.getElementById('track-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Build the plan first.', true); return; }
    copyText(output.value).then(function () { setStatus('Tracking plan copied.', false); }).catch(function () { setStatus('Could not copy the plan.', true); });
  });
})();
