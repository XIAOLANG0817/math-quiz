/*!
 * widgets.js —— 微积分 / 线性代数课堂大屏演示交互组件
 * ------------------------------------------------------------------
 * 使用方式（页面集成）：
 *   <script src="assets/widgets.js"></script>
 *   var inst = window.WIDGETS['epsilon-n'].mount(container, opts);
 *   // 需要清理时：inst.destroy();
 *
 * 设计约定：
 *   · 纯浏览器运行，无构建、无外部依赖（不引 CDN、不引 KaTeX）。
 *   · 绘图全部使用 Canvas 2D；控件使用原生 <input type="range"> / <select>。
 *   · 颜色优先读取页面主题 CSS 变量，未定义时回落到下面的米色 / 赭石主题。
 *   · 每个组件内部自包含，destroy() 会移除事件监听、ResizeObserver 与 DOM。
 * ------------------------------------------------------------------
 */
(function (global) {
  'use strict';

  /* ==================================================================
   * 0. 主题色、CSS 与通用工具
   * ================================================================== */

  var DEFAULT_PALETTE = {
    ink: '#2B2A26',
    paper: '#F5F2EA',
    card: '#FFFFFF',
    line: '#E4DED2',
    accent: '#8C6A4A',
    blue: '#3F6E8C',
    red: '#B4574E',
    green: '#5C7A5A',
    muted: '#6E6A60',
    grid: '#EDE7DA',
    axis: '#C9BFAC',
    plotBg: '#FCFAF5'
  };

  /* 运行时调色板：每次 mount 时按页面 CSS 变量刷新一次 */
  var C = extend({}, DEFAULT_PALETTE);

  function extend(target, source) {
    var key;
    for (key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
    }
    return target;
  }

  /* 读取页面主题变量（--ink / --paper / ...），未定义时使用默认色 */
  function refreshPalette(container) {
    C = extend({}, DEFAULT_PALETTE);
    try {
      if (typeof document === 'undefined' || !global.getComputedStyle) return;
      var target = (container && container.nodeType === 1) ? container : document.documentElement;
      var cs = global.getComputedStyle(target);
      var rootCs = document.documentElement ? global.getComputedStyle(document.documentElement) : null;
      function pick(name, fallback) {
        var value = cs && cs.getPropertyValue ? String(cs.getPropertyValue(name) || '').trim() : '';
        if (!value && rootCs && rootCs.getPropertyValue) {
          value = String(rootCs.getPropertyValue(name) || '').trim();
        }
        return value || fallback;
      }
      C.ink = pick('--ink', DEFAULT_PALETTE.ink);
      C.paper = pick('--paper', DEFAULT_PALETTE.paper);
      C.card = pick('--card', DEFAULT_PALETTE.card);
      C.line = pick('--line', DEFAULT_PALETTE.line);
      C.accent = pick('--accent', DEFAULT_PALETTE.accent);
      C.blue = pick('--blue', DEFAULT_PALETTE.blue);
      C.red = pick('--red', DEFAULT_PALETTE.red);
      C.green = pick('--green', DEFAULT_PALETTE.green);
      C.muted = pick('--muted', DEFAULT_PALETTE.muted);
      C.grid = pick('--grid', DEFAULT_PALETTE.grid);
      C.axis = pick('--axis', DEFAULT_PALETTE.axis);
      C.plotBg = pick('--plot-bg', DEFAULT_PALETTE.plotBg);
    } catch (err) {
      C = extend({}, DEFAULT_PALETTE);
    }
  }

  /* ---------- 样式：只注入一次，全部挂在 .mtw- 前缀下 ---------- */
  var STYLE_ID = 'mtw-widgets-style';
  var CSS_LINES = [
    '.mtw-root{box-sizing:border-box;width:100%;max-width:100%;background:var(--card,#FFFFFF);border:1px solid var(--line,#E4DED2);border-radius:12px;padding:14px 16px 12px;color:var(--ink,#2B2A26);font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;font-size:14px;line-height:1.55}',
    '.mtw-root,.mtw-root *{box-sizing:border-box}',
    '.mtw-canvas-host{position:relative;width:100%;min-width:0}',
    '.mtw-canvas{display:block;width:100%;height:320px;border-radius:8px}',
    '.mtw-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;margin:8px 2px 0;font-size:12px;color:#6E6A60;line-height:1.4}',
    '.mtw-legend[hidden]{display:none}',
    '.mtw-lg{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}',
    '.mtw-controls{display:flex;flex-wrap:wrap;gap:12px 26px;margin-top:12px;padding-top:12px;border-top:1px solid var(--line,#E4DED2)}',
    '.mtw-controls.mtw-quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 26px;max-width:660px}',
    '.mtw-ctl{flex:1 1 200px;min-width:0;display:flex;flex-direction:column;gap:3px}',
    '.mtw-ctl-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}',
    '.mtw-ctl-label{font-size:12px;color:#6E6A60;letter-spacing:.2px}',
    '.mtw-ctl-val{font-family:Georgia,"Songti SC",serif;font-size:13px;font-weight:600;color:var(--accent,#8C6A4A);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.mtw-range{-webkit-appearance:none;appearance:none;display:block;width:100%;height:20px;margin:2px 0 0;padding:0;background:transparent;cursor:pointer;accent-color:var(--accent,#8C6A4A)}',
    '.mtw-range:focus{outline:none}',
    '.mtw-range:focus-visible{outline:2px solid var(--blue,#3F6E8C);outline-offset:3px;border-radius:4px}',
    '.mtw-range::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:var(--line,#E4DED2)}',
    '.mtw-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:15px;height:15px;margin-top:-5.5px;border-radius:50%;background:var(--accent,#8C6A4A);border:2px solid var(--card,#FFFFFF);box-shadow:0 0 0 1px var(--accent,#8C6A4A)}',
    '.mtw-range::-moz-range-track{height:4px;border-radius:2px;background:var(--line,#E4DED2)}',
    '.mtw-range::-moz-range-thumb{width:13px;height:13px;border:2px solid var(--card,#FFFFFF);border-radius:50%;background:var(--accent,#8C6A4A);box-shadow:0 0 0 1px var(--accent,#8C6A4A)}',
    '.mtw-select{width:100%;margin-top:2px;padding:7px 10px;border:1px solid var(--line,#E4DED2);border-radius:8px;background:var(--card,#FFFFFF);color:var(--ink,#2B2A26);font-size:13px;font-family:"Microsoft YaHei",sans-serif;cursor:pointer}',
    '.mtw-select:focus-visible{outline:2px solid var(--blue,#3F6E8C);outline-offset:2px}',
    '.mtw-readout{margin-top:12px;padding-top:10px;border-top:1px solid var(--line,#E4DED2);font-size:14px;line-height:1.65;min-height:1.7em}',
    '.mtw-rline{display:block}',
    '.mtw-rline + .mtw-rline{margin-top:3px}',
    '.mtw-readout b{font-family:Georgia,"Songti SC",serif;font-size:15px;font-weight:700;color:var(--accent,#8C6A4A);font-variant-numeric:tabular-nums}',
    '.mtw-ok{color:var(--green,#5C7A5A);font-weight:600}',
    '.mtw-bad{color:var(--red,#B4574E);font-weight:600}',
    '.mtw-muted{color:#6E6A60}',
    '.mtw-formula{margin-top:8px;font-family:Georgia,"Songti SC",serif;font-size:13px;color:#6E6A60;line-height:1.6;overflow-wrap:anywhere}',
    '.mtw-formula:empty{display:none}',
    '.mtw-hint{margin-top:6px;font-size:12px;color:#6E6A60;line-height:1.6}',
    '.mtw-hint:empty{display:none}',
    '.mtw-matrix{display:inline-grid;grid-template-columns:auto auto;gap:1px 12px;padding:2px 8px;margin-right:8px;border-left:1.5px solid var(--ink,#2B2A26);border-right:1.5px solid var(--ink,#2B2A26);font-family:Georgia,"Songti SC",serif;font-size:13px;vertical-align:middle;text-align:right}',
    '.mtw-mcell{min-width:28px;font-variant-numeric:tabular-nums}',
    '@media (max-width:560px){.mtw-root{padding:10px 10px 8px;border-radius:10px}.mtw-controls{gap:10px 18px}.mtw-controls.mtw-quad{gap:8px 16px}.mtw-readout{font-size:13px}.mtw-readout b{font-size:14px}}'
  ];

  function ensureStyles() {
    if (typeof document === 'undefined') return;
    try {
      if (document.getElementById && document.getElementById(STYLE_ID)) return;
      var head = document.head || (document.getElementsByTagName && document.getElementsByTagName('head')[0]) || document.body;
      if (!head) return;
      var style = document.createElement('style');
      style.type = 'text/css';
      style.id = STYLE_ID;
      style.textContent = CSS_LINES.join('\n');
      head.appendChild(style);
    } catch (err) {
      /* 样式注入失败时仍尽可能用内联布局继续运行 */
    }
  }

  /* ---------- DOM / 字符串小工具 ---------- */
  var UID = 0;
  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (ch) { return ESC_MAP[ch]; });
  }

  function clamp(value, min, max) {
    if (!isFinite(value)) return min;
    return Math.min(max, Math.max(min, value));
  }

  function numOr(value, fallback) {
    var n = Number(value);
    return isFinite(n) ? n : fallback;
  }

  /* ---------- 数字格式化 ---------- */
  var MINUS = '\u2212'; /* 数学减号 */

  function trimZeros(text) {
    if (text.indexOf('.') === -1) return text;
    return text.replace(/0+$/, '').replace(/\.$/, '');
  }

  /* 纯文本数字（用于 Canvas 标签） */
  function num(value, digits) {
    var d = digits == null ? 3 : digits;
    if (value == null || !isFinite(value)) return '\u2014';
    if (Math.abs(value) < 5e-12) return '0';
    var av = Math.abs(value);
    if (av >= 1e5 || av < 1e-4) return String(value.toExponential(2)).replace('-', MINUS);
    return trimZeros(value.toFixed(d)).replace('-', MINUS);
  }

  /* 富文本数字（用于 HTML 读数，科学计数法渲染成上标） */
  function htmlNum(value, digits) {
    var d = digits == null ? 3 : digits;
    if (value == null || !isFinite(value)) return '\u2014';
    if (Math.abs(value) < 5e-12) return '0';
    var av = Math.abs(value);
    if (av >= 1e5 || av < 1e-4) {
      var exp = Math.floor(Math.log(av) / Math.LN10);
      var mant = value / Math.pow(10, exp);
      if (Math.abs(mant) >= 10) { mant /= 10; exp += 1; }
      if (Math.abs(mant) < 1) { mant *= 10; exp -= 1; }
      return trimZeros(mant.toFixed(2)).replace('-', MINUS) + '\u00d710<sup>' + String(exp).replace('-', MINUS) + '</sup>';
    }
    return trimZeros(value.toFixed(d)).replace('-', MINUS);
  }

  function fmtTick(value, step) {
    if (Math.abs(value) < 1e-9) return '0';
    var decimals = Math.max(0, Math.min(4, -Math.floor(Math.log(step) / Math.LN10 + 1e-9)));
    var text = value.toFixed(decimals);
    if (decimals > 0) text = trimZeros(text);
    return text.replace('-', MINUS);
  }

  function niceStep(range, targetCount) {
    var span = Math.abs(range);
    var count = Math.max(1, targetCount || 5);
    if (!(span > 0) || !isFinite(span)) return 1;
    var raw = span / count;
    var mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var norm = raw / mag;
    var mult;
    if (norm <= 1) mult = 1;
    else if (norm <= 2) mult = 2;
    else if (norm <= 5) mult = 5;
    else mult = 10;
    var step = mult * mag;
    return Math.abs(step) < 1e-12 ? 1 : parseFloat(step.toPrecision(12));
  }

  function tickValues(min, max, step) {
    var out = [];
    if (!(step > 0) || !(max > min) || !isFinite(step)) return out;
    var start = Math.ceil(min / step - 1e-9) * step;
    var count = 0;
    var value;
    for (value = start; value <= max + step * 1e-6 && count < 200; value += step) {
      out.push(Math.abs(value) < step * 1e-6 ? 0 : parseFloat(value.toPrecision(12)));
      count += 1;
    }
    return out;
  }

  function withAlpha(color, alpha) {
    var hex = String(color || '').replace('#', '');
    if (hex.length === 3) {
      hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
    }
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    if (!isFinite(r) || !isFinite(g) || !isFinite(b)) return 'rgba(140,106,74,' + alpha + ')';
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function fontSans(size) {
    return size + 'px "Microsoft YaHei","PingFang SC",sans-serif';
  }

  function fontMath(size) {
    return 'italic ' + size + 'px Georgia,"Songti SC",serif';
  }

  /* ==================================================================
   * 1. Plot2D —— 极简数学绘图基类
   *    · setView 设置数学坐标范围；px/py 完成数学坐标 → 像素坐标映射
   *    · frame 画网格、坐标轴、刻度与轴标题
   *    · curve / segment / bandX / bandY / dot / polygon / arrow 负责图元
   * ================================================================== */
  function Plot2D(ctx, width, height, pad) {
    this.ctx = ctx;
    this.w = Math.max(1, width);
    this.h = Math.max(1, height);
    var p = pad || {};
    this.pad = {
      l: p.l == null ? 44 : p.l,
      r: p.r == null ? 20 : p.r,
      t: p.t == null ? 18 : p.t,
      b: p.b == null ? 40 : p.b
    };
    this.xmin = 0;
    this.xmax = 1;
    this.ymin = 0;
    this.ymax = 1;
  }

  Plot2D.prototype.rect = function () {
    return {
      x: this.pad.l,
      y: this.pad.t,
      w: Math.max(10, this.w - this.pad.l - this.pad.r),
      h: Math.max(10, this.h - this.pad.t - this.pad.b)
    };
  };

  Plot2D.prototype.setView = function (xmin, xmax, ymin, ymax) {
    if (!(xmax > xmin)) xmax = xmin + 1;
    if (!(ymax > ymin)) ymax = ymin + 1;
    this.xmin = xmin;
    this.xmax = xmax;
    this.ymin = ymin;
    this.ymax = ymax;
    return this;
  };

  /* 让 x / y 方向单位长度一致（用于向量、面积等需要保形的图形） */
  Plot2D.prototype.fitAspect = function (halfUnits) {
    var area = this.rect();
    var half = Math.max(0.2, halfUnits || 1);
    var scale = Math.min(area.w, area.h) / (2 * half);
    var xHalf = area.w / (2 * scale);
    var yHalf = area.h / (2 * scale);
    return this.setView(-xHalf, xHalf, -yHalf, yHalf);
  };

  Plot2D.prototype.px = function (x) {
    var area = this.rect();
    return area.x + (x - this.xmin) / (this.xmax - this.xmin) * area.w;
  };

  Plot2D.prototype.py = function (y) {
    var area = this.rect();
    return area.y + (this.ymax - y) / (this.ymax - this.ymin) * area.h;
  };

  Plot2D.prototype.inViewY = function (y) {
    return isFinite(y) && y >= this.ymin - 1e-12 && y <= this.ymax + 1e-12;
  };

  Plot2D.prototype.inView = function (x, y) {
    return isFinite(x) && isFinite(y) && x >= this.xmin - 1e-12 && x <= this.xmax + 1e-12 && this.inViewY(y);
  };

  Plot2D.prototype.clip = function (fn) {
    var ctx = this.ctx;
    var area = this.rect();
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    try { fn(); } finally { ctx.restore(); }
  };

  /* 水平色带（y0..y1）与竖直色带（x0..x1） */
  Plot2D.prototype.bandY = function (y0, y1, fill) {
    var ctx = this.ctx;
    var area = this.rect();
    var top = this.py(Math.max(y0, y1));
    var bottom = this.py(Math.min(y0, y1));
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.fillStyle = fill;
    ctx.fillRect(area.x, top, area.w, Math.max(0.5, bottom - top));
    ctx.restore();
  };

  Plot2D.prototype.bandX = function (x0, x1, fill) {
    var ctx = this.ctx;
    var area = this.rect();
    var left = this.px(Math.min(x0, x1));
    var right = this.px(Math.max(x0, x1));
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.fillStyle = fill;
    ctx.fillRect(left, area.y, Math.max(0.5, right - left), area.h);
    ctx.restore();
  };

  /* 函数曲线：自动在视窗外 / 不连续处断开，避免竖线穿透 */
  Plot2D.prototype.curve = function (fn, options) {
    var o = options || {};
    var ctx = this.ctx;
    var area = this.rect();
    var from = o.from == null ? this.xmin : o.from;
    var to = o.to == null ? this.xmax : o.to;
    if (!(to > from)) return;
    var samples = o.samples || Math.max(240, Math.round(area.w * 1.6));
    var span = this.ymax - this.ymin;
    var lo = this.ymin - span * 0.2;
    var hi = this.ymax + span * 0.2;
    var started = false;
    var i, x, y, px, py;
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.beginPath();
    ctx.lineWidth = o.width || 1.5;
    ctx.strokeStyle = o.color || C.ink;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.setLineDash(o.dash || []);
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    for (i = 0; i <= samples; i++) {
      x = from + (to - from) * i / samples;
      try { y = fn(x); } catch (err) { y = NaN; }
      if (y == null || !isFinite(y) || y < lo || y > hi) { started = false; continue; }
      px = this.px(x);
      py = this.py(y);
      if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
    }
    ctx.stroke();
    ctx.restore();
  };

  Plot2D.prototype.segment = function (x1, y1, x2, y2, options) {
    var o = options || {};
    var ctx = this.ctx;
    var area = this.rect();
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(this.px(x1), this.py(y1));
    ctx.lineTo(this.px(x2), this.py(y2));
    ctx.strokeStyle = o.color || C.ink;
    ctx.lineWidth = o.width || 1.5;
    ctx.lineCap = o.cap || 'round';
    ctx.setLineDash(o.dash || []);
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    ctx.stroke();
    ctx.restore();
  };

  Plot2D.prototype.hline = function (y, options) {
    this.segment(this.xmin, y, this.xmax, y, options);
  };

  Plot2D.prototype.vline = function (x, options) {
    this.segment(x, this.ymin, x, this.ymax, options);
  };

  Plot2D.prototype.polygon = function (points, options) {
    var o = options || {};
    if (!points || !points.length) return;
    var ctx = this.ctx;
    var area = this.rect();
    var i, px, py;
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.beginPath();
    for (i = 0; i < points.length; i++) {
      px = this.px(points[i][0]);
      py = this.py(points[i][1]);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.width || 1.5;
      ctx.setLineDash(o.dash || []);
      ctx.stroke();
    }
    ctx.restore();
  };

  /* 带箭头的线段（用于列向量） */
  Plot2D.prototype.arrow = function (x1, y1, x2, y2, options) {
    var o = options || {};
    var ctx = this.ctx;
    var area = this.rect();
    var ax = this.px(x1);
    var ay = this.py(y1);
    var bx = this.px(x2);
    var by = this.py(y2);
    var dx = bx - ax;
    var dy = by - ay;
    var len = Math.sqrt(dx * dx + dy * dy);
    var color = o.color || C.ink;
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    if (len < 0.75) { ctx.restore(); return; }
    var head = Math.min(o.head || 9, len * 0.5);
    var ux = dx / len;
    var uy = dy / len;
    var baseX = bx - ux * head;
    var baseY = by - uy * head;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = o.width || 1.5;
    ctx.lineCap = 'round';
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(baseX, baseY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(baseX - uy * head * 0.42, baseY + ux * head * 0.42);
    ctx.lineTo(baseX + uy * head * 0.42, baseY - ux * head * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  /* 以数学坐标画圆弧 + 箭头，用于 det2 展示旋转方向 */
  Plot2D.prototype.mathArc = function (cx, cy, radius, angle0, angle1, ccw, options) {
    var o = options || {};
    var ctx = this.ctx;
    var area = this.rect();
    var delta = angle1 - angle0;
    while (ccw && delta <= 0) delta += Math.PI * 2;
    while (!ccw && delta >= 0) delta -= Math.PI * 2;
    var steps = 48;
    var pts = [];
    var i, t;
    for (i = 0; i <= steps; i++) {
      t = angle0 + delta * (i / steps);
      pts.push([cx + radius * Math.cos(t), cy + radius * Math.sin(t)]);
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(area.x, area.y, area.w, area.h);
    ctx.clip();
    ctx.beginPath();
    for (i = 0; i < pts.length; i++) {
      var px = this.px(pts[i][0]);
      var py = this.py(pts[i][1]);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = o.color || C.accent;
    ctx.lineWidth = o.width || 1.5;
    ctx.setLineDash([]);
    ctx.stroke();

    var last = pts[pts.length - 1];
    var prev = pts[pts.length - 2];
    var lx = this.px(last[0]) - this.px(prev[0]);
    var ly = this.py(last[1]) - this.py(prev[1]);
    var ll = Math.sqrt(lx * lx + ly * ly);
    if (ll > 0.5 && o.head !== false) {
      var hx = lx / ll;
      var hy = ly / ll;
      var headSize = o.head || 8;
      var tipx = this.px(last[0]);
      var tipy = this.py(last[1]);
      var basex = tipx - hx * headSize;
      var basey = tipy - hy * headSize;
      ctx.beginPath();
      ctx.moveTo(tipx, tipy);
      ctx.lineTo(basex - hy * headSize * 0.42, basey + hx * headSize * 0.42);
      ctx.lineTo(basex + hy * headSize * 0.42, basey - hx * headSize * 0.42);
      ctx.closePath();
      ctx.fillStyle = o.color || C.accent;
      ctx.fill();
    }
    ctx.restore();
    return { mid: pts[Math.floor(steps / 2)], last: last };
  };

  Plot2D.prototype.dot = function (x, y, options) {
    var o = options || {};
    var ctx = this.ctx;
    var px = this.px(x);
    var py = this.py(y);
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, o.r || 4, 0, Math.PI * 2);
    if (o.fill !== null && o.fill !== undefined) {
      ctx.fillStyle = o.fill;
      ctx.fill();
    }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.width || 1.5;
      ctx.stroke();
    }
    ctx.restore();
  };

  Plot2D.prototype.textAtPx = function (text, x, y, options) {
    var o = options || {};
    var ctx = this.ctx;
    ctx.save();
    ctx.font = o.font === 'sans' ? fontSans(o.size || 12) : fontMath(o.size || 12);
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'middle';
    if (o.halo) {
      ctx.strokeStyle = C.plotBg;
      ctx.lineWidth = o.haloWidth || 3;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = o.color || C.muted;
    ctx.fillText(text, x, y);
    ctx.restore();
  };

  Plot2D.prototype.text = function (text, x, y, options) {
    var o = options || {};
    this.textAtPx(text, this.px(x) + (o.dx || 0), this.py(y) + (o.dy || 0), o);
  };

  /* 网格 + 坐标轴 + 刻度 + 轴标题 */
  Plot2D.prototype.frame = function (options) {
    var o = options || {};
    var ctx = this.ctx;
    var area = this.rect();
    var xTarget = Math.max(3, Math.min(9, Math.round(area.w / 88)));
    var yTarget = Math.max(3, Math.min(7, Math.round(area.h / 55)));
    var xStep = o.xStep || niceStep(this.xmax - this.xmin, xTarget);
    var yStep = o.yStep || niceStep(this.ymax - this.ymin, yTarget);
    var xTicks = tickValues(this.xmin, this.xmax, xStep);
    var yTicks = tickValues(this.ymin, this.ymax, yStep);
    var xFmt = o.xFmt || function (value) { return fmtTick(value, xStep); };
    var yFmt = o.yFmt || function (value) { return fmtTick(value, yStep); };
    var i, v, px, py;

    ctx.save();

    /* 绘图区底色（让图与卡片白底有轻微区分） */
    ctx.fillStyle = C.plotBg;
    ctx.fillRect(area.x, area.y, area.w, area.h);

    /* 网格 */
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.beginPath();
    for (i = 0; i < xTicks.length; i++) {
      px = this.px(xTicks[i]);
      if (px < area.x - 0.5 || px > area.x + area.w + 0.5) continue;
      ctx.moveTo(px, area.y);
      ctx.lineTo(px, area.y + area.h);
    }
    for (i = 0; i < yTicks.length; i++) {
      py = this.py(yTicks[i]);
      if (py < area.y - 0.5 || py > area.y + area.h + 0.5) continue;
      ctx.moveTo(area.x, py);
      ctx.lineTo(area.x + area.w, py);
    }
    ctx.stroke();

    /* 坐标轴（x/y 轴在视野内则穿过 0，否则贴边） */
    var xAxisY = (this.ymin <= 0 && this.ymax >= 0) ? this.py(0) : area.y + area.h;
    var yAxisX = (this.xmin <= 0 && this.xmax >= 0) ? this.px(0) : area.x;
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(area.x, xAxisY);
    ctx.lineTo(area.x + area.w, xAxisY);
    ctx.moveTo(yAxisX, area.y);
    ctx.lineTo(yAxisX, area.y + area.h);
    ctx.stroke();

    /* 轴末端小箭头 */
    ctx.fillStyle = C.axis;
    ctx.beginPath();
    ctx.moveTo(area.x + area.w + 7, xAxisY);
    ctx.lineTo(area.x + area.w, xAxisY - 4);
    ctx.lineTo(area.x + area.w, xAxisY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(yAxisX, area.y - 7);
    ctx.lineTo(yAxisX - 4, area.y);
    ctx.lineTo(yAxisX + 4, area.y);
    ctx.closePath();
    ctx.fill();

    /* 刻度与刻度值 */
    ctx.font = fontSans(12);
    ctx.setLineDash([]);
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1;
    ctx.fillStyle = C.muted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (i = 0; i < xTicks.length; i++) {
      v = xTicks[i];
      px = this.px(v);
      if (px < area.x - 0.5 || px > area.x + area.w + 0.5) continue;
      ctx.beginPath();
      ctx.moveTo(px, area.y + area.h);
      ctx.lineTo(px, area.y + area.h + 4);
      ctx.stroke();
      ctx.fillText(xFmt(v), px, area.y + area.h + 7);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (i = 0; i < yTicks.length; i++) {
      v = yTicks[i];
      if (Math.abs(v) < yStep * 1e-6) continue; /* 原点 0 由 x 轴标签承担 */
      py = this.py(v);
      if (py < area.y - 0.5 || py > area.y + area.h + 0.5) continue;
      ctx.beginPath();
      ctx.moveTo(area.x, py);
      ctx.lineTo(area.x - 4, py);
      ctx.stroke();
      ctx.fillText(yFmt(v), area.x - 7, py);
    }

    /* 轴标题 */
    if (o.xLabel) {
      ctx.font = fontMath(12);
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(o.xLabel, area.x + area.w - 2, this.h - 3);
    }
    if (o.yLabel) {
      ctx.font = fontMath(12);
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(o.yLabel, area.x - 2, area.y - 6);
    }
    ctx.restore();
  };

  /* ==================================================================
   * 2. 控件工厂：range 滑块 / select 下拉框
   * ================================================================== */
  function createSlider(parent, cfg) {
    var wrap = el('div', 'mtw-ctl');
    var top = el('div', 'mtw-ctl-top');
    var inputId = 'mtw-ctl-' + (++UID);
    var label = document.createElement('label');
    label.className = 'mtw-ctl-label';
    label.htmlFor = inputId;
    label.textContent = cfg.label;
    var valEl = el('span', 'mtw-ctl-val');
    top.appendChild(label);
    top.appendChild(valEl);

    var input = document.createElement('input');
    input.type = 'range';
    input.className = 'mtw-range';
    input.id = inputId;
    input.min = String(cfg.min);
    input.max = String(cfg.max);
    input.step = String(cfg.step);
    input.value = String(cfg.value);
    input.setAttribute('aria-label', cfg.ariaLabel || cfg.label.replace(/[（(].*$/, ''));

    var format = cfg.format || function (v) { return String(v); };

    function syncLabel() {
      try { valEl.textContent = format(Number(input.value)); } catch (err) { valEl.textContent = ''; }
    }

    function handleInput() {
      syncLabel();
      if (cfg.onInput) cfg.onInput(Number(input.value));
    }

    input.addEventListener('input', handleInput);
    wrap.appendChild(top);
    wrap.appendChild(input);
    parent.appendChild(wrap);
    syncLabel();

    return {
      el: wrap,
      input: input,
      get: function () { return Number(input.value); },
      set: function (value) {
        input.value = String(value);
        syncLabel();
      },
      dispose: function () {
        input.removeEventListener('input', handleInput);
      }
    };
  }

  function createSelect(parent, cfg) {
    var wrap = el('div', 'mtw-ctl');
    var inputId = 'mtw-ctl-' + (++UID);
    var label = document.createElement('label');
    label.className = 'mtw-ctl-label';
    label.htmlFor = inputId;
    label.textContent = cfg.label;
    var select = document.createElement('select');
    select.className = 'mtw-select';
    select.id = inputId;
    select.setAttribute('aria-label', cfg.label);
    var i, option;
    for (i = 0; i < cfg.options.length; i++) {
      option = document.createElement('option');
      option.value = cfg.options[i].value;
      option.textContent = cfg.options[i].label;
      select.appendChild(option);
    }
    select.value = cfg.value;

    function handleChange() {
      if (cfg.onChange) cfg.onChange(select.value);
    }

    select.addEventListener('change', handleChange);
    wrap.appendChild(label);
    wrap.appendChild(select);
    parent.appendChild(wrap);

    return {
      el: wrap,
      select: select,
      get: function () { return select.value; },
      set: function (value) { select.value = value; },
      dispose: function () { select.removeEventListener('change', handleChange); }
    };
  }

  /* ==================================================================
   * 3. 组件外壳：卡片 + canvas + 图例 + 控件区 + 读数 + 提示
   *    · 自动按 devicePixelRatio 缩放 canvas
   *    · ResizeObserver（或 window.resize 兜底）触发重绘
   *    · 返回 { size, setDraw, requestPaint, slider, select, ... , destroy }
   * ================================================================== */
  function createShell(container, opts) {
    opts = opts || {};
    if (!container || typeof container.appendChild !== 'function') {
      throw new Error('WIDGETS.mount: 第一个参数必须是可以挂载的容器元素');
    }

    ensureStyles();
    refreshPalette(container);
    container.innerHTML = '';

    var root = el('div', 'mtw-root');
    var canvasHost = el('div', 'mtw-canvas-host');
    if (opts.maxCanvasWidth) {
      canvasHost.style.maxWidth = opts.maxCanvasWidth + 'px';
      canvasHost.style.margin = '0 auto';
    }
    var canvas = document.createElement('canvas');
    canvas.className = 'mtw-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', '数学示意图');
    canvasHost.appendChild(canvas);

    var legendEl = el('div', 'mtw-legend');
    legendEl.hidden = true;
    var controlsEl = el('div', 'mtw-controls');
    var readoutEl = el('div', 'mtw-readout');
    readoutEl.setAttribute('aria-live', 'polite');
    var formulaEl = el('div', 'mtw-formula');
    var hintEl = el('div', 'mtw-hint');

    root.appendChild(canvasHost);
    root.appendChild(legendEl);
    root.appendChild(controlsEl);
    root.appendChild(readoutEl);
    root.appendChild(formulaEl);
    root.appendChild(hintEl);
    container.appendChild(root);

    var ctx = canvas.getContext('2d');
    var cleanups = [];
    var disposed = false;
    var state = { w: 0, h: 0, dpr: 1, raf: 0, timer: 0, draw: null, ro: null };

    var rafFn = (typeof global.requestAnimationFrame === 'function')
      ? function (fn) { return global.requestAnimationFrame(fn); }
      : function (fn) { return global.setTimeout(fn, 16); };
    var cafFn = (typeof global.cancelAnimationFrame === 'function')
      ? function (id) { global.cancelAnimationFrame(id); }
      : function (id) { global.clearTimeout(id); };

    function resolveHeight(width) {
      var value = opts.height;
      if (typeof value === 'function') value = value(width);
      if (typeof value !== 'number' || !isFinite(value)) {
        value = width < 420 ? 270 : (width < 720 ? 330 : 390);
      }
      return Math.max(200, Math.min(640, Math.round(value)));
    }

    function paint() {
      if (disposed || !state.draw || !state.w || !state.h) return;
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, state.w, state.h);
      try {
        state.draw();
      } catch (err) {
        if (global.console && global.console.error) {
          global.console.error('[WIDGETS] 绘制失败：', err);
        }
      }
    }

    function layout(force) {
      if (disposed) return;
      var measured = canvasHost.clientWidth || container.clientWidth || 0;
      var width = Math.max(260, Math.round(measured || 480));
      var height = resolveHeight(width);
      if (!force && width === state.w && height === state.h) return;
      state.w = width;
      state.h = height;
      state.dpr = Math.min(3, Math.max(1, Number(global.devicePixelRatio || 1) || 1));
      canvas.style.height = height + 'px';
      canvas.width = Math.max(1, Math.round(width * state.dpr));
      canvas.height = Math.max(1, Math.round(height * state.dpr));
      paint();
    }

    function requestPaint() {
      if (disposed || state.raf) return;
      state.raf = rafFn(function () {
        state.raf = 0;
        paint();
      });
    }

    /* 首帧：立即量一次，再在下一帧补一次（防止挂载时容器尚未完成布局） */
    layout(true);
    if (typeof global.requestAnimationFrame === 'function') {
      state.raf = rafFn(function () {
        state.raf = 0;
        layout(true);
      });
    }

    /* 尺寸变化：优先 ResizeObserver，老浏览器退回 window.resize */
    var RO = global.ResizeObserver;
    if (typeof RO === 'function') {
      state.ro = new RO(function () { layout(false); });
      state.ro.observe(canvasHost);
      cleanups.push(function () { if (state.ro) state.ro.disconnect(); });
    } else if (global.addEventListener) {
      var onWindowResize = function () { layout(true); };
      global.addEventListener('resize', onWindowResize);
      cleanups.push(function () { global.removeEventListener('resize', onWindowResize); });
    }

    /* 兜底：个别集成场景下挂载时宽度为 0，延迟再量一次 */
    if (typeof global.setTimeout === 'function') {
      state.timer = global.setTimeout(function () { layout(true); }, 180);
      cleanups.push(function () {
        if (state.timer && global.clearTimeout) global.clearTimeout(state.timer);
      });
    }

    function destroy() {
      if (disposed) return;
      disposed = true;
      if (state.raf) {
        try { cafFn(state.raf); } catch (err) { /* ignore */ }
        state.raf = 0;
      }
      var i;
      for (i = 0; i < cleanups.length; i++) {
        try { cleanups[i](); } catch (err) { /* ignore */ }
      }
      cleanups.length = 0;
      state.draw = null;
      if (root.parentNode) root.parentNode.removeChild(root);
    }

    var shell = {
      root: root,
      canvas: canvas,
      canvasHost: canvasHost,
      controls: controlsEl,
      ctx: ctx,
      size: function () { return { w: state.w, h: state.h }; },
      setDraw: function (fn) { state.draw = fn; paint(); },
      requestPaint: requestPaint,
      relayout: function () { layout(true); },
      canvasLabel: function (text) { canvas.setAttribute('aria-label', text); },
      setLegend: function (items) {
        if (!items || !items.length) {
          legendEl.hidden = true;
          legendEl.innerHTML = '';
          return;
        }
        var i, item, swatch;
        var html = '';
        for (i = 0; i < items.length; i++) {
          item = items[i];
          if (item.type === 'box') {
            swatch = '<i style="display:inline-block;width:15px;height:10px;border-radius:2px;background:' +
              withAlpha(item.color, 0.16) + ';border:1px solid ' + item.color + '"></i>';
          } else if (item.type === 'dot') {
            swatch = '<i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + item.color + '"></i>';
          } else {
            swatch = '<i style="display:inline-block;width:19px;height:0;border-top:1.5px ' +
              (item.dash ? 'dashed' : 'solid') + ' ' + item.color + '"></i>';
          }
          html += '<span class="mtw-lg">' + swatch + '<span>' + esc(item.label) + '</span></span>';
        }
        legendEl.hidden = false;
        legendEl.innerHTML = html;
      },
      setReadout: function (content) {
        var lines = Array.isArray(content) ? content : [content];
        var html = '';
        var i;
        for (i = 0; i < lines.length; i++) {
          html += '<div class="mtw-rline">' + lines[i] + '</div>';
        }
        readoutEl.innerHTML = html;
      },
      setFormula: function (html) {
        formulaEl.innerHTML = html == null ? '' : html;
      },
      setHint: function (text) {
        hintEl.textContent = text == null ? '' : text;
      },
      addControlsClass: function (className) {
        if (controlsEl.classList && controlsEl.classList.add) controlsEl.classList.add(className);
      },
      addCleanup: function (fn) { if (typeof fn === 'function') cleanups.push(fn); },
      slider: function (cfg) {
        var ctl = createSlider(controlsEl, cfg);
        cleanups.push(ctl.dispose);
        return ctl;
      },
      select: function (cfg) {
        var ctl = createSelect(controlsEl, cfg);
        cleanups.push(ctl.dispose);
        return ctl;
      },
      destroy: destroy
    };
    return shell;
  }

  /* ==================================================================
   * 4. 数值求根（用于 MVT 求 ξ）：扫描找第一个变号区间，再二分细化
   * ================================================================== */
  function bisectRoot(fn, lo, hi, iterations) {
    var left = lo;
    var right = hi;
    var fLeft = fn(left);
    var fRight = fn(right);
    if (!isFinite(fLeft) || !isFinite(fRight)) return null;
    if (fLeft === 0) return left;
    if (fRight === 0) return right;
    if (fLeft * fRight > 0) return null;
    var i, mid, fMid;
    for (i = 0; i < (iterations || 80); i++) {
      mid = (left + right) / 2;
      fMid = fn(mid);
      if (!isFinite(fMid)) return null;
      if (fMid === 0) return mid;
      if (fLeft * fMid < 0) {
        right = mid;
        fRight = fMid;
      } else {
        left = mid;
        fLeft = fMid;
      }
    }
    return (left + right) / 2;
  }

  function firstRootIn(fn, lo, hi, samples) {
    var n = Math.max(16, samples || 2000);
    var h = (hi - lo) / n;
    if (!(h > 0)) return null;
    var prevX = lo + h * 0.5;
    var prevY = fn(prevX);
    if (isFinite(prevY) && Math.abs(prevY) < 1e-12) return prevX;
    var i, x, y;
    for (i = 1; i < n; i++) {
      x = lo + h * (i + 0.5);
      y = fn(x);
      if (!isFinite(y)) {
        prevX = x;
        prevY = y;
        continue;
      }
      if (Math.abs(y) < 1e-12) return x;
      if (isFinite(prevY) && prevY * y < 0) return bisectRoot(fn, prevX, x, 80);
      prevX = x;
      prevY = y;
    }
    return null;
  }

  /* ==================================================================
   * 5. [W1] epsilon-n —— ε-N 语言：数列极限
   *    a_n = 1 + (−1)^n / n —— 从两侧振荡收敛到 1
   * ================================================================== */
  var EN_LIMITS = { epsMin: 0.02, epsMax: 0.5, nMin: 1, nMax: 40 };

  /* 满足「对一切 n > N 都有 |a_n − 1| = 1/n < ε」的最小 N */
  function minNForEps(eps) {
    /* 需要最小整数 m 使 1/m < eps（严格小于），则 N = m − 1 */
    var m = Math.max(1, Math.floor(1 / eps));
    var guard = 0;
    while (!(1 / m < eps) && guard < 100) { m += 1; guard += 1; }
    while (m > 1 && 1 / (m - 1) < eps && guard < 200) { m -= 1; guard += 1; }
    return m - 1;
  }

  function mountEpsilonN(container, opts) {
    opts = opts || {};
    var shell = createShell(container, opts);
    var LIM = EN_LIMITS;
    var state = {
      eps: clamp(numOr(opts.epsilon, 0.1), LIM.epsMin, LIM.epsMax),
      N: LIM.nMin
    };
    state.N = clamp(minNForEps(state.eps), LIM.nMin, LIM.nMax);

    function term(n) {
      return 1 + ((n % 2 === 0) ? 1 : -1) / n;
    }

    var nCtl = null;
    shell.slider({
      label: '允许误差 ε',
      min: LIM.epsMin,
      max: LIM.epsMax,
      step: 0.01,
      value: state.eps,
      format: function (v) { return num(v, 2); },
      ariaLabel: '允许误差 epsilon',
      onInput: function (v) {
        state.eps = Math.round(v * 100) / 100;
        state.N = clamp(minNForEps(state.eps), LIM.nMin, LIM.nMax);
        if (nCtl) nCtl.set(state.N);
        shell.requestPaint();
      }
    });

    nCtl = shell.slider({
      label: '阈值 N（检验 n > N 的点）',
      min: LIM.nMin,
      max: LIM.nMax,
      step: 1,
      value: state.N,
      format: function (v) { return String(Math.round(v)); },
      ariaLabel: '阈值 N',
      onInput: function (v) {
        state.N = Math.round(v);
        shell.requestPaint();
      }
    });

    shell.canvasLabel('数列 a_n = 1 + (−1)^n / n 的散点图，以及围绕 y = 1 的 ε 带');
    shell.setLegend([
      { type: 'box', color: C.blue, label: 'ε 带：|aₙ − 1| < ε' },
      { type: 'dot', color: C.green, label: 'n > N 且全部在带内' },
      { type: 'dot', color: C.red, label: 'n > N 但有点出带' },
      { type: 'dot', color: '#A9A296', label: 'n ≤ N' }
    ]);
    shell.setHint('拖动 ε：N 会自动跳到「满足条件的最小值」。再单独拖动 N 左右移动阈值，观察 n > N 的点是否全部进入 ε 带。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 48, r: 24, t: 22, b: 40 });
      P.setView(0.4, 40.6, -0.12, 2.02);

      var eps = state.eps;
      var N = state.N;
      var need = minNForEps(eps);
      var rows = [];
      var violations = [];
      var inScopeCount = 0;
      var allIn = true;
      var i, n, a, inside, inScope;

      for (i = 0; i < LIM.nMax; i++) {
        n = i + 1;
        a = term(n);
        inside = Math.abs(a - 1) < eps;
        inScope = n > N;
        rows.push({ n: n, a: a, inside: inside, inScope: inScope });
        if (inScope) {
          inScopeCount += 1;
          if (!inside) { allIn = false; violations.push(n); }
        }
      }
      if (inScopeCount === 0) allIn = false;

      P.frame({ xStep: 5, yStep: 0.5, xLabel: 'n', yLabel: 'aₙ' });

      /* ε 带（画在网格之上，保留网格的淡淡纹理） */
      P.bandY(1 - eps, 1 + eps, withAlpha(C.blue, 0.12));
      P.hline(1 + eps, { color: C.blue, width: 1, dash: [5, 4] });
      P.hline(1 - eps, { color: C.blue, width: 1, dash: [5, 4] });
      P.hline(1, { color: C.muted, width: 1, dash: [2, 4] });

      /* n > N 的区域浅色底 */
      P.bandX(N + 0.5, 40.6, withAlpha(C.accent, 0.05));

      /* N 的位置：n 与 n+1 之间的分界 */
      var boundary = N + 0.5;
      P.vline(boundary, { color: C.accent, width: 1.2, dash: [4, 4] });
      var area = P.rect();
      var bpx = P.px(boundary);
      var labelAlign = bpx > area.x + area.w - 46 ? 'right' : (bpx < area.x + 42 ? 'left' : 'center');
      P.textAtPx('N = ' + N, bpx, area.y - 6, {
        color: C.accent,
        size: 12,
        align: labelAlign,
        baseline: 'bottom',
        halo: true
      });

      /* 散点与「到 1 的竖线」；窄屏自动缩小点半径，避免 40 个点挤在一起 */
      var pointScale = clamp(area.w / 40 / 5.6, 0.6, 1);
      var baseRadius = 3.3 * pointScale;
      var bigRadius = 4.6 * pointScale;
      var j, row, color, hollow, radius;
      for (j = 0; j < rows.length; j++) {
        row = rows[j];
        hollow = false;
        radius = baseRadius;
        if (!row.inScope) {
          color = '#A9A296';
          hollow = true;
        } else if (allIn) {
          color = C.green;
        } else if (row.inside) {
          color = C.red;
          hollow = true;
        } else {
          color = C.red;
          radius = bigRadius;
        }
        P.segment(row.n, 1, row.n, row.a, {
          color: withAlpha(color, 0.32),
          width: 1
        });
        P.dot(row.n, row.a, {
          r: radius,
          fill: hollow ? C.card : color,
          stroke: color,
          width: 1.5
        });
      }

      /* 带边界文字 */
      P.textAtPx('1 + ε', area.x + area.w - 5, P.py(1 + eps) - 6, {
        color: C.blue, size: 12, align: 'right', baseline: 'bottom', halo: true
      });
      P.textAtPx('1 − ε', area.x + area.w - 5, P.py(1 - eps) + 6, {
        color: C.blue, size: 12, align: 'right', baseline: 'top', halo: true
      });

      /* 读数 */
      var lines = [];
      lines.push('ε = <b>' + num(eps, 2) + '</b>，当前 N = <b>' + N +
        '</b>，满足 |aₙ − 1| &lt; ε 的最小 N = <b>' + need + '</b>');

      if (need > LIM.nMax) {
        lines.push('<span class="mtw-bad">ε 太小：最小 N = ' + need +
          '，已超出本图 n ≤ 40 的范围（N 滑块上限为 40）。</span>');
      }
      if (inScopeCount === 0) {
        lines.push('<span class="mtw-muted">当前 N 已到上限，图中 n &gt; N 没有可画出的点' +
          (need <= LIM.nMax ? '；把 N 调小即可检验。' : '。') + '</span>');
      } else if (allIn) {
        lines.push('<span class="mtw-ok">n &gt; N 的 ' + inScopeCount + ' 个点全部落在 ε 带内 ✓</span>' +
          (N > need ? ' <span class="mtw-muted">（N 还可以减小到 ' + need + '）</span>' : ''));
      } else {
        var list = violations.slice(0, 6).join(', ');
        if (violations.length > 6) list += ' …';
        lines.push('<span class="mtw-bad">n &gt; N 的点未全部落入带内：n = ' + list +
          ' 超出 ε 带（红色标出）</span>');
      }
      lines.push('<span class="mtw-muted">规律：ε 越小，最小 N 越大' +
        (need <= LIM.nMax ? '——现在需要 N ≥ ' + need + '。' : '——继续把 ε 拖大一些，就能在本图内看到满足条件的 N。') +
        '</span>');
      shell.setReadout(lines);
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 6. [W2] epsilon-delta —— ε-δ 语言：函数极限
   *    f(x) = x²，x₀ = 2，极限值 L = 4
   * ================================================================== */
  function mountEpsilonDelta(container, opts) {
    opts = opts || {};
    var shell = createShell(container, opts);
    var X0 = 2;
    var Y0 = 4;
    var state = {
      eps: clamp(numOr(opts.epsilon, 0.5), 0.05, 1.5),
      delta: clamp(numOr(opts.delta, 0.1), 0.05, 1.5)
    };

    function f(x) { return x * x; }

    /* δ 邻域内 |x² − 4| 的上确界：max(4δ − δ², 4δ + δ²) = 4δ + δ² */
    function maxDeviation(delta) { return 4 * delta + delta * delta; }

    /* 给定 ε 时 δ 的安全上限：4δ + δ² < ε  =>  δ < √(4 + ε) − 2 */
    function safeDelta(eps) { return Math.sqrt(4 + eps) - 2; }

    function satisfied(eps, delta) { return maxDeviation(delta) < eps - 1e-12; }

    shell.slider({
      label: '允许误差 ε',
      min: 0.05,
      max: 1.5,
      step: 0.05,
      value: state.eps,
      format: function (v) { return num(v, 2); },
      ariaLabel: '允许误差 epsilon',
      onInput: function (v) {
        state.eps = Math.round(v * 20) / 20;
        shell.requestPaint();
      }
    });
    shell.slider({
      label: '邻域半径 δ',
      min: 0.05,
      max: 1.5,
      step: 0.05,
      value: state.delta,
      format: function (v) { return num(v, 2); },
      ariaLabel: '邻域半径 delta',
      onInput: function (v) {
        state.delta = Math.round(v * 20) / 20;
        shell.requestPaint();
      }
    });

    shell.canvasLabel('函数 f(x) = x² 在 x = 2 处的极限示意：ε 水平带与 δ 竖直带');
    shell.setLegend([
      { type: 'box', color: C.blue, label: 'ε 带：y = 4 ± ε' },
      { type: 'box', color: C.accent, label: 'δ 邻域：x = 2 ± δ' },
      { type: 'line', color: C.red, label: 'δ 邻域内超出 ε 带的曲线段' }
    ]);
    shell.setHint('先固定 ε、把 δ 调大，看红色曲线段如何越出 ε 带；再把 ε 调小，观察 δ 的安全上限 √(4 + ε) − 2 随之变小。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 46, r: 22, t: 24, b: 40 });
      P.setView(0, 4, -0.9, 17.2);

      var eps = state.eps;
      var delta = state.delta;
      var good = satisfied(eps, delta);
      var bound = safeDelta(eps);
      var dev = maxDeviation(delta);

      P.frame({ xStep: 1, yStep: 4, xLabel: 'x', yLabel: 'y' });

      /* ε 水平带 / δ 竖直带 */
      P.bandY(Y0 - eps, Y0 + eps, withAlpha(C.blue, 0.13));
      P.bandX(X0 - delta, X0 + delta, withAlpha(C.accent, 0.10));
      P.hline(Y0 + eps, { color: C.blue, width: 1, dash: [5, 4] });
      P.hline(Y0 - eps, { color: C.blue, width: 1, dash: [5, 4] });
      P.hline(Y0, { color: C.muted, width: 1, dash: [2, 4] });
      P.vline(X0 - delta, { color: C.accent, width: 1, dash: [5, 4] });
      P.vline(X0 + delta, { color: C.accent, width: 1, dash: [5, 4] });
      P.vline(X0, { color: C.muted, width: 1, dash: [2, 4] });

      /* 抛物线 */
      P.curve(f, { color: C.ink, width: 1.5 });

      /* 高亮：δ 邻域内、但 |f(x) − 4| ≥ ε 的曲线段 */
      var xLow = Math.sqrt(Math.max(0, Y0 - eps));   /* f(x) = 4 − ε 的正根 */
      var xHigh = Math.sqrt(Y0 + eps);               /* f(x) = 4 + ε 的正根 */
      var leftStart = X0 - delta;
      var leftEnd = Math.min(X0, xLow);
      if (leftEnd - leftStart > 1e-6) {
        P.curve(f, { from: leftStart, to: leftEnd, color: C.red, width: 3 });
      }
      var rightStart = Math.max(X0, xHigh);
      var rightEnd = X0 + delta;
      if (rightEnd - rightStart > 1e-6) {
        P.curve(f, { from: rightStart, to: rightEnd, color: C.red, width: 3 });
      }

      /* δ 边界上越界的点（红色空心） */
      var candidates = [
        [X0 - delta, f(X0 - delta)],
        [X0 + delta, f(X0 + delta)]
      ];
      var k, cx, cy;
      for (k = 0; k < candidates.length; k++) {
        cx = candidates[k][0];
        cy = candidates[k][1];
        if (Math.abs(cy - Y0) >= eps - 1e-12) {
          P.dot(cx, cy, { r: 4, fill: C.card, stroke: C.red, width: 1.5 });
        }
      }

      /* (x₀, f(x₀)) */
      P.dot(X0, Y0, { r: 4.2, fill: C.accent, stroke: C.card, width: 1.5 });
      P.text('(2, 4)', X0, Y0, {
        color: C.muted, size: 12, align: 'right', baseline: 'top', dx: -9, dy: 7, halo: true
      });

      /* 带边界文字 */
      var area = P.rect();
      P.textAtPx('4 + ε', area.x + area.w - 5, P.py(Y0 + eps) - 6, {
        color: C.blue, size: 12, align: 'right', baseline: 'bottom', halo: true
      });
      P.textAtPx('4 − ε', area.x + area.w - 5, P.py(Y0 - eps) + 6, {
        color: C.blue, size: 12, align: 'right', baseline: 'top', halo: true
      });
      var a1 = P.px(X0 - delta);
      var a2 = P.px(X0 + delta);
      P.textAtPx('2 − δ', a1, area.y - 6, {
        color: C.accent, size: 12,
        align: a1 < area.x + 34 ? 'left' : 'center',
        baseline: 'bottom', halo: true
      });
      P.textAtPx('2 + δ', a2, area.y - 6, {
        color: C.accent, size: 12,
        align: a2 > area.x + area.w - 34 ? 'right' : 'center',
        baseline: 'bottom', halo: true
      });

      /* 读数 */
      var exampleX = X0 + delta;
      var exampleY = exampleX * exampleX;
      var exampleDev = exampleY - Y0;
      var lines = [];
      lines.push('ε = <b>' + num(eps, 2) + '</b>，δ = <b>' + num(delta, 2) +
        '</b>；δ 邻域内 |f(x) − 4| 的最大值 = 4δ + δ² = <b>' + num(dev, 3) + '</b>');
      if (good) {
        lines.push('<span class="mtw-ok">当前 δ 满足条件 ✓：只要 0 &lt; |x − 2| &lt; δ，就有 |x² − 4| &lt; ε。</span>');
      } else {
        lines.push('<span class="mtw-bad">当前 δ 不满足 ✗：存在 x 使 |f(x) − 4| ≥ ε。例：x = 2 + δ = ' +
          num(exampleX, 2) + ' 时，f(x) = ' + num(exampleY, 2) + '，偏差 ' + num(exampleDev, 2) +
          ' ≥ ε。</span>');
      }
      lines.push('<span class="mtw-muted">当前 ε 下 δ 的安全上限：δ &lt; √(4 + ε) − 2 ≈ <b>' +
        num(bound, 3) + '</b>（ε 越小，这个上限越小）</span>');
      shell.setReadout(lines);
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 7. [W3] mvt —— 罗尔定理 / 拉格朗日中值定理
   *    在 (a, b) 内数值求解 f′(ξ) = k（第一个解），画切线
   * ================================================================== */
  var MVT_FUNCS = [
    {
      key: 'quad',
      name: 'f(x) = x²',
      f: function (x) { return x * x; },
      df: function (x) { return 2 * x; }
    },
    {
      key: 'sin',
      name: 'f(x) = sin x',
      f: function (x) { return Math.sin(x); },
      df: function (x) { return Math.cos(x); }
    },
    {
      key: 'cubic',
      name: 'f(x) = x³ − 3x',
      f: function (x) { return x * x * x - 3 * x; },
      df: function (x) { return 3 * x * x - 3; }
    }
  ];

  function findMvtFunc(key) {
    var i;
    for (i = 0; i < MVT_FUNCS.length; i++) {
      if (MVT_FUNCS[i].key === key) return MVT_FUNCS[i];
    }
    return MVT_FUNCS[0];
  }

  function mountMvt(container, opts) {
    opts = opts || {};
    var shell = createShell(container, opts);
    var state = {
      key: 'quad',
      a: clamp(numOr(opts.a, -1), -2.5, 2.5),
      b: clamp(numOr(opts.b, 2), -2.5, 2.5)
    };
    if (typeof opts.func === 'string' && findMvtFunc(opts.func).key === opts.func) {
      state.key = opts.func;
    }
    if (state.b < state.a + 0.1) {
      state.a = -1;
      state.b = 2;
    }

    var aCtl = null;
    var bCtl = null;

    shell.select({
      label: '函数',
      value: state.key,
      options: MVT_FUNCS.map(function (item) {
        return { value: item.key, label: item.name };
      }),
      onChange: function (value) {
        state.key = value;
        shell.requestPaint();
      }
    });

    function snapInterval() {
      state.a = Math.round(state.a * 20) / 20;
      state.b = Math.round(state.b * 20) / 20;
      state.a = clamp(state.a, -2.5, 2.5);
      state.b = clamp(state.b, -2.5, 2.5);
      if (state.b < state.a + 0.1) {
        if (state.a <= 2.4) {
          state.b = state.a + 0.1;
        } else {
          state.a = 2.4;
          state.b = 2.5;
        }
      }
      if (state.b > 2.5) state.b = 2.5;
      if (aCtl) aCtl.set(state.a);
      if (bCtl) bCtl.set(state.b);
    }

    aCtl = shell.slider({
      label: '区间左端点 a',
      min: -2.5,
      max: 2.5,
      step: 0.05,
      value: state.a,
      format: function (v) { return 'a = ' + num(v, 2); },
      ariaLabel: '区间左端点 a',
      onInput: function (v) {
        state.a = v;
        snapInterval();
        shell.requestPaint();
      }
    });
    bCtl = shell.slider({
      label: '区间右端点 b',
      min: -2.5,
      max: 2.5,
      step: 0.05,
      value: state.b,
      format: function (v) { return 'b = ' + num(v, 2); },
      ariaLabel: '区间右端点 b',
      onInput: function (v) {
        state.b = v;
        snapInterval();
        shell.requestPaint();
      }
    });

    shell.canvasLabel('函数曲线、割线 AB 与 ξ 处的切线');
    shell.setLegend([
      { type: 'line', color: C.ink, label: 'f(x)' },
      { type: 'line', color: C.blue, label: '割线 AB' },
      { type: 'line', color: C.accent, label: 'ξ 处切线' }
    ]);
    shell.setHint('拖动 a、b 改变区间；若区间内有多条平行于割线的切线，图中只标出从左往右的第一个 ξ。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var fn = findMvtFunc(state.key);
      var a = state.a;
      var b = state.b;

      if (!(b > a)) {
        shell.setReadout('<span class="mtw-bad">区间无效：需要 a &lt; b。</span>');
        return;
      }

      var fa = fn.f(a);
      var fb = fn.f(b);
      var k = (fb - fa) / (b - a);
      var xi = null;
      var slope = null;
      if (isFinite(k)) {
        var root = firstRootIn(function (x) { return fn.df(x) - k; }, a, b, 3000);
        if (root != null && isFinite(root) && root > a - 1e-9 && root < b + 1e-9) {
          xi = root;
          slope = fn.df(root);
        }
      }

      /* 窗口：自动包含 [a, b]，四周留白 */
      var margin = Math.max(0.45, 0.3 * (b - a));
      var xmin = a - margin;
      var xmax = b + margin;

      /* y 范围：采样 + 端点 + ξ 处 */
      var vals = [];
      var i, x, y;
      for (i = 0; i <= 240; i++) {
        x = xmin + (xmax - xmin) * i / 240;
        y = fn.f(x);
        if (isFinite(y)) vals.push(y);
      }
      vals.push(fa, fb);
      if (xi != null) vals.push(fn.f(xi));
      var ymin = Math.min.apply(null, vals);
      var ymax = Math.max.apply(null, vals);
      if (!isFinite(ymin) || !isFinite(ymax) || ymax - ymin < 0.6) {
        var mid = (ymin + ymax) / 2;
        if (!isFinite(mid)) mid = 0;
        ymin = mid - 0.5;
        ymax = mid + 0.5;
      }
      var padY = (ymax - ymin) * 0.16;
      ymin -= padY;
      ymax += padY;

      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 46, r: 22, t: 24, b: 40 });
      P.setView(xmin, xmax, ymin, ymax);
      P.frame({ xLabel: 'x', yLabel: 'y' });

      /* 曲线 */
      P.curve(fn.f, { color: C.ink, width: 1.5 });

      /* 割线（延长到整个窗口） */
      P.segment(xmin, fa + k * (xmin - a), xmax, fa + k * (xmax - a), {
        color: C.blue, width: 1.5
      });

      /* ξ 与切线 */
      if (xi != null) {
        var fxi = fn.f(xi);
        P.segment(xmin, fxi + slope * (xmin - xi), xmax, fxi + slope * (xmax - xi), {
          color: C.accent, width: 1.5
        });
        P.vline(xi, { color: C.accent, width: 1, dash: [3, 4], alpha: 0.85 });
        P.dot(xi, fxi, { r: 4.6, fill: C.accent, stroke: C.card, width: 1.5 });
        P.text('ξ', xi, fxi, {
          color: C.accent, size: 14, align: 'left', baseline: 'bottom',
          dx: 9, dy: -5, halo: true
        });
      }

      /* 端点 A、B */
      P.dot(a, fa, { r: 4.6, fill: C.blue, stroke: C.card, width: 1.5 });
      P.dot(b, fb, { r: 4.6, fill: C.blue, stroke: C.card, width: 1.5 });
      P.text('A', a, fa, {
        color: C.blue, size: 13, align: 'right', baseline: 'bottom',
        dx: -8, dy: -4, halo: true
      });
      P.text('B', b, fb, {
        color: C.blue, size: 13, align: 'left', baseline: 'bottom',
        dx: 8, dy: -4, halo: true
      });

      /* 读数 */
      var lines = [];
      lines.push('区间 <b>[' + num(a, 2) + ', ' + num(b, 2) +
        ']</b>，割线斜率 k = [f(b) − f(a)] / (b − a) = <b>' + num(k, 3) + '</b>');
      if (xi != null) {
        lines.push('ξ = <b>' + num(xi, 3) + '</b>，f′(ξ) = <b>' + num(slope, 3) +
          '</b>，f(ξ) = <b>' + num(fn.f(xi), 3) + '</b>（与 k 相等）');
      } else {
        lines.push('<span class="mtw-bad">数值求解未找到 ξ（斜率或导数异常，请调整 a、b 或换一个函数）。</span>');
      }
      if (Math.abs(fb - fa) < 1e-9) {
        lines.push('<span class="mtw-ok">此时 f(a) = f(b)，即罗尔定理：k = 0，ξ 是 (a, b) 内的驻点。</span>');
      } else {
        lines.push('<span class="mtw-muted">这是拉格朗日中值定理：在 (a, b) 内至少存在一个 ξ，使切线平行于割线。</span>');
      }
      shell.setReadout(lines);
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 8. [W4] taylor —— 泰勒多项式逼近
   *    展开点固定 x₀ = 0；x ∈ [−2, 2]；y 轴自适应但限制在合理范围
   * ================================================================== */
  var SUP_DIGITS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  var SUB_DIGITS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };

  function supNum(n) {
    var text = String(n);
    var out = '';
    var i;
    for (i = 0; i < text.length; i++) out += SUP_DIGITS[text.charAt(i)] || text.charAt(i);
    return out;
  }

  function subNum(n) {
    var text = String(n);
    var out = '';
    var i;
    for (i = 0; i < text.length; i++) out += SUB_DIGITS[text.charAt(i)] || text.charAt(i);
    return out;
  }

  function factorial(n) {
    var result = 1;
    var i;
    for (i = 2; i <= n; i++) result *= i;
    return result;
  }

  var TAYLOR_FUNCS = [
    {
      key: 'exp',
      name: 'f(x) = eˣ',
      f: function (x) { return Math.exp(x); },
      series: function (x, n) {
        /* eˣ 的 n 阶麦克劳林多项式：Σ xᵏ / k! */
        var sum = 0;
        var t = 1;
        var k;
        for (k = 0; k <= n; k++) {
          sum += t;
          t *= x / (k + 1);
        }
        return sum;
      }
    },
    {
      key: 'sin',
      name: 'f(x) = sin x',
      f: function (x) { return Math.sin(x); },
      series: function (x, n) {
        /* 只保留奇数次项：(−1)^j x^(2j+1) / (2j+1)! */
        var sum = 0;
        var k, j, sign;
        for (k = 1; k <= n; k += 2) {
          j = (k - 1) / 2;
          sign = (j % 2 === 0) ? 1 : -1;
          sum += sign * Math.pow(x, k) / factorial(k);
        }
        return sum;
      }
    },
    {
      key: 'geo',
      name: 'f(x) = 1 / (1 − x)',
      f: function (x) { return 1 / (1 - x); },
      series: function (x, n) {
        /* 等比级数部分和：1 + x + x² + … + xⁿ */
        var sum = 0;
        var t = 1;
        var k;
        for (k = 0; k <= n; k++) {
          sum += t;
          t *= x;
        }
        return sum;
      }
    }
  ];

  function findTaylorFunc(key) {
    var i;
    for (i = 0; i < TAYLOR_FUNCS.length; i++) {
      if (TAYLOR_FUNCS[i].key === key) return TAYLOR_FUNCS[i];
    }
    return TAYLOR_FUNCS[0];
  }

  /* 生成多项式公式文本，例如 T₃(x) = 1 + x + x²/2 + x³/6 */
  function polyFormula(item, n) {
    var head = 'T' + subNum(n) + '(x) = ';
    var parts = [];
    var k, g;
    if (item.key === 'exp') {
      var expNames = ['1', 'x', 'x²/2', 'x³/6', 'x⁴/24', 'x⁵/120', 'x⁶/720'];
      for (k = 0; k <= n && k < expNames.length; k++) parts.push(expNames[k]);
      if (n >= expNames.length) return head + parts.join(' + ') + ' + ⋯';
      return head + parts.join(' + ');
    }
    if (item.key === 'sin') {
      if (n < 1) return head + '0';
      var sinTerms = ['x', 'x³/6', 'x⁵/120', 'x⁷/5040', 'x⁹/362880'];
      var used = 0;
      var pieces = [];
      for (k = 1; k <= n && used < sinTerms.length; k += 2) {
        if (used === 0) pieces.push(sinTerms[0]);
        else pieces.push((used % 2 === 1 ? ' − ' : ' + ') + sinTerms[used]);
        used += 1;
      }
      return head + pieces.join('');
    }
    /* geo：1 + x + x² + … */
    for (g = 0; g <= n; g++) {
      if (g === 0) parts.push('1');
      else if (g === 1) parts.push('x');
      else if (g <= 6) parts.push('x' + supNum(g));
      else break;
    }
    return head + parts.join(' + ') + (n > 6 ? ' + ⋯' : '');
  }

  /* 自适应 y 范围：采样原函数与多项式，跳过离群值，并夹到合理区间 */
  function taylorYRange(item, n) {
    var vals = [];
    var i, x, y1, y2;
    for (i = 0; i <= 240; i++) {
      x = -2 + 4 * i / 240;
      y1 = item.f(x);
      y2 = item.series(x, n);
      if (isFinite(y1) && Math.abs(y1) <= 10) vals.push(y1);
      if (isFinite(y2) && Math.abs(y2) <= 10) vals.push(y2);
    }
    var ymin, ymax;
    if (!vals.length) {
      ymin = -2;
      ymax = 2;
    } else {
      ymin = Math.min.apply(null, vals);
      ymax = Math.max.apply(null, vals);
    }
    ymin = Math.max(-12, ymin);
    ymax = Math.min(12, ymax);
    if (ymax - ymin < 1.2) {
      var mid = (ymin + ymax) / 2;
      ymin = mid - 0.8;
      ymax = mid + 0.8;
    }
    var pad = Math.max(0.3, (ymax - ymin) * 0.14);
    return { ymin: ymin - pad, ymax: ymax + pad };
  }

  function mountTaylor(container, opts) {
    opts = opts || {};
    var shell = createShell(container, opts);
    var state = {
      key: 'exp',
      n: clamp(Math.round(numOr(opts.n, 3)), 0, 10)
    };
    if (typeof opts.func === 'string' && findTaylorFunc(opts.func).key === opts.func) {
      state.key = opts.func;
    }

    shell.select({
      label: '函数',
      value: state.key,
      options: TAYLOR_FUNCS.map(function (item) {
        return { value: item.key, label: item.name };
      }),
      onChange: function (value) {
        state.key = value;
        shell.requestPaint();
      }
    });

    shell.slider({
      label: '展开阶数 n',
      min: 0,
      max: 10,
      step: 1,
      value: state.n,
      format: function (v) { return 'n = ' + Math.round(v); },
      ariaLabel: '展开阶数 n',
      onInput: function (v) {
        state.n = Math.round(v);
        shell.requestPaint();
      }
    });

    shell.canvasLabel('原函数与 n 阶泰勒多项式在区间 [−2, 2] 上的对比');
    shell.setLegend([
      { type: 'line', color: C.blue, dash: true, label: '原函数 f(x)' },
      { type: 'line', color: C.accent, label: '泰勒多项式 Tₙ(x)' },
      { type: 'line', color: '#D9D2C3', dash: true, label: 'x = ±1.5（误差测量处）' }
    ]);
    shell.setHint('固定展开点 x₀ = 0，增大 n 观察多项式如何贴住原函数；离展开点越远，误差通常越大。注：1/(1 − x) 的展开只在 |x| < 1 收敛。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var item = findTaylorFunc(state.key);
      var n = state.n;
      var yRange = taylorYRange(item, n);

      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 46, r: 22, t: 24, b: 40 });
      P.setView(-2, 2, yRange.ymin, yRange.ymax);
      P.frame({ xStep: 1, xLabel: 'x', yLabel: 'y' });

      /* x = ±1.5 参考虚线 */
      P.vline(-1.5, { color: '#D9D2C3', width: 1, dash: [3, 4] });
      P.vline(1.5, { color: '#D9D2C3', width: 1, dash: [3, 4] });

      /* 原函数（蓝色虚线）与多项式（赭石色实线） */
      P.curve(item.f, { color: C.blue, width: 1.5, dash: [7, 5] });
      P.curve(function (x) { return item.series(x, n); }, { color: C.accent, width: 1.5 });

      /* 展开点 x₀ = 0 */
      var f0 = item.f(0);
      if (P.inViewY(f0)) {
        P.dot(0, f0, { r: 4.2, fill: C.accent, stroke: C.card, width: 1.5 });
        P.text('x₀ = 0', 0, f0, {
          color: C.accent, size: 12, align: 'left', baseline: 'top',
          dx: 8, dy: 5, halo: true
        });
      }

      /* x = ±1.5 处：两条曲线上的点 + 误差竖线 */
      var probes = [-1.5, 1.5];
      var pi, pxv, fy, ty, yy0, yy1;
      for (pi = 0; pi < probes.length; pi++) {
        pxv = probes[pi];
        fy = item.f(pxv);
        ty = item.series(pxv, n);
        if (isFinite(fy) && P.inViewY(fy)) {
          P.dot(pxv, fy, { r: 3.2, fill: C.card, stroke: C.blue, width: 1.5 });
        }
        if (isFinite(ty) && P.inViewY(ty)) {
          P.dot(pxv, ty, { r: 3.2, fill: C.card, stroke: C.accent, width: 1.5 });
        }
        if (isFinite(fy) && isFinite(ty)) {
          yy0 = clamp(fy, P.ymin, P.ymax);
          yy1 = clamp(ty, P.ymin, P.ymax);
          if (Math.abs(P.py(yy0) - P.py(yy1)) > 3) {
            P.segment(pxv, yy0, pxv, yy1, { color: withAlpha(C.red, 0.7), width: 1, dash: [2, 3] });
          }
        }
      }

      /* 读数 */
      var errPos = Math.abs(item.f(1.5) - item.series(1.5, n));
      var errNeg = Math.abs(item.f(-1.5) - item.series(-1.5, n));
      var lines = [];
      lines.push('n = <b>' + n + '</b>；在 x = 1.5 处误差 ≈ <b>' + htmlNum(errPos, 4) +
        '</b>，在 x = −1.5 处误差 ≈ <b>' + htmlNum(errNeg, 4) + '</b>');
      if (item.key === 'geo') {
        lines.push('<span class="mtw-bad">1/(1 − x) 的展开只在 |x| &lt; 1 收敛：在 x = ±1.5 处，误差会随 n 增大反而变大。</span>');
      } else {
        lines.push('<span class="mtw-muted">n 越大，多项式在展开点附近逼近得越好；离 x₀ = 0 越远，误差通常越大。</span>');
      }
      shell.setReadout(lines);
      shell.setFormula(polyFormula(item, n));
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 9. [W5] tangent —— 割线趋于切线（导数的几何意义）
   *    f(x) = x²；h 采用对数刻度滑块（0.01 ~ 1）
   * ================================================================== */
  function mountTangent(container, opts) {
    opts = opts || {};
    var shell = createShell(container, opts);
    var state = {
      x0: clamp(numOr(opts.x0, 1), -2, 2),
      logH: clamp(numOr(opts.hLog, -1), -2, 0)
    };
    if (opts.h != null) {
      var hValue = Number(opts.h);
      if (isFinite(hValue) && hValue >= 0.01 && hValue <= 1) {
        state.logH = Math.log(hValue) / Math.LN10;
      }
    }

    shell.slider({
      label: '切点横坐标 x₀',
      min: -2,
      max: 2,
      step: 0.05,
      value: state.x0,
      format: function (v) { return 'x₀ = ' + num(v, 2); },
      ariaLabel: '切点横坐标 x0',
      onInput: function (v) {
        state.x0 = Math.round(v * 20) / 20;
        shell.requestPaint();
      }
    });
    shell.slider({
      label: '增量 h（对数刻度，0.01 ~ 1）',
      min: -2,
      max: 0,
      step: 0.01,
      value: state.logH,
      format: function (v) { return 'h = ' + num(Math.pow(10, v), 3); },
      ariaLabel: '增量 h（对数刻度）',
      onInput: function (v) {
        state.logH = v;
        shell.requestPaint();
      }
    });

    shell.canvasLabel('割线 PQ 与切线随 h 减小而逐渐重合的示意图');
    shell.setLegend([
      { type: 'line', color: C.ink, label: 'f(x) = x²' },
      { type: 'line', color: C.blue, label: '割线 PQ' },
      { type: 'line', color: C.accent, label: '切线（斜率 2x₀）' },
      { type: 'line', color: '#9C9588', dash: true, label: '直角边 h 与 Δy' }
    ]);
    shell.setHint('h 越小，割线越贴近切线。对 f(x) = x²，差商可化简为 2x₀ + h，所以两条线的斜率差恰好等于 h。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var x0 = state.x0;
      var h = Math.pow(10, state.logH);
      var x1 = x0 + h;
      var y0 = x0 * x0;
      var y1 = x1 * x1;
      var kSec = (y1 - y0) / h; /* 数值差商，理论上等于 2x₀ + h */
      var kTan = 2 * x0;

      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 46, r: 24, t: 24, b: 40 });
      var xmin = -2.9;
      var xmax = 3.4;
      P.setView(xmin, xmax, -1.4, 11.9);
      P.frame({ xStep: 1, yStep: 2, xLabel: 'x', yLabel: 'y' });

      /* 曲线 */
      P.curve(function (x) { return x * x; }, { color: C.ink, width: 1.5 });

      /* 切线（赭石色）与割线（蓝色） */
      P.segment(xmin, y0 + kTan * (xmin - x0), xmax, y0 + kTan * (xmax - x0), {
        color: C.accent, width: 1.5
      });
      P.segment(xmin, y0 + kSec * (xmin - x0), xmax, y0 + kSec * (xmax - x0), {
        color: C.blue, width: 1.5
      });

      /* 直角三角形：h 与 Δy */
      P.segment(x0, y0, x1, y0, { color: '#9C9588', width: 1, dash: [4, 4] });
      P.segment(x1, y0, x1, y1, { color: '#9C9588', width: 1, dash: [4, 4] });
      P.textAtPx('h', (P.px(x0) + P.px(x1)) / 2, P.py(y0) + 12, {
        color: C.muted, size: 12, align: 'center', baseline: 'top', halo: true
      });
      P.textAtPx('Δy', P.px(x1) + 7, (P.py(y0) + P.py(y1)) / 2, {
        color: C.muted, size: 12, align: 'left', baseline: 'middle', halo: true
      });

      /* P、Q 两点 */
      P.dot(x0, y0, { r: 5, fill: C.accent, stroke: C.card, width: 1.5 });
      P.dot(x1, y1, { r: 4.4, fill: C.blue, stroke: C.card, width: 1.5 });
      P.text('P', x0, y0, {
        color: C.accent, size: 13, align: 'right', baseline: 'top',
        dx: -8, dy: 6, halo: true
      });
      P.text('Q', x1, y1, {
        color: C.blue, size: 13, align: 'left', baseline: 'bottom',
        dx: 8, dy: -6, halo: true
      });
      if (h < 0.035) {
        P.textAtPx('h → 0：Q 趋近 P', P.px(x0) + 14, P.py(y0) - 24, {
          color: C.muted, size: 12, align: 'left', baseline: 'middle',
          font: 'sans', halo: true
        });
      }

      /* 读数 */
      var lines = [];
      lines.push('割线斜率 = [f(x₀ + h) − f(x₀)] / h = <b>' + num(kSec, 4) +
        '</b>，切线斜率 = 2x₀ = <b>' + num(kTan, 4) + '</b>');
      lines.push('P = (' + num(x0, 2) + ', ' + num(y0, 2) + ')，Q = (' + num(x1, 2) + ', ' +
        num(y1, 2) + ')，两斜率之差 = h = <b>' + num(h, 4) + '</b>');
      if (h <= 0.1) {
        lines.push('<span class="mtw-ok">h 已经很小，割线与切线几乎重合 ✓</span>');
      } else {
        lines.push('<span class="mtw-muted">继续减小 h：割线斜率 ' + num(kSec, 3) +
          ' 会逐渐逼近切线斜率 ' + num(kTan, 3) + '。</span>');
      }
      shell.setReadout(lines);
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 10. [W6] det2 —— 二阶行列式与有向面积
   *     矩阵 [[a, b], [c, d]]，列向量 v₁ = (a, c)，v₂ = (b, d)
   *     det = ad − bc，面积 = |det|；det < 0 表示方向反转
   * ================================================================== */
  function matrixHTML(a, b, c, d) {
    var cells = [a, b, c, d].map(function (v) {
      return '<span class="mtw-mcell">' + num(v, 1) + '</span>';
    }).join('');
    return '<span class="mtw-matrix" aria-label="二阶矩阵">' + cells + '</span>';
  }

  function mountDet2(container, opts) {
    opts = opts || {};
    var shell = createShell(container, extend({
      maxCanvasWidth: 620,
      height: function (width) { return Math.max(320, Math.min(width, 520)); }
    }, opts));
    var state = {
      a: clamp(numOr(opts.a, 1.2), -2, 2),
      b: clamp(numOr(opts.b, 0.5), -2, 2),
      c: clamp(numOr(opts.c, 0.3), -2, 2),
      d: clamp(numOr(opts.d, 1.4), -2, 2)
    };
    shell.addControlsClass('mtw-quad');

    ['a', 'b', 'c', 'd'].forEach(function (key) {
      shell.slider({
        label: '矩阵元素 ' + key,
        min: -2,
        max: 2,
        step: 0.1,
        value: state[key],
        format: function (v) { return num(v, 1); },
        ariaLabel: '矩阵元素 ' + key,
        onInput: function (v) {
          state[key] = Math.round(v * 10) / 10;
          shell.requestPaint();
        }
      });
    });

    shell.canvasLabel('矩阵的两个列向量及其张成的平行四边形');
    shell.setLegend([
      { type: 'box', color: C.accent, label: 'det > 0（面积 = det）' },
      { type: 'box', color: C.red, label: 'det < 0（方向反转）' },
      { type: 'line', color: '#6E4C30', label: 'v₁ = (a, c)' },
      { type: 'line', color: C.blue, label: 'v₂ = (b, d)' }
    ]);
    shell.setHint('拖动 a、b、c、d：两列共线时 det = 0；让一列反向或交换两列，det 变号（方向反转），但面积只看 |det|。');

    function draw() {
      var size = shell.size();
      if (!size.w || !size.h) return;
      var a = state.a;
      var b = state.b;
      var c = state.c;
      var d = state.d;
      var det = a * d - b * c;
      var areaValue = Math.abs(det);
      var positive = det > 1e-9;
      var negative = det < -1e-9;

      var P = new Plot2D(shell.ctx, size.w, size.h, { l: 42, r: 24, t: 28, b: 40 });
      P.fitAspect(3.3);
      P.frame({ xStep: 1, yStep: 1, xLabel: 'x', yLabel: 'y' });

      var v1 = [a, c];
      var v2 = [b, d];
      var p3 = [a + b, c + d];
      var fill = positive ? withAlpha(C.accent, 0.18)
        : (negative ? withAlpha(C.red, 0.14) : withAlpha('#9C9588', 0.12));
      var stroke = positive ? C.accent : (negative ? C.red : '#9C9588');

      /* 平行四边形：原点 → v₁ → v₁+v₂ → v₂ */
      P.polygon([[0, 0], v1, p3, v2], {
        fill: fill,
        stroke: stroke,
        width: 1.5,
        dash: (positive || negative) ? [] : [5, 4]
      });

      /* 两个列向量 */
      var v1Color = '#6E4C30';
      var v2Color = C.blue;
      P.arrow(0, 0, a, c, { color: v1Color, width: 1.5, head: 10 });
      P.arrow(0, 0, b, d, { color: v2Color, width: 1.5, head: 10 });

      /* 向量标签 */
      function vectorLabel(x, y, text, color) {
        var len = Math.sqrt(x * x + y * y);
        var ux = len > 1e-9 ? x / len : 1;
        var uy = len > 1e-9 ? y / len : 0;
        var lx = P.px(x) + ux * 11;
        var ly = P.py(y) - uy * 11;
        P.textAtPx(text, lx, ly, {
          color: color,
          size: 12,
          font: 'sans',
          align: ux >= 0 ? 'left' : 'right',
          baseline: uy >= 0 ? 'bottom' : 'top',
          halo: true
        });
      }
      var len1 = Math.sqrt(a * a + c * c);
      var len2 = Math.sqrt(b * b + d * d);
      var zeroLabelOffset2 = (len1 <= 0.05 && len2 <= 0.05) ? 28 : 12;
      if (len1 > 0.05) {
        vectorLabel(a, c, 'v₁ = (' + num(a, 1) + ', ' + num(c, 1) + ')', v1Color);
      } else {
        P.textAtPx('v₁ = 0', P.px(0) + 8, P.py(0) + 12, {
          color: v1Color, size: 12, font: 'sans', align: 'left', baseline: 'top', halo: true
        });
      }
      if (len2 > 0.05) {
        vectorLabel(b, d, 'v₂ = (' + num(b, 1) + ', ' + num(d, 1) + ')', v2Color);
      } else {
        P.textAtPx('v₂ = 0', P.px(0) + 8, P.py(0) + zeroLabelOffset2, {
          color: v2Color, size: 12, font: 'sans', align: 'left', baseline: 'top', halo: true
        });
      }

      /* 定向圆弧 + 文字：det > 0 逆时针，det < 0 顺时针 */
      if (Math.abs(det) > 1e-9 && len1 > 0.15 && len2 > 0.15) {
        var radius = Math.min(len1, len2) * 0.42;
        var angle1 = Math.atan2(c, a);
        var angle2 = Math.atan2(d, b);
        var ccw = det > 0;
        var arcInfo = P.mathArc(0, 0, radius, angle1, angle2, ccw, {
          color: ccw ? C.green : C.red,
          width: 1.5,
          head: 7
        });
        var mx = arcInfo.mid[0];
        var my = arcInfo.mid[1];
        var mLen = Math.sqrt(mx * mx + my * my) || 1;
        P.textAtPx(ccw ? '逆时针' : '顺时针', P.px(mx) + (mx / mLen) * 13, P.py(my) - (my / mLen) * 13, {
          color: ccw ? C.green : C.red,
          size: 12,
          font: 'sans',
          align: 'center',
          baseline: 'middle',
          halo: true
        });
      }

      /* 读数 */
      var lines = [];
      lines.push(matrixHTML(a, b, c, d) +
        'det = ad − bc = (' + num(a, 1) + ')(' + num(d, 1) + ') − (' +
        num(b, 1) + ')(' + num(c, 1) + ') = <b>' + num(det, 2) +
        '</b>，面积 = |det| = <b>' + num(areaValue, 2) + '</b>');
      if (positive) {
        lines.push('<span class="mtw-ok">det &gt; 0：定向保持（v₁ → v₂ 为逆时针，面积 = det）。</span>');
      } else if (negative) {
        lines.push('<span class="mtw-bad">det &lt; 0：方向反转！（v₁ → v₂ 为顺时针；面积为 |det| = ' +
          num(areaValue, 2) + '）</span>');
      } else {
        lines.push('<span class="mtw-muted">det = 0：两列线性相关（共线），平行四边形退化为线段，面积 0。</span>');
      }
      lines.push('<span class="mtw-muted">列向量：v₁ = (a, c) = (' + num(a, 1) + ', ' + num(c, 1) +
        ')，v₂ = (b, d) = (' + num(b, 1) + ', ' + num(d, 1) + ')</span>');
      shell.setReadout(lines);
    }

    shell.setDraw(draw);
    return { destroy: shell.destroy };
  }

  /* ==================================================================
   * 11. 导出接口：window.WIDGETS[id] = { title, desc, mount }
   * ================================================================== */
  var WIDGETS = global.WIDGETS || {};

  WIDGETS['epsilon-n'] = {
    title: 'ε-N 语言：数列极限',
    desc: '拖动 ε，观察「满足 |aₙ − 1| < ε 的最小 N」如何随 ε 变小而增大。',
    mount: mountEpsilonN
  };

  WIDGETS['epsilon-delta'] = {
    title: 'ε-δ 语言：函数极限',
    desc: '在 x₀ = 2 处考察 f(x) = x² 的极限：δ 取大了，δ 邻域内的曲线就会越出 ε 带。',
    mount: mountEpsilonDelta
  };

  WIDGETS['mvt'] = {
    title: '罗尔定理与拉格朗日中值定理',
    desc: '在区间 (a, b) 内寻找切线斜率等于割线斜率的 ξ；f(a) = f(b) 时即罗尔定理。',
    mount: mountMvt
  };

  WIDGETS['taylor'] = {
    title: '泰勒多项式逼近',
    desc: '改变阶数 n，观察多项式如何逼近 eˣ、sin x 与 1/(1 − x)，以及展开点外的误差。',
    mount: mountTaylor
  };

  WIDGETS['tangent'] = {
    title: '割线与切线：导数的几何意义',
    desc: 'h 越小时割线越接近切线：对 x²，割线斜率 2x₀ + h 趋于切线斜率 2x₀。',
    mount: mountTangent
  };

  WIDGETS['det2'] = {
    title: '二阶行列式与有向面积',
    desc: '拖动矩阵元素，观察两个列向量张成的平行四边形：有向面积 det = ad − bc，符号表示定向。',
    mount: mountDet2
  };

  global.WIDGETS = WIDGETS;
})(typeof window !== 'undefined' ? window : this);
