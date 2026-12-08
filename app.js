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

  /* ---------------- Work: one glass folder per project ---------------- */
  const grid = document.getElementById('folders');
  const menuPlates = document.getElementById('menuPlates');

  const SHORT = {
    refinery: 'Petroleum Refinery', zeolite: 'Zeolite Synthesis AI', exchanger: 'Heat Exchanger CFD',
    solubility: 'Solubility ML', vcm: 'VCM Production', corrosion: 'CO₂ Corrosion',
    oil: 'Oil Degradation', distillation: 'Vapour-Pressure AI', hda: 'HDA Membrane Reactor',
    'methane-co2-carbon': 'Methane–CO₂ to Syngas', 'co2-battery': 'CO₂ Battery',
    solarinc: 'Solarinc Digital Twin', 'h2-mobo': 'H₂ from Methane', hydrocracking: 'Hydrocracking AI'
  };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const strip = s => String(s).replace(/<[^>]*>/g, '');

  // folder outline, in the stage's own 340 x 272 units
  const FRONT_H = 198;
  const BACK_PATH = 'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
  const FRONT_PATH = `M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ${FRONT_H - 22}A22 22 0 0 1 318 ${FRONT_H}L22 ${FRONT_H}A22 22 0 0 1 0 ${FRONT_H - 22}Z`;

  // a stable small jitter per file, so each stack looks hand-placed but never changes
  function jitter(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

  function filesFor(p) {
    const files = [];
    // back of the stack: the picture, so its colour shows above the glass
    if (p.video) files.push({ art: p.poster || p.image, name: 'Demo recording', meta: 'MP4', play: true });
    else files.push({ art: p.caseImage || p.image, name: 'Project visual', meta: 'Figure' });
    files.push({
      name: 'Key results', meta: `${p.metrics.length} values`,
      body: p.metrics.slice(0, 3).map(([v, l]) => `<span class="gf-row"><b>${esc(strip(v))}</b><span>${esc(strip(l))}</span></span>`).join('')
    });
    files.push({
      name: 'Case study', meta: 'Full write-up',
      body: `<p>${esc(strip(p.subtitle))}</p><span class="gf-cta">Read the case study →</span>`
    });
    return files;
  }

  function folderHTML(p, i) {
    const short = SHORT[p.id] || p.title;
    const domains = p.filters.map(f => DOMAIN[f]);
    const files = filesFor(p);
    const sheets = files.map((f, v) => {
      const slot = files.length <= 1 ? 0 : (v / (files.length - 1)) * 2 - 1;
      const r = jitter(hash(p.id + f.name));
      const style = `--gf-slot:${slot};--gf-depth:${files.length - 1 - v};--gf-jx:${((r() - 0.5) * 10).toFixed(2)}px;--gf-jr:${((r() - 0.5) * 3.2).toFixed(2)}deg;z-index:${v + 1}`;
      const inner = f.art
        ? `<img class="gf-sheet-art" src="${f.art}" alt="" loading="lazy" draggable="false" />${f.play ? '<span class="gf-play" aria-hidden="true">▶</span>' : ''}`
        : `<span class="gf-sheet-body" aria-hidden="true">${f.body}</span>`;
      return `<div role="listitem" class="gf-sheet-slot">
        <button type="button" class="gf-sheet${f.art ? ' gf-sheet--art' : ''}" style="${style}" data-open="${p.id}"${f.play ? ' data-play="1"' : ''} aria-label="${esc(f.name)}: ${esc(p.title)}">
          ${inner}
          <span class="gf-sheet-head"><span class="gf-sheet-name">${esc(f.name)}</span><span class="gf-sheet-meta">${esc(f.meta)}</span></span>
        </button></div>`;
    }).join('');
    const backContain = /\.svg$/.test(p.image) ? ' gf-art--contain' : '';
    return `
    <article class="gf-cell" id="${plateId(p)}" data-category="${p.filters.join(' ')}" data-index="${i}">
      <div class="gf-root">
        <div class="gf-stage">
          <div class="gf-tilt">
            <div class="gf-shadow" aria-hidden="true"></div>
            <div class="gf-back" style="clip-path:path('${BACK_PATH}')" aria-hidden="true">
              <img class="gf-art${backContain}" src="${p.image}" alt="" loading="lazy" draggable="false" />
              <div class="gf-back-sheen"></div>
            </div>
            <svg class="gf-rim gf-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d="${BACK_PATH}" /></svg>
            <div class="gf-front" style="clip-path:path('${FRONT_PATH}')">
              <div class="gf-tint" aria-hidden="true"></div>
              <div class="gf-spec" aria-hidden="true"></div>
              <svg class="gf-rim gf-front-rim" viewBox="0 0 340 ${FRONT_H}" aria-hidden="true">
                <defs><linearGradient id="gf-rim-${i}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#fff" stop-opacity="0.95" />
                  <stop offset="0.35" stop-color="#fff" stop-opacity="0.35" />
                  <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
                </linearGradient></defs>
                <path d="${FRONT_PATH}" stroke="url(#gf-rim-${i})" />
              </svg>
              <button type="button" class="gf-hit" aria-expanded="false" aria-label="Open ${esc(short)}, ${files.length} files"></button>
              <div class="gf-label">
                <span class="gf-title">${esc(short)}</span>
                <span class="gf-meta">${plateNo(p)} · ${esc(domains[0])}</span>
              </div>
            </div>
            <div class="gf-files" role="list" aria-label="${esc(short)} files" inert>${sheets}</div>
            <button type="button" class="gf-key" aria-label="More options for ${esc(short)}" aria-haspopup="menu" aria-expanded="false" aria-controls="gf-menu-${i}">
              <svg class="gf-glyph" viewBox="0 0 30 12" aria-hidden="true"><rect x="1" y="1.5" width="8" height="9" rx="3.4" /><rect x="11" y="1.5" width="8" height="9" rx="3.4" /><rect x="21" y="1.5" width="8" height="9" rx="3.4" /></svg>
            </button>
            <div class="gf-menu" id="gf-menu-${i}" role="menu" aria-label="${esc(short)} options">
              <button type="button" role="menuitem" class="gf-menu-item" data-act="toggle" disabled>Open folder</button>
              <button type="button" role="menuitem" class="gf-menu-item" data-open="${p.id}" disabled>Read the case study</button>
              ${p.video ? `<button type="button" role="menuitem" class="gf-menu-item" data-open="${p.id}" data-play="1" disabled>Play the demo</button>` : ''}
              <button type="button" role="menuitem" class="gf-menu-item" data-act="copy" disabled>Copy link</button>
            </div>
          </div>
        </div>
      </div>
      <div class="gf-caption">
        <span class="label">${plateNo(p)} · ${domains.join(' · ')}</span>
        <h3><button type="button" data-open="${p.id}">${esc(p.title)}</button></h3>
      </div>
    </article>`;
  }

  grid.innerHTML = projects.map(folderHTML).join('');
  menuPlates.innerHTML = projects.map(p =>
    `<a href="#${plateId(p)}"><em>${p.number}</em> ${p.title}</a>`).join('');

  const roots = [...grid.querySelectorAll('.gf-root')];
  const rootOf = el => el.closest('.gf-root');

  // size: the stage is drawn at 340 px and scaled to the cell
  const sizer = new ResizeObserver(entries => entries.forEach(e => {
    e.target.style.setProperty('--gf-k', (e.contentRect.width / 340).toFixed(4));
  }));
  roots.forEach(r => sizer.observe(r));

  // entrance: assemble the first time a folder is on screen, staggered along the row
  const enter = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    enter.unobserve(e.target);
    const col = Number(e.target.closest('.gf-cell').dataset.index) % 3;
    setTimeout(() => e.target.setAttribute('data-entered', ''), col * 140);
  }), { threshold: 0.25 });
  roots.forEach(r => enter.observe(r));

  // light and parallax follow the cursor, without re-rendering anything
  roots.forEach(el => {
    let raf = 0, px = 0, py = 0;
    const write = () => { raf = 0; el.style.setProperty('--gf-px', px.toFixed(3)); el.style.setProperty('--gf-py', py.toFixed(3)); };
    el.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(write);
    });
    el.addEventListener('pointerleave', () => { px = 0; py = 0; if (!raf) raf = requestAnimationFrame(write); });
  });

  // open / close: one folder open at a time
  function setFolder(root, open) {
    root.toggleAttribute('data-open', open);
    root.querySelector('.gf-files').toggleAttribute('inert', !open);
    const hit = root.querySelector('.gf-hit');
    hit.setAttribute('aria-expanded', String(open));
    hit.setAttribute('aria-label', hit.getAttribute('aria-label').replace(/^(Open|Close)/, open ? 'Close' : 'Open'));
    root.querySelector('[data-act="toggle"]').textContent = open ? 'Close folder' : 'Open folder';
    if (open) roots.forEach(r => { if (r !== root && r.hasAttribute('data-open')) setFolder(r, false); });
  }
  function setMenuOf(root, open) {
    const m = root.querySelector('.gf-menu');
    m.toggleAttribute('data-open', open);
    root.querySelector('.gf-key').setAttribute('aria-expanded', String(open));
    m.querySelectorAll('.gf-menu-item').forEach(b => { b.disabled = !open; b.tabIndex = -1; });
    if (open) {
      roots.forEach(r => { if (r !== root) setMenuOf(r, false); });
      m.querySelector('.gf-menu-item').focus();
    }
  }
  const openMenuRoot = () => roots.find(r => r.querySelector('.gf-menu[data-open]'));

  grid.addEventListener('click', e => {
    const root = rootOf(e.target);
    if (!root) return;
    if (e.target.closest('.gf-hit')) { setMenuOf(root, false); setFolder(root, !root.hasAttribute('data-open')); return; }
    if (e.target.closest('.gf-key')) { setMenuOf(root, !root.querySelector('.gf-menu').hasAttribute('data-open')); return; }
    const item = e.target.closest('.gf-menu-item');
    if (item) {
      setMenuOf(root, false);
      root.querySelector('.gf-key').focus();
      if (item.dataset.act === 'toggle') setFolder(root, !root.hasAttribute('data-open'));
      if (item.dataset.act === 'copy') {
        const url = location.href.split('#')[0] + '#' + root.closest('.gf-cell').id;
        navigator.clipboard?.writeText(url).then(() => { item.textContent = 'Link copied'; setTimeout(() => { item.textContent = 'Copy link'; }, 1600); }, () => {});
      }
    }
  });
  grid.addEventListener('keydown', e => {
    const m = e.target.closest('.gf-menu');
    if (!m) return;
    const items = [...m.querySelectorAll('.gf-menu-item')];
    const at = items.indexOf(document.activeElement);
    const go = i => { e.preventDefault(); items[(i + items.length) % items.length].focus(); };
    if (e.key === 'ArrowDown') go(at + 1);
    else if (e.key === 'ArrowUp') go(at - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(items.length - 1);
    else if (e.key === 'Tab') setMenuOf(rootOf(m), false);
  });
  // Escape, or a press anywhere else, closes whatever is open
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || dialog.open) return;
    const mr = openMenuRoot();
    if (mr) { setMenuOf(mr, false); mr.querySelector('.gf-key').focus(); return; }
    const or = roots.find(r => r.hasAttribute('data-open'));
    if (or) { setFolder(or, false); or.querySelector('.gf-hit').focus(); }
  });
  document.addEventListener('pointerdown', e => {
    const mr = openMenuRoot();
    if (mr && !mr.querySelector('.gf-menu').contains(e.target) && !mr.querySelector('.gf-key').contains(e.target)) setMenuOf(mr, false);
    roots.forEach(r => { if (r.hasAttribute('data-open') && !r.contains(e.target) && !dialog.contains(e.target)) setFolder(r, false); });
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
    [...grid.children].forEach(el => el.classList.toggle('is-hidden', !match(el)));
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
      if (opener.dataset.play) dialog.querySelector('.case-media video')?.play().catch(() => {});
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
