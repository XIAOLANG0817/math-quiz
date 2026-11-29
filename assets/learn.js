/* 学习之路 + 实验室（交互演示）视图
 * 依赖：window.LEARN（data/learn.js）、window.BANK、window.WIDGETS（assets/widgets.js）
 */
(function () {
  'use strict';

  var L = window.LEARN;
  var mounted = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  function renderMath(el) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false
      });
    } catch (e) { }
  }
  function app() { return document.getElementById('app'); }

  /* ---------- 进度：直接读 localStorage，避免和 app.js 耦合 ---------- */
  function progress() {
    try {
      var s = JSON.parse(localStorage.getItem('mathqa.v1') || '{}');
      return s.answers || {};
    } catch (e) { return {}; }
  }
  function levelStat(lvId) {
    var ans = progress();
    var lv = (window.BANK.levels || []).filter(function (x) { return x.id === lvId; })[0];
    if (!lv) return { done: 0, total: 0, ok: 0 };
    var done = 0, ok = 0;
    lv.questions.forEach(function (q) {
      if (ans[q.id]) { done++; if (ans[q.id].ok) ok++; }
    });
    return { done: done, total: lv.questions.length, ok: ok };
  }
  // 关卡对应的「主课件」：一个关卡可能涉及多节，这里取最贴近的一节
  var LEVEL_TO_CH = {
    A1: '1-2', A2: '1-3', A3: '2-4', A4: '1-5', A5: '2-2', A6: '2-4'
  };
  function chapterOfLevel(lvId) {
    if (LEVEL_TO_CH[lvId]) return LEVEL_TO_CH[lvId];
    var c = L.chapters.filter(function (x) { return x.level === lvId; })[0];
    return c ? c.id : null;
  }

  /* ---------- 学习之路 ---------- */
  function viewLearnList(parts) {
    var tab = parts[1] === 'lv' ? 'lv' : 'ch';
    var html = '<h2 class="sec" style="margin-top:10px">学习之路' +
      '<span class="sub">按教材章节走，也可以按关卡走</span></h2>';
    html += '<div class="seg" id="seg">' +
      '<button data-tab="ch" class="' + (tab === 'ch' ? 'on' : '') + '">按章节</button>' +
      '<button data-tab="lv" class="' + (tab === 'lv' ? 'on' : '') + '">按关卡</button></div>';

    if (tab === 'ch') {
      html += '<div class="chaps">';
      L.chapters.forEach(function (c) {
        var st = c.level ? levelStat(c.level) : null;
        var pct = st && st.total ? Math.round(st.done / st.total * 100) : 0;
        var parts2 = [];
        if (c.widget) parts2.push('交互');
        parts2.push('视频');
        html += '<a class="chap" href="#/learn/' + c.id + '">' +
          '<div class="cno">' + esc(c.no) + '</div>' +
          '<div class="cbody"><b>' + esc(c.title) + '</b>' +
          '<span class="ctag">' + esc(c.tagline) + '</span>' +
          '<div class="cchips">' + parts2.map(function (x) { return '<i>' + x + '</i>'; }).join('') +
          (st ? '<i class="lvl">' + st.done + '/' + st.total + ' 题</i>' : '') +
          '</div>' +
          (st && st.done ? '<div class="bar2"><i style="width:' + pct + '%"></i></div>' : '') +
          '</div><div class="cgo">→</div></a>';
      });
      html += '</div>';
    } else {
      html += '<div class="lvgrid">';
      (window.BANK.levels || []).forEach(function (lv) {
        var st = levelStat(lv.id);
        var ch = chapterOfLevel(lv.id);
        html += '<div class="lvcard"><div class="ln">' + lv.id + '</div>' +
          '<div class="lname">' + esc(lv.name) + '</div>' +
          '<div class="lmeta">' + st.done + '/' + st.total + ' 题' +
          (ch ? ' · 对应 <a href="#/learn/' + ch + '">' + ch + '</a>' : '') + '</div>' +
          '<div style="display:flex;gap:6px"><a class="btn sm primary" href="#/level/' + lv.id + '">去练</a>' +
          '<a class="btn sm" href="#/exam/quiz-' + lv.id + '">小测</a></div></div>';
      });
      html += '</div>';
    }

    app().innerHTML = html;
    renderMath(app());
    $$('#seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/learn' + (b.dataset.tab === 'lv' ? '/lv' : '');
      });
    });
  }

  /* ---------- 课件页 ---------- */
  function viewChapter(id) {
    var c = L.chapters.filter(function (x) { return x.id === id; })[0];
    if (!c) { location.hash = '#/learn'; return; }

    var h = '<div class="crumb"><a href="#/learn">学习之路</a> / ' + esc(c.no) + ' ' + esc(c.title) + '</div>';
    h += '<h1 class="cw-title">' + esc(c.no) + '　' + esc(c.title) + '</h1>';
    h += '<p class="cw-lead">' + esc(c.tagline) + '</p>';
    h += '<p class="tiny muted">课程课件 ' + esc(c.id) + '（' + c.pages + ' 页）· 本节要义与定理由组员整理</p>';

    h += '<div class="cw-grid">';
    h += '<section class="card"><h3>本节要义</h3><ol class="cw-points">' +
      c.points.map(function (p) { return '<li>' + rich(p) + '</li>'; }).join('') + '</ol></section>';
    h += '<section class="card"><h3>关键定义与定理</h3>' +
      c.defs.map(function (d) {
        return '<div class="def"><span class="dname">' + esc(d.name) + '</span>' +
          '<span class="dtex">' + esc(d.tex) + '</span></div>';
      }).join('') + '</section>';
    h += '</div>';

    h += '<section class="card"><h3>常见错误</h3><ul class="cw-pit">' +
      c.pitfalls.map(function (p) { return '<li>' + rich(p) + '</li>'; }).join('') + '</ul></section>';

    if (c.widget) {
      h += '<section class="card"><h3>动手看：把参数拖一拖</h3>' +
        '<div id="cwWidget" class="cw-widget"></div>' +
        '<div class="tiny muted" style="margin-top:8px">课堂投屏时可直接拖动滑块演示。</div></section>';
    }

    h += '<section class="card"><h3>看视频讲解</h3>' + videoCard(c) + '</section>';

    h += '<div class="cw-actions">' +
      (c.level ? '<a class="btn primary" href="#/level/' + c.level + '">去练 ' + c.level + ' 的题 →</a>' : '') +
      (c.pdf ? '<a class="btn" href="' + c.pdf + '" target="_blank" rel="noopener">原文课件 PDF（' +
        c.pages + ' 页）</a>' : '') +
      '<a class="btn" href="#/lab">打开实验室</a></div>';

    app().innerHTML = h;
    renderMath(app());

    if (c.videos && c.videos.length) mountVideo(c);

    if (c.widget && window.WIDGETS && window.WIDGETS[c.widget]) {
      var box = document.getElementById('cwWidget');
      try { mounted = window.WIDGETS[c.widget].mount(box, {}); } catch (e) { box.textContent = '演示加载失败：' + e.message; }
    }
  }

  function videoCard(c) {
    var v = L.video;
    if (!v || !v.bvid) return '<p class="muted tiny">视频尚未配置。</p>';
    var list = c.videos || [];
    if (!list.length) {
      return '<div class="vph"><div class="vph-ico">▶</div>' +
        '<div><b>' + esc(v.creator) + '</b>' +
        '<div class="tiny muted">本节暂无对应分 P，可到合集里自行查找</div></div>' +
        '<a class="btn sm" href="' + v.url + '" target="_blank" rel="noopener">去 B 站看 →</a></div>';
    }
    var h = '<p class="tiny muted" style="margin:0 0 8px">来源：' +
      '<a href="' + v.space + '" target="_blank" rel="noopener">' + esc(v.creator) + '</a>' +
      '（同一创作者 · B 站）· 需联网播放，离线时以课件为准</p>';
    h += '<div class="vchips" id="vchips">';
    list.forEach(function (it, i) {
      h += '<button class="vchip' + (i === 0 ? ' on' : '') + '" data-page="' + it.p + '">' +
        'P' + it.p + ' · ' + esc(it.t) + '</button>';
    });
    h += '</div><div id="vframe" class="vmount"></div>';
    return h;
  }

  function mountVideo(c) {
    var list = (c && c.videos) || [];
    if (!list.length) return;
    var box = document.getElementById('vframe');
    var chips = $$('#vchips .vchip');
    function load(page) {
      var src = 'https://player.bilibili.com/player.html?bvid=' + L.video.bvid +
        '&page=' + page + '&high_quality=1&danmaku=0&autoplay=0';
      box.innerHTML = '<div class="vwrap"><iframe src="' + src + '" scrolling="no" ' +
        'frameborder="0" allowfullscreen="true" loading="lazy"></iframe></div>' +
        '<div class="tiny muted" style="margin-top:6px">播放不了？' +
        '<a href="' + L.video.url + '?p=' + page + '" target="_blank" rel="noopener" ' +
        'style="color:var(--accent)">在 B 站打开 P' + page + ' →</a></div>';
    }
    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        load(b.dataset.page);
      });
    });
    // 默认不自动拉 iframe（省流量、离线不报错），第一次点击才加载
    box.innerHTML = '<div class="vph"><div class="vph-ico">▶</div>' +
      '<div><b>选择一个分 P 开始播放</b>' +
      '<div class="tiny muted">默认不加载播放器，点击上方任意分 P 才联网加载</div></div>' +
      '<a class="btn sm" href="' + L.video.url + '" target="_blank" rel="noopener">去 B 站看 →</a></div>';
  }

  /* ---------- 实验室 ---------- */
  function viewLabList() {
    var h = '<h2 class="sec" style="margin-top:10px">实验室' +
      '<span class="sub">拖参数、看现象，课堂大屏可用</span></h2><div class="labgrid">';
    L.labs.forEach(function (lb) {
      h += '<a class="labcard" href="#/lab/' + lb.id + '">' +
        '<b>' + esc(lb.title) + '</b>' +
        '<span>' + esc(lb.desc) + '</span>' +
        (lb.chapter ? '<i>对应课件 ' + lb.chapter + '</i>' : '<i>线性代数</i>') +
        '</a>';
    });
    h += '</div>';
    app().innerHTML = h;
    renderMath(app());
  }

  function viewLab(id) {
    var lb = L.labs.filter(function (x) { return x.id === id; })[0];
    if (!lb) { location.hash = '#/lab'; return; }
    var h = '<div class="crumb"><a href="#/lab">实验室</a> / ' + esc(lb.title) + '</div>';
    h += '<h1 class="cw-title">' + esc(lb.title) + '</h1>';
    h += '<p class="cw-lead">' + esc(lb.desc) + '</p>';
    h += '<section class="card"><div id="labWidget" class="cw-widget"></div></section>';
    if (lb.chapter) {
      h += '<div class="cw-actions"><a class="btn" href="#/learn/' + lb.chapter + '">回到课件 ' +
        lb.chapter + '</a></div>';
    }
    app().innerHTML = h;
    renderMath(app());
    var box = document.getElementById('labWidget');
    if (window.WIDGETS && window.WIDGETS[id]) {
      try { mounted = window.WIDGETS[id].mount(box, {}); } catch (e) { box.textContent = '演示加载失败：' + e.message; }
    } else {
      box.innerHTML = '<p class="muted">演示组件未加载（widgets.js 可能缺失）。</p>';
    }
  }

  /* ---------- 对外 ---------- */
  window.Learn = {
    view: function (parts) {
      if (parts[1] && parts[1] !== 'lv') return viewChapter(parts[1]);
      return viewLearnList(parts);
    },
    lab: function (parts) {
      if (parts[1]) return viewLab(parts[1]);
      return viewLabList();
    },
    chapterForLevel: chapterOfLevel,
    cleanup: function () {
      if (mounted && mounted.destroy) { try { mounted.destroy(); } catch (e) { } }
      mounted = null;
    }
  };
})();
