// Design With Black — interactions.
// Principles: nothing hijacks or pins the scroll; reveals play once and stay; anything tied
// to scroll is driven by position so it is instant in both directions.

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

const state = { scroll: window.scrollY, vel: 0, mx: 0, my: 0, px: innerWidth / 2, py: innerHeight * .4, docH: 0 };

/* ---------- Smooth scroll (light touch: native distance, just eased) ---------- */
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.14, wheelMultiplier: 1.15, smoothWheel: true });
  window.__seekLenis = lenis;
  lenis.on('scroll', (e) => { state.scroll = e.scroll; state.vel = e.velocity; });
} else {
  addEventListener('scroll', () => { state.vel = scrollY - state.scroll; state.scroll = scrollY; }, { passive: true });
}
const goTo = (target) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  // 锚点跳转尊重元素的 scroll-margin-top（固定导航为标题让出的距离）；Lenis 的 scrollTo 不会自动读取它
  const sm = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  if (lenis) lenis.scrollTo(el, { duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 4), offset: -sm });
  else {
    const top = el.getBoundingClientRect().top + scrollY - sm;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }
};
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); closeMenu(); goTo(id); history.replaceState(null, '', id === '#top' ? ' ' : id);
}));

// Arriving on /services/#landing-pages etc: glide there once layout has settled
if (location.hash.length > 1) addEventListener('load', () => setTimeout(() => goTo(location.hash), 350));

/* ---------- WebGL ---------- */
let stage = null;
const THEMES = {
  black:  { fg: '#efefef', accent: '#ff9797', k: '#ff9797', kEdge: '#ffe4e4', hot: '#ff5a3c', lineOpacity: .45 },
  bone:   { fg: '#161617', accent: '#ff7b7b', k: '#ff8a8a', kEdge: '#ffe6e6', hot: '#e8442a', lineOpacity: .5 },
  salmon: { fg: '#19191a', accent: '#19191a', k: '#efefef', kEdge: '#ffffff', hot: '#efefef', lineOpacity: .55 },
};
// The 3D stage starts once the page itself has painted and the intro is done, so the
// headline isn't left waiting behind WebGL setup. It fades in rather than popping.
let stageStarted = false;
function startStage() {
  if (stageStarted || !$('#stage')) return; stageStarted = true;
  import('./scene.js?v=20261216d').then(({ createScene }) => {
    stage = createScene($('#stage'), state);
    stage.setTheme(THEMES[root.dataset.theme] || THEMES.black);
    requestAnimationFrame(() => root.classList.add('stage-on'));
  }).catch((err) => { console.warn('WebGL stage unavailable:', err); $('#stage').remove(); document.querySelector('#stage-k')?.remove(); });
}
const startStageSoon = () => (window.requestIdleCallback ? requestIdleCallback(startStage, { timeout: 700 }) : setTimeout(startStage, 200));

/* ---------- Theme ---------- */
const order = ['bone', 'black', 'salmon'];
$('.theme').addEventListener('click', () => {
  const next = order[(order.indexOf(root.dataset.theme) + 1) % order.length];
  root.dataset.theme = next;
  try { localStorage.setItem('seek-theme', next); } catch (e) {}
  stage?.setTheme(THEMES[next]); stage?.impulse(9);
});

/* ---------- Loader (full version once per session) ---------- */
const ready = () => { root.classList.add('is-ready'); try { sessionStorage.setItem('dwb-seen', '1'); } catch (e) {} startStageSoon(); };
if (root.classList.contains('seen') || reduce) { requestAnimationFrame(ready); }
else {
  const count = $('.loader__count'), t0 = performance.now(), dur = 1300;
  lenis?.stop();
  (function tick(now) {
    const p = clamp((now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    count.textContent = String(Math.round(e * 100)).padStart(3, '0');
    if (p < 1) requestAnimationFrame(tick); else { lenis?.start(); ready(); }
  })(t0);
}

/* ---------- Menu ---------- */
const burger = $('.burger'), menu = $('#menu');
function closeMenu() { root.classList.remove('menu-open'); if (burger) burger.setAttribute('aria-expanded', 'false'); lenis?.start(); }
if (burger && menu) {
burger.addEventListener('click', () => {
  const open = root.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', String(open));
  open ? lenis?.stop() : lenis?.start();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// Hovered (or focused) link drives the art: its band of the Geo K, the big index, its headline.
const menuList = $('.menu__list'), tilt = $('.menu__tilt');
const homeIdx = menu.dataset.hover;
const setHover = (e) => { const a = e.target.closest('a[data-i]'); if (a) menu.dataset.hover = a.dataset.i; };
menuList.addEventListener('pointerover', setHover);
menuList.addEventListener('focusin', setHover);
menuList.addEventListener('pointerleave', () => { menu.dataset.hover = homeIdx; });
menuList.addEventListener('focusout', (e) => { if (!menuList.contains(e.relatedTarget)) menu.dataset.hover = homeIdx; });
// Tap/click "ignite": play the choice out, then navigate (the view transition takes it from the accent flood).
const FLOOD = false; // true = salmon takeover screen with the big index before navigating
if (!reduce) {
  if (!FLOOD) menu.classList.add('no-flood');
  $$('a[data-i]', menuList).forEach((a) => {
    const b = $('b', a);
    a.setAttribute('aria-label', b.textContent);
    b.innerHTML = [...b.textContent].map((c, k) => `<span class="ch" style="--k:${k}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  });
  menu.insertAdjacentHTML('beforeend', '<i class="menu__tap" aria-hidden="true"></i><div class="menu__go" aria-hidden="true"><div class="menu__go-in"><span class="menu__go-n display"><span></span></span><svg class="menu__go-mark"><use href="#mark"/></svg></div></div>');
  const goNum = $('.menu__go-n span', menu), go = $('.menu__go', menu), bigNum = $('.menu__num', menu);
  const resetGo = () => { menu.classList.remove('is-going'); root.classList.remove('menu-going'); $$('.is-picked', menuList).forEach((li) => li.classList.remove('is-picked')); menu.dataset.hover = homeIdx; };
  menuList.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-i]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (menu.classList.contains('is-going')) return;
    const r = a.getBoundingClientRect();
    const x = e.detail ? e.clientX : r.left + r.width / 2, y = e.detail ? e.clientY : r.top + r.height / 2;
    menu.style.setProperty('--x', x + 'px'); menu.style.setProperty('--y', y + 'px');
    menu.dataset.hover = a.dataset.i;
    goNum.textContent = $('.menu__n > span', a).textContent;
    // Desktop shows the big outlined index: the flood's number fills that exact slot, same size.
    const nb = bigNum.offsetParent ? bigNum.getBoundingClientRect() : null;
    go.classList.toggle('is-aligned', !!nb);
    if (nb) {
      const cs = getComputedStyle(bigNum), mb = menu.getBoundingClientRect();
      go.style.setProperty('--nl', nb.left - mb.left + 'px'); go.style.setProperty('--nt', nb.top - mb.top + 'px');
      go.style.setProperty('--nfs', cs.fontSize); go.style.setProperty('--nlh', cs.lineHeight);
    }
    a.parentElement.classList.add('is-picked');
    menu.classList.add('is-going'); if (FLOOD) root.classList.add('menu-going');
    stage?.impulse(6);
    setTimeout(() => {
      if (a.hasAttribute('aria-current')) { closeMenu(); goTo('#top'); setTimeout(resetGo, 800); }
      else location.href = a.href;
    }, FLOOD ? 2000 : 1250);
  });
  // Coming back via the back button restores this page from cache mid-animation: put it back.
  addEventListener('pageshow', (e) => { if (e.persisted) { resetGo(); closeMenu(); } });
}
if (fine && !reduce) menu.addEventListener('pointermove', (e) => {
  tilt.style.setProperty('--ry', ((e.clientX / innerWidth) * 2 - 1) * 14 + 'deg');
  tilt.style.setProperty('--rx', ((e.clientY / innerHeight) * 2 - 1) * -8 + 'deg');
}, { passive: true });
}

/* ---------- Reveal once ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach((el) => io.observe(el));

/* ---------- Creed word reel (双语同步) ---------- */
const reels = $$('.swap__reel');
if (reels.length && !reduce) {
  let i = 0; const n = reels[0].children.length;
  const stepOf = (r) => r.children[0].getBoundingClientRect().height || parseFloat(getComputedStyle(r.children[0]).height) || 0;
  setInterval(() => {
    i = (i + 1) % n;
    reels.forEach((r) => { r.style.transform = `translateY(${-((i % r.children.length) * stepOf(r))}px)`; });
  }, 1700);
}

/* ---------- Scroll-scrubbed statement ---------- */
const scrub = $('[data-scrub]');
let words = [];
if (scrub) {
  const hl = /工具|业务|时间|重复|客户|困扰|软件|程序|问题|方法|经验|作品|提效|真实|销售|代码|文章|故事|交付|DeepSeek|CRM|小程序|微信|SOP|AI|agent|workflow|stories|visual/i;
  const seg = new Intl.Segmenter('zh', { granularity: 'word' });
  scrub.innerHTML = [...seg.segment(scrub.textContent.trim())].map((s) => {
    const t = s.segment.trim();
    if (!t) return s.segment; /* 保留空格，保证 DEEPSEEK V2.5 之类的拉丁词距 */
    return `<span class="w${hl.test(t) ? ' hl' : ''}">${t}</span>`;
  }).join('');
  words = $$('.w', scrub);
}

/* ---------- Pointer ---------- */
const cursor = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
let rx = state.px, ry = state.py;
if (fine) {
  root.classList.add('has-cursor');
  addEventListener('pointermove', (e) => {
    state.px = e.clientX; state.py = e.clientY;
    state.mx = (e.clientX / innerWidth) * 2 - 1; state.my = -((e.clientY / innerHeight) * 2 - 1);
    root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });
  addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.addEventListener('pointerover', (e) => {
    const lab = e.target.closest('[data-cursor]'), link = e.target.closest('a, button'), text = e.target.closest('input, textarea');
    cursor.classList.toggle('is-label', !!lab); cursor.classList.toggle('is-link', !lab && !!link); cursor.classList.toggle('is-text', !!text);
    cursor.classList.toggle('is-small', !!e.target.closest('.theme'));
    if (lab) label.textContent = lab.dataset.cursor;
  });

  // Magnetic elements
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const b = el.getBoundingClientRect();
      el.style.transition = 'transform .15s ease-out';
      el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .32}px, ${(e.clientY - b.top - b.height / 2) * .32}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transition = 'transform .7s cubic-bezier(.2,1.6,.3,1)'; el.style.transform = ''; });
  });

  // 3D tilt cards with tracked glare
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      el.style.setProperty('--ry', (x - .5) * 22 + 'deg'); el.style.setProperty('--rx', (.5 - y) * 18 + 'deg');
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });
}

/* ---------- Services: direction-aware fill, click-through to the form ---------- */
$$('.svc__row').forEach((row) => {
  const fill = $('.svc__fill', row);
  const side = (e) => (e.clientY < row.getBoundingClientRect().top + row.offsetHeight / 2 ? '50% 0%' : '50% 100%');
  row.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    fill.style.transition = 'none'; fill.style.transformOrigin = side(e); void fill.offsetWidth; fill.style.transition = '';
    row.classList.add('is-hot'); stage?.impulse(3.5);
  });
  row.addEventListener('pointerleave', (e) => { fill.style.transformOrigin = side(e); row.classList.remove('is-hot'); });
});
$$('.detail').forEach((d) => d.addEventListener('pointerenter', () => stage?.impulse(3)));

/* ---------- Contact form: no email backend yet, say so honestly ---------- */
const form = $('.form'), note = $('.form__note');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (note) note.textContent = '收到！但我还没接邮件后端——打电话更快：155 3740 9718';
});

/* ---------- Clock (Beijing) ---------- */
const clock = $('.clock'), fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
const tickClock = () => { clock.textContent = fmt.format(new Date()); };
tickClock(); setInterval(tickClock, 1000);
$('.year').textContent = new Date().getFullYear();

/* ---------- Per-frame ---------- */
const bar = $('.progress i'), nav = $('.nav'), track = $('.marquee__track');
const letters = $$('.hero__title .ch'), title = $('.hero__title');
// Rail is built from whatever sections the current page has
const railEl = $('.rail');
const rail = $$('[data-rail][id]').map((el) => {
  const a = document.createElement('a');
  a.href = '#' + el.id; a.innerHTML = `<span class="mono">${el.dataset.rail}</span>`;
  a.addEventListener('click', (e) => { e.preventDefault(); goTo(el); });
  railEl.append(a); return { a, el };
});
let centers = [], sectionTops = [], lastScroll = state.scroll, mq = 0, half = 0;
const lscale = letters.map(() => 1);
let touchX = 0, touchT = -1e9;
if (!fine) {
  const onTouch = (e) => { touchX = e.clientX; touchT = performance.now(); };
  addEventListener('pointerdown', onTouch, { passive: true });
  addEventListener('pointermove', onTouch, { passive: true });
}

// "Oh... &" safe zone, measured in title coords at the title's current translate (tx/ty), so frame() can follow the parallax
const too = $('.hero__too');
let hole = null, titleTx = 0, titleTy = 0;
function measureHole() {
  if (!too || !title) return;
  const a = too.getBoundingClientRect(), b = title.getBoundingClientRect();
  const tr = getComputedStyle(too).transform, dy = tr && tr !== 'none' ? new DOMMatrix(tr).f : 0; // ignore the reveal's translateY
  hole = { x: a.left - b.left, y: a.top - dy - b.top, tx: titleTx, ty: titleTy };
  title.style.setProperty('--hw', a.width + 'px'); title.style.setProperty('--hh', a.height + 'px');
  placeHole();
}
function placeHole() {
  if (!hole) return;
  title.style.setProperty('--hx', (hole.x - (titleTx - hole.tx)).toFixed(1) + 'px');
  title.style.setProperty('--hy', (hole.y - (titleTy - hole.ty)).toFixed(1) + 'px');
}
if (too) new ResizeObserver(measureHole).observe(too);

/* ---------- Zigzag timeline (关于我 · 经历模块) ---------- */
const zigs = $$('.zig');
function layoutZigs() {
  const wide = innerWidth > 900;
  zigs.forEach((z) => {
    const right = $('.zig__col--r', z);
    const firstL = $('.zig__col--l .exp-item', z);
    if (!right || !firstL) return;
    const off = wide ? Math.round(firstL.offsetHeight / 2) + 'px' : '';
    if (right.style.paddingTop !== off) right.style.paddingTop = off;
  });
}
function drawZigs() {
  zigs.forEach((z) => {
    const line = $(':scope > .zig__line', z);
    if (!line) return;
    const lr = line.getBoundingClientRect();
    const items = [...z.querySelectorAll('.exp-item')].sort((a, b) => (parseFloat(getComputedStyle(a).getPropertyValue('--o')) || 0) - (parseFloat(getComputedStyle(b).getPropertyValue('--o')) || 0));
    const pts = [];
    items.forEach((it) => {
      const d = $('.zig__dot', it); if (!d) return;
      const r = d.getBoundingClientRect();
      pts.push({ x: r.left + r.width / 2 - lr.left, y: r.top + r.height / 2 - lr.top });
    });
    if (pts.length < 2) { line.innerHTML = ''; return; }
    const w = lr.width, h = lr.height;
    line.setAttribute('viewBox', `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
    let dd = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dy = b.y - a.y;
      const s = (i % 2 ? 1 : -1) * Math.min(34, 18 + Math.abs(dy) * .06);
      dd += ` C ${(a.x + s).toFixed(1)} ${(a.y + dy * .36).toFixed(1)}, ${(b.x + s).toFixed(1)} ${(b.y - dy * .36).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    line.innerHTML = `<path d="${dd}"/>`;
  });
}

function measure() {
  measureHole();
  layoutZigs();
  drawZigs();
  centers = letters.map((l) => { const b = l.getBoundingClientRect(); return b.left + b.width / 2; });
  sectionTops = rail.map(({ el }) => el.getBoundingClientRect().top + scrollY);
  half = track ? track.scrollWidth / 2 + innerWidth * .02 : 0;
  state.docH = root.scrollHeight;
  stage?.measure();
}
addEventListener('resize', measure);
addEventListener('load', measure);
document.fonts?.ready.then(measure);
new ResizeObserver(measure).observe(document.body);
measure();

function frame(t) {
  lenis?.raf(t);
  const sc = state.scroll, vh = innerHeight;

  // cursor
  if (fine) {
    rx = lerp(rx, state.px, .18); ry = lerp(ry, state.py, .18);
    dot.style.transform = `translate(${state.px}px, ${state.py}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
  }

  // progress + nav hide/show
  bar.style.transform = `scaleX(${clamp(sc / Math.max(1, state.docH - vh))})`;
  if (Math.abs(sc - lastScroll) > 4) { nav.classList.toggle('is-hidden', sc > lastScroll && sc > vh * .6); lastScroll = sc; }

  // hero letters stretch toward the cursor (only while the hero is on screen)
  // touch screens have no hover: follow a finger while it's down, otherwise a slow sweep across the word
  if (title && sc < vh) {
    let hx = state.px, hy = state.py;
    if (!fine) {
      if (t - touchT < 1200) { hx = touchX; hy = vh / 2; }
      else { hx = innerWidth * (.5 - .62 * Math.cos(t / 1700)); hy = vh / 2; }
    }
    letters.forEach((l, i) => {
      const d = (hx - centers[i]) / (innerWidth * .13);
      const target = !reduce ? 1 + .1 * Math.exp(-d * d) * clamp(1 - Math.abs(hy - vh / 2) / vh) * 1.6 : 1;
      lscale[i] = lerp(lscale[i], target, .12);
      l.style.transform = `scaleY(${lscale[i].toFixed(4)})`;
    });
    titleTx = state.mx * -10; titleTy = sc * .18;
    title.style.translate = `${titleTx}px ${titleTy}px`;
    placeHole();
  }

  // marquee: drifts on its own, scroll velocity pushes it (and reverses it)
  if (track && !reduce) {
    mq -= .8 + state.vel * .45;
    if (mq <= -half) mq += half; if (mq > 0) mq -= half;
    /* 中文描边字形在 skewX 下笔画会互相穿插，去掉速度倾斜只保留平移 */
    track.style.transform = `translateX(${mq}px)`;
  }

  // scrubbed statement
  if (words.length && !reduce) {
    const b = scrub.getBoundingClientRect();
    if (b.top < vh && b.bottom > -vh) {
      const p = clamp((vh * .82 - b.top) / (b.height + vh * .2)), n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
  }

  // rail
  let active = 0;
  sectionTops.forEach((top, i) => { if (sc + vh * .5 >= top) active = i; });
  rail.forEach(({ a }, i) => a.classList.toggle('is-active', i === active));

  if (!document.hidden) stage?.render(t);
  state.vel *= lenis ? 1 : .9;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

