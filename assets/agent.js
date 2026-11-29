/* ================= 小分 · 苏格拉底式引导智能体 =================
 * 两种模式：
 *   1) 在线模式：设置里填了 API Key，走 OpenAI 兼容接口（默认 DeepSeek）
 *   2) 离线模式：没有 Key / 调用失败时，用题目自带字段做分级脚本引导
 * 密钥只存在浏览器 localStorage，不上传到任何第三方（除你自己填的服务商）。
 */
(function () {
  'use strict';

  var LEVEL_NAME = ['L1 反问', 'L2 给条件', 'L3 给一步', 'L4 讲透'];
  var MAX_TURNS = 14;

  var el = {};
  var ctx = null;        // { q, levelName, attempts, streak }
  var history = [];      // [{role:'assistant'|'user', text}]
  var level = 0;         // 0..3
  var noProgress = 0;
  var busy = false;
  var opened = false;

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMath(node) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(node, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) { /* 忽略渲染异常 */ }
    }
  }

  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem('mathqa.v1') || '{}');
      return (s && s.settings) || {};
    } catch (e) { return {}; }
  }

  function onlineOK() {
    var s = settings();
    return !!(s.key && s.baseUrl);
  }

  /* ---------------- 渲染 ---------------- */
  function addMsg(role, text) {
    var d = document.createElement('div');
    d.className = 'msg ' + (role === 'user' ? 'me' : role === 'sys' ? 'sys' : 'ai');
    var who = role === 'user' ? '我' : role === 'sys' ? '' : '小分';
    d.innerHTML = (who ? '<span class="who">' + who + '</span>' : '') + esc(text);
    el.body.appendChild(d);
    renderMath(d);
    el.body.scrollTop = el.body.scrollHeight;
    return d;
  }

  function addTyping() {
    var d = document.createElement('div');
    d.className = 'msg ai';
    d.innerHTML = '<span class="who">小分</span><span class="typing">正在想…</span>';
    el.body.appendChild(d);
    el.body.scrollTop = el.body.scrollHeight;
    return d;
  }

  function refreshQuick() {
    var q = ctx && ctx.q;
    var btns = [
      { k: 'ask1', t: '我卡住了' },
      { k: 'ladder', t: '给点提示' },
      { k: 'why', t: '我为什么错了' },
      { k: 'lv', t: '直接讲解' }
    ];
    el.quick.innerHTML = btns.map(function (b) {
      return '<button class="chipbtn" data-qa="' + b.k + '">' + b.t + '</button>';
    }).join('') + '<span class="chipbtn" style="border-style:dashed;cursor:default">当前 ' +
      LEVEL_NAME[level] + '</span>';
  }

  function modeText() {
    el.mode.textContent = onlineOK() ? '在线模式 · ' + (settings().model || 'deepseek-chat')
      : '离线引导模式（未配置 API Key）';
  }

  /* ---------------- 离线脚本 ---------------- */
  function offlineReply(kind) {
    var q = ctx.q, s = q.solution || {};
    var kp = q.kp || '本题';
    if (kind === 'lv') {
      level = 3;
      return '完整思路：' + (s.steps || s['def'] || '见解析') +
        '\n易错点：' + (s.pitfall || '—') + '。\n看懂后回到题目，用自己的话复述一遍再点提交。';
    }
    if (kind === 'why') {
      return '先别急着看答案。你选的答案之所以不对，通常卡在：' + (s.pitfall || kp) +
        '。\n你可以说说：当时是怎么想的？';
    }
    if (kind === 'ladder') {
      level = Math.min(3, level + 1);
      return offlineReplyByLevel();
    }
    return offlineReplyByLevel();
  }

  function offlineReplyByLevel() {
    var q = ctx.q, s = q.solution || {};
    var kp = q.kp || '本题';
    if (level === 0) {
      if (q.type === 'find_error') {
        return '这段解法里，你觉得哪一步「跳得太快」？先凭直觉指一句，不用算。\n' +
          '（提示：本题考「' + kp + '」）';
      }
      return '先不急着算答案。这道题考的是「' + kp + '」。\n' +
        '你能用自己的话说说，它对应哪个定义或定理吗？';
    }
    if (level === 1) {
      return '给你一个条件，别急着套：\n' + (s['def'] || kp) + '\n现在再想，题目缺的哪一块被补上了？';
    }
    if (level === 2) {
      return '再往前推一步：' + firstSentence(s.steps) + '\n剩下的自己走，走完告诉我结果。';
    }
    return '完整思路：' + (s.steps || '') + '\n易错点：' + (s.pitfall || '—') + '。';
  }

  function firstSentence(t) {
    if (!t) return '（这一步需要你结合解析）';
    var m = String(t).split(/[；;。]/)[0];
    return m + '；';
  }

  /* ---------------- 在线调用 ---------------- */
  function systemPrompt() {
    var q = ctx.q, s = q.solution || {}, fe = q.findError || {};
    var lines = [
      '你是《工科数学分析》与《线性代数》课程的助教「小分」，用苏格拉底式提问引导学生，不直接给答案。',
      '规则：',
      '1. 每次回复不超过 120 字，最多包含一个提问或一个提示，不要连续抛多个问题。',
      '2. 引导等级低于 L4 时，禁止给出最终答案或完整解题步骤。',
      '3. 只依据下面提供的题目信息与解析要点作答；不确定时明确说「这一点超出本题范围」。',
      '4. 数学公式用 $...$ 包裹，中文回复。',
      '5. 学生说「不懂/还是不会/没思路」时，把引导降一级并换一种说法，不要重复原话。',
      '6. 不要编造教材页码、题号。',
      '',
      '【当前引导等级】' + LEVEL_NAME[level],
      '【题目】' + q.stem,
      '【选项】' + (q.options || []).map(function (o) { return o.label + '. ' + o.text; }).join(' / '),
      '【正确答案】' + (q.answer || '（改错题无固定答案，见判定标准）'),
      '【知识点】' + (q.kp || ''),
      '【涉及定理】' + (s['def'] || ''),
      '【解析要点】' + (s.steps || ''),
      '【易错点】' + (s.pitfall || '')
    ];
    if (fe.wrong) {
      lines.push('【改错题的错点】' + fe.span);
      lines.push('【判定标准】' + fe.verdict);
    }
    if (ctx.attempts && ctx.attempts.length) {
      lines.push('【学生的尝试】' + ctx.attempts.join('；'));
    }
    lines.push('【连续答错次数】' + (ctx.streak || 0));
    return lines.join('\n');
  }

  function callAPI(userText) {
    var s = settings();
    var url = s.baseUrl.replace(/\/+$/, '') + '/chat/completions';
    var msgs = [{ role: 'system', content: systemPrompt() }];
    history.slice(-8).forEach(function (m) {
      msgs.push({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text });
    });
    msgs.push({ role: 'user', content: userText });

    return fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + s.key
      },
      body: JSON.stringify({
        model: s.model || 'deepseek-chat',
        messages: msgs,
        temperature: 0.5,
        max_tokens: 400
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      var t = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!t) throw new Error('返回为空');
      return t.trim();
    });
  }

  /* ---------------- 发送 ---------------- */
  function send(text, opts) {
    opts = opts || {};
    if (!ctx || busy) return;
    if (history.filter(function (m) { return m.role === 'assistant'; }).length >= MAX_TURNS) {
      addMsg('sys', '本轮对话已达上限，建议直接看解析或点「直接讲解」。');
      return;
    }
    busy = true;
    if (text) {
      history.push({ role: 'user', text: text });
      addMsg('user', text);
      if (/不懂|不会|没思路|不知道|还是卡/.test(text)) {
        noProgress++;
        if (noProgress >= 2) {
          noProgress = 0;
          level = Math.min(3, level + 1);
          addMsg('sys', '连续两轮没进展，已自动降级到 ' + LEVEL_NAME[level]);
          refreshQuick();
        }
      }
    }
    var typing = addTyping();

    function done(reply) {
      typing.remove();
      history.push({ role: 'assistant', text: reply });
      addMsg('ai', reply);
      refreshQuick();
      busy = false;
    }

    if (!onlineOK() || opts.forceOffline) {
      setTimeout(function () { done(offlineReply(opts.kind || '')); }, 260);
      return;
    }

    callAPI(text || '请按当前等级给一个提示').then(done).catch(function (err) {
      typing.remove();
      addMsg('sys', '在线调用失败（' + err.message + '），已切回离线引导');
      done(offlineReply(opts.kind || ''));
    });
  }

  /* ---------------- 生成错误解法（随机找错用） ---------------- */
  function parseJSONLoose(text) {
    var t = String(text || '').trim();
    t = t.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    var a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);
    return JSON.parse(t);
  }

  function generateWrong(q) {
    var cfg = settings();
    if (!cfg.key || !cfg.baseUrl) return Promise.reject(new Error('未配置 API Key'));

    var sys = [
      '你是一位数学出题老师，要为一道题写一个「看起来合理、但确实有错」的解答。',
      '要求：',
      '1. 把解答切成 3–5 句，用中文句号/分号结尾，句子之间用逗号也可；',
      '2. 只有其中一句是错的，其余句子必须正确；',
      '3. 错误要典型，学生常犯的那一类，不要低级笔误；',
      '4. 数学公式用 $...$ 包裹；',
      '5. 只输出 JSON，不要解释，格式：',
      '{"sentences":["句1","句2"],"badIndex":0,"span":"错在哪一句的简述","verdict":"学生标到哪算对的判定标准","kind":"错误类型"}'
    ].join('\n');

    var user = [
      '题目：' + q.stem,
      '知识点：' + q.kp,
      '正确答案：' + (q.answer || '（改错题，无单一答案）'),
      '本题希望的错误类型：' + ((q.findError && q.findError.kind) || '常见推理错误'),
      '本题标准解析要点：' + ((q.solution && q.solution.steps) || '')
    ].join('\n');

    return fetch(cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key },
      body: JSON.stringify({
        model: cfg.model || 'deepseek-chat',
        messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
        temperature: 0.9,
        max_tokens: 700
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      var txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!txt) throw new Error('返回为空');
      var o = parseJSONLoose(txt);
      if (!o || !Array.isArray(o.sentences) || o.sentences.length < 2) throw new Error('格式不符');
      var bi = parseInt(o.badIndex, 10);
      if (!(bi >= 0 && bi < o.sentences.length)) throw new Error('badIndex 越界');
      return {
        sentences: o.sentences.map(function (x) { return String(x); }),
        badIndex: bi,
        span: String(o.span || o.sentences[bi]),
        verdict: String(o.verdict || '指出该句为什么错即可'),
        kind: String(o.kind || 'AI 生成的错误')
      };
    });
  }

  /* ---------------- 按知识点出题 ---------------- */
  function parseJSONArray(text) {
    var t = String(text || '').trim();
    t = t.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    var a = t.indexOf('['), b = t.lastIndexOf(']');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);
    return JSON.parse(t);
  }

  var LETTERS = ['A', 'B', 'C', 'D'];

  function normalizeOption(x, i) {
    var t = String(x || '').trim();
    t = t.replace(/^[A-D][.．、)）]\s*/, '');
    return t;
  }

  function normalizeQuestion(raw) {
    if (!raw || !raw.stem) return null;
    var opts = raw.options;
    if (!Array.isArray(opts) || opts.length !== 4) return null;
    var answer = String(raw.answer || '').trim().toUpperCase();
    if (LETTERS.indexOf(answer) < 0) return null;
    var texts = opts.map(normalizeOption);
    if (texts.some(function (t) { return !t; })) return null;
    var diff = parseInt(raw.difficulty, 10);
    if (!(diff >= 1 && diff <= 3)) diff = 2;
    return {
      stem: String(raw.stem),
      options: texts.map(function (t, i) { return { label: LETTERS[i], text: t }; }),
      answer: answer,
      explanation: String(raw.explanation || '（这道题没有给出解析）'),
      difficulty: diff
    };
  }

  function generateQuestions(kp, n) {
    var cfg = settings();
    if (!cfg.key || !cfg.baseUrl) return Promise.reject(new Error('未配置 API Key'));
    n = n || 5;

    var sys = [
      '你是《工科数学分析》与《线性代数》课程的命题老师。',
      '按要求为指定知识点出 5 道单项选择题，难度从易到难。',
      '硬性要求：',
      '1. 只考给定知识点，题目必须数学正确、有且只有一个正确选项；',
      '2. 三个错误选项要对应学生常见错误（错符号、漏条件、用错公式等），不要随手编；',
      '3. 不要出超纲题，不要出依赖具体教材题号的题；',
      '4. 公式用 $...$ 包裹；',
      '5. 只输出 JSON 数组，不要任何解释文字，格式：',
      '[{"stem":"题干","options":["选项A","选项B","选项C","选项D"],"answer":"A","explanation":"解析（说明为什么选它、错项错在哪）","difficulty":1}]',
      '6. answer 只能是 A/B/C/D。'
    ].join('\n');

    var user = '知识点：' + kp + '\n请出 ' + n + ' 道题。';

    return fetch(cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key },
      body: JSON.stringify({
        model: cfg.model || 'deepseek-chat',
        messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
        temperature: 0.8,
        max_tokens: 2400
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      var txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!txt) throw new Error('返回为空');
      var arr = parseJSONArray(txt);
      if (!Array.isArray(arr)) throw new Error('不是数组');
      var out = arr.map(normalizeQuestion).filter(Boolean);
      if (out.length < 3) throw new Error('有效题目不足（' + out.length + ' 道）');
      return out.slice(0, n);
    });
  }

  /* ---------------- 按试卷结构出题 ---------------- */
  function generateExam(meta) {
    var cfg = settings();
    if (!cfg.key || !cfg.baseUrl) return Promise.reject(new Error('未配置 API Key'));
    var n = (meta && meta.n) || 6;
    var kps = (meta && meta.kps) || [];

    var sys = [
      '你是《工科数学分析》课程的出题老师。',
      '参照指定试卷的知识点分布，出一份 ' + n + ' 道单项选择题的小卷，每题 5 分。',
      '硬性要求：',
      '1. 覆盖给定的知识点，每题标注属于哪个知识点（从给定列表里选）；',
      '2. 题目数学正确、有且只有一个正确答案；错误选项要对应常见错误；',
      '3. 公式用 $...$ 包裹；',
      '4. 只输出 JSON 数组，无任何解释文字：',
      '[{"kp":"知识点","stem":"题干","options":["选项A","选项B","选项C","选项D"],"answer":"A","explain":"解析"}]',
      '5. answer 只能是 A/B/C/D。'
    ].join('\n');

    var user = '参考试卷：' + ((meta && meta.title) || '') + '\n知识点列表：' + kps.join('、') +
      '\n请出 ' + n + ' 道题。';

    return fetch(cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key },
      body: JSON.stringify({
        model: cfg.model || 'deepseek-chat',
        messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
        temperature: 0.85,
        max_tokens: 2600
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      var txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!txt) throw new Error('返回为空');
      var arr = parseJSONArray(txt);
      if (!Array.isArray(arr)) throw new Error('不是数组');
      var out = [];
      arr.forEach(function (raw) {
        var q = normalizeQuestion(raw);
        if (!q) return;
        q.kp = (kps.indexOf(raw.kp) >= 0 ? raw.kp : null) || kps[out.length % kps.length] || '综合';
        q.explain = String(raw.explain || raw.explanation || '（未给解析）');
        out.push(q);
      });
      if (out.length < 3) throw new Error('有效题目不足（' + out.length + ' 道）');
      return out.slice(0, n);
    });
  }

  /* ---------------- 对外 ---------------- */
  window.Agent = {
    init: function () {
      el.panel = $('agentPanel');
      el.body = $('agentBody');
      el.quick = $('agentQuick');
      el.form = $('agentForm');
      el.text = $('agentText');
      el.mode = $('agentMode');
      el.close = $('agentClose');
      el.mask = $('agentMask');

      el.close.addEventListener('click', function () { window.Agent.close(); });
      el.mask.addEventListener('click', function () { window.Agent.close(); });
      el.form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = el.text.value.trim();
        if (!v) return;
        el.text.value = '';
        send(v);
      });
      el.quick.addEventListener('click', function (e) {
        var b = e.target.closest('[data-qa]');
        if (!b) return;
        var k = b.dataset.qa;
        if (k === 'lv') { level = 3; refreshQuick(); send('直接告诉我完整思路', { kind: 'lv' }); return; }
        if (k === 'why') { send('我为什么错了？', { kind: 'why' }); return; }
        if (k === 'ask1') { send('我卡住了', { kind: 'ask1' }); return; }
        send('给点提示', { kind: 'ladder' });
      });
    },

    open: function (context) {
      ctx = context;
      opened = true;
      level = Math.min(3, Math.max(0, (context.startLevel || 0)));
      noProgress = 0;
      history = [];
      el.body.innerHTML = '';
      modeText();
      refreshQuick();
      el.panel.classList.add('open');
      el.panel.setAttribute('aria-hidden', 'false');
      if (window.innerWidth > 820) {
        document.body.classList.add('with-agent');
        el.mask.hidden = true;
      } else {
        el.mask.hidden = false;
      }

      addMsg('sys', '已进入「' + (ctx.levelName || '练习') + '」 · ' + (ctx.q.id || '') +
        ' · 我会一级一级提示，不直接给答案');
      addMsg('ai', offlineReplyByLevel());
      history.push({ role: 'assistant', text: '（已就绪）' });
    },

    close: function () {
      opened = false;
      el.panel.classList.remove('open');
      el.panel.setAttribute('aria-hidden', 'true');
      el.mask.hidden = true;
      document.body.classList.remove('with-agent');
    },

    isOpen: function () { return opened; },
    generateWrong: generateWrong,
    generateQuestions: generateQuestions,
    generateExam: generateExam,
    refreshMode: function () { if (el.mode) modeText(); }
  };
})();

