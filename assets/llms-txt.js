/* llms.txt generator. Runs entirely in the browser. */
(function () {
  const form = document.getElementById('llms-form');
  if (!form) return;

  const status = document.getElementById('llms-status');
  const results = document.getElementById('llms-results');
  const output = document.getElementById('llms-output');
  const cta = document.getElementById('tool-cta');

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

  function toLinkLine(line) {
    const raw = line.trim();
    if (!raw) return '';
    if (/^[-*]\s+/.test(raw)) return raw.replace(/^[*]\s+/, '- ');
    const md = raw.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)(?:\s*[:—-]\s*(.+))?$/);
    if (md) return '- [' + md[1] + '](' + md[2] + ')' + (md[3] ? ': ' + md[3] : '');
    const piped = raw.split('|').map(function (part) { return part.trim(); });
    if (piped.length >= 2 && /^https?:\/\//i.test(piped[1])) {
      return '- [' + piped[0] + '](' + piped[1] + ')' + (piped[2] ? ': ' + piped[2] : '');
    }
    if (/^https?:\/\//i.test(raw)) return '- ' + raw;
    return '- ' + raw;
  }

  function buildFile() {
    const name = document.getElementById('llms-name').value.trim();
    const summary = document.getElementById('llms-summary').value.trim();
    const links = document.getElementById('llms-links').value.split(/\r?\n/).map(toLinkLine).filter(Boolean);
    if (!name) throw new Error('Enter a site name.');
    if (!summary) throw new Error('Enter a short summary.');
    if (!links.length) throw new Error('Add at least one link line.');
    return '# ' + name + '\n\n> ' + summary + '\n\n## Pages\n\n' + links.join('\n') + '\n';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    try {
      output.value = buildFile();
      results.hidden = false;
      cta.hidden = false;
      setStatus('llms.txt built in this browser. Nothing was sent to a server.', false);
    } catch (err) {
      setStatus(err.message || 'The file could not be built.', true);
    }
  });

  document.getElementById('llms-copy').addEventListener('click', function () {
    if (!output.value) { setStatus('Generate llms.txt first.', true); return; }
    copyText(output.value).then(function () { setStatus('llms.txt copied.', false); }).catch(function () { setStatus('Could not copy llms.txt.', true); });
  });

  document.getElementById('llms-download').addEventListener('click', function () {
    if (!output.value) { setStatus('Generate llms.txt first.', true); return; }
    const blob = new Blob([output.value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'llms.txt';
    a.click();
    URL.revokeObjectURL(a.href);
    setStatus('llms.txt downloaded.', false);
  });
})();
