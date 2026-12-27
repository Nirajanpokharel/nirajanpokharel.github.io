/* Hreflang case study: stacked table labels, set bars, traffic chart, copy buttons. */
{
  const labelCells = () => {
    document.querySelectorAll('.studytable.stack td:not([data-l])').forEach(c => {
      let i = 0, p = c;
      while ((p = p.previousElementSibling)) i += p.colSpan;
      const head = c.closest('table').rows[0].cells[i];
      c.dataset.l = head ? head.textContent : '';
    });
  };
  labelCells();

  const barsEl = document.getElementById('bars');
  if (barsEl) {
    const bars = [['Sets in total', 20, ''], ['Sets emitting tags', 18, ''], ['Paused members', 5, 'r'], ['Standalone pages', 1, 'g'], ['Out of sync', 0, 'g']];
    barsEl.innerHTML = bars.map(([l, v, c]) => `<div class="studybar"><span>${l}</span><i class="${c}" style="width:${Math.max(v / 20 * 100, 0.5)}%"></i><b>${v}</b></div>`).join('');
  }

  const svg = document.getElementById('ch');
  if (svg) {
    const m = ['Dec 25', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec 26'];
    const uk = [1, 4, 64, 175, 358, 376, 574, 1251, 968, 1172, 1552, 1400, 1860];
    const us = [3, 5, 7, 35, 139, 358, 369, 1242, 1463, 2202, 1601, 1172, 3452];
    const draw = () => {
      const W = svg.clientWidth || 600, H = 300, l = 48, r = 28, t = 12, b = 30, max = 3600;
      const x = i => l + i * (W - l - r) / (m.length - 1), y = v => t + (H - t - b) * (1 - v / max);
      let s = '';
      for (const g of [0, 1000, 2000, 3000]) {
        s += `<line x1="${l}" x2="${W - r}" y1="${y(g)}" y2="${y(g)}" stroke="currentColor" opacity=".15"/><text x="${l - 6}" y="${y(g) + 4}" font-size="12" text-anchor="end" fill="currentColor">${g.toLocaleString('en-GB')}</text>`;
      }
      m.forEach((d, i) => { if (i % 2 === 0 || W > 560) s += `<text x="${x(i)}" y="${H - 8}" font-size="11" text-anchor="middle" fill="currentColor">${d}</text>`; });
      const line = (a, c) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${a.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>`;
      const cs = getComputedStyle(document.documentElement);
      s += line(uk, cs.getPropertyValue('--clay').trim() || '#7f5a47') + line(us, cs.getPropertyValue('--olive').trim() || '#788071');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = s;
    };
    const ro = new ResizeObserver(draw);
    ro.observe(svg);
    draw();
  }

  document.querySelectorAll('[data-c]').forEach(btn => btn.addEventListener('click', async () => {
    const block = document.getElementById(btn.dataset.c);
    try {
      await navigator.clipboard.writeText(block ? block.textContent : '');
      btn.textContent = 'Copied';
    } catch (e) {
      btn.textContent = 'Select and copy';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  }));
}
