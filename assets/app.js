/* ================= 微积分与线性代数 · 闯关练习 ================= */
(function () {
  'use strict';

  var BANK = window.BANK;
  var STORE = 'mathqa.v1';
  var PASS = 0.8;            // 关卡通过线
  var app = document.getElementById('app');

  /* ---------------- 工具 ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
  function toast(t) {
    var el = document.getElementById('toast');
    el.textContent = t; el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 1800);
  }
  function pct(n) { return Math.round(n * 100) + '%'; }
  function stars(d) { return ['★☆☆', '★★☆', '★★★'][Math.max(0, Math.min(2, (d || 1) - 1))]; }

  /* ---------------- 状态 ---------------- */
  var META = BANK.meta;
  var LEVELS = BANK.levels;
  var TRACKS = BANK.tracks;
  var ALLQ = {};
  LEVELS.forEach(function (lv) { lv.questions.forEach(function (q) { ALLQ[q.id] = q; }); });
  var QLIST = Object.keys(ALLQ).map(function (k) { return ALLQ[k]; });

  function defaultState() {
    return {
      answers: {}, wrong: {}, progress: {}, aiBank: {},
      stats: { attempts: 0, correct: 0 },
      settings: { baseUrl: 'https://api.deepseek.com', key: '', model: 'deepseek-chat' }
    };
  }
  var state = (function () {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (!raw) return defaultState();
      var d = defaultState();
      // 浅合并，防止旧版本缺字段
      Object.keys(d).forEach(function (k) {
        if (raw[k] === undefined) raw[k] = d[k];
      });
      return raw;
    } catch (e) { return defaultState(); }
  })();

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { }
  }

  function levelOf(qid) { return qid.slice(0, 2); }
  function answeredCount() { return Object.keys(state.answers).length; }
  function correctCount() {
    return Object.keys(state.answers).filter(function (k) { return state.answers[k].ok; }).length;
  }
  function levelStat(lv) {
    var done = 0, ok = 0;
    lv.questions.forEach(function (q) {
      var a = state.answers[q.id];
      if (a) { done++; if (a.ok) ok++; }
    });
    return { done: done, ok: ok, total: lv.questions.length, rate: done ? ok / done : 0 };
  }
  function kpStat() {
    var m = {};
    QLIST.forEach(function (q) {
      var a = state.answers[q.id];
      if (!a) return;
      m[q.kp] = m[q.kp] || { kp: q.kp, n: 0, ok: 0, level: levelOf(q.id) };
      m[q.kp].n++; if (a.ok) m[q.kp].ok++;
    });
    return Object.keys(m).map(function (k) { return m[k]; });
  }

  /* ---------------- 知识点诊断 ---------------- */
  function diagAll() {
    var m = {};
    var pool = QLIST.concat(Object.keys(state.aiBank || {}).map(function (k) { return state.aiBank[k]; }));
    pool.forEach(function (q) {
      var a = state.answers[q.id];
      if (!a) return;
      var d = m[q.kp] || (m[q.kp] = { kp: q.kp, n: 0, ok: 0, wrongs: 0, last: 0, repeats: 0, ids: [] });
      d.n++; d.ids.push(q.id);
      if (a.ok) d.ok++;
      else { d.wrongs++; d.last = Math.max(d.last || 0, a.ts || 0); }
    });
    Object.keys(state.wrong || {}).forEach(function (id) {
      var q = ALLQ[id]; if (!q) return;
      var d = m[q.kp]; if (!d) return;
      d.repeats += (state.wrong[id].n || 1);
    });
    return Object.keys(m).map(function (k) {
      var d = m[k];
      d.rate = d.n ? d.ok / d.n : 0;
      // 薄弱度：错误率 × 练习量的对数 + 错题反复次数；24 小时内错过加权
      var recent = (Date.now() - (d.last || 0) < 864e5 && d.wrongs) ? 1.25 : 1;
      d.weak = ((1 - d.rate) * Math.log(1 + d.n) + d.repeats * 0.3) * recent;
      d.needFix = d.wrongs > 0 && d.rate < 0.75;
      return d;
    });
  }
  function weakList(minN) {
    return diagAll().filter(function (d) { return d.n >= (minN || 1) && d.weak > 0; })
      .sort(function (a, b) { return b.weak - a.weak; });
  }
  function diagSummary() {
    var all = diagAll();
    var touched = all.length;
    var weak = all.filter(function (d) { return d.needFix; });
    var totalN = all.reduce(function (n, d) { return n + d.n; }, 0);
    var totalOk = all.reduce(function (n, d) { return n + d.ok; }, 0);
    return { touched: touched, weak: weak, rate: totalN ? totalOk / totalN : 0, total: totalN };
  }

  /* ---------------- 路由 ---------------- */
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (window.Learn) window.Learn.cleanup();
    if (window.Exam) window.Exam.cleanup();
    if (window.Agent && window.Agent.isOpen()) window.Agent.close();
    markNav(parts[0] || 'home');
    if (!parts.length) return viewHome();
    if (parts[0] === 'level') return viewLevel(parts[1]);
    if (parts[0] === 'kp') return viewKp(decodeURIComponent(parts.slice(1).join('/')));
    if (parts[0] === 'learn') { window.Learn.view(parts); return; }
    if (parts[0] === 'lab') { window.Learn.lab(parts); return; }
    if (parts[0] === 'exam') { window.Exam.view(parts); return; }
    if (parts[0] === 'random') return viewRandom();
    if (parts[0] === 'diagnose') return viewDiagnose();
    if (parts[0] === 'wrong') return viewWrong();
    if (parts[0] === 'settings') return viewSettings();
    if (parts[0] === 'about') return viewAbout();
    viewHome();
  }
  function markNav(k) {
    $$('.nav a').forEach(function (a) {
      a.classList.toggle('on', a.dataset.nav === k);
    });
  }
  window.addEventListener('hashchange', route);

  /* ---------------- 首页 ---------------- */
  function viewHome() {
    var done = answeredCount(), ok = correctCount();
    var rate = done ? ok / done : 0;
    var kps = kpStat().sort(function (a, b) { return (a.ok / a.n) - (b.ok / b.n); }).slice(0, 6);

    var html = '';
    html += '<section class="hero">';
    html += '<div class="eyebrow">《工科数学分析》数智实践大作业</div>';
    html += '<h1>一个会追问的数学题库</h1>';
    html += '<p>' + META.count + ' 道题 · ' + BANK.levels.length + ' 个关卡 · ' +
      ((window.LEARN && LEARN.chapters.length) || 11) + ' 节课件；卡住时先看课件，再让 AI 追问。</p>';
    html += '<div class="stat-row">' +
      '<div class="stat"><b>' + done + '/' + META.count + '</b><span>已作答</span></div>' +
      '<div class="stat"><b>' + (done ? pct(rate) : '—') + '</b><span>正确率</span></div>' +
      '<div class="stat"><b>' + (state.wrong && Object.keys(state.wrong).length || 0) + '</b><span>待复习错题</span></div>' +
      '</div></section>';

    // 学习之路（首页入口）
    if (window.LEARN && window.LEARN.chapters) {
      html += '<div class="pathstrip"><div class="ps-head">' +
        '<b>学习之路</b><span class="tiny muted">按教材章节 · ' + window.LEARN.chapters.length + ' 节</span>' +
        '<a class="ps-more" href="#/learn">完整路径 →</a></div><div class="ps-items">';
      window.LEARN.chapters.forEach(function (c) {
        html += '<a class="psn" href="#/learn/' + c.id + '"><i>' + esc(c.no) + '</i>' +
          '<span>' + esc(c.title) + '</span></a>';
      });
      html += '</div></div>';
    }

    var dg = diagSummary();
    if (dg.weak.length) {
      html += '<a class="alertbar" href="#/diagnose">' +
        '<span class="ai-dot">!</span>' +
        '<span><b>' + dg.weak.length + ' 个知识点正确率不到 75%</b>，' +
        '建议先补：' + esc(dg.weak.slice(0, 3).map(function (d) { return d.kp; }).join('、')) +
        (dg.weak.length > 3 ? ' 等' : '') + '</span>' +
        '<span class="ab-go">查看诊断 →</span></a>';
    }

    html += '<a class="randomcard" href="#/random">' +
      '<div class="rc-left"><span class="rc-tag">NEW</span>' +
      '<b>随机找错 · 每次换一道</b>' +
      '<span class="rc-sub">100 道改错题随机抽；配置 API Key 后还能让 AI 现编一个错误解法</span></div>' +
      '<div class="rc-go">开始 →</div></a>';

    TRACKS.forEach(function (tr) {
      var levels = LEVELS.filter(function (l) { return l.track === tr.id; });
      html += '<section class="track"><div class="track-head">' +
        '<div><h3>' + esc(tr.name) + '<span class="sub">' + esc(tr.sub) + '</span></h3></div>' +
        '<div class="tiny muted">' + levels.length + ' 关 · 共 ' +
        levels.reduce(function (n, l) { return n + l.questions.length; }, 0) + ' 题</div></div>';
      html += '<div class="levels">';
      levels.forEach(function (lv) {
        var st = levelStat(lv);
        var cls = st.done === st.total && st.rate >= PASS ? 'lv done' : 'lv';
        html += '<a class="' + cls + '" href="#/level/' + lv.id + '">' +
          '<div class="ln">' + lv.id + '</div>' +
          '<div class="name">' + esc(lv.name) + '</div>' +
          '<div class="bar2"><i style="width:' + Math.round(st.done / st.total * 100) + '%"></i></div>' +
          '<div class="pct">' + st.done + '/' + st.total + (st.done ? ' · ' + pct(st.rate) : '') + '</div>' +
          '</a>';
      });
      html += '</div></section>';
    });

    var KP_LIMIT = 16;
    if (dg.weak.length) {
      html += '<h2 class="sec">该补哪块 <span class="sub">按你的错题历史排序</span></h2>';
      html += '<div class="card weakcard">';
      dg.weak.slice(0, 5).forEach(function (d) {
        html += '<div class="wrow"><div class="wmain"><div class="wkp">' + esc(d.kp) +
          '<span class="wtag">' + Math.round(d.rate * 100) + '%</span></div>' +
          '<div class="wbar"><i style="width:' + Math.round(d.rate * 100) + '%"></i></div>' +
          '<div class="wmeta">练过 ' + d.n + ' 题 · 错 ' + d.wrongs + ' 次' +
          (d.repeats ? ' · 错题本反复 ' + d.repeats + ' 次' : '') + '</div></div>' +
          '<div class="wops"><button class="btn sm primary" data-fix="' + esc(d.kp) + '">去补</button>' +
          '<button class="btn sm" data-ai="' + esc(d.kp) + '">AI 出题</button></div></div>';
      });
      html += '<div class="wfoot"><a class="btn sm" href="#/diagnose">完整诊断与诊断卷 →</a></div></div>';
    }

    html += '<h2 class="sec">按知识点练 <span class="sub">按章节知识点整理，这里可以直接点薄弱点</span></h2>';
    html += '<div class="card"><div class="kps" id="kpBox">';
    BANK.kps.forEach(function (k, i) {
      html += '<button class="kp-chip" data-kp="' + esc(k.kp) + '"' + (i >= KP_LIMIT ? ' hidden' : '') + '>' +
        esc(k.kp) + '<i>' + k.ids.length + '</i></button>';
    });
    html += '</div>';
    if (BANK.kps.length > KP_LIMIT) {
      html += '<button class="btn sm" id="kpMore" style="margin-top:12px">展开全部 ' + BANK.kps.length +
        ' 个知识点</button>';
    }
    html += '</div>';

    if (kps.length) {
      html += '<h2 class="sec">最该补的几个点</h2><div class="card"><div class="kps">';
      kps.forEach(function (k) {
        html += '<button class="kp-chip" data-kp="' + esc(k.kp) + '">' + esc(k.kp) +
          '<i>' + pct(k.ok / k.n) + '</i></button>';
      });
      html += '</div></div>';
    }

    app.innerHTML = html;
    $$('.kp-chip', app).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/kp/' + encodeURIComponent(b.dataset.kp);
      });
    });
    $$('[data-fix]', app).forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/kp/' + encodeURIComponent(b.dataset.fix); });
    });
    $$('[data-detail]', app).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = (ALLQ.__first || null);
        var q = QLIST.filter(function (x) { return x.kp === b.dataset.detail; })[0];
        if (!q) return;
        startRun([q.id], '知识点示例 · ' + q.kp, '#/diagnose');
      });
    });

    $$('[data-ai]', app).forEach(function (b) {
      b.addEventListener('click', function () { startAiPractice(b.dataset.ai); });
    });

    var more = document.getElementById('kpMore');
    if (more) more.addEventListener('click', function () {
      $$('#kpBox [hidden]').forEach(function (x) { x.hidden = false; });
      more.remove();
    });
    renderMath(app);
  }

  /* ---------------- 答题运行器 ---------------- */
  var run = null;

  function startRun(ids, title, back) {
    run = { ids: ids.slice(), idx: 0, results: [], title: title, back: back || '#/', streak: 0, attempts: [] };
    renderRun();
  }

  function curQ() {
    var base = ALLQ[run.ids[run.idx]];
    if (!run.override) return base;
    return Object.assign({}, base, { findError: run.override });
  }

  function renderRun() {
    var q = curQ();
    var dots = run.ids.map(function (_, i) {
      var r = run.results[i];
      return '<span class="dot ' + (r === true ? 'ok' : r === false ? 'no' : '') +
        (i === run.idx ? ' cur' : '') + '"></span>';
    }).join('');

    var html = '<div class="runhead"><div class="back" id="backBtn">← 返回</div>' +
      '<div class="tiny muted">' + esc(run.title) + ' · ' + (run.idx + 1) + '/' + run.ids.length + '</div></div>';
    html += run.mode === 'random' ? '' : '<div style="margin-bottom:12px" class="dots">' + dots + '</div>';
    html += '<div class="card" id="qcard">' + questionHTML(q) + '</div>';
    app.innerHTML = html;
    $('#backBtn').addEventListener('click', function () { location.hash = run.back; });
    if (run.mode === 'random') {
      var reshuffle = document.createElement('button');
      reshuffle.className = 'btn sm';
      reshuffle.textContent = '换一题';
      reshuffle.style.marginLeft = 'auto';
      reshuffle.addEventListener('click', function () { startRandom(q.id); });
      var head = $('.runhead');
      if (head) head.appendChild(reshuffle);
    }
    if (run.mode === 'random') addAiRewrite();
    bindQuestion(q);
    renderMath(app);
  }

  function typeName(t) { return t === 'single' ? '单选' : t === 'judge' ? '判断' : '找错'; }

  function questionHTML(q) {
    var h = '<div class="qmeta"><span class="pill">' + q.id + '</span>' +
      '<span class="pill t">' + typeName(q.type) + '</span>' +
      '<span class="pill d">' + stars(q.difficulty) + '</span>' +
      '<span>' + esc(q.kp) + '</span></div>';
    h += '<div class="stem">' + rich(q.stem) + '</div>';

    if (q.type === 'find_error') {
      h += '<div class="wrongsol"><span class="wl">错误解法</span>' + clauseHTML(q) + '</div>';
      h += '<div class="wholebox"><div class="opt" data-whole="1"><span class="ol">整</span>' +
        '<div>整段前提就不成立（不是某一句的问题）</div></div></div>';
    } else {
      h += '<div class="opts">';
      q.options.forEach(function (o) {
        h += '<div class="opt" data-opt="' + o.label + '"><span class="ol">' + o.label + '</span>' +
          '<div>' + rich(o.text) + '</div></div>';
      });
      h += '</div>';
    }

    h += '<div id="actionRow" style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">' +
      '<button class="btn primary" id="submitBtn" disabled>提交答案</button>' +
      '<button class="btn" id="stuckBtn">我卡住了，让 AI 带我想</button>' +
      '</div>';
    h += '<div id="fbBox"></div>';
    return h;
  }

  function clauseHTML(q) {
    var sents = q.findError.sentences || [];
    var merged = [];
    sents.forEach(function (s) {
      var last = merged[merged.length - 1];
      var dollars = (s.match(/\$/g) || []).length;
      if (last && ((last.match(/\$/g) || []).length % 2 === 1)) merged[merged.length - 1] = last + s;
      else merged.push(s);
    });
    var CN = '①②③④⑤⑥⑦⑧⑨';
    return '<div class="clue">点选你认为出错的那一句：</div>' + merged.map(function (s, i) {
      return '<span class="clause" data-clause="' + i + '">' +
        '<i class="cn">' + (CN[i] || (i + 1)) + '</i>' + rich(s) + '</span>';
    }).join('');
  }

  function bindQuestion(q) {
    var picked = null;
    var card = $('#qcard');

    if (q.type === 'find_error') {
      var clauses = $$('.clause', card), whole = $('[data-whole]', card);
      function clear() {
        clauses.forEach(function (c) { c.classList.remove('sel'); });
        whole.classList.remove('sel');
      }
      clauses.forEach(function (c, i) {
        c.addEventListener('click', function () {
          clear(); c.classList.add('sel'); picked = { kind: 'clause', index: i };
          $('#submitBtn').disabled = false;
        });
      });
      whole.addEventListener('click', function () {
        clear(); whole.classList.add('sel'); picked = { kind: 'whole' };
        $('#submitBtn').disabled = false;
      });
    } else {
      $$('.opt', card).forEach(function (o) {
        o.addEventListener('click', function () {
          $$('.opt', card).forEach(function (x) { x.classList.remove('sel'); });
          o.classList.add('sel'); picked = { kind: 'opt', label: o.dataset.opt };
          $('#submitBtn').disabled = false;
        });
      });
    }

    // 键盘：1-4 选项 / Enter 提交
    function onKey(e) {
      if (e.key === 'Enter') {
        if (!$('#submitBtn').disabled) { e.preventDefault(); $('#submitBtn').click(); }
        return;
      }
      if (/^[1-4]$/.test(e.key) && q.type !== 'find_error') {
        var opts = $$('.opt', card);
        var i = parseInt(e.key, 10) - 1;
        if (opts[i]) opts[i].click();
      }
      if (e.key === 'w' && q.type === 'find_error') { var w = $('[data-whole]', card); if (w) w.click(); }
    }
    document.addEventListener('keydown', onKey);
    var cleanup = function () { document.removeEventListener('keydown', onKey); };
    run._cleanup = cleanup;

    $('#submitBtn').addEventListener('click', function () {
      if (!picked) return;
      submit(q, picked);
    });
    $('#stuckBtn').addEventListener('click', function () { openAgent(q); });
  }

  function grade(q, picked) {
    if (q.type === 'find_error') {
      var fe = q.findError;
      var ok = fe.badKind === 'whole' ? picked.kind === 'whole'
        : (picked.kind === 'clause' && picked.index === fe.badIndex);
      return ok;
    }
    return picked.label === q.answer;
  }

  function submit(q, picked) {
    q = curQ();
    var ok = grade(q, picked);
    run.results[run.idx] = ok;
    run.attempts.push(q.id + '：' + (picked.kind === 'opt' ? picked.label : picked.kind === 'whole' ? '整段' : '第' + (picked.index + 1) + '句'));
    run.streak = ok ? 0 : run.streak + 1;

    state.answers[q.id] = { ok: ok, ts: Date.now() };
    state.stats.attempts++;
    if (ok) { state.stats.correct++; delete state.wrong[q.id]; }
    else {
      state.wrong[q.id] = state.wrong[q.id] || { n: 0, ts: 0 };
      state.wrong[q.id].n++;
      state.wrong[q.id].ts = Date.now();
    }
    save();
    updateNavBadge();

    var card = $('#qcard');
    // 锁定选项 + 高亮
    if (q.type === 'find_error') {
      var fe = q.findError;
      $$('.clause', card).forEach(function (c, i) {
        c.classList.remove('sel');
        if (fe.badKind === 'clause' && i === fe.badIndex) c.classList.add('right');
        if (picked.kind === 'clause' && picked.index === i && !ok) c.classList.add('wrong');
      });
      if (fe.badKind === 'whole') {
        var w = $('[data-whole]', card);
        if (w) { w.classList.add('right'); w.classList.add('locked'); }
      }
    } else {
      $$('.opt', card).forEach(function (o) {
        o.classList.add('locked');
        if (o.dataset.opt === q.answer) o.classList.add('right');
        else if (o.classList.contains('sel')) o.classList.add('wrong');
        o.classList.remove('sel');
      });
    }
    $('#submitBtn').disabled = true;

    var s = q.solution || {};
    var fb = '<div class="fb ' + (ok ? 'ok' : 'no') + '">';
    fb += '<h4>' + (ok ? '✓ 答对了' : '✗ 还不对') + '</h4>';
    if (q.type !== 'find_error') {
      fb += '<div class="row">正确答案：<span class="ans">' + q.answer + '</span></div>';
    }
    if (q.type === 'find_error') {
      fb += '<div class="row"><b>错点：</b>' + rich(q.findError.span) + '</div>';
      fb += '<div class="row"><b>错点类型：</b>' + rich(q.findError.kind) + '</div>';
      fb += '<div class="row"><b>判定：</b>' + rich(q.findError.verdict) + '</div>';
      fb += '<div class="row"><b>正确解法：</b>' + rich(s['def']) + '</div>';
    } else {
      fb += '<div class="row"><b>依据：</b>' + rich(s['def']) + '</div>';
      fb += '<div class="row"><b>要点：</b>' + rich(s.steps) + '</div>';
    }
    fb += '<div class="row"><b>易错点：</b>' + rich(s.pitfall) + '</div>';
    var kd = diagAll().filter(function (d) { return d.kp === q.kp; })[0];
    if (kd && kd.wrongs >= 2) {
      fb += '<div class="row tiny" style="color:#A9762A">这个知识点你已错 ' + kd.wrongs +
        ' 次（正确率 ' + Math.round(kd.rate * 100) + '%），可以先把它补一补。</div>';
    }
    fb += '<div class="row tiny muted">来源：' + rich(q.source) + '</div>';
    fb += '<div class="acts">';
    fb += '<button class="btn primary sm" id="nextBtn">' +
      (run.mode === 'random' ? '再随机一题 →' : (run.idx + 1 < run.ids.length ? '下一题 →' : '看结果 →')) + '</button>';
    var chId = window.Learn ? window.Learn.chapterForLevel(levelOf(q.id)) : null;
    if (chId) fb += '<button class="btn sm" id="cwBtn" data-ch="' + chId + '">先看课件</button>';
    fb += '<button class="btn sm" id="aiBtn">让 AI 带我想</button>';
    if (!ok) fb += '<button class="btn sm danger" id="bookBtn">加入错题本</button>';
    fb += '</div></div>';

    $('#fbBox').innerHTML = fb;
    renderMath($('#fbBox'));
    $('#nextBtn').addEventListener('click', nextQuestion);
    $('#aiBtn').addEventListener('click', function () { openAgent(q); });
    if ($('#cwBtn')) {
      $('#cwBtn').addEventListener('click', function () {
        location.hash = '#/learn/' + $('#cwBtn').dataset.ch;
      });
    }
    if ($('#bookBtn')) $('#bookBtn').addEventListener('click', function () { toast('已记录到错题本'); });

    // 连错 2 次自动拉起引导
    if (!ok && run.streak >= 2) {
      setTimeout(function () {
        toast('连续答错，让 AI 换个角度带你想');
        openAgent(q, 1);
      }, 600);
    }
  }

  function nextQuestion() {
    if (run._cleanup) run._cleanup();
    if (run.mode === 'random') { startRandom(); return; }
    run.idx++;
    if (run.idx >= run.ids.length) return renderSummary();
    run.streak = 0;
    renderRun();
  }

  function renderSummary() {
    var ok = run.results.filter(Boolean).length;
    var rate = ok / run.ids.length;
    var pass = rate >= PASS;
    var html = '<div class="card summary"><div class="big">' + Math.round(rate * 100) + '%</div>' +
      '<div class="lbl">' + esc(run.title) + ' · 答对 ' + ok + '/' + run.ids.length + '</div>' +
      '<div class="badge2">' + (pass ? '✓ 本关通过（≥' + PASS * 100 + '%）' : '差一点，建议复习错题再来一次') + '</div>' +
      '<div class="ops">' +
      '<button class="btn primary" id="againBtn">再练一次</button>' +
      '<button class="btn" id="wrongBtn">只看错题</button>' +
      '<button class="btn ghost" id="homeBtn">回首页</button>' +
      '</div></div>';
    app.innerHTML = html;
    $('#homeBtn').addEventListener('click', function () { location.hash = run.back; });
    $('#againBtn').addEventListener('click', function () { startRun(run.ids, run.title, run.back); });
    $('#wrongBtn').addEventListener('click', function () {
      var wrongIds = run.ids.filter(function (id, i) { return run.results[i] === false; });
      if (!wrongIds.length) { toast('本关没有错题'); return; }
      startRun(wrongIds, run.title + '（错题）', run.back);
    });
  }

  function openAgent(q, startLevel) {
    window.Agent.open({
      q: q,
      levelName: (BANK.levels.filter(function (l) { return l.id === levelOf(q.id); })[0] || {}).name || '',
      attempts: run ? run.attempts.slice(-3) : [],
      streak: run ? run.streak : 0,
      startLevel: startLevel || 0
    });
  }

  function addAiRewrite() {
    var row = document.getElementById('actionRow');
    if (!row) return;
    var b = document.createElement('button');
    b.className = 'btn sm';
    b.id = 'aiRewriteBtn';
    b.textContent = (state.settings && state.settings.key) ? 'AI 换一个错误解法' : 'AI 换一个（需配置 Key）';
    b.addEventListener('click', function () {
      if (!(state.settings && state.settings.key)) { toast('先去设置里填 API Key'); return; }
      b.disabled = true;
      b.textContent = 'AI 正在编题…';
      window.Agent.generateWrong(curQ()).then(function (g) {
        run.override = {
          sentences: g.sentences, badIndex: g.badIndex, badKind: 'clause',
          span: g.span, kind: g.kind, verdict: g.verdict,
          wrong: g.sentences.join('')
        };
        renderRun();
        toast('AI 重新编了一个错误解法，找找错在哪');
      }).catch(function (e) {
        b.disabled = false;
        b.textContent = 'AI 换一个错误解法';
        toast('生成失败：' + e.message);
      });
    });
    row.appendChild(b);
  }

  /* ---------------- AI 按知识点出题 ---------------- */
  function startAiPractice(kp) {
    if (!(state.settings && state.settings.key)) {
      toast('先在「设置」里填 API Key，才能让 AI 现场出题');
      return;
    }
    toast('AI 正在为「' + kp + '」出题，请稍候…');
    window.Agent.generateQuestions(kp, 5).then(function (list) {
      var ids = [], stamp = Date.now().toString(36);
      list.forEach(function (raw, i) {
        var q = {
          id: 'AI-' + stamp + '-' + i,
          type: 'single', kp: kp, difficulty: raw.difficulty,
          stem: raw.stem, options: raw.options, answer: raw.answer,
          solution: {
            def: '（本题由 AI 现场生成，未经人工审校；若答案可疑，请以教材为准）',
            steps: raw.explanation,
            pitfall: '（AI 未给易错点，建议自己补一句）',
            ref: 'AI 生成'
          },
          source: 'AI 生成'
        };
        ALLQ[q.id] = q;
        state.aiBank[q.id] = q;
        ids.push(q.id);
      });
      // 只保留最近 40 道，避免浏览器存储越滚越大
      var keys = Object.keys(state.aiBank);
      while (keys.length > 40) {
        delete ALLQ[keys[0]];
        delete state.aiBank[keys[0]];
        keys.shift();
      }
      save();
      startRun(ids, 'AI 出题 · ' + kp, '#/diagnose');
    }).catch(function (e) {
      toast('生成失败：' + e.message);
    });
  }

  /* ---------------- 随机找错 ---------------- */
  var POOL_KEY = 'mathqa.pool';

  function findErrorIds() {
    return QLIST.filter(function (q) { return q.type === 'find_error'; }).map(function (q) { return q.id; });
  }
  function readPool() {
    try { return JSON.parse(localStorage.getItem(POOL_KEY) || '[]'); } catch (e) { return []; }
  }
  function writePool(p) { try { localStorage.setItem(POOL_KEY, JSON.stringify(p)); } catch (e) { } }

  function drawOne(exclude) {
    var all = findErrorIds();
    var pool = readPool().filter(function (id) { return all.indexOf(id) >= 0; });
    if (!pool.length) {
      pool = all.slice();
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
    }
    var id = pool.pop();
    if (exclude && id === exclude && pool.length) { pool.unshift(id); id = pool.pop(); }
    writePool(pool);
    return id;
  }

  function startRandom(exclude) {
    var id = drawOne(exclude);
    run = { ids: [id], idx: 0, results: [], title: '随机找错', back: '#/',
            streak: 0, attempts: [], mode: 'random', override: null };
    renderRun();
  }

  function viewRandom() { startRandom(); }

  /* ---------------- 关卡 / 知识点 / 错题本 ---------------- */
  function viewLevel(id) {
    var lv = LEVELS.filter(function (l) { return l.id === id; })[0];
    if (!lv) return viewHome();
    startRun(lv.questions.map(function (q) { return q.id; }), lv.id + ' ' + lv.name, '#/');
  }

  function viewKp(name) {
    var ids = QLIST.filter(function (q) { return q.kp === name; }).map(function (q) { return q.id; });
    if (!ids.length) return viewHome();
    startRun(ids, '知识点 · ' + name, '#/');
  }

  function viewWrong() {
    var items = Object.keys(state.wrong).map(function (id) { return { q: ALLQ[id], w: state.wrong[id] }; })
      .filter(function (x) { return x.q; })
      .sort(function (a, b) { return b.w.ts - a.w.ts; });

    var html = '<h2 class="sec" style="margin-top:8px">错题本 <span class="sub">共 ' + items.length + ' 题</span></h2>';
    if (!items.length) {
      html += '<div class="card"><p class="muted">还没有错题。答错会自动进这里，也可以随时标记「已掌握」。</p>' +
        '<a class="btn" href="#/">去刷题</a></div>';
      app.innerHTML = html; renderMath(app); return;
    }
    html += '<div class="wlist">';
    items.forEach(function (x) {
      html += '<div class="witem"><div class="q">' + rich(x.q.stem).slice(0, 120) +
        (x.q.stem.length > 120 ? '…' : '') +
        '<div class="meta">' + x.q.id + ' · ' + esc(x.q.kp) + ' · 错 ' + x.w.n + ' 次</div></div>' +
        '<div class="ops"><button class="btn sm" data-redo="' + x.q.id + '">重做</button>' +
        '<button class="btn sm ghost" data-master="' + x.q.id + '">已掌握</button></div></div>';
    });
    html += '</div>';
    app.innerHTML = html;
    $$('[data-redo]', app).forEach(function (b) {
      b.addEventListener('click', function () { startRun([b.dataset.redo], '错题重做', '#/wrong'); });
    });
    $$('[data-master]', app).forEach(function (b) {
      b.addEventListener('click', function () {
        delete state.wrong[b.dataset.master]; save(); updateNavBadge(); viewWrong();
      });
    });
    renderMath(app);
  }

  function viewDiagnose() {
    var dg = diagSummary();
    var all = diagAll().filter(function (d) { return d.n > 0; })
      .sort(function (a, b) { return b.weak - a.weak; });
    var untried = BANK.kps.length - all.length;

    var html = '<h2 class="sec" style="margin-top:8px">知识点诊断 <span class="sub">依据：你的作答记录 + 错题本</span></h2>';

    if (!all.length) {
      html += '<div class="card"><p class="muted">还没有作答记录。先做几道题，这里会自动算出你哪块最薄。</p>' +
        '<a class="btn primary" href="#/">去刷题</a></div>';
      app.innerHTML = html; return;
    }

    html += '<div class="diagsum">' +
      '<div class="dstat"><b>' + all.length + '</b><span>练过的知识点</span></div>' +
      '<div class="dstat"><b>' + Math.round(dg.rate * 100) + '%</b><span>总体正确率</span></div>' +
      '<div class="dstat warn"><b>' + dg.weak.length + '</b><span>需要补的知识点</span></div>' +
      '<div class="dstat"><b>' + untried + '</b><span>还没碰过</span></div></div>';

    if (dg.weak.length) {
      html += '<div class="card" style="margin-top:14px"><div class="dh"><b>建议按这个顺序补</b>' +
        '<button class="btn primary sm" id="genPaper">生成 10 题诊断卷</button></div>' +
        '<ol class="dlist">';
      dg.weak.slice(0, 8).forEach(function (d, i) {
        html += '<li><span class="dnum">' + (i + 1) + '</span>' +
          '<div class="dq"><b>' + esc(d.kp) + '</b>' +
          '<div class="wbar"><i style="width:' + Math.round(d.rate * 100) + '%"></i></div>' +
          '<div class="wmeta">练过 ' + d.n + ' 题，对 ' + d.ok + ' 题（' + Math.round(d.rate * 100) + '%）' +
          (d.repeats ? '，错题本里反复 ' + d.repeats + ' 次' : '') + '</div></div>' +
          '<button class="btn sm" data-fix="' + esc(d.kp) + '">去补</button>' +
          '<button class="btn sm primary" data-ai="' + esc(d.kp) + '">AI 出题</button></li>';
      });
      html += '</ol></div>';
    } else {
      html += '<div class="card" style="margin-top:14px"><p class="muted">目前没有明显薄弱的知识点，继续保持。</p></div>';
    }

    html += '<h2 class="sec">全部练过的知识点</h2><div class="card"><table class="dtable">' +
      '<tr><th>知识点</th><th>练过</th><th>正确率</th><th>错题</th><th></th></tr>';
    all.forEach(function (d) {
      html += '<tr><td>' + esc(d.kp) + '</td><td>' + d.n + '</td><td>' +
        Math.round(d.rate * 100) + '%</td><td>' + (d.wrongs || 0) + '</td>' +
        '<td><button class="btn sm ghost" data-fix="' + esc(d.kp) + '">补</button></td></tr>';
    });
    html += '</table></div>';

    app.innerHTML = html;
    renderMath(app);
    $$('[data-fix]', app).forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/kp/' + encodeURIComponent(b.dataset.fix); });
    });
    $$('[data-ai]', app).forEach(function (b) {
      b.addEventListener('click', function () { startAiPractice(b.dataset.ai); });
    });

    var gp = document.getElementById('genPaper');
    if (gp) gp.addEventListener('click', makeDiagnosePaper);
  }

  function makeDiagnosePaper() {
    var weak = dgWeakKps(6);
    var ids = [];
    weak.forEach(function (kp) {
      QLIST.filter(function (q) { return q.kp === kp; }).slice(0, 2).forEach(function (q) {
        if (ids.indexOf(q.id) < 0) ids.push(q.id);
      });
    });
    if (ids.length < 6) {
      QLIST.forEach(function (q) { if (ids.length < 10 && ids.indexOf(q.id) < 0) ids.push(q.id); });
    }
    ids = ids.slice(0, 10);
    startRun(ids, '诊断卷 · 针对最薄弱的 ' + weak.length + ' 个知识点', '#/diagnose');
  }

  function dgWeakKps(n) {
    return diagAll().filter(function (d) { return d.n > 0; })
      .sort(function (a, b) { return b.weak - a.weak; })
      .slice(0, n).map(function (d) { return d.kp; });
  }

  /* ---------------- 设置 ---------------- */
  function viewSettings() {
    var s = state.settings;
    var html = '<h2 class="sec" style="margin-top:8px">设置</h2>';
    html += '<div class="card"><div class="field"><label>API 地址（OpenAI 兼容）</label>' +
      '<input id="sBase" value="' + esc(s.baseUrl) + '" placeholder="https://api.deepseek.com">' +
      '<div class="hint">默认 DeepSeek；也可填通义、Kimi、本地 Ollama 等兼容地址。</div></div>' +
      '<div class="field"><label>API Key</label>' +
      '<input id="sKey" type="password" value="' + esc(s.key) + '" placeholder="sk-...">' +
      '<div class="hint">只保存在本机浏览器 localStorage，不会上传；演示时可留空，走离线引导。</div></div>' +
      '<div class="field"><label>模型名</label>' +
      '<input id="sModel" value="' + esc(s.model) + '" placeholder="deepseek-chat"></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">' +
      '<button class="btn primary" id="saveBtn">保存</button>' +
      '<button class="btn" id="testBtn">测试连接</button>' +
      '<button class="btn" id="exportBtn">导出进度</button>' +
      '<button class="btn" id="importBtn">导入进度</button>' +
      '<button class="btn danger" id="clearBtn">清空所有记录</button></div>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
      '<div id="testOut" class="tiny" style="margin-top:10px"></div></div>' +
      '<div class="card" style="margin-top:12px"><b>关于学习记录</b>' +
      '<p class="tiny muted" style="margin:6px 0 0">本作品没有账号系统：作答记录、错题本、进度只保存在<b>本机这个浏览器</b>里' +
      '（换浏览器或换设备是另一份，清缓存会丢）。换设备前可以点「导出进度」存成 JSON，在新设备上「导入进度」接着练。</p></div>';

    html += '<div class="card" style="margin-top:16px"><b>关于 AI 引导</b>' +
      '<p class="tiny muted" style="margin:6px 0 0">没填 Key 时用「离线引导」：按 L1 反问 → L2 给条件 → L3 给一步 → L4 讲透 四档，' +
      '内容全部取自本题目自带的解析字段，不联网。填了 Key 后切到在线模式，由模型结合题目上下文追问。</p></div>';

    app.innerHTML = html;

    $('#saveBtn').addEventListener('click', function () {
      state.settings = {
        baseUrl: $('#sBase').value.trim(),
        key: $('#sKey').value.trim(),
        model: $('#sModel').value.trim() || 'deepseek-chat'
      };
      save(); window.Agent.refreshMode(); toast('已保存');
    });
    $('#testBtn').addEventListener('click', function () {
      var out = $('#testOut');
      out.textContent = '测试中…';
      var base = $('#sBase').value.trim().replace(/\/+$/, '');
      var key = $('#sKey').value.trim();
      if (!key) { out.textContent = '没有填 Key，将使用离线引导模式。'; return; }
      fetch(base + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify({ model: $('#sModel').value.trim() || 'deepseek-chat', messages: [{ role: 'user', content: '回复"ok"两个字母' }], max_tokens: 10 })
      }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function () { out.textContent = '✓ 连接成功'; })
        .catch(function (e) { out.textContent = '✗ 失败：' + e.message + '（可继续用离线引导）'; });
    });
    $('#exportBtn').addEventListener('click', function () {
      var payload = {
        app: 'mathqa', version: 1, exportedAt: new Date().toISOString(),
        answers: state.answers, wrong: state.wrong, stats: state.stats
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = '数学题库进度_' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
      toast('已导出 ' + Object.keys(state.answers).length + ' 条作答记录');
    });

    $('#importBtn').addEventListener('click', function () { $('#importFile').click(); });

    $('#importFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          if (!data || data.app !== 'mathqa' || !data.answers) throw new Error('文件格式不对');
          var n = Object.keys(data.answers).length;
          if (!confirm('将用这份备份覆盖当前的作答记录（共 ' + n + ' 条），继续？')) return;
          state.answers = data.answers || {};
          state.wrong = data.wrong || {};
          state.stats = data.stats || { attempts: 0, correct: 0 };
          save();
          updateNavBadge();
          toast('已导入 ' + n + ' 条记录');
          viewSettings();
        } catch (err) {
          toast('导入失败：' + err.message);
        }
      };
      reader.readAsText(f, 'utf-8');
    });

    $('#clearBtn').addEventListener('click', function () {
      if (!confirm('确定清空所有答题记录、错题本与设置？')) return;
      state = defaultState(); save(); updateNavBadge(); toast('已清空'); viewSettings();
    });
  }

  function viewAbout() {
    app.innerHTML = '<h2 class="sec" style="margin-top:8px">作品说明</h2>' +
      '<div class="card"><p><b>这是什么：</b>《工科数学分析》类课程数智实践大作业，共 ' +
      META.count + ' 道题，按 ' + BANK.levels.length + ' 个关卡组织，每题带四段式解析（定理 / 要点 / 易错点 / 依据）。</p>' +
      '<p><b>怎么用：</b>从首页进入关卡，一题一答、即时判分；答错连续两次或点「我卡住了」，右侧会出现 AI 引导。</p>' +
      '<p><b>模拟考试：</b>三套期中卷（数分 / 工科数分 / 高数 A），' +
      '限时作答、自动判分，交卷后按知识点给薄弱点排序，并可直接跳到对应课件；' +
      '也可以让 AI 按某套卷的知识点分布现场出一份小卷。</p>' +
      '<p><b>学习之路：</b>按教材 1-1 ~ 2-6 共 11 节整理课件（要义 / 关键定义 / 常见错误 / 动手看 / 视频），' +
      '做题卡住时可以从题目下方直接跳进对应课件，看完再回来，或者再叫 AI 追问。</p>' +
      '<p><b>实验室：</b>6 个可调参数的演示（ε-N、ε-δ、中值定理、泰勒、切线、行列式），课堂投屏可用。</p>' +
      '<p><b>AI 出题：</b>在「诊断」页点某个薄弱知识点的「AI 出题」，会让模型现场生成 5 道单选题（需先配 Key）；' +
      '生成的题只用于当次练习，标着「AI 生成、未经审校」，不进固定题库。</p>' +
      '<p><b>AI 的边界：</b>引导只基于本题自带的解析字段，采用「L1 反问 → L2 给条件 → L3 给一步 → L4 讲透」四档，' +
      '默认不给最终答案；未配置密钥时使用离线引导，不联网也能演示。</p>' +
      '<p><b>数学内容：</b>题目、解析、错点判定均由组员撰写与审校；AI 只用于代码、排版与素材。</p>' +
      '<p><b>记录存在哪：</b>没有账号系统，作答记录、错题本、进度只存在<b>本机这个浏览器</b>里；换浏览器或换设备就是另一份，清缓存会丢。换设备前可在「设置 → 导出进度」存一份 JSON，到新设备「导入进度」接着练。</p>' +
      '<p class="tiny muted">版本 ' + META.version + ' · 生成于 ' + META.built + ' · 纯静态，可离线打开</p></div>';
  }

  /* ---------------- 初始化 ---------------- */
  function updateNavBadge() {
    var n = Object.keys(state.wrong || {}).length;
    var b = document.getElementById('navWrong');
    if (!b) return;
    b.textContent = n; b.hidden = n === 0;
  }

  function init() {
    // 把上次缓存的 AI 题并回题库（此时 state 已就绪）
    Object.keys(state.aiBank || {}).forEach(function (id) { ALLQ[id] = state.aiBank[id]; });
    window.Agent.init();
    updateNavBadge();
    route();
  }
  init();
})();


