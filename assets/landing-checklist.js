/* Landing-page conversion checklist. State stays in this browser. */
(function () {
  const root = document.getElementById('landing-checklist');
  if (!root) return;

  const KEY = 'np-landing-checklist';
  const status = document.getElementById('check-status');
  const countEl = document.getElementById('check-count');
  const cta = document.getElementById('tool-cta');
  const boxes = Array.prototype.slice.call(root.querySelectorAll('input[type=checkbox]'));

  function setStatus(text) {
    status.textContent = text;
  }

  function readState() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function writeState(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function refresh() {
    const done = boxes.filter(function (box) { return box.checked; }).length;
    countEl.textContent = done + ' of ' + boxes.length + ' checks ticked';
    cta.hidden = done === 0;
    setStatus(done
      ? 'Progress is stored only in this browser.'
      : 'Tick a check to save progress in this browser.');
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

  document.getElementById('check-reset').addEventListener('click', function () {
    boxes.forEach(function (box) { box.checked = false; });
    localStorage.removeItem(KEY);
    refresh();
  });

  refresh();
})();
