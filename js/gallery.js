/* SeeK · 作品展示图册：列表缩略图 + 全屏灯箱 */
(() => {
  const GALLERIES = {
    'easy-crm': [
      { f: '01-dashboard.jpg', cap: '仪表盘 · 经营数据总览' },
      { f: '02-customers.jpg', cap: '客户管理 · 多维筛选与权限' },
      { f: '03-opportunities.jpg', cap: '销售机会 · 阶段与赢率跟进' },
      { f: '04-reports.jpg', cap: '统计报表 · 趋势与分布' },
      { f: '05-services.jpg', cap: '服务工单 · 客诉与回访' },
      { f: '06-login.jpg', cap: '登录页 · 角色权限入口' },
    ],
    'b2b-leadradar': [
      { f: '01-list.jpg', cap: '线索库 · 演示数据' },
      { f: '02-find.jpg', cap: '智能获客 · 目标行业与地域' },
      { f: '03-add.jpg', cap: '新增线索' },
      { f: '04-followups.jpg', cap: '待跟进线索' },
      { f: '05-pitch.jpg', cap: '触达文案 · 开发信生成' },
      { f: '06-settings.jpg', cap: '设置 · 搜索源与密钥' },
      { f: '07-about.jpg', cap: '使用说明' },
    ],
    'hooker': [
      { f: '01-home.jpg', cap: '首页 · 功能矩阵' },
      { f: '02-scripts.jpg', cap: '话术库 · 评论 / 私信话术' },
      { f: '03-collect.jpg', cap: '采集 · 获客记录' },
      { f: '04-settings.jpg', cap: '设置 · 功能入口' },
    ],
    'bilibili-predictor': [
      { f: '01-gate.jpg', cap: '入口 · 配置 API Key' },
      { f: '02-workspace.jpg', cap: '预测工作台 · 稿件填写' },
      { f: '03-settings.jpg', cap: 'AI 服务商设置' },
    ],
    'marketing-workflow': [
      { f: '01-form01.jpg', cap: '今日数据复盘 · 一键提取' },
      { f: '02-form02.jpg', cap: '每周组内复盘 · 一键提取' },
      { f: '03-form05.jpg', cap: '物料确认 · 一键提取' },
      { f: '04-db.jpg', cap: '活动数据库 · 一张表管理' },
      { f: '05-home.jpg', cap: '使用说明' },
    ],
    'live-danmu-ai': [
      { f: '01-console.jpg', cap: '控制台 · 直播弹幕接入' },
      { f: '02-library.jpg', cap: '话术库 · 意图与话术' },
      { f: '03-ai.jpg', cap: 'AI 与主播 · 回复改写' },
      { f: '04-hook.jpg', cap: '无人直播接口 · HTTP API' },
      { f: '05-records.jpg', cap: '回复记录 · 回放与导出' },
      { f: '06-mobile.jpg', cap: '移动端适配' },
    ],
  };
  const SRC = 'assets/gallery/';
  const cards = [...document.querySelectorAll('.dgal[data-gallery]')].filter((b) => GALLERIES[b.dataset.gallery]);
  if (!cards.length) return;

  // 给每个展示图册注入叠放的缩略图（标准 4 张：第 1 张在左下最上层，依次向右上错开、层级递减并在后）+ 数量胶囊
  cards.forEach((btn) => {
    const gid = btn.dataset.gallery;
    const shots = GALLERIES[gid];
    const pack = btn.querySelector('.dgal__pack');
    if (!pack || pack.querySelector('img')) return;
    const deck = pack.querySelector('.dgal__deck') || pack;
    const list = shots.slice(0, 4);
    const n = list.length;
    const stepX = n > 1 ? 34 / (n - 1) : 0;
    const tiles = [];
    list.forEach((s, i) => {
      const tile = document.createElement('span');
      tile.className = 'dgal__shot';
      tile.style.left = (i * stepX).toFixed(2) + '%';
      const img = document.createElement('img');
      img.src = SRC + gid + '/' + s.f;
      img.alt = '';
      img.loading = 'lazy';
      img.className = 'dgal__pk';
      tile.appendChild(img);
      deck.appendChild(tile);
      tiles.push(tile);
    });
    // 竖直方向：第 1 张贴底（左下），后面的依次向上错开，铺满 deck 的剩余高度
    const place = () => {
      const h = deck.clientHeight;
      const t = tiles[0] ? tiles[0].offsetHeight : 0;
      const rise = Math.max(0, h - t);
      tiles.forEach((tile, i) => {
        tile.style.bottom = (n > 1 ? (rise * i) / (n - 1) : 0).toFixed(2) + 'px';
      });
    };
    place();
    requestAnimationFrame(place);
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(place);
      ro.observe(deck);
    }
    let cnt = pack.querySelector('.dgal__cnt');
    if (!cnt) {
      const t = btn.querySelector('.dgal__t');
      if (t) {
        cnt = document.createElement('span');
        cnt.className = 'dgal__cnt mono';
        t.appendChild(cnt);
      }
    }
    if (cnt) cnt.textContent = shots.length + ' 张';
  });

  // 灯箱 DOM（全局唯一）
  const glb = document.createElement('div');
  glb.className = 'glb';
  glb.id = 'glb';
  glb.setAttribute('role', 'dialog');
  glb.setAttribute('aria-modal', 'true');
  glb.setAttribute('aria-label', '作品展示图册');
  glb.setAttribute('aria-hidden', 'true');
  glb.innerHTML = `
    <div class="glb__bar">
      <div class="glb__title"><b></b><span></span></div>
      <button class="glb__close" type="button" aria-label="关闭图册" data-cursor="关闭">✕</button>
    </div>
    <div class="glb__stage">
      <button class="glb__nav glb__nav--prev" type="button" aria-label="上一张" data-cursor="上一张">←</button>
      <img alt="">
      <button class="glb__nav glb__nav--next" type="button" aria-label="下一张" data-cursor="下一张">→</button>
    </div>
    <div class="glb__foot"><p class="glb__cap"></p><span class="glb__count mono"></span></div>
    <div class="glb__thumbs"></div>`;
  document.body.appendChild(glb);

  const elTitle = glb.querySelector('.glb__title b');
  const elSub = glb.querySelector('.glb__title span');
  const elClose = glb.querySelector('.glb__close');
  const elImg = glb.querySelector('.glb__stage img');
  const elPrev = glb.querySelector('.glb__nav--prev');
  const elNext = glb.querySelector('.glb__nav--next');
  const elCap = glb.querySelector('.glb__cap');
  const elCount = glb.querySelector('.glb__count');
  const elThumbs = glb.querySelector('.glb__thumbs');

  let cur = { id: '', shots: [], idx: 0, label: '', lastFocus: null };

  function pad(n) { return String(n).padStart(2, '0'); }

  // 把当前图片的实际显示宽度写进 --imgw，供左右切换按钮贴近图片两侧
  function syncImg() {
    const r = elImg.getBoundingClientRect();
    if (r.width > 0) glb.style.setProperty('--imgw', r.width.toFixed(1) + 'px');
  }
  elImg.addEventListener('load', syncImg);
  window.addEventListener('resize', syncImg);

  function render() {
    const { id, shots, idx, label } = cur;
    if (!shots.length) return;
    const s = shots[idx];
    elImg.src = SRC + id + '/' + s.f;
    elImg.alt = label + ' · ' + s.cap;
    requestAnimationFrame(syncImg);
    elCap.textContent = s.cap;
    elCount.textContent = pad(idx + 1) + ' / ' + pad(shots.length);
    [...elThumbs.children].forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });
    const active = elThumbs.children[idx];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    const next = shots[(idx + 1) % shots.length];
    if (next) { const pre = new Image(); pre.src = SRC + id + '/' + next.f; }
  }

  function go(step) {
    if (!cur.shots.length) return;
    cur.idx = (cur.idx + step + cur.shots.length) % cur.shots.length;
    render();
  }

  function buildThumbs() {
    elThumbs.innerHTML = '';
    cur.shots.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', '查看第 ' + (i + 1) + ' 张：' + s.cap);
      const img = document.createElement('img');
      img.src = SRC + cur.id + '/' + s.f;
      img.alt = '';
      img.loading = 'lazy';
      b.appendChild(img);
      b.addEventListener('click', () => { cur.idx = i; render(); });
      elThumbs.appendChild(b);
    });
  }

  function open(gid, btn) {
    const shots = GALLERIES[gid];
    if (!shots || !shots.length) return;
    const art = btn.closest('.detail');
    const en = (art && art.querySelector('h3 .en') ? art.querySelector('h3 .en').textContent : gid).trim();
    const cn = (art && art.querySelector('h3 .cn') ? art.querySelector('h3 .cn').textContent : '').trim();
    cur = { id: gid, shots, idx: 0, label: cn || en, lastFocus: document.activeElement };
    elTitle.textContent = en;
    elSub.textContent = (cn ? cn + ' · ' : '') + '展示图册 · ' + shots.length + ' 张';
    buildThumbs();
    render();
    glb.classList.add('is-open');
    glb.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('glb-lock');
    elClose.focus({ preventScroll: true });
  }

  function close() {
    glb.classList.remove('is-open');
    glb.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('glb-lock');
    if (cur.lastFocus && cur.lastFocus.focus) cur.lastFocus.focus({ preventScroll: true });
  }

  cards.forEach((btn) => btn.addEventListener('click', () => open(btn.dataset.gallery, btn)));
  elClose.addEventListener('click', close);
  elPrev.addEventListener('click', () => go(-1));
  elNext.addEventListener('click', () => go(1));
  glb.querySelector('.glb__stage').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) close();
  });
  glb.addEventListener('wheel', (e) => { e.preventDefault(); }, { passive: false });
  glb.addEventListener('touchmove', (e) => {
    if (glb.classList.contains('is-open') && !(e.target.closest && e.target.closest('.glb__thumbs'))) e.preventDefault();
  }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (!glb.classList.contains('is-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); return; }
    if (e.key === 'Tab') {
      const f = [...glb.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
