import './style.css';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Titres : apparition lettre par lettre ---------- */
$$('[data-split]').forEach((el) => {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  let i = 0;
  const words = text.split(' ').map((w) =>
    '<span class="wd">' + [...w].map((c) => `<span class="ch" style="--i:${i++}">${c}</span>`).join('') + '</span>'
  );
  el.innerHTML = '<span aria-hidden="true">' + words.join(' ') + '</span>';
});

/* ---------- Révélation au scroll ---------- */
const seen = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
}, { threshold: 0.15 });
$$('[data-reveal],[data-split]').forEach((el) => seen.observe(el));

/* ---------- Compteurs ---------- */
const counter = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    counter.unobserve(e.target);
    const n = +e.target.dataset.count;
    if (reduce) { e.target.textContent = n; return; }
    const t0 = performance.now(), dur = 1500;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      e.target.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => counter.observe(el));

/* ---------- Parcours : ligne qui se remplit + accordéon ---------- */
const tl = $('#tl');
const items = $$('.tl-item');
const bar = $('#progress');
let ticking = false;
function onScroll() {
  const mid = innerHeight * 0.6;
  const r = tl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  tl.style.setProperty('--p', p * 100 + '%');
  items.forEach((it) => it.classList.toggle('on', it.getBoundingClientRect().top < mid));
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  ticking = false;
}
const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
addEventListener('scroll', request, { passive: true });
addEventListener('resize', request);
addEventListener('load', onScroll);
onScroll();

$$('.more').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Masquer le détail' : 'Voir le détail';
    btn.closest('.tl-item').classList.toggle('open', open);
  });
});

/* ---------- Curseur, parallaxe des cartes, boutons magnétiques ---------- */
if (fine && !reduce) {
  const cursor = $('#cursor');
  const stage = $('#stage');
  let x = 0, y = 0, tx = 0, ty = 0, shown = false;

  addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { shown = true; x = tx; y = ty; cursor.classList.add('show'); }
    cursor.classList.toggle('big', !!e.target.closest('a,button,.pill'));
    stage.style.setProperty('--px', (e.clientX / innerWidth - 0.5) * 50);
    stage.style.setProperty('--py', (e.clientY / innerHeight - 0.5) * 50);
  });
  document.addEventListener('mouseleave', () => cursor.classList.remove('show'));
  (function loop() {
    x += (tx - x) * 0.18; y += (ty - y) * 0.18;
    cursor.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();

  $$('.mag').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.25}px,${dy * 0.25}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ---------- Thème clair / sombre ---------- */
const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if (t) root.setAttribute('data-theme', t); } catch (e) {}
$('#theme').addEventListener('click', () => {
  const dark = root.getAttribute('data-theme') === 'dark' ||
    (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  const next = dark ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});
