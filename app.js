(() => {
  'use strict';

  const DOMAIN = {
    process: 'Process simulation',
    multiphysics: 'Multiphysics',
    ai: 'AI & optimization',
    materials: 'Materials'
  };
  const plateNo = p => `Pl. ${p.number}`;
  const plateId = p => `p${Number(p.number)}`;

  /* ---------------- Header theme + menu ---------------- */
  const body = document.body;
  const film = document.getElementById('film');
  const menu = document.getElementById('menu');
  const menuButton = document.querySelector('.menu-button');
  const menuLabel = menuButton.querySelector('.menu-button-label');

  function updateHeaderTheme() {
    const onFilm = film.getBoundingClientRect().bottom > 64;
    body.classList.toggle('on-film', onFilm);
  }
  window.addEventListener('scroll', updateHeaderTheme, { passive: true });
  updateHeaderTheme();

  function setMenu(open) {
    menu.hidden = !open;
    body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Index';
    if (open) menu.querySelector('a').focus();
  }
  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    setMenu(false);
    const scene = link.dataset.sceneLink;
    if (scene !== undefined) {
      e.preventDefault();
      const span = film.offsetHeight - window.innerHeight;
      window.scrollTo({ top: film.offsetTop + span * ((Number(scene) + 0.3) / document.querySelectorAll('.scene').length) });
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); }
  });

  /* ---------------- Plates ---------------- */
  const indexEl = document.getElementById('plateIndex');
  const platesEl = document.getElementById('plates');
  const menuPlates = document.getElementById('menuPlates');

  indexEl.innerHTML = projects.map(p => `
    <li data-category="${p.filters.join(' ')}">
      <a href="#${plateId(p)}">
        <span class="ix-no">${p.number}</span>
        <span class="ix-title">${p.title}</span>
        <span class="ix-domain">${p.filters.map(f => DOMAIN[f]).join(' · ')}</span>
        <span class="ix-demo">${p.video ? 'Demo' : ''}</span>
      </a>
    </li>`).join('');

  menuPlates.innerHTML = projects.map(p =>
    `<a href="#${plateId(p)}"><em>${p.number}</em> ${p.title}</a>`).join('');

  platesEl.innerHTML = projects.map((p, i) => {
    const media = p.video
      ? `<div class="plate-media has-video" data-video="${p.video}" data-fit="${p.videoFit || 'cover'}">
           <img src="${p.poster || p.image}" alt="${p.title}: demo poster" loading="lazy" />
           <button class="play" type="button" aria-label="Play demo: ${p.title}"><span aria-hidden="true">▶</span> Play demo</button>
         </div>`
      : `<div class="plate-media"><img src="${p.image}" alt="${p.title}: project visual" loading="lazy" /></div>`;
    return `
    <article class="plate reveal${i % 2 ? ' plate--flip' : ''}" id="${plateId(p)}" data-category="${p.filters.join(' ')}" aria-labelledby="${plateId(p)}-title">
      <div class="plate-side">
        <span class="plate-no">${plateNo(p)}</span>
        <span class="plate-domain">${p.filters.map(f => DOMAIN[f]).join(' · ')}</span>
        <ul class="plate-tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <figure class="plate-figure">
        ${media}
        <figcaption><span>Fig. ${Number(p.number)}</span> ${p.video ? 'Demo recording' : 'Project visual'}, ${p.tags[0]}.</figcaption>
      </figure>
      <div class="plate-text">
        <h3 id="${plateId(p)}-title">${p.title}</h3>
        <p class="plate-sub">${p.subtitle}</p>
        <dl class="plate-metrics">
          ${p.metrics.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
        <button class="plate-open" type="button" data-open="${p.id}">Read the full case study <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
  }).join('');

  // inline video: swap the poster for a real player only when asked
  platesEl.addEventListener('click', e => {
    const btn = e.target.closest('.play');
    if (!btn) return;
    const box = btn.closest('.plate-media');
    const poster = box.querySelector('img').getAttribute('src');
    box.innerHTML = `<video controls autoplay playsinline preload="auto" poster="${poster}"${box.dataset.fit === 'contain' ? ' class="is-contain"' : ''}><source src="${box.dataset.video}" type="video/mp4"></video>`;
    box.classList.add('is-playing');
    box.querySelector('video').focus();
  });

  /* ---------------- Filters ---------------- */
  const filterButtons = [...document.querySelectorAll('.filter')];
  filterButtons.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterButtons.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const match = el => f === 'all' || el.dataset.category.split(' ').includes(f);
    [...indexEl.children, ...platesEl.children].forEach(el => el.classList.toggle('is-hidden', !match(el)));
  }));

  /* ---------------- Case study dialog ---------------- */
  const dialog = document.getElementById('caseDialog');
  const content = document.getElementById('caseContent');
  let returnHash = '';

  const list = items => items && items.length ? `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  const block = (title, items) => items && items.length ? `<section class="case-block"><h4>${title}</h4>${list(items)}</section>` : '';

  function openCase(id, push = true) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    const media = p.video
      ? `<video${p.videoFit === 'contain' ? ' class="is-contain"' : ''} controls playsinline preload="metadata" poster="${p.poster || p.image}"><source src="${p.video}" type="video/mp4"></video>`
      : `<img src="${p.image}" alt="${p.title}: project visual" />`;

    content.innerHTML = `
      <header class="case-head">
        <span class="label">${plateNo(p)} · ${p.filters.map(f => DOMAIN[f]).join(' · ')}</span>
        <h2 id="caseTitle">${p.title}</h2>
        <p class="case-sub">${p.subtitle}</p>
      </header>
      <figure class="case-figure">
        <div class="case-media">${media}</div>
        <figcaption><span>Fig. ${Number(p.number)}.1</span> ${p.video ? 'Demo recording' : 'Project visual'}.</figcaption>
      </figure>
      <dl class="plate-metrics case-metrics">
        ${p.metrics.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
      <section class="case-overview">
        <h4>Overview</h4>
        <p>${p.overview}</p>
        ${p.links?.length ? `<p class="case-links">${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}</p>` : ''}
      </section>
      ${p.caseImage ? `<figure class="case-figure case-figure--chart">
        <img src="${p.caseImage}" alt="${p.caseImageAlt || p.title}" loading="lazy" />
        ${p.caseImageCaption ? `<figcaption><span>Fig. ${Number(p.number)}.2</span> ${p.caseImageCaption}</figcaption>` : ''}
      </figure>` : ''}
      <div class="case-three">
        <section><h4>Engineering challenge</h4><p>${p.challenge}</p></section>
        <section><h4>What I built</h4><p>${p.build}</p></section>
        <section><h4>Outcome</h4><p>${p.outcome}</p></section>
      </div>
      <div class="case-grid">
        ${block('Methodology & workflow', p.methodology)}
        ${block('Engineering configuration', p.engineering)}
        ${block('Key results', p.results)}
        ${block('Software & deliverables', p.tools)}
      </div>
      ${p.future ? `<section class="case-future"><h4>Next development</h4><p>${p.future}</p></section>` : ''}
      ${p.note ? `<aside class="case-note"><h4>Validation &amp; scope</h4><p>${p.note}</p></aside>` : ''}
      <footer class="case-foot">
        ${neighbour(p, -1)}${neighbour(p, 1)}
      </footer>`;

    if (!dialog.open) {
      returnHash = location.hash.startsWith('#case-') ? `#${plateId(p)}` : location.hash;
      dialog.showModal();
      body.classList.add('case-open');
    }
    dialog.scrollTop = 0;
    if (push) history.replaceState(null, '', `#case-${p.id}`);
  }

  function neighbour(p, dir) {
    const i = projects.indexOf(p);
    const n = projects[(i + dir + projects.length) % projects.length];
    return `<button type="button" class="case-nav case-nav--${dir < 0 ? 'prev' : 'next'}" data-open="${n.id}">
      <span class="label">${dir < 0 ? '← Previous' : 'Next →'}</span><span>${n.title}</span></button>`;
  }

  function closeCase() {
    dialog.querySelectorAll('video').forEach(v => v.pause());
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', () => {
    body.classList.remove('case-open');
    dialog.querySelectorAll('video').forEach(v => v.pause());
    history.replaceState(null, '', returnHash || location.pathname);
  });
  document.getElementById('caseClose').addEventListener('click', closeCase);
  dialog.addEventListener('click', e => { if (e.target === dialog) closeCase(); });
  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-open]');
    if (opener) {
      dialog.querySelectorAll('video').forEach(v => v.pause());
      openCase(opener.dataset.open);
    }
  });

  if (location.hash.startsWith('#case-')) openCase(location.hash.slice(6), false);

  /* ---------------- Reveal ---------------- */
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------------- Copy email ---------------- */
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
    } catch (e) {
      btn.textContent = 'Press Ctrl+C';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  }));

  /* ---------------- Live colophon ---------------- */
  const liveFps = document.getElementById('liveFps');
  const liveAtoms = document.getElementById('liveAtoms');
  const liveBonds = document.getElementById('liveBonds');
  const liveBytes = document.getElementById('liveBytes');

  function bytes() {
    let total = 0;
    performance.getEntriesByType('navigation').forEach(e => { total += e.transferSize || 0; });
    performance.getEntriesByType('resource').forEach(e => { total += e.transferSize || 0; });
    return total;
  }
  function fmt(n) {
    if (!n) return '—';
    if (n < 1024) return `${n} B`;
    if (n < 1048576) return `${(n / 1024).toFixed(0)} KB`;
    return `${(n / 1048576).toFixed(2)} MB`;
  }
  // frame rate of the page itself, measured continuously
  let pageFrames = 0, pageFps = 0, pageT = performance.now();
  (function tick(now) {
    pageFrames++;
    if (now - pageT >= 1000) { pageFps = Math.round((pageFrames * 1000) / (now - pageT)); pageFrames = 0; pageT = now; }
    requestAnimationFrame(tick);
  })(pageT);

  setInterval(() => {
    const s = window.filmStats || {};
    liveFps.textContent = pageFps ? String(pageFps) : '—';
    liveAtoms.textContent = s.atoms ? s.atoms.toLocaleString('en') : '—';
    liveBonds.textContent = s.webgl ? s.bonds.toLocaleString('en') : '—';
    liveBytes.textContent = fmt(bytes());
  }, 500);
})();
