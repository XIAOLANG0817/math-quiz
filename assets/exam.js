/* 模拟考试 + 关卡小测：组卷 → 作答 → 算分 → 薄弱点报告
 * 数据：window.EXAMS（期中卷）、window.BANK（关卡小测抽题）；AI 生卷用 window.Agent.generateExam
 */
(function () {
  'use strict';

  var X = window.EXAMS;
  var KEY = 'mathqa.exam';
  var run = null;
  var timer = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function app() { return document.getElementById('app'); }
  function renderMath(el) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false
      });
    } catch (e) { }
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- 本地成绩记录 ---------- */
  function loadLog() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{"history":[]}'); }
    catch (e) { return { history: [] }; }
  }
  function saveLog(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }

  /* ---------- 答案比对 ---------- */
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[ＡＢＣＤ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
      .replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')
      .replace(/\$/g, '').replace(/\\mathrm/g, '').replace(/\\,|\\ |\\;/g, '')
      .replace(/[（）]/g, function (c) { return c === '（' ? '(' : ')'; })
      .replace(/，/g, ',').replace(/：/g, ':')
      .replace(/\s+/g, '')
      .toLowerCase();
  }
  function checkFill(q, val) {
    var v = norm(val);
    if (!v) return false;
    return (q.accept || [q.answer]).map(norm).indexOf(v) >= 0;
  }
  function grade(q, ans) {
    ans = String(ans == null ? '' : ans).trim();
    if (!ans) return false;
    if (q.type === 'single') return ans === q.answer;
    if (q.type === 'fill') return checkFill(q, ans);
    if (q.type === 'find_error') {
      var fe = q.findError || {};
      if (fe.badKind === 'whole') return ans === 'whole';
      return ans === String(fe.badIndex);
    }
    return false;
  }

  /* ---------- 关卡小测 ---------- */
  function buildQuiz(levelId) {
    var lv = (window.BANK.levels || []).filter(function (l) { return l.id === levelId; })[0];
    if (!lv) return null;
    var pool = shuffle(lv.questions.slice()).slice(0, 5);
    var qs = pool.map(function (bq, i) {
      var q = {
        id: bq.id, no: String(i + 1), points: 5, kp: bq.kp,
        type: bq.type, stem: bq.stem,
        options: bq.options, answer: bq.answer, accept: [],
        findError: bq.findError,
        part: bq.type === 'find_error' ? '找错' : (bq.type === 'judge' ? '判断' : '选择'),
        explain: (bq.solution && (bq.solution.steps || bq.solution.def)) || ''
      };
      return q;
    });
    return {
      id: 'quiz-' + levelId, title: '小测 · ' + lv.name, sub: '关卡 ' + levelId + ' 随机抽题',
      tag: 'quiz', from: '', total: qs.length * 5, time: 10,
      kps: qs.map(function (q) { return q.kp; }), questions: qs, isQuiz: true
    };
  }

  function makeRun(paper) {
    return { paper: paper, answers: {}, startAt: Date.now(), left: (paper.time || 10) * 60, submitted: false };
  }

  /* ---------- 列表 ---------- */
  function viewList() {
    var log = loadLog();
    var h = '<h2 class="sec" style="margin-top:6px">关卡小测' +
      '<span class="sub">每关 5 题随机抽，10 分钟，交卷即出分</span></h2>';
    h += '<div class="quizgrid">';
    (window.BANK.levels || []).forEach(function (lv) {
      var best = null;
      (log.history || []).forEach(function (r) {
        if (r.paperId === 'quiz-' + lv.id && (best === null || r.score > best.score)) best = r;
      });
      h += '<a class="quizcard" href="#/exam/quiz-' + lv.id + '">' +
        '<span class="qz-id">' + lv.id + '</span>' +
        '<span class="qz-name">' + esc(lv.name) + '</span>' +
        '<span class="qz-meta">5 题 · 25 分' + (best ? ' · 最好 ' + best.score : '') + '</span>' +
        '</a>';
    });
    h += '</div>';

    h += '<h2 class="sec">期中模拟卷<span class="sub">12 题 · 60 分 · 60 分钟</span></h2>';
    h += '<div class="examgrid">';
    X.papers.forEach(function (p) {
      var best = null;
      (log.history || []).forEach(function (r) {
        if (r.paperId === p.id && (best === null || r.score > best.score)) best = r;
      });
      h += '<div class="examcard">' +
        '<div class="ec-top"><b>' + esc(p.title) + '</b>' +
        '<span class="ec-sub">' + esc(p.sub) + '</span></div>' +
        '<div class="ec-meta"><span>' + p.questions.length + ' 题</span><span>满分 ' + p.total +
        '</span><span>' + (p.time || 60) + ' 分钟</span></div>' +
        '<div class="ec-kps">' + p.kps.slice(0, 4).map(function (k) { return '<i>' + esc(k) + '</i>'; }).join('') + '</div>' +
        (best ? '<div class="ec-best">最好成绩 <b>' + best.score + '</b> / ' + p.total + '</div>' : '') +
        '<div class="ec-ops"><a class="btn primary sm" href="#/exam/' + p.id + '">开始考试</a>' +
        '<a class="btn sm" href="#/exam/' + p.id + '/review">看解析</a></div></div>';
    });
    h += '<div class="examcard ai">' +
      '<div class="ec-top"><b>AI 生成卷</b><span class="ec-sub">按某套卷的知识点分布现场出题</span></div>' +
      '<div class="ec-meta"><span>6 题</span><span>满分 30</span><span>约 15 分钟</span></div>' +
      '<div class="ec-kps"><i>需配置 API Key</i><i>生成后同样判分</i></div>' +
      '<div class="ec-ops"><button class="btn primary sm" id="genAi">AI 生卷</button></div></div>';
    h += '</div>';

    if ((log.history || []).length) {
      h += '<h2 class="sec">我的成绩</h2><table class="dtable"><tr><th>时间</th><th>试卷</th><th>得分</th><th>用时</th></tr>';
      log.history.slice(-8).reverse().forEach(function (r) {
        h += '<tr><td>' + esc(r.when) + '</td><td>' + esc(r.title) + '</td><td><b>' + r.score +
          '</b> / ' + r.total + '</td><td>' + esc(r.used) + '</td></tr>';
      });
      h += '</table>';
    }

    app().innerHTML = h;
    renderMath(app());
    var g = $('#genAi');
    if (g) g.addEventListener('click', function () { aiDialog(); });
  }

  /* ---------- 作答 ---------- */
  function viewExam(id) {
    var paper = null;
    if (id.indexOf('quiz-') === 0) {
      paper = buildQuiz(id.slice(5));
    } else {
      paper = X.papers.filter(function (p) { return p.id === id; })[0];
    }
    if (!paper) { location.hash = '#/exam'; return; }
    run = makeRun(paper);
    renderExam();
  }

  function clauseHTML(q) {
    var fe = q.findError || {};
    var arr = fe.sentences || [];
    var h = '<div class="wrongsol"><span class="wl">错解</span>';
    arr.forEach(function (s, i) {
      h += '<span class="clause" data-qid="' + q.id + '" data-idx="' + i + '">' +
        '<i class="cn">' + (i + 1) + '</i>' + esc(s) + '</span>';
    });
    h += '</div>';
    if (fe.badKind === 'whole') {
      h += '<div class="wholebox"><div class="eq-opt" data-qid="' + q.id + '" data-opt="whole">' +
        '<span class="ol">整</span><span>整段前提不成立</span></div></div>';
    }
    return h;
  }

  function renderExam() {
    var p = run.paper;
    var h = '<div class="runhead"><span class="back" id="exBack">← 返回</span>' +
      '<span class="tiny muted" id="exTimer">剩余 ' + fmt(run.left) + '</span></div>';
    h += '<h1 class="cw-title">' + esc(p.title) + '</h1>';
    h += '<p class="cw-lead">' + esc(p.sub) + '　·　' + p.questions.length + ' 题，满分 ' +
      p.total + ' 分，限时 ' + (p.time || 60) + ' 分钟</p>';

    h += '<div class="exam-paper">';
    p.questions.forEach(function (q, i) {
      h += '<div class="eq" data-qid="' + q.id + '">' +
        '<div class="eq-head"><span class="eq-no">' + (i + 1) + '.</span>' +
        '<span class="eq-part">' + esc(q.part) + ' · ' + q.points + ' 分</span>' +
        '<span class="eq-kp">' + esc(q.kp) + '</span></div>' +
        '<div class="eq-stem">' + esc(q.stem) + '</div>';
      if (q.type === 'single') {
        h += '<div class="eq-opts">';
        (q.options || []).forEach(function (o) {
          h += '<div class="eq-opt" data-qid="' + q.id + '" data-opt="' + o.label + '">' +
            '<span class="ol">' + o.label + '</span><span>' + esc(o.text) + '</span></div>';
        });
        h += '</div>';
      } else if (q.type === 'find_error') {
        h += clauseHTML(q);
      } else {
        h += '<div class="eq-fill"><input type="text" data-fill="' + q.id + '" placeholder="填写答案" autocomplete="off"></div>';
      }
      h += '</div>';
    });
    h += '</div>';

    h += '<div class="exam-bar"><span id="exCount">已答 0 / ' + p.questions.length + '</span>' +
      '<button class="btn primary" id="exSubmit">交卷</button></div>';

    app().innerHTML = h;
    renderMath(app());

    $('#exBack').addEventListener('click', function () { stopTimer(); location.hash = '#/exam'; });
    $$('.eq-opt').forEach(function (el) {
      el.addEventListener('click', function () {
        if (el.classList.contains('locked')) return;
        var qid = el.dataset.qid, opt = el.dataset.opt;
        run.answers[qid] = opt;
        $$('.eq-opt[data-qid="' + qid + '"]').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        updateCount();
      });
    });
    $$('.clause').forEach(function (el) {
      el.addEventListener('click', function () {
        var qid = el.dataset.qid;
        run.answers[qid] = el.dataset.idx;
        $$('.clause[data-qid="' + qid + '"]').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        updateCount();
      });
    });
    $$('input[data-fill]').forEach(function (inp) {
      inp.addEventListener('input', function () { run.answers[inp.dataset.fill] = inp.value; updateCount(); });
    });
    $('#exSubmit').addEventListener('click', function () {
      var un = p.questions.filter(function (q) { return !String(run.answers[q.id] || '').trim(); }).length;
      if (un && !confirm('还有 ' + un + ' 题没答，确定交卷？')) return;
      submitExam();
    });
    startTimer();
    updateCount();
  }

  function updateCount() {
    var p = run.paper;
    var n = p.questions.filter(function (q) { return String(run.answers[q.id] || '').trim(); }).length;
    var el = document.getElementById('exCount');
    if (el) el.textContent = '已答 ' + n + ' / ' + p.questions.length;
  }
  function fmt(sec) {
    sec = Math.max(0, sec);
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      run.left--;
      var el = document.getElementById('exTimer');
      if (el) el.textContent = '剩余 ' + fmt(run.left);
      if (run.left <= 0) { stopTimer(); submitExam(true); }
    }, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  /* ---------- 判分 ---------- */
  function submitExam(timeout) {
    if (!run || run.submitted) return;
    stopTimer();
    run.submitted = true;
    var p = run.paper;
    var total = 0, got = 0;
    var detail = p.questions.map(function (q) {
      var ans = String(run.answers[q.id] == null ? '' : run.answers[q.id]).trim();
      var ok = grade(q, ans);
      total += q.points;
      if (ok) got += q.points;
      return { q: q, ans: ans, ok: ok };
    });

    var used = p.time * 60 - Math.max(0, run.left);
    var kp = {};
    detail.forEach(function (d) {
      var k = d.q.kp;
      kp[k] = kp[k] || { got: 0, total: 0, n: 0, ok: 0 };
      kp[k].total += d.q.points;
      kp[k].got += d.ok ? d.q.points : 0;
      kp[k].n++;
      if (d.ok) kp[k].ok++;
    });

    var log = loadLog();
    log.history = log.history || [];
    log.history.push({
      paperId: p.id, title: p.title, score: got, total: total,
      used: fmt(used), when: new Date().toLocaleString('zh-CN', { hour12: false }).slice(5, 16), kp: kp
    });
    log.history = log.history.slice(-60);
    saveLog(log);

    renderResult(got, total, detail, kp, used, timeout);
  }

  function ansText(q, ans) {
    if (!ans) return '<i>未作答</i>';
    if (q.type === 'find_error') {
      if (ans === 'whole') return '整段前提不成立';
      var arr = (q.findError || {}).sentences || [];
      return '第 ' + (parseInt(ans, 10) + 1) + ' 句：' + esc(arr[parseInt(ans, 10)] || '');
    }
    return esc(ans);
  }
  function corrText(q) {
    if (q.type === 'single') return esc(q.answer);
    if (q.type === 'fill') return esc(q.answer);
    var fe = q.findError || {};
    if (fe.badKind === 'whole') return '整段前提不成立';
    var arr = fe.sentences || [];
    return '第 ' + (fe.badIndex + 1) + ' 句：' + esc(arr[fe.badIndex] || '');
  }

  function renderResult(got, total, detail, kp, used, timeout) {
    var p = run.paper;
    var pct = Math.round(got / total * 100);
    var h = '<div class="summary card" style="margin-top:8px">' +
      '<div class="big">' + got + ' <span style="font-size:22px;color:#8A8A8A">/ ' + total + '</span></div>' +
      '<div class="lbl">' + esc(p.title) + (timeout ? '（超时自动交卷）' : '') + '</div>' +
      '<div class="badge2">得分率 ' + pct + '%　·　用时 ' + fmt(used) + '</div></div>';

    var weak = Object.keys(kp).map(function (k) {
      var o = kp[k];
      return { k: k, rate: o.got / o.total, got: o.got, total: o.total, n: o.n, ok: o.ok };
    }).sort(function (a, b) { return a.rate - b.rate; });

    h += '<div class="card" style="margin-top:14px"><h3>薄弱点</h3>';
    var bad = weak.filter(function (w) { return w.rate < 0.6; });
    h += '<p class="tiny muted" style="margin:0 0 8px">' +
      (bad.length ? '有 ' + bad.length + ' 个知识点得分率低于 60%，建议先补：' +
        bad.map(function (w) { return w.k; }).join('、')
        : '各知识点都过了 60%。') + '</p>';
    h += '<table class="dtable"><tr><th>知识点</th><th>得分</th><th>得分率</th><th>题数</th></tr>';
    weak.forEach(function (w) {
      var cls = w.rate < 0.6 ? 'style="color:#C0392B;font-weight:600"' : '';
      h += '<tr><td>' + esc(w.k) + '</td><td>' + w.got + ' / ' + w.total + '</td>' +
        '<td ' + cls + '>' + Math.round(w.rate * 100) + '%</td><td>' + w.ok + ' / ' + w.n + '</td></tr>';
    });
    h += '</table>';
    if (bad.length) {
      h += '<div class="cw-actions" style="margin-top:12px">' +
        bad.slice(0, 3).map(function (w) {
          var ch = kpChapter(w.k);
          return ch ? '<a class="btn sm" href="#/learn/' + ch + '">补「' + esc(w.k) + '」的课件</a>' : '';
        }).join('') +
        '<a class="btn sm primary" href="#/exam">再考一次</a></div>';
    }
    h += '</div>';

    h += '<h2 class="sec">逐题解析</h2><div class="exam-review">';
    detail.forEach(function (d, i) {
      h += '<div class="rv ' + (d.ok ? 'ok' : 'no') + '">' +
        '<div class="rv-head"><b>' + (i + 1) + '.</b> ' +
        (d.ok ? '<span class="ok-tag">✓ ' + d.q.points + ' 分</span>' : '<span class="no-tag">✕ 0 分</span>') +
        '<span class="rv-kp">' + esc(d.q.kp) + '</span></div>' +
        '<div class="rv-stem">' + esc(d.q.stem) + '</div>' +
        '<div class="rv-ans">你的答案：' + ansText(d.q, d.ans) + '</div>' +
        '<div class="rv-corr">正确答案：' + corrText(d.q) + '</div>' +
        '<div class="rv-exp">' + rich(d.q.explain || '') + '</div>' +
        '</div>';
    });
    h += '</div>';
    h += '<div class="cw-actions"><a class="btn" href="#/exam">返回考试列表</a>' +
      '<a class="btn" href="#/learn">去学习之路</a></div>';

    app().innerHTML = h;
    renderMath(app());
  }

  /* ---------- 知识点 → 章节 ---------- */
  var KP_CH = {
    '数列极限': '1-2', '函数极限': '1-3', '无穷小比较': '1-4', '洛必达法则': '2-4',
    '导数定义': '2-1', '导数与微分': '2-3', '高阶导数': '2-2', '间断点': '1-5',
    '函数与复合': '1-1', '函数定义域': '1-1', '幂指函数': '2-2', '隐函数求导': '2-2'
  };
  function kpChapter(k) { return KP_CH[k] || null; }

  /* ---------- 看解析 ---------- */
  function viewReview(id) {
    var p = X.papers.filter(function (x) { return x.id === id; })[0];
    if (!p) { location.hash = '#/exam'; return; }
    var h = '<div class="crumb"><a href="#/exam">考试</a> / ' + esc(p.title) + ' 解析</div>';
    h += '<h1 class="cw-title">' + esc(p.title) + ' · 答案与解析</h1>';
    h += '<p class="cw-lead">' + esc(p.sub) + '</p><div class="exam-review">';
    p.questions.forEach(function (q, i) {
      h += '<div class="rv"><div class="rv-head"><b>' + (i + 1) + '.</b>' +
        '<span class="rv-kp">' + esc(q.kp) + '</span></div>' +
        '<div class="rv-stem">' + esc(q.stem) + '</div>';
      if (q.type === 'single') {
        h += '<div class="rv-opts">' + (q.options || []).map(function (o) {
          var mark = o.label === q.answer ? ' ok' : '';
          return '<div class="eq-opt locked' + mark + '"><span class="ol">' + o.label + '</span><span>' + esc(o.text) + '</span></div>';
        }).join('') + '</div>';
      }
      h += '<div class="rv-corr">答案：' + corrText(q) + '</div>' +
        '<div class="rv-exp">' + rich(q.explain || '') + '</div></div>';
    });
    h += '</div><div class="cw-actions"><a class="btn primary" href="#/exam/' + p.id + '">去做这套卷</a></div>';
    app().innerHTML = h;
    renderMath(app());
  }

  /* ---------- AI 生卷 ---------- */
  function aiDialog() {
    var h = '<div class="modal-card"><h3>AI 生成一份卷子</h3>' +
      '<p class="tiny muted">以所选试卷的知识点分布为基础，由模型现场出 6 道单选题，生成后同样判分。</p>' +
      '<div class="field"><label>参考哪套卷</label><select id="aiBase">' +
      X.papers.map(function (p) { return '<option value="' + p.id + '">' + esc(p.title) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="foot"><button class="btn" id="aiCancel">取消</button>' +
      '<button class="btn primary" id="aiOk">生成</button></div></div>';
    var mask = document.getElementById('modalMask');
    document.getElementById('modalBox').innerHTML = h;
    mask.hidden = false;
    $('#aiCancel').addEventListener('click', function () { mask.hidden = true; });
    $('#aiOk').addEventListener('click', function () {
      var base = X.papers.filter(function (p) { return p.id === $('#aiBase').value; })[0];
      mask.hidden = true;
      genPaper(base);
    });
  }

  function genPaper(base) {
    if (!window.Agent || !window.Agent.generateExam) { alert('AI 模块未加载'); return; }
    var btn = document.getElementById('genAi');
    if (btn) { btn.disabled = true; btn.textContent = '生成中…'; }
    window.Agent.generateExam({ title: base.title, kps: base.kps, n: 6 }).then(function (list) {
      var paper = {
        id: 'ai-' + Date.now(), title: 'AI 生成卷 · 参考「' + base.title + '」',
        sub: base.sub + ' · AI 生成', tag: 'AI', from: 'AI',
        total: list.length * 5, time: 15, kps: base.kps,
        questions: list.map(function (raw, i) {
          return {
            id: 'AIQ-' + i, no: String(i + 1), part: '选择', type: 'single', points: 5,
            kp: raw.kp || base.kps[i % base.kps.length],
            stem: raw.stem, options: raw.options, answer: raw.answer,
            explain: raw.explain || '（AI 未给出解析）'
          };
        })
      };
      X.papers.push(paper);
      location.hash = '#/exam/' + paper.id;
    }).catch(function (e) {
      alert('生成失败：' + e.message);
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = 'AI 生卷'; }
    });
  }

  /* ---------- 对外 ---------- */
  window.Exam = {
    view: function (parts) {
      stopTimer();
      if (!parts[1]) return viewList();
      if (parts[2] === 'review') return viewReview(parts[1]);
      return viewExam(parts[1]);
    },
    cleanup: function () { stopTimer(); }
  };
})();
