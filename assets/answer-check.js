/* Answer-first copy check. Looks at the opening sentence only. */
(function () {
  const form = document.getElementById('answer-form');
  if (!form) return;

  const status = document.getElementById('answer-status');
  const results = document.getElementById('answer-results');
  const list = document.getElementById('answer-list');
  const cta = document.getElementById('tool-cta');
  const STOP = {
    a: 1, an: 1, the: 1, and: 1, or: 1, of: 1, to: 1, in: 1, on: 1, for: 1, with: 1, is: 1, are: 1,
    was: 1, be: 1, by: 1, at: 1, from: 1, as: 1, that: 1, this: 1, it: 1, your: 1, you: 1, what: 1,
    how: 1, why: 1, when: 1, who: 1, where: 1, which: 1, do: 1, does: 1, can: 1
  };

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('err', !!isError);
  }

  function words(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(function (word) {
      return word && !STOP[word] && word.length > 2;
    });
  }

  function firstSentence(text) {
    const cleaned = String(text || '').replace(/\s+/g, ' ').trim();
    const match = cleaned.match(/^(.+?[.!?])(?:\s|$)/);
    return match ? match[1] : cleaned;
  }

  function addItem(title, detail, ok) {
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = (ok ? 'Pass: ' : 'Check: ') + title;
    const small = document.createElement('small');
    small.textContent = detail;
    li.appendChild(b);
    li.appendChild(small);
    list.appendChild(li);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    results.hidden = true;
    cta.hidden = true;
    const question = document.getElementById('answer-q').value.trim();
    const paragraph = document.getElementById('answer-p').value.trim();
    if (!question || !paragraph) {
      setStatus('Enter both a question heading and an opening paragraph.', true);
      return;
    }
    list.replaceChildren();
    const looksQuestion = /\?$/.test(question) || /^(what|how|why|when|who|where|which|is|are|can|do|does)\b/i.test(question);
    addItem(
      'The heading reads as a question',
      looksQuestion ? 'The heading uses a question mark or a question word.' : 'Add a question mark, or start with What, How, Why or a similar word.',
      looksQuestion
    );
    const sentence = firstSentence(paragraph);
    const wordCount = sentence.split(/\s+/).filter(Boolean).length;
    addItem(
      'The first sentence is a short answer',
      wordCount < 8 ? 'The first sentence is very short. Make sure it actually answers the question.' : (wordCount > 40 ? 'The first sentence is ' + wordCount + ' words. A shorter opening is easier to quote.' : 'The first sentence is ' + wordCount + ' words.'),
      wordCount >= 8 && wordCount <= 40
    );
    const qWords = words(question);
    const sWords = words(sentence);
    const overlap = qWords.filter(function (word) { return sWords.indexOf(word) !== -1; });
    addItem(
      'The opening reuses the question’s key words',
      overlap.length ? 'Shared words: ' + overlap.join(', ') + '.' : 'The first sentence does not reuse the main words from the heading.',
      overlap.length > 0
    );
    const onlyRepeats = sentence.replace(/[?!.]/g, '').toLowerCase() === question.replace(/[?!.]/g, '').toLowerCase();
    addItem(
      'The opening answers rather than repeating the question',
      onlyRepeats ? 'The first sentence repeats the heading. State the answer.' : 'The first sentence is not just a repeat of the heading.',
      !onlyRepeats
    );
    results.hidden = false;
    cta.hidden = false;
    setStatus('Copy checked in this browser. This is a writing check, not a citation test.', false);
  });
})();
