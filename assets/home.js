/* Home page: sunrise shader, scroll-linked sections and the three small tools. No libraries. */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const head = $('header'), wa = $('.wa'), hero = $('.hero');

  /* ---------- 1. Sunrise. Two registered photographs and a depth map: light reaches the summit first, then travels down. ---------- */
  const sun = (() => {
    const cv = $('#dawn'), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    let ready = false, dirty = true, U, light = still ? 1 : 0, mx = 0, my = 0, tx = 0, ty = 0, t0 = 0, last = -1;
    if (!gl) return { frame() {} };
    const small = innerWidth < 820 && devicePixelRatio < 2.5;
    const base = cv.dataset.base, files = [`hero-night-${small ? 1500 : 2400}`, `hero-dawn-${small ? 1500 : 2400}`, 'hero-depth'];
    const vs = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
    const fs = `precision mediump float;varying vec2 v;uniform sampler2D n,d,z;uniform vec2 s,o,m;uniform float p,k;
    float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 q=vec2(v.x,1.-v.y);q=(q-.5)/k+.5;q=o+q*s;
    float e=texture2D(z,q).r;q+=m*(e-.35);e=texture2D(z,q).r;
    vec3 a=texture2D(n,q).rgb,b=texture2D(d,q).rgb;
    float sky=1.-smoothstep(.11,.17,e);
    float y=q.y+e*.32+(ns(q*vec2(9.,5.))-.5)*.10;
    float line=mix(.10,1.52,p);
    float lit=smoothstep(line+.03,line-.16,y);
    float w=mix(lit,smoothstep(.0,.95,p),sky);
    vec3 c=mix(a,b,w);
    c+=vec3(1.,.42,.2)*smoothstep(.10,.0,abs(y-line+.06))*.07*(1.-sky)*(1.-p);
    gl_FragColor=vec4(c,1.);}`;
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return { frame() {} };
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['n', 'd', 'z', 's', 'o', 'm', 'p', 'k'].map(x => [x, gl.getUniformLocation(pr, x)]));
    Promise.all(files.map(async (f, i) => {
      const im = new Image(); im.src = `${base}${f}.webp`; await im.decode();
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    })).then(() => { gl.uniform1i(U.n, 0); gl.uniform1i(U.d, 1); gl.uniform1i(U.z, 2); size(); ready = true; t0 = performance.now(); }).catch(() => {});
    const size = () => {
      const r = Math.min(devicePixelRatio, 2, 2400 / innerWidth), w = cv.clientWidth, h = cv.clientHeight;
      cv.width = w * r; cv.height = h * r; gl.viewport(0, 0, cv.width, cv.height);
      const ca = w / h, ia = 2400 / 1357;
      const sx = ca < ia ? ca / ia : 1, sy = ca < ia ? 1 : ia / ca;
      gl.uniform2f(U.s, sx, sy); gl.uniform2f(U.o, clamp(.72 - sx * .5, 0, 1 - sx), (1 - sy) * .35); dirty = true;
    };
    addEventListener('resize', () => { if (ready) size(); });
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; cv.classList.remove('on'); });
    if (!still && matchMedia('(pointer:fine)').matches) hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
    return {
      frame(now, scroll) {
        if (!ready) return;
        const intro = still ? 1 : 1 - Math.pow(1 - clamp((now - t0) / 3400), 3);
        const goal = still ? 1 : .36 * intro + .64 * scroll;
        light += (goal - light) * (still ? 1 : .14); mx += (tx - mx) * .06; my += (ty - my) * .06;
        const key = light + mx * 3 + my * 7;
        if (!dirty && Math.abs(key - last) < 1e-4) return;
        last = key; dirty = false;
        gl.uniform1f(U.p, light); gl.uniform1f(U.k, 1.02 + scroll * .025); gl.uniform2f(U.m, mx * .010, my * .005);
        gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add('on');
      }
    };
  })();

  /* ---------- 2. The answer paragraph lights up word by word. The text itself stays intact for readers and crawlers. ---------- */
  const say = $('.say');
  if (!still) {
    const wrap = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const i = document.createElement('i'); i.textContent = w; f.append(i); }); c.replaceWith(f); }
      else wrap(c);
    });
    wrap(say);
  }
  const words = $$('i', say);

  /* ---------- one scroll loop ---------- */
  const prog = $$('[data-p]').map(el => ({ el, mode: el.dataset.p }));
  const tick = now => {
    const vh = innerHeight, hr = hero.getBoundingClientRect();
    if (hr.bottom > 0) sun.frame(now, clamp(-hr.top / Math.max(1, hr.height - vh)));
    const past = hr.bottom < vh * .9;
    head.classList.toggle('solid', hr.bottom < 90); wa.classList.toggle('on', past);
    if (!still) {
      const sr = say.getBoundingClientRect();
      if (sr.top < vh && sr.bottom > -vh) { const k = clamp((vh * .86 - sr.top) / (sr.height + vh * .3)); words.forEach((w, i) => w.classList.toggle('lit', i / words.length < k)); }
      for (const { el, mode } of prog) {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) continue;
        el.style.setProperty('--p', (mode === 'draw' ? clamp((vh * .82 - r.top) / (r.height * .8)) : clamp((vh - r.top) / (vh + r.height))).toFixed(4));
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* ---------- 3. chart ---------- */
  const proof = $('.proof'), num = $('.count', proof);
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect(); proof.classList.add('in');
    if (still) return;
    const s = performance.now(), run = t => { const k = 1 - Math.pow(1 - clamp((t - s) / 1700), 4); num.textContent = Math.round(76 * k); if (k < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }, { threshold: .3 }).observe(proof);

  /* ---------- 4. one sentence, three places ---------- */
  const tabs = $$('.tabs button'), src = $('#passage');
  const pick = (b, move) => {
    tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
    const to = $('mark', document.getElementById(b.getAttribute('aria-controls')));
    if (!move || still || !to || !src.animate) return;
    const a = src.getBoundingClientRect(), z = to.getBoundingClientRect();
    if (a.bottom < 0 || a.top > innerHeight) return;
    const f = document.createElement('p'); f.className = 'fly'; f.textContent = src.textContent; f.setAttribute('aria-hidden', 'true');
    Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px' }); document.body.append(f);
    to.animate([{ opacity: 0 }, { opacity: 0, offset: .75 }, { opacity: 1 }], 800);
    f.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(z.left - a.left) * .5}px,${(z.top - a.top) * .5 - 46}px) scale(1.04)`, opacity: 1, offset: .5 }, { transform: `translate(${z.left - a.left}px,${z.top - a.top}px)`, opacity: .1 }], { duration: 800, easing: 'cubic-bezier(.4,0,.1,1)' }).onfinish = () => f.remove();
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b, true));
    b.addEventListener('keydown', e => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return; e.preventDefault(); const t = tabs[(n + tabs.length) % tabs.length]; t.focus(); pick(t, true);
    });
  });

  /* ---------- 6. service pictures follow the list ---------- */
  const rows = $$('.svc li a'), pics = $$('.frame img');
  let cur = 0;
  const show = i => {
    if (i === cur) return;
    pics.forEach(p => p.classList.remove('was')); pics[cur].classList.replace('now', 'was'); pics[i].classList.add('now');
    rows[cur].classList.remove('now'); rows[i].classList.add('now'); cur = i;
  };
  rows.forEach((r, i) => { r.addEventListener('pointerenter', () => show(i)); r.addEventListener('focus', () => show(i)); });
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !$('.svc li a:hover')) show(rows.indexOf(e.target)); }), { rootMargin: '-46% 0px -46% 0px' });
  rows.forEach(r => ro.observe(r));

  /* ---------- 7. strip buttons ---------- */
  const strip = $('.strip');
  $$('.nav2 button').forEach(b => b.addEventListener('click', () => strip.scrollBy({ left: b.dataset.dir * (strip.children[0].offsetWidth + 16), behavior: still ? 'auto' : 'smooth' })));

  /* ---------- 10. first thirty days ---------- */
  const PLAN = {
    organic: ['Technical audit and Search Console review', 'Keyword map, with one owner page per keyword', 'On-page fixes on your priority pages', 'First report and next month\u2019s plan'],
    ai: ['Find the questions in your market that show AI answers', 'Restructure key pages into answer-ready sections', 'Structured data and consistent brand details', 'Track AI impressions and visits from AI assistants'],
    ads: ['Offer, audience and tracking check', 'Ad creative and copy for the first tests', 'Launch with daily monitoring', 'Cut what isn\u2019t working and scale what is'],
    tracking: ['Audit your GA4 and Tag Manager setup', 'Agree which actions count as real leads', 'Rebuild and test every key event', 'A clean report you can rely on'],
    website: ['Sitemap and keyword plan before design', 'Design of your key pages', 'Build, speed and SEO checks', 'QA, redirects and launch plan'],
    automation: ['Map the repetitive tasks and data flows', 'Build the first workflows', 'Test with real data and add error alerts', 'Documentation and handover']
  };
  const weeks = $('.weeks'), go = $('#planlink');
  $('.chips').addEventListener('change', e => {
    weeks.classList.add('go');
    $$('p', weeks).forEach((p, i) => { p.textContent = PLAN[e.target.value][i]; });
    go.href = go.dataset.base + e.target.value;
    weeks.offsetWidth; weeks.classList.remove('go');
  });

  /* ---------- 13. working hours in Nepal time ---------- */
  const sel = $('#city'), rail = $('.rail'), segs = $$('i', rail), mark = $('u', rail);
  const mins = (tz, d) => { const o = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour12: false, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).map(x => [x.type, +x.value])); return Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute) / 6e4; };
  const hm = m => { m = ((m % 1440) + 1440) % 1440; return String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const zone = () => {
    const d = new Date(), diff = Math.round(mins('Asia/Kathmandu', d) - mins(sel.value, d));
    const a = ((540 + diff) % 1440 + 1440) % 1440, end = a + 480;
    $('#z1').textContent = hm(a); $('#z2').textContent = hm(end);
    const set = (el, s, w) => { el.style.left = s / 14.4 + '%'; el.style.width = w / 14.4 + '%'; };
    set(segs[0], a, Math.min(480, 1440 - a)); set(segs[1], 0, Math.max(0, end - 1440));
    const n = ((mins('Asia/Kathmandu', d) % 1440) + 1440) % 1440;
    mark.style.left = n / 14.4 + '%'; mark.dataset.t = 'Now ' + hm(n);
  };
  try {
    const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if ([...sel.options].some(o => o.value === mine)) sel.value = mine;
    zone(); sel.addEventListener('change', zone); setInterval(zone, 30000);
  } catch (e) {}
}
