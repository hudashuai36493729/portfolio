(function () {
  'use strict';

  /* ---------- 渐显 / 描边触发 ---------- */
  var animateTargets = document.querySelectorAll('.hero, .section-title, .work-module, .about-card, .award-card, .tl-item, .skill-card, .article-card');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  animateTargets.forEach(function (el) { io.observe(el); });

  /* ---------- 作品模块 → 弹窗 ---------- */
  var cards = document.querySelectorAll('.work-module');
  var modals = document.querySelectorAll('.modal');

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  var modalIdMap = {
    crm: 'modal-crm',
    b2b: 'modal-b2b',
    hooker: 'modal-hooker',
    study: 'modal-study',
    bilibili: 'modal-bilibili',
    workflow: 'modal-workflow'
  };

  cards.forEach(function (card) {
    var activate = function () {
      var id = modalIdMap[card.dataset.project];
      if (id) openModal(id);
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  /* ---------- 我的经历卡片 → 弹窗 ---------- */
  var tlCards = document.querySelectorAll('.tl-card[data-tl]');
  var tlIdMap = {
    haoxianglai: 'modal-tl-haoxianglai',
    xingyouheng: 'modal-tl-xingyouheng',
    shengwu: 'modal-tl-shengwu',
    bangni: 'modal-tl-bangni',
    zhongyou: 'modal-tl-zhongyou',
    shetuan: 'modal-tl-shetuan'
  };

  tlCards.forEach(function (card) {
    var activateTl = function () {
      var id = tlIdMap[card.dataset.tl];
      if (id) openModal(id);
    };
    card.addEventListener('click', activateTl);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateTl();
      }
    });
  });

  /* 关闭：点 ✕ / 点遮罩 / 按 Esc */
  document.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', function () {
      var modal = el.closest('.modal');
      if (modal) closeModal(modal);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var open = document.querySelector('.modal.is-open');
      if (open) closeModal(open);
    }
  });

  /* 弹窗内按钮点击后自动关闭（doc 链接） */
  modals.forEach(function (modal) {
    var link = modal.querySelector('.modal-actions a');
    if (link) link.addEventListener('click', function () { closeModal(modal); });
  });
})();

/* =====================================================
   交互式量化线场 —— 作品右侧图案
   每个 .work-logo 是一块 Canvas 线场：悬停出现径向弹簧脉冲、
   检测框扫描与坐标提示；点击仍由作品模块打开详情弹窗。
   引擎改编自 stylekit.top「Identity, in lines.」，六个路径为本项目原创。
   ===================================================== */
(function () {
  'use strict';
  var GRID = 60;
  var COUNT = GRID * GRID;
  var WIDTHS = [0.38, 1.12, 2.28, 3.80];
  var ALPHAS = [0.15, 0.64, 0.93, 1];
  var BRANDS = {
    crm: { ink: "#2b2b28", detection: "#267dff", seed: 7, scale: 0.82, path: "M12 2.2 C8 2.2 4.6 5.6 4.6 9.8 C4.6 14.2 12 22.3 12 22.3 C12 22.3 19.4 14.2 19.4 9.8 C19.4 5.6 16 2.2 12 2.2 Z M12 6 A3 3 0 1 0 12 12 A3 3 0 1 0 12 6 Z" },
    b2b: { ink: "#c2dcff", detection: "#91dcff", seed: 23, scale: 0.80, path: "M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 Z M12 5.5 A6.5 6.5 0 1 1 12 18.5 A6.5 6.5 0 1 1 12 5.5 Z M12 8 A4 4 0 1 1 12 16 A4 4 0 1 1 12 8 Z M12 10 A2 2 0 1 1 12 14 A2 2 0 1 1 12 10 Z M12 11.1 A0.9 0.9 0 1 1 12 12.9 A0.9 0.9 0 1 1 12 11.1 Z" },
    hooker: { ink: "#d9403c", detection: "#3d7fd6", seed: 47, scale: 0.80, path: "M8 2 L16 2 L16 15 C16 20.5 12 22.5 7 21 C3.5 19.8 2.5 17 2.5 14.5 L6 14.5 C6 16 7 17.5 9 17.5 C11.5 17.5 12.5 16 12.5 14.5 L12.5 5.5 L8 5.5 Z" },
    study: { ink: "#1f6e63", detection: "#0d8a72", seed: 61, scale: 0.82, path: "M12 6 C10.5 4.5 7 3.5 3 3.5 L3 18.5 C7 18.5 10.5 19.5 12 21 C13.5 19.5 17 18.5 21 18.5 L21 3.5 C17 3.5 13.5 4.5 12 6 Z" },
    bilibili: { ink: "#d94f3d", detection: "#2f7dff", seed: 37, scale: 0.80, path: "M7 6.5 C5.6 6.5 4.5 7.6 4.5 9 L4.5 15 C4.5 16.4 5.6 17.5 7 17.5 L17 17.5 C18.4 17.5 19.5 16.4 19.5 15 L19.5 9 C19.5 7.6 18.4 6.5 17 6.5 Z M8.5 6.3 L7 6.3 L4 1.5 L5.5 1.5 Z M15.5 6.3 L17 6.3 L20 1.5 L18.5 1.5 Z M7.5 9.5 L11.5 9.5 C11.8 9.5 12 9.7 12 10 L12 11 C12 11.3 11.8 11.5 11.5 11.5 L7.5 11.5 C7.2 11.5 7 11.3 7 11 L7 10 C7 9.7 7.2 9.5 7.5 9.5 Z M12.5 9.5 L16.5 9.5 C16.8 9.5 17 9.7 17 10 L17 11 C17 11.3 16.8 11.5 16.5 11.5 L12.5 11.5 C12.2 11.5 12 11.3 12 11 L12 10 C12 9.7 12.2 9.5 12.5 9.5 Z M8.5 14.6 C9.5 16.2 14.5 16.2 15.5 14.6 L15.5 14 C14.5 15.4 9.5 15.4 8.5 14 Z" },
    workflow: { ink: "#1d7a67", detection: "#16a085", seed: 83, scale: 0.80, path: "M5.5 3.5 A1.5 1.5 0 1 1 5.5 6.5 A1.5 1.5 0 1 1 5.5 3.5 Z M12 2 A1.5 1.5 0 1 1 12 5 A1.5 1.5 0 1 1 12 2 Z M18.5 3.5 A1.5 1.5 0 1 1 18.5 6.5 A1.5 1.5 0 1 1 18.5 3.5 Z M3.5 10 L20.5 10 L13.5 16 L13.5 21 L10.5 21 L10.5 16 Z M6 11.4 L18 11.4 L13.7 15 L10.3 15 Z M8.5 21 L15.5 21 L12 24 Z" }
  };

  var raf = 0;
  var lastTime = 0;
  var clock = 0;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var playing = !reducedMotion.matches;

  function sampleLogo(brand) {
    var supersampling = 5;
    var side = GRID * supersampling;
    var scratch = document.createElement("canvas");
    scratch.width = side;
    scratch.height = side;
    var context = scratch.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas 2D is unavailable.");
    context.fillStyle = "#000";
    context.fillRect(0, 0, side, side);
    var scale = side * brand.scale / 24;
    context.translate(side / 2, side / 2);
    context.scale(scale, scale);
    context.translate(-12, -12);
    context.fillStyle = "#fff";
    context.fill(new Path2D(brand.path), "evenodd");
    var pixels = context.getImageData(0, 0, side, side).data;
    var luminance = new Float32Array(COUNT);
    for (var y = 0; y < GRID; y += 1) {
      for (var x = 0; x < GRID; x += 1) {
        var sum = 0;
        for (var sy = 0; sy < supersampling; sy += 1) {
          for (var sx = 0; sx < supersampling; sx += 1) {
            var index = ((y * supersampling + sy) * side + x * supersampling + sx) * 4;
            sum += (0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2]) / 255;
          }
        }
        luminance[y * GRID + x] = sum / (supersampling * supersampling);
      }
    }
    scratch.width = 0;
    scratch.height = 0;
    return luminance;
  }

  function splatSignal(field, x, y, value) {
    var left = Math.floor(x);
    var top = Math.floor(y);
    var fx = x - left;
    var fy = y - top;
    var signal = Math.max(0, Math.min(1, value));
    for (var row = 0; row < 2; row += 1) {
      var gy = top + row;
      if (gy < 0 || gy >= GRID) continue;
      for (var col = 0; col < 2; col += 1) {
        var gx = left + col;
        if (gx < 0 || gx >= GRID) continue;
        field[gy * GRID + gx] += signal * (col ? fx : 1 - fx) * (row ? fy : 1 - fy);
      }
    }
  }

  function detectRegions(luminance, previous) {
    previous = previous || [];
    var stride = GRID + 1;
    var integral = new Float64Array(stride * stride);
    for (var y = 1; y <= GRID; y += 1) {
      var row = 0;
      for (var x = 1; x <= GRID; x += 1) {
        row += Math.min(1, luminance[(y - 1) * GRID + x - 1]);
        integral[y * stride + x] = integral[(y - 1) * stride + x] + row;
      }
    }
    var candidates = [];
    var side = 7;
    var brightest = 0;
    for (var cy = 2; cy <= GRID - side - 2; cy += 1) {
      for (var cx = 2; cx <= GRID - side - 2; cx += 1) {
        var sum = integral[(cy + side) * stride + cx + side] - integral[cy * stride + cx + side] - integral[(cy + side) * stride + cx] + integral[cy * stride + cx];
        var score = Math.max(0, Math.min(1, sum / (side * side)));
        var px = cx - 1;
        var py = cy - 1;
        var nearest = Infinity;
        for (var r = 0; r < previous.length; r += 1) {
          var region = previous[r];
          if (!region.fadingOut) nearest = Math.min(nearest, (px - (region.pending ? region.pending.x : region.targetX)) ** 2 + (py - (region.pending ? region.pending.y : region.targetY)) ** 2);
        }
        var rank = score + 0.025 * Math.exp(-nearest / 128);
        candidates.push({ x: px, y: py, w: side + 2, h: side + 2, score: score, rank: rank });
        brightest = Math.max(brightest, score);
      }
    }
    if (brightest < 0.04) return [];
    candidates.sort(function (a, b) { return b.rank - a.rank || b.score - a.score || a.y - b.y || a.x - b.x; });
    var selected = [];
    var threshold = brightest * 0.48;
    var distances = [16, 12];
    for (var d = 0; d < distances.length; d += 1) {
      var distance = distances[d];
      for (var i = 0; i < candidates.length; i += 1) {
        if (selected.length === 3) break;
        var candidate = candidates[i];
        if (candidate.score < threshold) continue;
        if (selected.every(function (region) { return Math.hypot(region.x - candidate.x, region.y - candidate.y) >= distance; })) selected.push(candidate);
      }
      if (selected.length >= 2) break;
    }
    return selected.slice(0, 3);
  }

  function matchRegions(previous, candidates) {
    var remaining = new Set(candidates);
    var matched = [];
    var lost = [];
    previous.forEach(function (region) {
      var closest = null;
      var distance = 12;
      remaining.forEach(function (candidate) {
        var nextDistance = Math.hypot(candidate.x - (region.pending ? region.pending.x : region.targetX), candidate.y - (region.pending ? region.pending.y : region.targetY));
        if (nextDistance <= distance) { closest = candidate; distance = nextDistance; }
      });
      if (closest) {
        remaining.delete(closest);
        matched.push(region.pending
          ? Object.assign({}, region, { pending: closest, fadingOut: false })
          : Object.assign({}, closest, { x: region.x, y: region.y, targetX: closest.x, targetY: closest.y, vx: region.vx || 0, vy: region.vy || 0, opacity: region.opacity === undefined ? 1 : region.opacity, fadingOut: false }));
      } else {
        lost.push(matched.length);
        matched.push(Object.assign({}, region, { pending: null, fadingOut: true, opacity: region.opacity === undefined ? 1 : region.opacity }));
      }
    });
    remaining.forEach(function (candidate) {
      var slot = lost.shift();
      if (slot !== undefined) matched[slot] = Object.assign({}, matched[slot], { pending: candidate, fadingOut: false });
      else if (matched.length < 3) matched.push(Object.assign({}, candidate, { targetX: candidate.x, targetY: candidate.y, vx: 0, vy: 0, opacity: 0 }));
    });
    return matched;
  }

  function advanceRegions(regions, dt, animate) {
    for (var index = regions.length - 1; index >= 0; index -= 1) {
      var region = regions[index];
      if (region.opacity === undefined) region.opacity = 1;
      var retiring = region.pending || region.fadingOut;
      region.opacity += ((retiring ? 0 : 1) - region.opacity) * (animate ? 1 - Math.exp(-dt * 16) : 1);
      if (retiring && region.opacity < 0.04) {
        if (region.pending) {
          var next = region.pending;
          Object.assign(region, next, { x: next.x, y: next.y, targetX: next.x, targetY: next.y, vx: 0, vy: 0, opacity: animate ? 0 : 1, pending: null, fadingOut: false });
        } else {
          regions.splice(index, 1);
          continue;
        }
      }
      if (!animate) {
        region.x = region.targetX; region.y = region.targetY;
        region.vx = 0; region.vy = 0;
        continue;
      }
      region.vx = region.vx || 0; region.vy = region.vy || 0;
      var steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      var step = dt / steps;
      for (var substep = 0; substep < steps; substep += 1) {
        region.vx += ((region.targetX - region.x) * 144 - region.vx * 24) * step;
        region.vy += ((region.targetY - region.y) * 144 - region.vy * 24) * step;
        region.x += region.vx * step;
        region.y += region.vy * step;
      }
      if (Math.hypot(region.x - region.targetX, region.y - region.targetY) < 0.002 && Math.hypot(region.vx, region.vy) < 0.02) {
        region.x = region.targetX; region.y = region.targetY;
        region.vx = 0; region.vy = 0;
      }
    }
  }

  function regionBox(region, plotX, plotY, cell) {
    var gridX = Math.max(0, Math.min(GRID - region.w, region.x));
    var gridY = Math.max(0, Math.min(GRID - region.h, region.y));
    return { x: plotX + gridX * cell, y: plotY + gridY * cell, w: region.w * cell, h: region.h * cell, gridX: gridX, gridY: gridY, opacity: region.opacity === undefined ? 1 : region.opacity };
  }

  var noiseLattice = new Float32Array(128 * 128);
  var randomState = 7319;
  for (var ni = 0; ni < noiseLattice.length; ni += 1) {
    randomState ^= randomState << 13;
    randomState ^= randomState >>> 17;
    randomState ^= randomState << 5;
    noiseLattice[ni] = (randomState >>> 0) / 4294967295 * 2 - 1;
  }
  function noise(x, y) {
    var ix = Math.floor(x);
    var iy = Math.floor(y);
    var fx = x - ix;
    var fy = y - iy;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    var a = noiseLattice[(iy & 127) * 128 + (ix & 127)];
    var b = noiseLattice[(iy & 127) * 128 + ((ix + 1) & 127)];
    var c = noiseLattice[((iy + 1) & 127) * 128 + (ix & 127)];
    var d = noiseLattice[((iy + 1) & 127) * 128 + ((ix + 1) & 127)];
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  }
  var bucket = function (value) { return value < 0.12 ? 0 : value < 0.42 ? 1 : value < 0.89 ? 2 : 3; };

  function LineCard(element) {
    this.element = element;
    this.brand = BRANDS[element.dataset.brand];
    this.canvas = element.querySelector(".line-field");
    this.context = this.canvas.getContext("2d");
    if (!this.context) throw new Error("Canvas 2D is unavailable.");
    this.luminance = sampleLogo(this.brand);
    this.regions = [];
    this.scanField = new Float32Array(COUNT);
    this.scanAge = Infinity;
    this.scanPasses = 0;
    this.dx = new Float32Array(COUNT);
    this.dy = new Float32Array(COUNT);
    this.vx = new Float32Array(COUNT);
    this.vy = new Float32Array(COUNT);
    this.pointer = { x: -1000, y: -1000, clientX: -1000, clientY: -1000, impulseX: -1000, impulseY: -1000, dirty: false, pulse: 0 };
    this.hovered = false;
    this.visible = true;
    this.hoverMix = 0;
    this.frames = 0;
    var self = this;
    element.addEventListener("pointerenter", function (event) {
      if (event.pointerType !== "touch") self.hovered = true;
      self.movePointer(event, true);
    });
    element.addEventListener("pointermove", function (event) { self.movePointer(event); });
    element.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "touch") self.hovered = true;
      self.movePointer(event, true);
    });
    var leave = function () { self.hovered = false; self.pointer.pulse = 0; requestFrame(); };
    element.addEventListener("pointerleave", leave);
    element.addEventListener("pointercancel", leave);
    element.addEventListener("pointerup", function (event) { if (event.pointerType === "touch") leave(); });
    this.resize();
  }
  LineCard.prototype.movePointer = function (event, impulse) {
    if (impulse || Math.hypot(event.clientX - this.pointer.impulseX, event.clientY - this.pointer.impulseY) > 1.5) {
      this.pointer.pulse = 1;
      this.pointer.impulseX = event.clientX;
      this.pointer.impulseY = event.clientY;
    }
    this.pointer.clientX = event.clientX;
    this.pointer.clientY = event.clientY;
    this.pointer.dirty = true;
    requestFrame();
  };
  LineCard.prototype.resize = function () {
    var rect = this.canvas.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.plotSize = this.width - (this.width < 260 ? 35 : 58);
    if (this.height < this.plotSize + 16) this.plotSize = Math.max(60, this.height - 16);
    this.plotX = (this.width - this.plotSize) / 2;
    this.plotY = Math.max(8, (this.height - this.plotSize) / 2);
    this.cell = this.plotSize / GRID;
    this.widthScale = this.cell / 5.25;
    this.dx.fill(0); this.dy.fill(0); this.vx.fill(0); this.vy.fill(0);
    this.scanAge = Infinity;
    requestFrame();
  };
  LineCard.prototype.draw = function (dt) {
    if (this.dpr !== (window.devicePixelRatio || 1)) this.resize();
    if (this.pointer.dirty) {
      var rect = this.canvas.getBoundingClientRect();
      this.pointer.x = this.pointer.clientX - rect.left;
      this.pointer.y = this.pointer.clientY - rect.top;
      this.pointer.dirty = false;
    }
    var context = this.context;
    context.clearRect(0, 0, this.width, this.height);
    var active = this.hovered;
    this.hoverMix = playing ? this.hoverMix + ((active ? 1 : 0) - this.hoverMix) * (1 - Math.exp(-dt * 9)) : Number(active);
    if (this.hoverMix < 0.001) this.hoverMix = 0;
    var paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    this.scanAge += dt;
    var scanNow = (active || this.hoverMix > 0.005) && (this.scanAge >= 0.1 || !playing);
    if (scanNow) this.scanField.fill(0);
    var radius = this.plotSize * 0.25;
    var strength = active && playing ? this.pointer.pulse : 0;
    this.pointer.pulse *= Math.exp(-dt * 5.5);
    for (var row = 0; row < GRID; row += 2) {
      for (var col = 0; col < GRID; col += 1) {
        var index = row * GRID + col;
        var baseX = this.plotX + (col + 0.5) * this.cell;
        var baseY = this.plotY + (row + 1) * this.cell;
        var value = (this.luminance[index] + this.luminance[index + GRID]) / 2;
        var flow = noise(col * 0.15 + this.brand.seed, row * 0.16 - clock * 0.17);
        var signal = value * 0.94 + flow * 0.12 * (0.25 + value * 0.75);
        var level = bucket(signal);
        if (playing) {
          var px = baseX - this.pointer.x;
          var py = baseY - this.pointer.y;
          var distance = Math.max(0.1, Math.hypot(px, py));
          var influence = Math.max(0, 1 - distance / radius);
          var force = influence * influence * strength * 25;
          var targetX = px / distance * force;
          var targetY = py / distance * force * 0.58;
          this.vx[index] += ((targetX - this.dx[index]) * 145 - this.vx[index] * 19) * dt;
          this.vy[index] += ((targetY - this.dy[index]) * 145 - this.vy[index] * 19) * dt;
          this.dx[index] += this.vx[index] * dt;
          this.dy[index] += this.vy[index] * dt;
        }
        var x = baseX + (playing ? this.dx[index] : 0);
        var y = baseY + (playing ? this.dy[index] : 0);
        if (scanNow) {
          var gx = col + (x - baseX) / this.cell;
          var gy = row + (y - baseY) / this.cell;
          splatSignal(this.scanField, gx, gy, signal);
          splatSignal(this.scanField, gx, gy + 1, signal);
        }
        var halfSegment = Math.max(0.35, (this.cell * 2 - 0.7) / 2);
        paths[level].moveTo(x, y - halfSegment);
        paths[level].lineTo(x, y + halfSegment);
      }
    }
    context.strokeStyle = this.brand.ink;
    context.lineCap = "butt";
    for (var level = 0; level < 4; level += 1) {
      context.lineWidth = WIDTHS[level] * this.widthScale;
      context.globalAlpha = ALPHAS[level];
      context.stroke(paths[level]);
    }
    context.globalAlpha = 1;
    if (scanNow) {
      this.regions = matchRegions(this.regions, detectRegions(this.scanField, this.regions));
      this.scanAge = 0;
      this.scanPasses += 1;
    }
    advanceRegions(this.regions, dt, playing);
    if (this.hoverMix > 0.005) this.drawDetections();
    this.frames += 1;
  };
  LineCard.prototype.drawDetections = function () {
    var context = this.context;
    var boxes = this.regions.map(function (region) { return regionBox(region, this.plotX, this.plotY, this.cell); }.bind(this));
    context.save();
    context.strokeStyle = this.brand.detection;
    context.fillStyle = this.brand.detection;
    context.lineWidth = 0.75;
    for (var index = 1; index < boxes.length; index += 1) {
      var a = boxes[index - 1], b = boxes[index];
      context.globalAlpha = this.hoverMix * Math.min(a.opacity, b.opacity) * 0.65;
      context.beginPath();
      context.moveTo(a.x + a.w / 2, a.y + a.h / 2);
      context.lineTo(b.x + b.w / 2, b.y + b.h / 2);
      context.stroke();
    }
    boxes.forEach(function (box) {
      var alpha = this.hoverMix * box.opacity;
      if (alpha < 0.005) return;
      context.globalAlpha = alpha * 0.06;
      context.fillRect(box.x, box.y, box.w, box.h);
      context.globalAlpha = alpha * 0.9;
      context.lineWidth = 0.9;
      context.strokeRect(box.x, box.y, box.w, box.h);
      var corner = Math.min(6, this.cell * 1.2);
      context.lineWidth = 1.8;
      context.beginPath();
      [[box.x, box.y, 1, 1], [box.x + box.w, box.y, -1, 1], [box.x, box.y + box.h, 1, -1], [box.x + box.w, box.y + box.h, -1, -1]].forEach(function (entry) {
        context.moveTo(entry[0] + corner * entry[2], entry[1]);
        context.lineTo(entry[0], entry[1]);
        context.lineTo(entry[0], entry[1] + corner * entry[3]);
      });
      context.stroke();
      context.font = "9px Consolas, monospace";
      context.textBaseline = "bottom";
      context.fillText("x:" + String(Number(box.gridX.toFixed(1))).padStart(2, "0") + " y:" + String(Number(box.gridY.toFixed(1))).padStart(2, "0"), box.x, box.y - 5);
      context.beginPath(); context.arc(box.x + box.w / 2, box.y + box.h / 2, 1.6, 0, Math.PI * 2); context.fill();
    }.bind(this));
    context.restore();
  };

  var cards = [];
  function requestFrame() {
    if (!raf && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function tick(timestamp) {
    raf = 0;
    var dt = lastTime ? Math.min((timestamp - lastTime) / 1000, 1 / 30) : 1 / 60;
    lastTime = timestamp;
    if (playing) clock += dt;
    cards.forEach(function (card) { if (card.visible) card.draw(dt); });
    if (playing && cards.some(function (card) { return card.visible; })) requestFrame();
  }

  try {
    if (typeof Path2D === "undefined") throw new Error("Path2D is unavailable.");
    cards = Array.prototype.map.call(document.querySelectorAll(".work-logo"), function (element) { return new LineCard(element); });
    var resizeObserver = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var card = cards.find(function (c) { return c.element === entry.target; });
        if (card) card.resize();
      });
    });
    var intersectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var card = cards.find(function (c) { return c.element === entry.target; });
        if (card) card.visible = entry.isIntersecting;
      });
      lastTime = 0;
      requestFrame();
    }, { rootMargin: "80px" });
    cards.forEach(function (card) { resizeObserver.observe(card.element); intersectionObserver.observe(card.element); });
    window.addEventListener("resize", function () { cards.forEach(function (card) { card.resize(); }); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else { lastTime = 0; requestFrame(); }
    });
    reducedMotion.addEventListener("change", function (event) {
      playing = !event.matches;
      lastTime = 0;
      requestFrame();
    });
    requestFrame();
  } catch (error) {
    console.error("量化线场初始化失败：", error);
  }
})();
