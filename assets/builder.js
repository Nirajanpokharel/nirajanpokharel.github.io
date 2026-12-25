{
  const S = window.SITE;
  const $ = id => document.getElementById(id);
  const f = $('plan');

  const GOAL = { organic: 'More organic traffic', ai: 'Show up in AI answers', ads: 'More leads from ads', tracking: 'Fix my tracking', website: 'A new or better website', automation: 'Automate marketing admin' };
  const REC = { organic: 'starter', ai: 'growth', ads: 'growth', tracking: 'starter', website: 'growth', automation: 'starter' };
  const MKT = { np: 'Nepal', uk: 'United Kingdom', us: 'United States', ca: 'Canada', other: 'Other' };
  const ADD = { tracking: 'GA4 & Tag Manager setup', landing: 'Landing page design', aipack: 'AI search content pack', auto: 'Make.com automation', migration: 'Website migration' };
  const PLAN = {
    organic: ['Week 1: technical audit and Search Console review', 'Week 2: keyword map, one owner page per keyword', 'Week 3: on-page fixes on your priority pages', 'Week 4: first report and next month\u2019s plan'],
    ai: ['Week 1: find the questions in your market that show AI answers', 'Week 2: restructure key pages into answer-ready sections', 'Week 3: structured data and consistent brand details', 'Week 4: track AI impressions and AI-assistant visits'],
    ads: ['Week 1: offer, audience and tracking check', 'Week 2: ad creative and copy for the first tests', 'Week 3: launch with daily monitoring', 'Week 4: cut what isn\u2019t working, scale what is'],
    tracking: ['Week 1: audit your GA4 and Tag Manager setup', 'Week 2: agree which actions count as real leads', 'Week 3: rebuild and test every key event', 'Week 4: a clean report you can rely on'],
    website: ['Week 1: sitemap and keyword plan before design', 'Week 2: design of your key pages', 'Week 3: build, speed and SEO checks', 'Week 4: QA, redirects and launch plan'],
    automation: ['Week 1: map the repetitive tasks and data flows', 'Week 2: build the first workflows', 'Week 3: test with real data and add error alerts', 'Week 4: documentation and handover']
  };
  const ADDSTEP = { tracking: 'Add-on: set up and test GA4 key events', landing: 'Add-on: landing page for your main offer', aipack: 'Add-on: answer-ready content for your top AI questions', auto: 'Add-on: your first Make.com automation', migration: 'Add-on: redirect map for the migration' };

  let pkgTouched = false;
  const val = n => (f.querySelector(`input[name="${n}"]:checked`) || {}).value;
  const vals = n => [...f.querySelectorAll(`input[name="${n}"]:checked`)].map(i => i.value);
  const field = id => $(id).value.trim();

  function when() {
    const v = $('f-when').value;
    if (!v) { $('tz').textContent = ''; return ''; }
    const d = new Date(v);
    if (isNaN(d)) { $('tz').textContent = ''; return ''; }
    const o = { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' };
    let np = '', mine = d.toLocaleString('en-GB', o), tz = '';
    try { np = d.toLocaleString('en-GB', { ...o, timeZone: 'Asia/Kathmandu' }); tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    $('tz').textContent = np ? `That\u2019s ${np} in Nepal (UTC+5:45).` : '';
    return np ? `${mine} your time (${tz}), which is ${np} in Nepal` : mine;
  }

  function message() {
    const g = val('goal'), p = val('pkg'), k = p && S.pk[p];
    const lines = ['Hi Nirajan, I\u2019d like to book a free 30-minute strategy call.', ''];
    lines.push('Goal: ' + (g ? GOAL[g] : 'Not chosen yet'));
    lines.push('Package: ' + (k ? `${k.name} (from $${k.price}/month)` : 'Not sure yet'));
    const m = vals('mkt').map(x => MKT[x]); if (m.length) lines.push('Markets: ' + m.join(', '));
    const a = vals('add').map(x => ADD[x]); if (a.length) lines.push('Add-ons: ' + a.join(', '));
    const w = when(); if (w) lines.push('Preferred call time: ' + w);
    lines.push('');
    [['Name', 'f-name'], ['Company', 'f-company'], ['Website', 'f-site'], ['Email', 'f-email'], ['Notes', 'f-notes']].forEach(([l, id]) => { const v = field(id); if (v) lines.push(`${l}: ${v}`); });
    return lines.join('\n');
  }

  function render() {
    const g = val('goal');
    if (g && !pkgTouched) { const r = $('p-' + REC[g]); if (r && !r.checked) r.checked = true; }
    const p = val('pkg'), k = p && S.pk[p];
    $('s-pkg').textContent = k ? `${k.name} package` : (g ? 'Choose a package' : 'Choose a goal to start');
    $('s-price').innerHTML = '';
    if (k) { $('s-price').append(`$${k.price}`); const sm = document.createElement('small'); sm.textContent = ' / month, from'; $('s-price').append(sm); }
    $('s-goal').textContent = g ? GOAL[g] : '\u2013';
    const m = vals('mkt').map(x => MKT[x]); $('s-mkt').textContent = m.length ? m.join(', ') : '\u2013';
    const a = vals('add'); $('s-add').textContent = a.length ? a.map(x => ADD[x]).join(', ') + ' (priced on the call)' : 'None';
    const steps = g ? [...PLAN[g], ...a.map(x => ADDSTEP[x])] : ['Pick a goal to see a suggested plan.'];
    $('s-plan').replaceChildren(...steps.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
    let hint = '';
    if (vals('mkt').filter(x => x !== 'other').length >= 2 && p !== 'scale') hint = 'Selling in more than one country? Scale includes international SEO and hreflang.';
    else if (g === 'ads') hint = 'Ad spend is paid directly to the ad platforms, not included in the package.';
    $('s-hint').textContent = hint;
    when();
    const msg = message();
    $('send-wa').href = `https://wa.me/${S.wa}?text=${encodeURIComponent(msg)}`;
    $('send-mail').href = `mailto:${S.email}?subject=${encodeURIComponent('Strategy call request' + (field('f-company') ? ' \u2013 ' + field('f-company') : ''))}&body=${encodeURIComponent(msg)}`;
  }

  function check(e) {
    let err = '';
    if (!val('goal')) err = 'Choose what you want to improve in step 1.';
    else if (!field('f-name')) err = 'Add your name in step 3.';
    $('err').textContent = err;
    if (err) {
      e.preventDefault();
      (val('goal') ? $('f-name') : f.querySelector('input[name="goal"]')).focus();
      $('status').textContent = '';
    } else {
      $('status').textContent = e.currentTarget.id === 'send-wa' ? 'Opening WhatsApp with your plan\u2026' : 'Opening your email app with your plan\u2026';
    }
  }

  function fromHash() {
    const h = location.hash.slice(1);
    let hit = false;
    if (h.startsWith('goal-') && $('g-' + h.slice(5))) { $('g-' + h.slice(5)).checked = true; hit = true; }
    if (h.startsWith('pkg-') && $('p-' + h.slice(4))) { $('p-' + h.slice(4)).checked = true; pkgTouched = true; hit = true; }
    if (hit) { render(); $('builder').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  }

  f.addEventListener('input', render);
  f.addEventListener('change', e => { if (e.target.name === 'pkg' && e.isTrusted) pkgTouched = true; render(); });
  f.addEventListener('submit', e => e.preventDefault());
  $('send-wa').addEventListener('click', check);
  $('send-mail').addEventListener('click', check);
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(message()); $('status').textContent = 'Plan copied. Paste it into WhatsApp, email or LinkedIn.'; }
    catch (e) { $('status').textContent = 'Copy isn\u2019t available here. Use the WhatsApp or email button instead.'; }
  });
  addEventListener('hashchange', fromHash);
  fromHash();
  render();
}
