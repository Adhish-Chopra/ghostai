/* ghost ai · you're reading the source. i like you. */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  console.log('%c\n   ▄▀▀▀▄\n  █ ● ● █\n  █     █\n  ▀▄▀▄▀▄▀\n\n%cyou found the source. i like you.\nteamghostai@gmail.com · dm "ghost"\n',
    'color:#ECEAE4;font-family:monospace', 'color:#8C8A85;font-family:monospace');


  /* ---------- buttons: rolling label, sliding arrow, magnetic, glow ---------- */
  $$('.btn').forEach((b) => {
    const l = b.querySelector('.btn-label');
    if (l) { const t = l.textContent; l.innerHTML = `<span class="r"><span>${t}</span><span aria-hidden="true">${t}</span></span>`; }
    const ico = b.querySelector('.btn-ico svg');
    if (ico) ico.after(ico.cloneNode(true));
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', (e.clientX - r.left) + 'px');
      b.style.setProperty('--by', (e.clientY - r.top) + 'px');
      if (fine && !reduced && b.hasAttribute('data-magnet')) {
        const dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
      }
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  $$('[data-spot]').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px');
    c.style.setProperty('--y', (e.clientY - r.top) + 'px');
  }));

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal').forEach((el, i) => {
    const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : [];
    const idx = sib.indexOf(el);
    if (idx > 0) el.style.transitionDelay = Math.min(idx * 80, 400) + 'ms';
    io.observe(el);
  });
  $$('.term').forEach((el) => io.observe(el));

  /* ---------- nav + file counter ---------- */
  const nav = $('.nav');

  /* ---------- menu ---------- */
  const menuBtn = $('.menu-btn');
  const menu = $('.menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'close menu' : 'open menu');
    menu.setAttribute('aria-hidden', !open);
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- hero ghost: wakes up, watches you ---------- */
  const hero = $('.hero');
  const eyes = $('.hero .eyes');
  setTimeout(() => hero.classList.add('awake'), reduced ? 0 : 1600);
  requestAnimationFrame(() => $('.hero h1').classList.add('in'));
  let mx = innerWidth / 2, my = innerHeight / 2;
  if (fine) {
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  }
  const blink = () => {
    eyes.classList.remove('closed'); void eyes.getBBox();
    eyes.classList.add('closed');
    setTimeout(blink, 2600 + Math.random() * 4200);
  };
  if (!reduced) setTimeout(blink, 3200);

  /* ---------- cursor ---------- */
  const cursor = $('.cursor');
  if (fine && !reduced) {
    let cx = mx, cy = my;
    addEventListener('pointermove', () => cursor.classList.add('on'), { once: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    document.addEventListener('mouseenter', () => cursor.classList.add('on'));
    const hot = 'a, button, summary, label.chip';
    document.addEventListener('pointerover', (e) => { if (e.target.closest(hot)) cursor.classList.add('big'); });
    document.addEventListener('pointerout', (e) => { if (e.target.closest(hot)) cursor.classList.remove('big'); });
    const loop = () => {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- crowd wall ---------- */
  const wall = $('.crowd-wall');
  const labels = ['BRAND', 'POST', 'REEL', 'HOOK', 'BRAND', 'TEMPLATE', 'BRAND', 'POST'];
  let cards = '';
  for (let i = 0; i < 144; i++) cards += `<div class="card"><b>${labels[i % labels.length]} ${String(i + 1).padStart(3, '0')}</b><span><i></i><i></i><i></i></span></div>`;
  wall.innerHTML = cards;

  /* ---------- scroll-linked scenes ---------- */
  const merge = $('.merge');
  const crowd = $('.crowd');
  const contact = $('.contact');
  const heroGhost = $('.hero-ghost');
  const progress = (el) => {
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight)));
  };
  let ticking = false, lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 600 && !document.body.classList.contains('menu-open'));
    lastY = y;
    if (!reduced) {
      heroGhost.style.setProperty('--sy', Math.min(y, 1200));
      const mr = merge.getBoundingClientRect();
      const m = Math.min(1, Math.max(0, -mr.top / (mr.height - innerHeight)));
      merge.style.setProperty('--m', m.toFixed(3));
      crowd.style.setProperty('--cw', progress(crowd).toFixed(3));
      const pk = Math.min(1, Math.max(0, (progress(contact) - 0.15) * 2.4));
      contact.style.setProperty('--pk', pk.toFixed(3));
    } else {
      merge.style.setProperty('--m', 1);
      contact.style.setProperty('--pk', 1);
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* eyes follow the pointer */
  if (fine && !reduced) {
    const follow = () => {
      const r = heroGhost.getBoundingClientRect();
      if (r.bottom > 0) {
        const ex = r.left + r.width * 0.5, ey = r.top + r.height * 0.43;
        const dx = (mx - ex) / innerWidth, dy = (my - ey) / innerHeight;
        eyes.style.transform = `translate(${(dx * 2.4).toFixed(2)}px, ${(dy * 2).toFixed(2)}px)`;
      }
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------- reach canvas: one idea becomes millions ---------- */
  const cv = $('.reach');
  if (cv) {
    const ctx = cv.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = 240, H = 160;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.scale(dpr, dpr);
    let pts = [], t0 = null, running = false;
    const seed = () => { pts = [{ sx: W / 2, sy: H / 2 - 8, tx: W / 2, ty: H / 2 - 8, b: 0 }]; t0 = null; };
    seed();
    const pos = (p, el) => {
      const k = 1 - Math.exp(-(el - p.b) * 2.2);
      return [p.sx + (p.tx - p.sx) * k, p.sy + (p.ty - p.sy) * k, Math.min(1, (el - p.b) * 3)];
    };
    const step = (t) => {
      if (!running) return;
      if (!t0) t0 = t;
      const el = (t - t0) / 1000;
      const want = Math.min(1400, Math.floor(Math.exp(el * 1.3)));
      while (pts.length < want) {
        const p = pts[(Math.random() * pts.length) | 0];
        const [px, py] = pos(p, el);
        const ang = Math.random() * Math.PI * 2, r = 6 + Math.random() * 26;
        pts.push({ sx: px, sy: py,
          tx: Math.max(6, Math.min(W - 6, px + Math.cos(ang) * r * 1.5)),
          ty: Math.max(6, Math.min(H - 24, py + Math.sin(ang) * r)), b: el });
      }
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0A0A0A';
      for (const p of pts) {
        const [x, y, a] = pos(p, el);
        ctx.globalAlpha = a * 0.7;
        ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
      }
      ctx.globalAlpha = 1;
      ctx.font = '500 9px "Geist Mono", monospace';
      ctx.fillStyle = '#55534F';
      const views = Math.floor(Math.pow(pts.length, 1.95) * 1.1);
      ctx.fillText('REACH ' + views.toLocaleString('en-IN'), 10, H - 10);
      if (el > 10) seed();
      requestAnimationFrame(step);
    };
    new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting && !reduced;
      if (running && !was) requestAnimationFrame(step);
      if (reduced) { // static frame
        for (let i = 0; i < 400; i++) { ctx.fillStyle = '#0A0A0A'; ctx.globalAlpha = .6; ctx.fillRect(20 + Math.random() * 200, 10 + Math.random() * 130, 1.6, 1.6); }
      }
    }).observe(cv);
  }

  /* ---------- transcripts ---------- */
  const T = [
    { lines: [['ai', 'here are 50 hooks for your launch.'], ['human', 'none of them feel like us. give me a week.'], ['ghost', "here's the one. took 4 seconds. sounds exactly like you."]], lesson: 'SPEED WITHOUT TASTE IS NOISE. TASTE WITHOUT SPEED IS LATE.' },
    { lines: [['human', 'our product is boring. nobody cares.'], ['ai', 'post 3x a day. use trending audio. add #viral.'], ['ghost', "nobody shares a product. they share how it made them feel. find that feeling. i'll make 30 versions by tonight."]], lesson: 'PEOPLE SHARE FEELINGS, NOT FEATURES.' },
    { lines: [['ai', 'i can replace every marketer.'], ['human', "you can't replace taste."], ['ghost', "you're both right. that's why there's only one of me."]], lesson: 'THE ERA BELONGS TO THOSE WHO HAVE BOTH.' },
    { lines: [['human', 'i need the perfect campaign. by tomorrow.'], ['ai', "done. it looks like everyone else's."], ['human', 'then i need a month.'], ['ghost', "you have until 9am. it won't look like anyone else's."]], lesson: "DON'T CHOOSE BETWEEN FAST AND ORIGINAL." },
  ];
  const linesEl = $('.term-lines'), lessonEl = $('.term-lesson');
  const tabs = $$('.term-tabs button[role=tab]');
  const ghostMini = '<svg class="mini" viewBox="0 0 35.4 54" aria-hidden="true"><use href="#ghost-shape" fill="#ECEAE4"/><ellipse cx="12.6" cy="23" rx="2.4" ry="3.4" fill="#0A0A0A"/><ellipse cx="22.8" cy="23" rx="2.4" ry="3.4" fill="#FF5A26"/></svg>';
  let run = 0, current = 0, autoTimer = null, started = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const play = async (i) => {
    const id = ++run; current = i;
    clearTimeout(autoTimer);
    tabs.forEach((b, j) => b.setAttribute('aria-selected', j === i));
    linesEl.innerHTML = ''; lessonEl.classList.remove('show'); lessonEl.textContent = T[i].lesson;
    for (const [who, text] of T[i].lines) {
      if (id !== run) return;
      const row = document.createElement('div');
      row.className = 'tl ' + who;
      row.innerHTML = `<span class="who">${who === 'ghost' ? ghostMini : ''}${who.toUpperCase()}</span><span class="say"></span>`;
      linesEl.appendChild(row);
      await wait(60); row.classList.add('show');
      const say = row.lastChild;
      if (reduced) { say.textContent = text; continue; }
      say.classList.add('caret');
      const speed = who === 'ai' ? 8 : who === 'human' ? 38 : 30;
      if (who === 'ghost') await wait(700);
      for (let c = 1; c <= text.length; c++) {
        if (id !== run) return;
        say.textContent = text.slice(0, c);
        await wait(speed + (who === 'human' && Math.random() < .08 ? 220 : 0));
      }
      say.classList.remove('caret');
      await wait(who === 'ghost' ? 300 : 650);
    }
    if (id !== run) return;
    lessonEl.classList.add('show');
    autoTimer = setTimeout(() => { if (id === run) play((i + 1) % T.length); }, 6500);
  };
  tabs.forEach((b, j) => b.addEventListener('click', () => play(j)));
  $('.term-tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (current + (e.key === 'ArrowRight' ? 1 : T.length - 1)) % T.length;
    tabs[n].focus(); play(n);
  });
  $('.replay').addEventListener('click', () => play(current));
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) { started = true; play(0); }
    if (!e.isIntersecting && started) clearTimeout(autoTimer);
  }, { threshold: .35 }).observe($('.terminal'));

  /* quiz */
  const answers = {
    human: "then you have the taste. i'll bring the speed.",
    ai: "then you have the speed. i'll bring the taste.",
    ghost: "no. there's only one of me. nice try though.",
  };
  const quizR = $('.quiz-r');
  $$('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
    $$('.quiz-a button').forEach((x) => x.classList.toggle('picked', x === b));
    quizR.textContent = answers[b.dataset.a];
  }));

  /* ---------- count up ---------- */
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      if (reduced) { el.textContent = end; return; }
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1600);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .6 }).observe(el);
  });

  /* ---------- the dm form (mailto, nothing stored) ---------- */
  const form = $('.dm');
  $$('[data-program]').forEach((a) => a.addEventListener('click', () => {
    const r = form.querySelector(`input[value="${a.dataset.program}"]`);
    if (r) r.checked = true;
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('input:not([type=radio]), textarea', form).forEach((f) => {
      const bad = !f.value.trim();
      f.classList.toggle('invalid', bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    if (!ok) return;
    const d = Object.fromEntries(new FormData(form));
    const subject = `ghost · ${d.brand} · ${d.program}`;
    const body = [
      `hey ghost.`, ``,
      `name: ${d.name}`,
      `brand: ${d.brand}`, ``,
      `01 · what we sell: ${d.sell}`,
      `02 · who it's for: ${d.who}`,
      `03 · what's not working: ${d.pain}`, ``,
      `i'd like to start with ${d.program}.`,
    ].join('\n');
    location.href = `mailto:teamghostai@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- small hauntings ---------- */
  const title = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? "i'm still here." : title;
  });
  const app = $('.apparition');
  let typed = '';
  const haunt = () => {
    if (reduced) return;
    app.classList.remove('go'); void app.offsetWidth; app.classList.add('go');
  };
  addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed === 'ghost') haunt();
  });
  let clicks = 0, clickT;
  $('.brand-mark').closest('a').addEventListener('click', () => {
    clicks++; clearTimeout(clickT);
    clickT = setTimeout(() => (clicks = 0), 900);
    if (clicks === 3) haunt();
  });

  $('.year').textContent = new Date().getFullYear();
})();
