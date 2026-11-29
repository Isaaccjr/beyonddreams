// Beyond Dreams — modus wisselen, menu, fotowissel, studio, werkwijze, lightbox en contact.

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Particulier / Zakelijk ----------
const modeListeners = [];
function applyMode(mode) {
  root.dataset.mode = mode;
  document.querySelectorAll('[data-show]').forEach((el) => { el.hidden = el.dataset.show !== mode; });
  document.querySelectorAll('.modebar [data-set-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === mode)));
  modeListeners.forEach((fn) => fn(mode));
}
function setMode(mode, { scroll = false } = {}) {
  if (mode === root.dataset.mode) return;
  try { localStorage.setItem('bd-mode', mode); } catch (e) {}
  const url = new URL(location.href);
  if (mode === 'zakelijk') url.searchParams.set('voor', 'zakelijk'); else url.searchParams.delete('voor');
  history.replaceState(null, '', url);
  const swap = () => applyMode(mode);
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(swap);
  else {
    swap();
    if (!reduceMotion) document.querySelectorAll('.hero__text, .studio__list, .offer').forEach((el) => {
      el.classList.remove('mode-swap'); void el.offsetWidth; el.classList.add('mode-swap');
    });
  }
  if (scroll) scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}
document.querySelectorAll('[data-set-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.setMode, { scroll: !b.closest('.modebar') })));

// ---------- Menu op de telefoon ----------
(() => {
  const nav = document.querySelector('.nav');
  const toggle = nav.querySelector('.nav__menu');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Sluiten' : 'Menu';
  });
  nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu';
  }));
})();

// ---------- Uitklapmenu's in de navigatie ----------
(() => {
  const groups = [...document.querySelectorAll('.nav__group')];
  const close = (except) => groups.forEach((g) => {
    if (g === except) return;
    g.classList.remove('is-open');
    g.querySelector('.nav__toggle').setAttribute('aria-expanded', 'false');
  });
  groups.forEach((g) => g.querySelector('.nav__toggle').addEventListener('click', () => {
    const open = !g.classList.contains('is-open');
    close(g);
    g.classList.toggle('is-open', open);
    g.querySelector('.nav__toggle').setAttribute('aria-expanded', String(open));
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__group')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();

// ---------- Elementen tonen zodra ze in beeld komen ----------
(() => {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { targets.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  targets.forEach((el) => io.observe(el));
  addEventListener('load', () => setTimeout(() => {
    targets.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in'); });
  }, 2500));
})();

// ---------- Hero: foto's wisselen langzaam, als licht in een kamer ----------
(() => {
  const imgs = [...document.querySelectorAll('.hero__photos img')];
  if (imgs.length < 2 || reduceMotion) return;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    imgs[i].classList.remove('is-current');
    i = (i + 1) % imgs.length;
    imgs[i].loading = 'eager';
    imgs[i].classList.add('is-current');
  }, 5600);
})();

// ---------- Studio: je naam in garen ----------
(() => {
  const form = document.getElementById('studio-form');
  if (!form) return;
  const svg = document.querySelector('.studio__svg');
  const text = document.getElementById('s-stitch');
  const pattern = document.getElementById('satin');
  const disc = document.querySelector('.studio__fabric');
  const price = document.getElementById('s-price');
  const priceNote = document.getElementById('s-price-note');
  const send = document.getElementById('s-send');
  const input = form.querySelector('#s-text');

  const ITEMS = {
    hoodie: { name: 'Hoodie', x: 200, y: 214, w: 132, max: 60, cloth: '#ffffff', shade: '#ececec', disc: 'var(--lavender)', price: 'Vanaf € 15', note: 'Kleding en textiel' },
    romper: { name: 'Rompertje', x: 200, y: 222, w: 112, max: 52, cloth: '#ffffff', shade: '#ececec', disc: 'var(--surface)', price: 'Vanaf € 20', note: 'Babykleding' },
    towel: { name: 'Handdoek', x: 200, y: 200, w: 176, max: 66, cloth: '#ffffff', shade: '#e4e4e4', disc: 'var(--lavender)', price: 'Vanaf € 15', note: 'Kleding en textiel' },
    board: { name: 'Welkomstbord', x: 200, y: 180, w: 160, max: 62, cloth: '#ffffff', shade: '#e4e4e4', disc: 'var(--lavender)', price: 'Vanaf € 55', note: 'Welkomstborden' },
    polo: { name: 'Polo', x: 238, y: 158, w: 62, max: 28, cloth: '#ffffff', shade: '#ececec', disc: 'var(--lavender)', price: 'Prijs op aanvraag', note: 'Afhankelijk van aantal en logo' },
    tote: { name: 'Tas', x: 200, y: 258, w: 150, max: 54, cloth: '#efe7d8', shade: '#d9ccb3', disc: 'var(--surface)', price: 'Prijs op aanvraag', note: 'Afhankelijk van aantal en logo' },
  };
  const DEFAULT_TEXT = { particulier: 'Noor', zakelijk: 'Studio Noor' };
  const FONTS = { script: '600 1px "Dancing Script", cursive', sans: '600 1px "Bricolage Grotesque", sans-serif' };
  let item = 'hoodie';

  const fit = () => {
    const it = ITEMS[item];
    const letter = form.letter.value;
    text.style.fontFamily = letter === 'script' ? '"Dancing Script", cursive' : '"Bricolage Grotesque", sans-serif';
    text.style.fontWeight = '600';
    text.style.letterSpacing = letter === 'script' ? '0' : '-0.02em';
    text.setAttribute('x', it.x);
    text.setAttribute('y', it.y);
    text.setAttribute('font-size', it.max);
    const len = text.getComputedTextLength() || 1;
    if (len > it.w) text.setAttribute('font-size', Math.max(14, Math.floor(it.max * it.w / len)));
  };

  const update = ({ stitch = true } = {}) => {
    const it = ITEMS[item];
    const thread = form.garen.value;
    const words = input.value.trim() || 'Jouw naam';
    text.textContent = words;
    pattern.style.color = thread;
    text.style.color = thread;
    svg.querySelectorAll('.item').forEach((g) => { g.hidden = g.dataset.shape !== item; });
    svg.style.setProperty('--cloth', it.cloth);
    svg.style.setProperty('--cloth-shade', it.shade);
    disc.style.setProperty('--disc', it.disc);
    price.textContent = it.price;
    priceNote.textContent = it.note;
    fit();
    if (stitch && !reduceMotion) { text.classList.remove('is-stitching'); void text.getBBox(); text.classList.add('is-stitching'); }

    const colour = form.querySelector('input[name="garen"]:checked').closest('label').title;
    const mode = root.dataset.mode;
    const body = `Hallo,\n\nIk wil graag een offerte voor:\n- Item: ${it.name}\n- Tekst: ${words}\n- Letter: ${form.letter.value === 'script' ? 'sierlijk' : 'strak'}\n- Kleur garen: ${colour}\n- Voor: ${mode}\n\nAantal: \nGelegenheid of datum: \n`;
    send.href = `mailto:info@beyond-dreams.nl?subject=${encodeURIComponent(`Offerteaanvraag: ${it.name} met "${words}"`)}&body=${encodeURIComponent(body)}`;
  };

  document.querySelectorAll('.studio__items button').forEach((b) => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    item = b.dataset.item;
    update();
  }));
  let typing;
  input.addEventListener('input', () => { clearTimeout(typing); update({ stitch: false }); typing = setTimeout(() => update(), 450); });
  form.addEventListener('change', (e) => { if (e.target !== input) update(); });
  form.addEventListener('submit', (e) => e.preventDefault());

  modeListeners.push((mode) => {
    const list = document.querySelector(`.studio__items[data-show="${mode}"]`);
    const active = list.querySelector('[aria-pressed="true"]') || list.querySelector('button');
    item = active.dataset.item;
    if (Object.values(DEFAULT_TEXT).includes(input.value)) input.value = DEFAULT_TEXT[mode];
    update();
  });

  if (document.fonts) document.fonts.ready.then(() => update({ stitch: false }));
})();

// ---------- Werkwijze: panelen openen ----------
(() => {
  const panels = [...document.querySelectorAll('.panel')];
  panels.forEach((panel) => panel.querySelector('.panel__toggle').addEventListener('click', () => {
    panels.forEach((p) => {
      const open = p === panel;
      p.classList.toggle('is-open', open);
      p.querySelector('.panel__toggle').setAttribute('aria-expanded', String(open));
    });
  }));
})();

// ---------- Werk: foto groot bekijken ----------
(() => {
  const box = document.getElementById('lightbox');
  if (!box || !box.showModal) return;
  const img = box.querySelector('img');
  const cap = box.querySelector('p');
  // Vorige en volgende: bladeren door de foto's van dezelfde galerij.
  const mk = (cls, label, txt) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `lightbox__nav ${cls}`; b.setAttribute('aria-label', label); b.textContent = txt;
    box.append(b);
    return b;
  };
  const prev = mk('lightbox__nav--prev', 'Vorige foto', '←');
  const next = mk('lightbox__nav--next', 'Volgende foto', '→');
  let group = [];
  let at = 0;
  const show = (i) => {
    at = (i + group.length) % group.length;
    const b = group[at];
    const src = b.querySelector('img');
    img.classList.remove('is-shown');
    img.onload = () => img.classList.add('is-shown');
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    if (img.complete) img.classList.add('is-shown');
    // de buren alvast laden, zodat bladeren direct gaat
    [at - 1, at + 1].forEach((j) => { const n = group[(j + group.length) % group.length]; if (n) new Image().src = n.querySelector('img').src; });
    cap.textContent = b.closest('figure').querySelector('figcaption')?.textContent || '';
    if (group.length > 1) {
      const n = document.createElement('span');
      n.className = 'lightbox__count';
      n.textContent = `${at + 1} van ${group.length}`;
      cap.append(n);
    }
    prev.hidden = next.hidden = group.length < 2;
  };
  document.querySelectorAll('.tile--photo button').forEach((b) => b.addEventListener('click', () => {
    group = [...b.closest('.tiles').querySelectorAll('.tile--photo button')];
    show(group.indexOf(b));
    box.showModal();
  }));
  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  // vegen op een telefoon
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40 && group.length > 1) show(at + (dx < 0 ? 1 : -1));
  });
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
})();

// ---------- Contact: de aanvraag gaat als e-mail naar Beyond Dreams ----------
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (n) => (form.elements[n]?.value || '').trim();
    const zakelijk = root.dataset.mode === 'zakelijk';
    const service = form.dataset.service;   // op een dienstpagina staat de dienst al vast
    const lines = [
      service ? `Dienst: ${service}` : null,
      `Naam: ${v('naam')}`,
      zakelijk ? `Bedrijf: ${v('bedrijf')}` : null,
      `E-mail: ${v('email')}`,
      `Telefoon: ${v('telefoon')}`,
      '', v('idee'),
    ].filter((l) => l !== null);
    const subject = service ? `Aanvraag ${service.toLowerCase()} van ${v('naam')}` : zakelijk ? `Zakelijke aanvraag van ${v('bedrijf') || v('naam')}` : `Aanvraag van ${v('naam')}`;
    location.href = `mailto:info@beyond-dreams.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    document.getElementById('c-note').textContent = 'Je mailprogramma opent met je aanvraag erin. Druk daar op verzenden.';
  });
})();

applyMode(root.dataset.mode);
