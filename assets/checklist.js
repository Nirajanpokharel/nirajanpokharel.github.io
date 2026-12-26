/* Shared resource checklists. Progress stays in this browser. */
(function () {
  const root = document.querySelector('[data-checklist]');
  if (!root) return;

  const KEY = root.getAttribute('data-checklist');
  const status = document.getElementById('check-status');
  const countEl = document.getElementById('check-count');
  const cta = document.getElementById('tool-cta');
  const boxes = Array.prototype.slice.call(root.querySelectorAll('input[type=checkbox]'));

  function readState() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function writeState(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function refresh() {
    const done = boxes.filter(function (box) { return box.checked; }).length;
    if (countEl) countEl.textContent = done + ' of ' + boxes.length + ' checks ticked';
    if (cta) cta.hidden = done === 0;
    if (status) {
      status.textContent = done
        ? 'Progress is stored only in this browser.'
        : 'Tick a check to save progress in this browser.';
    }
  }

  const saved = readState();
  boxes.forEach(function (box) {
    box.checked = !!saved[box.id];
    box.addEventListener('change', function () {
      const state = readState();
      if (box.checked) state[box.id] = true;
      else delete state[box.id];
      writeState(state);
      refresh();
    });
  });

  const reset = document.getElementById('check-reset');
  if (reset) {
    reset.addEventListener('click', function () {
      boxes.forEach(function (box) { box.checked = false; });
      localStorage.removeItem(KEY);
      refresh();
    });
  }

  refresh();
})();
