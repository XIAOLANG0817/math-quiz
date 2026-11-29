/* 期中模拟卷题库：选择题与填空题（可自动判分），解答题未收录
 * 每题含知识点、分值、标准答案与解析。
 */
window.EXAMS = {

  papers: [
    {
      id: 'mid-2526-sf',
      title: '数学分析（上）期中',
      sub: '2025–2026 学年第一学期',
      tag: '分析上期中',
      total: 60,
      time: 60,
      kps: ['函数与复合', '数列极限', '函数极限', '无穷小比较', '导数与微分', '高阶导数', '洛必达法则'],
      questions: [
        {
          id: 'E1-01', no: '一.1', part: '填空', type: 'fill', points: 5, kp: '函数与复合',
          stem: '设 $f(x)=\\begin{cases}1, & |x|\\le 1\\\\ 0, & |x|>1\\end{cases}$，则 $f(f(x))=$ ______．',
          answer: '1', accept: ['1'], explain: '$f(x)$ 只取 0 或 1，两者都在 $[-1,1]$ 内，故 $f(f(x))=1$。'
        },
        {
          id: 'E1-02', no: '一.2', part: '填空', type: 'fill', points: 5, kp: '数列极限',
          stem: '$\\lim_{n\\to\\infty}\\left(\\sqrt{n+\\sqrt n}-\\sqrt{n-\\sqrt n}\\right)=$ ______．',
          answer: '1', accept: ['1'],
          explain: '分子有理化：$\\frac{2\\sqrt n}{\\sqrt{n+\\sqrt n}+\\sqrt{n-\\sqrt n}}\\to 1$。'
        },
        {
          id: 'E1-03', no: '一.3', part: '填空', type: 'fill', points: 5, kp: '函数极限',
          stem: '$\\lim_{x\\to\\infty}\\frac{3x^2+5}{5x+3}\\sin\\frac{2}{x}=$ ______．',
          answer: '6/5', accept: ['6/5', '1.2'],
          explain: '$\\sin\\frac2x\\sim\\frac2x$，原式 $\\sim\\frac{3x^2}{5x}\\cdot\\frac2x=\\frac65$。'
        },
        {
          id: 'E1-04', no: '一.4', part: '填空', type: 'fill', points: 5, kp: '导数与微分',
          stem: '设函数 $y=y(x)$ 由方程 $e^{2x+y}-\\cos(xy)=e-1$ 确定，则 $\\mathrm{d}y\\big|_{x=0}=$ ______．',
          answer: '-2dx', accept: ['-2dx', '-2 dx', '−2dx', '−2 dx', '=-2dx'],
          explain: '$x=0$ 时 $y=0$；两边求微分并代值得 $\\mathrm{d}y=-2\\,\\mathrm{d}x$。'
        },
        {
          id: 'E1-05', no: '一.5', part: '填空', type: 'fill', points: 5, kp: '高阶导数',
          stem: '设 $f(x)=\\cos^4x-\\sin^4x$，则 $f^{(n)}(x)=$ ______．',
          answer: '2^n·cos(2x+nπ/2)',
          accept: ['2^ncos(2x+nπ/2)', '2ⁿcos(2x+nπ/2)', '2^n·cos(2x+nπ/2)', '2^n cos(2x+nπ/2)',
                   '2^ncos(2x+nπ/2)', '2^n cos(2x+nπ/2)'],
          explain: '$f(x)=\\cos 2x$，故 $f^{(n)}(x)=2^n\\cos\\left(2x+\\frac{n\\pi}{2}\\right)$。'
        },
        {
          id: 'E1-06', no: '一.6', part: '判断', type: 'single', points: 5, kp: '洛必达法则',
          stem: '若 $\\lim_{x\\to x_0}\\frac{f\'(x)}{g\'(x)}$ 不存在，则由洛必达法则得 $\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}$ 不存在．（　）',
          options: [{ label: 'A', text: '对' }, { label: 'B', text: '错' }], answer: 'B',
          explain: '洛必达法则是"存在则相等"，不是"不存在则不存在"。反例 $\\frac{x+\\sin x}{x}$。'
        },
        {
          id: 'E1-07', no: '二.1', part: '选择', type: 'single', points: 5, kp: '数列极限',
          stem: '已知非负数列 $\\{a_n\\},\\{b_n\\},\\{c_n\\}$，且 $\\lim_{n\\to\\infty}a_n=0$，$\\lim_{n\\to\\infty}b_n=1$，$\\lim_{n\\to\\infty}c_n=+\\infty$，则（　）．',
          options: [
            { label: 'A', text: '$a_n<b_n$' },
            { label: 'B', text: '$b_n<c_n$' },
            { label: 'C', text: '$\\lim_{n\\to\\infty}a_nc_n$ 不存在' },
            { label: 'D', text: '$\\lim_{n\\to\\infty}b_nc_n$ 不存在' }
          ], answer: 'D',
          explain: '$a_n<b_n$、$b_n<c_n$ 只有极限意义下成立，逐项比较不一定；$a_nc_n$ 可以是 $0\\cdot\\infty$ 型的各种情况；$b_nc_n\\to 1\\cdot\\infty=\\infty$，故"极限不存在"成立。'
        },
        {
          id: 'E1-08', no: '二.2', part: '选择', type: 'single', points: 5, kp: '导数定义',
          stem: '设 $f(x)=\\begin{cases}\\frac{2}{3}x^3, & x\\le 1\\\\ x^2, & x>1\\end{cases}$，则 $f(x)$ 在 $x=1$ 处（　）．',
          options: [
            { label: 'A', text: '左右导数都存在' },
            { label: 'B', text: '左导数存在，右导数不存在' },
            { label: 'C', text: '左导数不存在，右导数存在' },
            { label: 'D', text: '左右导数都不存在' }
          ], answer: 'B',
          explain: '$f\'_-(1)=2x\\big|_{1}=2$；右端 $x>1$ 时 $f(x)=x^2$，$f\'_+(1)=2$ 但 $f$ 在 1 处右不连续（$f(1)=2/3\\ne1$），故右导数不存在。'
        },
        {
          id: 'E1-09', no: '二.3', part: '选择', type: 'single', points: 5, kp: '无穷小比较',
          stem: '设 $f(x)=\\frac{1}{x^2}\\sin x$，$g(x)=\\frac1x$，则当 $x\\to\\infty$ 时，$f(x)$ 是 $g(x)$ 的（　）．',
          options: [
            { label: 'A', text: '高阶无穷小' },
            { label: 'B', text: '低阶无穷小' },
            { label: 'C', text: '等价无穷小' },
            { label: 'D', text: '同阶但非等价无穷小' }
          ], answer: 'A',
          explain: '$\\frac{f}{g}=\\frac{\\sin x}{x}\\to 0$，故 $f$ 是比 $g$ 高阶的无穷小。'
        },
        {
          id: 'E1-10', no: '二.4', part: '选择', type: 'single', points: 5, kp: '函数极限',
          stem: '若 $\\lim_{x\\to a}f(x)=\\infty$，$\\lim_{x\\to a}g(x)=\\infty$，则必有（　）．',
          options: [
            { label: 'A', text: '$\\lim_{x\\to a}(f(x)+g(x))=\\infty$' },
            { label: 'B', text: '$\\lim_{x\\to a}(f(x)-g(x))=\\infty$' },
            { label: 'C', text: '$\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\infty$' },
            { label: 'D', text: '$\\lim_{x\\to a}kf(x)=\\infty,\\ k\\ne 0$' }
          ], answer: 'D',
          explain: '无穷大之和、之差、之商都可能不定；只有乘以非零常数仍为无穷大。'
        },
        {
          id: 'E1-11', no: '二.5', part: '选择', type: 'single', points: 5, kp: '导数定义',
          stem: '下列函数中，在 $x=0$ 处不可导的是（　）．',
          options: [
            { label: 'A', text: '$f(x)=|x|\\sin|x|$' },
            { label: 'B', text: '$f(x)=|x|\\sin\\sqrt{|x|}$' },
            { label: 'C', text: '$f(x)=\\cos|x|$' },
            { label: 'D', text: '$f(x)=\\cos\\sqrt{|x|}$' }
          ], answer: 'D',
          explain: 'A、B 在 0 处差商有界、导数存在（B 的导数为 0）；C 即 $\\cos x$；D 的差商 $\\frac{\\cos\\sqrt{|x|}-1}{x}\\sim\\frac{-|x|/2}{x}$ 左右极限相反，不可导。'
        },
        {
          id: 'E1-12', no: '二.6', part: '选择', type: 'single', points: 5, kp: '函数极限',
          stem: '$\\lim_{x\\to 0^+}\\left(\\frac1x\\right)^{\\sin x}=$（　）．',
          options: [
            { label: 'A', text: '0' }, { label: 'B', text: '1' },
            { label: 'C', text: '$e$' }, { label: 'D', text: '不存在' }
          ], answer: 'B',
          explain: '取对数：$\\sin x\\ln\\frac1x\\to 0$，故原极限为 $e^0=1$。'
        }
      ]
    },
    {
      id: 'mid-2526-gk',
      title: '工科数学分析（上）期中',
      sub: '2025–2026 学年第一学期',
      tag: '分析上期中',
      total: 60,
      time: 60,
      kps: ['导数定义', '无穷小比较', '数列极限', '间断点', '函数极限', '高阶导数'],
      questions: [
        {
          id: 'E2-01', no: '一.1', part: '选择', type: 'single', points: 5, kp: '导数定义',
          stem: '设 $f(x)$ 在 $x=x_0$ 的某邻域内有定义，下列条件中为 $f(x)$ 在 $x=x_0$ 处可导的充分必要条件的是（　）．',
          options: [
            { label: 'A', text: '$\\lim_{h\\to+\\infty}h\\left(f(x_0+\\frac1h)-f(x_0)\\right)$ 存在' },
            { label: 'B', text: '$\\lim_{h\\to 0}\\frac{f(x_0+h^2)-f(x_0)}{h^2}$ 存在' },
            { label: 'C', text: '$\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0-\\Delta x)}{\\Delta x}$ 存在' },
            { label: 'D', text: '$\\lim_{\\Delta x\\to 0}\\frac{f(x_0)-f(x_0-\\Delta x)}{\\Delta x}$ 存在' }
          ], answer: 'D',
          explain: 'D 就是左导数定义（令 $h=-\\Delta x$ 即标准差商）。A 只取右增量；B 只沿 $h^2>0$ 方向；C 是对称差商，存在也不一定可导（如 $|x|$）。'
        },
        {
          id: 'E2-02', no: '一.2', part: '选择', type: 'single', points: 5, kp: '无穷小比较',
          stem: '当 $x\\to+\\infty$ 时，下列函数中与 $\\frac{\\sqrt{x^2+1}-x}{x}$ 为等价无穷小的是（　）．',
          options: [
            { label: 'A', text: '$\\sin\\frac1x$' },
            { label: 'B', text: '$\\frac1x\\ln\\left(1-\\frac1x\\right)$' },
            { label: 'C', text: '$1-\\cos\\frac1x$' },
            { label: 'D', text: '$e^{1/x^2}-1$' }
          ], answer: 'C',
          explain: '$\\sqrt{x^2+1}-x=\\frac{1}{\\sqrt{x^2+1}+x}\\sim\\frac1{2x}$，故原式 $\\sim\\frac1{2x^2}$；而 $1-\\cos\\frac1x\\sim\\frac1{2x^2}$。'
        },
        {
          id: 'E2-03', no: '一.3', part: '选择', type: 'single', points: 5, kp: '数列极限',
          stem: '下列数列中收敛的个数为（　）．<br>① $\\left\\{(2n+(-2)^n)^{1/n}\\right\\}$；② $\\left\\{\\frac1{1+2}+\\frac1{1+2^2}+\\cdots+\\frac1{1+2^n}\\right\\}$；③ $\\left\\{\\left(1+\\frac1n\\right)^{n^2}\\right\\}$；④ $\\left\\{\\frac{n+2^n}{3^n}\\right\\}$',
          options: [
            { label: 'A', text: '1 个' }, { label: 'B', text: '2 个' },
            { label: 'C', text: '3 个' }, { label: 'D', text: '4 个' }
          ], answer: 'B',
          explain: '① 收敛（根值判别，$2n$ 与 $2^n$ 均开 $n$ 次根趋于 1，极限 2）；② 单调有界，收敛；③ 趋于 $+\\infty$，发散；④ 趋于 0，收敛。共 2 个收敛。'
        },
        {
          id: 'E2-04', no: '一.4', part: '选择', type: 'single', points: 5, kp: '间断点',
          stem: '$f(x)=\\begin{cases}\\dfrac{2+e^{1/x}}{1+e^{2/x}}+\\dfrac{2}{\\pi}\\arctan\\dfrac1x, & x\\ne 0\\\\[2pt] 0, & x=0\\end{cases}$，则 $x=0$ 是 $f(x)$ 的（　）．',
          options: [
            { label: 'A', text: '连续点' },
            { label: 'B', text: '第一类间断点，且为可去间断点' },
            { label: 'C', text: '第一类间断点，且为跳跃间断点' },
            { label: 'D', text: '第二类间断点' }
          ], answer: 'B',
          explain: '$x\\to0^+$ 时 $e^{1/x}\\to+\\infty$，第一项 $\\to 0$，$\\arctan\\frac1x\\to\\frac\\pi2$，故右极限为 1；$x\\to0^-$ 时 $e^{1/x}\\to0$，第一项 $\\to2$，$\\arctan\\to-\\frac\\pi2$，左极限为 1。左右极限相等（=1）但 $f(0)=0$，故为可去间断点。'
        },
        {
          id: 'E2-05', no: '一.5', part: '选择', type: 'single', points: 5, kp: '函数极限',
          stem: '设 $\\lim_{x\\to0}\\left(1+\\frac{f(2x)}{x}\\right)^{1/x}=e$，则 $\\lim_{x\\to0}\\frac{f(x)}{x^2}=$（　）．',
          options: [
            { label: 'A', text: '$\\frac14$' }, { label: 'B', text: '$\\frac12$' },
            { label: 'C', text: '2' }, { label: 'D', text: '4' }
          ], answer: 'A',
          explain: '取对数：$\\frac{f(2x)}{x^2}\\to1$，即 $\\frac{f(2x)}{(2x)^2}\\cdot 4\\to1$，故 $\\lim\\frac{f(t)}{t^2}=\\frac14$。'
        },
        {
          id: 'E2-06', no: '一.6', part: '选择', type: 'single', points: 5, kp: '高阶导数',
          stem: '$f(x)=\\begin{cases}\\dfrac{e^x-1-x}{x}, & x<0\\\\[2pt] \\dfrac12\\ln(1+x), & x\\ge 0\\end{cases}$，则 $f(x)$ 在 $x=0$ 处（　）．',
          options: [
            { label: 'A', text: '不连续' },
            { label: 'B', text: '连续但不可导' },
            { label: 'C', text: '一阶可导，但二阶不可导' },
            { label: 'D', text: '二阶可导' }
          ], answer: 'C',
          explain: '左右极限均为 0 且等于 $f(0)$，连续；$f\'_-(0)=\\lim\\frac{e^x-1-x}{x^2}=\\frac12$，$f\'_+(0)=\\frac12$，一阶可导；二阶左导数 $=\\frac13$，右导数 $=-\\frac14$，二阶不可导。'
        },
        {
          id: 'E2-07', no: '二.1', part: '填空', type: 'fill', points: 5, kp: '数列极限',
          stem: '$\\lim_{n\\to\\infty}\\sqrt[n]{2025+\\arctan n}=$ ______．',
          answer: '1', accept: ['1'],
          explain: '$2025+\\arctan n$ 有界且不趋于 0，开 $n$ 次根趋于 1。'
        },
        {
          id: 'E2-08', no: '二.2', part: '填空', type: 'fill', points: 5, kp: '数列极限',
          stem: '$\\lim_{n\\to\\infty}\\left(\\frac{n+2}{n+1}\\right)^{2n+1}=$ ______．',
          answer: 'e^2', accept: ['e^2', 'e²', 'e^2'],
          explain: '$\\left(1+\\frac1{n+1}\\right)^{2n+1}\\to e^2$。'
        },
        {
          id: 'E2-09', no: '二.3', part: '填空', type: 'fill', points: 5, kp: '函数极限',
          stem: '$\\lim_{x\\to1^-}\\frac{\\frac\\pi2-\\arcsin x}{\\sqrt{1-x}}=$ ______．',
          answer: '√2', accept: ['√2', '根号2', 'sqrt(2)', '1.414'],
          explain: '令 $x=\\sin t$，$t\\to\\frac\\pi2^-$，化成 $\\frac{\\frac\\pi2-t}{\\cos t}$ 型，用洛必达或等价得 $\\sqrt2$。'
        },
        {
          id: 'E2-10', no: '二.4', part: '填空', type: 'fill', points: 5, kp: '导数与微分',
          stem: '设 $y=e^x\\sin 2x+\\ln(1+x-x^2)$，则 $\\mathrm{d}y\\big|_{x=0}=$ ______．',
          answer: '3dx', accept: ['3dx', '3 dx', '3d x'],
          explain: '$y(0)=0$，$y\'(0)=2+1=3$，故 $\\mathrm{d}y=3\\,\\mathrm{d}x$。'
        },
        {
          id: 'E2-11', no: '二.5', part: '填空', type: 'fill', points: 5, kp: '高阶导数',
          stem: '设 $f(x)=x\\cos x+\\dfrac{1}{1-x}$，则 $f^{(5)}(0)=$ ______．',
          answer: '125', accept: ['125'],
          explain: '$(x\\cos x)^{(5)}\\big|_{0}=5\\cdot(\\cos x)^{(4)}\\big|_0=5$；$\\frac1{1-x}=\\sum x^n$ 的五阶导数为 $5!=120$；合计 125。'
        },
        {
          id: 'E2-12', no: '二.6', part: '填空', type: 'fill', points: 5, kp: '高阶导数',
          stem: '设 $y=y(x)$ 由参数方程 $\\begin{cases}x=\\ln\\tan\\frac t2+\\cos t\\\\ y=\\sin t\\end{cases}$ 确定，则 $\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\Big|_{t=\\pi/4}=$ ______．',
          answer: '2√2', accept: ['2√2', '2根号2', '2sqrt(2)', '2.828'],
          explain: '$\\frac{dy}{dx}=\\frac{\\cos t}{\\frac{1}{\\sin t}-\\sin t}=\\frac{\\sin t\\cos t}{\\cos^2t}=\\tan t$，再对 $t$ 求导并除以 $\\frac{dx}{dt}$，代 $t=\\frac\\pi4$ 得 $2\\sqrt2$。'
        }
      ]
    },
    {
      id: 'mid-2526-gs',
      title: '高等数学 A（上）期中',
      sub: '2025–2026 学年第一学期',
      tag: '分析上期中',
      total: 60,
      time: 60,
      kps: ['函数定义域', '函数极限', '无穷小比较', '导数与微分', '幂指函数', '间断点'],
      questions: [
        {
          id: 'E3-01', no: '一.1', part: '填空', type: 'fill', points: 5, kp: '函数定义域',
          stem: '已知 $f(x)=\\arccos(1-x^2)$，则 $f(x)$ 的定义域为 ______．',
          answer: '[-√2,√2]', accept: ['[-√2,√2]', '[−√2,√2]', '[-根号2,根号2]', '[-1.414,1.414]'],
          explain: '需 $-1\\le 1-x^2\\le 1$，即 $0\\le x^2\\le 2$，故 $x\\in[-\\sqrt2,\\sqrt2]$。'
        },
        {
          id: 'E3-02', no: '一.2', part: '填空', type: 'fill', points: 5, kp: '函数极限',
          stem: '$\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^{2x}=$ ______．',
          answer: 'e^2', accept: ['e^2', 'e²'],
          explain: '第二个重要极限：$\\left[(1+\\frac1x)^x\\right]^2\\to e^2$。'
        },
        {
          id: 'E3-03', no: '一.3', part: '填空', type: 'fill', points: 5, kp: '无穷小比较',
          stem: '当 $x\\to0$ 时，$\\sin x-\\tan x$ 与 $x^n$ 是同阶无穷小，则 $n=$ ______．',
          answer: '3', accept: ['3'],
          explain: '$\\sin x-\\tan x=\\tan x(\\cos x-1)\\sim x\\cdot(-\\frac{x^2}{2})=-\\frac{x^3}{2}$，故 $n=3$。'
        },
        {
          id: 'E3-04', no: '一.4', part: '填空', type: 'fill', points: 5, kp: '导数与微分',
          stem: '已知 $y=\\arctan(x^2+1)$，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\Big|_{x=0}=$ ______．',
          answer: '0', accept: ['0'],
          explain: '$y\'=\\frac{2x}{1+(x^2+1)^2}$，代 $x=0$ 得 0。'
        },
        {
          id: 'E3-05', no: '一.5', part: '填空', type: 'fill', points: 5, kp: '幂指函数',
          stem: '设 $y=x^{\\sin x}\\ (x>0)$，则 $y\'=$ ______．',
          answer: 'x^sinx(cosx·lnx+sinx/x)',
          accept: ['x^(sin x)(cos x ln x+sin x/x)', 'x^sinx(cosxlnx+sinx/x)',
                   'x^sinx(cosx·lnx+sinx/x)', 'x^{sinx}(cosxlnx+sinx/x)',
                   'x^(sinx)(cosx lnx+sinx/x)', 'x^sinx(cos x ln x+sin x/x)'],
          explain: '取对数 $\\ln y=\\sin x\\ln x$，$y\'=y\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)$。'
        },
        {
          id: 'E3-06', no: '一.6', part: '填空', type: 'fill', points: 5, kp: '导数与微分',
          stem: '$f(x)=\\begin{cases}ax^2+b, & x\\ge1\\\\ x\\cos\\frac{\\pi x}{2}, & x<1\\end{cases}$ 在 $x=1$ 处可导，则 $a=$ ______，$b=$ ______．',
          answer: 'a=-π/4,b=π/4', accept: ['a=-π/4,b=π/4', 'a=-π/4 b=π/4', '-π/4,π/4'],
          explain: '连续性：$a+b=0$；可导性：左导数 $f\'_-(1)=\\lim_{x\\to1^-}\\frac{x\\cos\\frac{\\pi x}{2}-0}{x-1}=-\\frac\\pi4$，右导数 $2a$，故 $a=-\\frac\\pi4$，$b=\\frac\\pi4$。'
        },
        {
          id: 'E3-07', no: '二.1', part: '选择', type: 'single', points: 5, kp: '函数极限',
          stem: '$\\lim_{x\\to0}\\left(\\cos^2x\\right)^{1/x^2}=$（　）．',
          options: [
            { label: 'A', text: '$e^{-1/2}$' }, { label: 'B', text: '1' },
            { label: 'C', text: '$e$' }, { label: 'D', text: '$e^{-1}$' }
          ], answer: 'D',
          explain: '$\\cos^2x=(1-\\sin^2x)$，$\\frac{\\ln\\cos^2x}{x^2}=\\frac{-\\sin^2x}{x^2}\\to-1$，故极限为 $e^{-1}$。'
        },
        {
          id: 'E3-08', no: '二.2', part: '选择', type: 'single', points: 5, kp: '导数定义',
          stem: '设 $f\'(0)=4$，则 $\\lim_{x\\to0}\\dfrac{f(3\\sin x)-f(2\\arctan x)}{x}=$（　）．',
          options: [
            { label: 'A', text: '$\\frac12$' }, { label: 'B', text: '2' },
            { label: 'C', text: '4' }, { label: 'D', text: '$\\frac14$' }
          ], answer: 'C',
          explain: '拆成两个差商：$3f\'(0)-2f\'(0)=f\'(0)=4$。'
        },
        {
          id: 'E3-09', no: '二.3', part: '选择', type: 'single', points: 5, kp: '间断点',
          stem: '设 $f(x)=\\dfrac{\\sin x}{|\\tan x|}$，则 $x=0$ 是 $f(x)$ 的（　）．',
          options: [
            { label: 'A', text: '可去间断点' }, { label: 'B', text: '跳跃间断点' },
            { label: 'C', text: '第二类间断点' }, { label: 'D', text: '无法判断' }
          ], answer: 'B',
          explain: '$x\\to0^+$ 时 $f\\to1$；$x\\to0^-$ 时 $f\\to-1$，左右极限存在但不相等，为跳跃间断点。'
        },
        {
          id: 'E3-10', no: '二.4', part: '选择', type: 'single', points: 5, kp: '导数与微分',
          stem: '设 $f(u)$ 可导，$y=f(x)$ 当 $x$ 在 $x=1$ 处取得增量 $\\Delta x=0.1$ 时，相应函数增量 $\\Delta y$ 的线性主部为 $0.5$，则 $f\'(1)=$（　）．',
          options: [
            { label: 'A', text: '1' }, { label: 'B', text: '0.1' },
            { label: 'C', text: '5' }, { label: 'D', text: '0.5' }
          ], answer: 'C',
          explain: '线性主部 $=f\'(1)\\Delta x=0.1f\'(1)=0.5$，故 $f\'(1)=5$。'
        },
        {
          id: 'E3-11', no: '二.5', part: '选择', type: 'single', points: 5, kp: '隐函数求导',
          stem: '函数 $y=y(x)$ 由方程 $\\ln(x^2+y)-x^3y-\\sin x=0$ 确定，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\Big|_{x=0}=$（　）．',
          options: [
            { label: 'A', text: '0' }, { label: 'B', text: '1' },
            { label: 'C', text: '$-1$' }, { label: 'D', text: '$\\frac12$' }
          ], answer: 'B',
          explain: '$x=0$ 时 $y=1$；两边求导得 $\\frac{2x+y\'}{x^2+y}-3x^2y-x^3y\'-\\cos x=0$，代值 $y\'(0)-1=0$。'
        },
        {
          id: 'E3-12', no: '二.6', part: '选择', type: 'single', points: 5, kp: '高阶导数',
          stem: '函数 $f(x)=\\ln(1-x)$，则 $f^{(2025)}(0)=$（　）．',
          options: [
            { label: 'A', text: '$-2024!$' }, { label: 'B', text: '$2023!$' },
            { label: 'C', text: '$2024!$' }, { label: 'D', text: '$2025!$' }
          ], answer: 'A',
          explain: '$f^{(n)}(x)=-(n-1)!(1-x)^{-n}$，故 $f^{(2025)}(0)=-2024!$。'
        }
      ]
    }
  ]
};
