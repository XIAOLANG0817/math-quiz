/* 动效与交互增强（自包含，不依赖 app.js 内部实现）
 * 页面入场 · 卡片揭示 · 涟漪 · 答对/答错反馈 · 数字滚动 · 成绩彩带
 * 滚动进度条 · 返回顶部 · 快捷键面板 · 深色切换过渡
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastHTML = '';
  var revealIO = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function app() { return document.getElementById('app'); }

  /* ---------------- 入场动画 ---------------- */
  function pageIn() {
    var root = app();
    if (!root || reduce) return;
    var kids = Array.prototype.slice.call(root.children);
    kids.forEach(function (el, i) {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = 'fadeUp .42s cubic-bezier(.2,.85,.25,1) both';
      el.style.animationDelay = Math.min(i * 45, 260) + 'ms';
    });
  }

  function revealAll() {
    var root = app();
    if (!root) return;
    var els = $$('.card, .lv, .chap, .labcard, .examcard, .quizcard, .witem, .lvcard, .dstat, .randomcard', root);
    if (reduce || !('IntersectionObserver' in window)) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('reveal-in');
            revealIO.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    }
    els.forEach(function (el) {
      if (el.dataset.rv) return;
      el.dataset.rv = '1';
      el.classList.add('reveal');
      revealIO.observe(el);
    });
  }

  /* ---------------- 数字滚动 ---------------- */
  function countUp() {
    if (reduce) return;
    $$('.stat b, .dstat b, .summary .big').forEach(function (el) {
      if (el.dataset.counted) return;
      var raw = (el.textContent || '').trim();
      var m = raw.match(/^(\d+)\s*\/\s*(\d+)$/);
      el.dataset.counted = '1';
      if (m) {
        animateNum(el, 0, +m[1], function (v) { el.textContent = v + ' / ' + m[2]; });
      } else if (/^\d+$/.test(raw)) {
        animateNum(el, 0, +raw, function (v) { el.textContent = String(v); });
      }
    });
  }
  function animateNum(el, from, to, set) {
    var start = null, dur = 620;
    function step(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      set(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- 涟漪 ---------------- */
  function attachRipple() {
    document.addEventListener('pointerdown', function (e) {
      var t = e.target.closest && e.target.closest('.btn, .opt, .eq-opt, .lv, .chap, .labcard, .quizcard, .psn, .kp-chip, .randomcard, .examcard, .witem');
      if (!t || reduce) return;
      var r = t.getBoundingClientRect();
      var d = Math.max(r.width, r.height) * 1.1;
      var sp = document.createElement('span');
      sp.className = 'ripple';
      sp.style.width = sp.style.height = d + 'px';
      sp.style.left = (e.clientX - r.left - d / 2) + 'px';
      sp.style.top = (e.clientY - r.top - d / 2) + 'px';
      if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
      t.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 620);
    }, { passive: true });
  }

  /* ---------------- 答题反馈 ---------------- */
  function feedbackEffect(fb) {
    if (!fb || fb.dataset.fx) return;
    fb.dataset.fx = '1';
    fb.classList.add(fb.classList.contains('ok') ? 'fx-ok' : 'fx-no');
    if (fb.classList.contains('no') && !reduce) {
      var q = fb.closest('.q') || fb.parentElement;
      if (q) {
        q.classList.add('shake');
        setTimeout(function () { q.classList.remove('shake'); }, 460);
      }
    }
  }

  /* ---------------- 彩带 ---------------- */
  function confetti() {
    if (reduce) return;
    var cv = document.createElement('canvas');
    cv.className = 'confetti';
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    var COLORS = ['#38bdf8', '#4f46e5', '#22d3ee', '#34d399', '#fbbf24', '#f472b6'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      parts.push({
        x: cv.width * (0.3 + Math.random() * 0.4),
        y: cv.height * 0.32,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 11 - 4,
        g: 0.32 + Math.random() * 0.16,
        s: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        life: 1
      });
    }
    var t0 = performance.now();
    function frame(t) {
      var dt = (t - t0) / 1000;
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(function (p) {
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.995;
        p.rot += p.vr; p.life = Math.max(0, 1 - dt / 2.4);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
        ctx.restore();
      });
      if (dt < 2.4) requestAnimationFrame(frame);
      else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- 滚动进度 + 返回顶部 ---------------- */
  function initScrollUI() {
    var bar = document.createElement('div');
    bar.className = 'scrollbar-progress';
    document.body.appendChild(bar);
    var top = document.createElement('button');
    top.className = 'to-top';
    top.title = '回到顶部';
    top.innerHTML = '↑';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(top);
    function upd() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? window.scrollY / h : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
      top.classList.toggle('show', window.scrollY > 480);
    }
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  /* ---------------- 快捷键面板 ---------------- */
  var SHORTCUTS = [
    ['1 / 2 / 3 / 4', '选择 A / B / C / D'],
    ['Enter', '提交答案 · 下一题'],
    ['W', '打开「小分」AI 引导'],
    ['Esc', '关闭抽屉 / 弹窗'],
    ['T', '切换深色 / 浅色'],
    ['?', '显示这个面板'],
    ['H', '回到首页']
  ];
  function helpPanel() {
    var mask = document.getElementById('modalMask');
    var box = document.getElementById('modalBox');
    if (!mask || !box) return;
    var rows = SHORTCUTS.map(function (s) {
      return '<div class="sc-row"><kbd>' + s[0] + '</kbd><span>' + s[1] + '</span></div>';
    }).join('');
    box.innerHTML = '<div class="modal-card"><h3>快捷键</h3>' + rows +
      '<div class="foot"><button class="btn primary" id="scClose">知道了</button></div></div>';
    mask.hidden = false;
    var c = document.getElementById('scClose');
    if (c) c.addEventListener('click', function () { mask.hidden = true; });
    mask.addEventListener('click', function (e) { if (e.target === mask) mask.hidden = true; });
  }

  function initKeys() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key;
      if (k === '?') { e.preventDefault(); helpPanel(); return; }
      if (k === 'Escape') {
        var mask = document.getElementById('modalMask');
        if (mask && !mask.hidden) { mask.hidden = true; return; }
        if (window.Agent && window.Agent.isOpen()) window.Agent.close();
        return;
      }
      if (k === 't' || k === 'T') {
        var btn = document.getElementById('themeBtn');
        if (btn) btn.click();
      }
      if (k === 'h' || k === 'H') location.hash = '#/';
    });
  }

  /* ---------------- 深色切换过渡 ---------------- */
  function initThemeFX() {
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('#themeBtn')) return;
      document.body.classList.add('theme-switching');
      setTimeout(function () { document.body.classList.remove('theme-switching'); }, 420);
    });
  }

  /* ---------------- 徽标脉冲 ---------------- */
  function pulseBadge() {
    var b = document.getElementById('navWrong');
    if (!b || b.hidden) return;
    b.classList.remove('pulse');
    void b.offsetWidth;
    b.classList.add('pulse');
  }

  /* ---------------- DOM 变化总入口 ---------------- */
  function afterRender() {
    var html = app().innerHTML;
    if (html === lastHTML) return;
    lastHTML = html;
    pageIn();
    revealAll();
    countUp();
    // 答题反馈
    $$('.fb').forEach(feedbackEffect);
    // 成绩页彩带
    var sum = $('.summary .big');
    if (sum && !sum.dataset.celebrated) {
      sum.dataset.celebrated = '1';
      var m = (sum.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
      if (m && +m[2] > 0 && +m[1] / +m[2] >= 0.8) setTimeout(confetti, 420);
    }
    pulseBadge();
  }

  function init() {
    attachRipple();
    initScrollUI();
    initKeys();
    initThemeFX();
    var root = app();
    if (root) {
      afterRender();
      new MutationObserver(function () {
        if (window.__animT) clearTimeout(window.__animT);
        window.__animT = setTimeout(afterRender, 30);
      }).observe(root, { childList: true, subtree: false });
      // 抽屉打开时也跑一次
      new MutationObserver(afterRender).observe(root, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.Anim = { confetti: confetti, help: helpPanel, pageIn: pageIn };
})();
