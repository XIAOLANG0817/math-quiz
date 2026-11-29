/* 学习之路 · 章节数据（课件内容的索引与要点）
 * 说明：要义与定理由组员整理，参考《工科数学分析》课程课件（1-1 ~ 2-6）与同济《高等数学》。
 * 视频：同一创作者（宋浩《数学分析》教学视频），page 为该合集的第几个分 P，待定后填入。
 */
window.LEARN = {
  video: {
    creator: '宋浩《数学分析》教学视频',
    bvid: 'BV1zQ4y1B7VP',
    space: 'https://space.bilibili.com/66607740',
    url: 'https://www.bilibili.com/video/BV1zQ4y1B7VP',
    note: '同一创作者（宋浩）· 分 P 对应课程章节；P 号按公共接口的分 P 列表核对'
  },
  chapters: [
    {
      id: '1-1', pdf: 'files/lecture/1-1.pdf', no: '1.1', title: '集合与函数', pages: 73, level: 'A1', widget: null, videos: [{p: 1, t: '实数及其性质#1'}, {p: 4, t: '绝对值与不等式'}, {p: 5, t: '区间与邻域'}, {p: 7, t: '函数的定义'}],
      tagline: '后面所有概念的"舞台"：区间、邻域、复合与反函数',
      points: [
        '区间的开闭直接决定后面能不能用定理：闭区间连续才有最值，开区间不一定。',
        '邻域 $U(x_0,\\delta)$、去心邻域是极限语言的基本单位。',
        '复合函数 $f\\circ g$ 的定义域要满足内层值落在外层定义域里，这是后面"复合求导"的前提。',
        '有界性只对子集说：$f$ 在 $X$ 上有界指存在 $M$ 使 $|f(x)|\\le M$ 对一切 $x\\in X$。'
      ],
      defs: [
        { name: '邻域', tex: '$U(x_0,\\delta)=\\{x:\\ |x-x_0|<\\delta\\}$' },
        { name: '有界', tex: '$\\exists M>0,\\ \\forall x\\in X:\\ |f(x)|\\le M$' }
      ],
      pitfalls: [
        '把"函数有界"理解成"函数值有限"，忽略了需要统一的 $M$。',
        '求复合函数定义域时只看外层，忘了内层取值范围的限制。'
      ]
    },
    {
      id: '1-2', pdf: 'files/lecture/1-2.pdf', no: '1.2', title: '数列极限', pages: 72, level: 'A1', widget: 'epsilon-n', videos: [{p: 18, t: '数列极限1'}, {p: 21, t: '收敛数列性质1'}, {p: 22, t: '收敛数列性质2（迫敛性）'}, {p: 25, t: '子列'}, {p: 26, t: '极限存在的条件1'}],
      tagline: 'ε-N：把"越来越接近"写成一句可验证的话',
      points: [
        '定义的核心是量词顺序：$\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N$；$N$ 只依赖 $\\varepsilon$。',
        '收敛必有界，有界不一定收敛；单调有界则必收敛。',
        '子列收敛推不出整体收敛，但整体收敛可推出所有子列收敛于同一值。',
        '夹逼准则要求两侧**极限相同**，且 $a_n\\le b_n\\le c_n$ 从某一项起成立即可。'
      ],
      defs: [
        { name: '极限定义', tex: '$\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N:\\ |a_n-A|<\\varepsilon$' },
        { name: '单调有界准则', tex: '单调递增且有上界 $\\Rightarrow$ 收敛' }
      ],
      pitfalls: [
        '把 $N$ 写成依赖 $n$ 的量（"取 $n=1/\\varepsilon$"），量词就错了。',
        '用"$a_n$ 越来越接近 $A$"代替定义——这只描述了趋势，不能证明极限。'
      ]
    },
    {
      id: '1-3', pdf: 'files/lecture/1-3.pdf', no: '1.3', title: '函数的极限', pages: 51, level: 'A2', widget: 'epsilon-delta', videos: [{p: 30, t: '函数极限概念1'}, {p: 32, t: '单侧极限'}, {p: 35, t: '两个重要极限'}],
      tagline: 'ε-δ：把"$x$ 靠近 $x_0$"变成"存在一个 δ 邻域"',
      points: [
        '$\\delta$ 一般依赖 $\\varepsilon$，且不能依赖 $x$。',
        '左极限、右极限都存在且相等，才等于该点极限（分段函数必查）。',
        '两个重要极限 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$、$\\lim_{x\\to\\infty}(1+\\frac1x)^x=e$ 是后面一切计算的起点。',
        '海涅定理：函数极限存在 $\\iff$ 对任意趋近数列，函数值列都收敛到同一值。'
      ],
      defs: [
        { name: 'ε-δ 定义', tex: '$\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow|f(x)-A|<\\varepsilon$' },
        { name: '重要极限', tex: '$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$' }
      ],
      pitfalls: [
        '把 $\\delta$ 写成含 $x$ 的表达式（循环定义）。',
        '只验证了单侧极限就断言双侧极限存在。'
      ]
    },
    {
      id: '1-4', pdf: 'files/lecture/1-4.pdf', no: '1.4', title: '无穷小量与无穷大量', pages: 32, level: 'A3', widget: null, videos: [{p: 36, t: '无穷小'}, {p: 37, t: '无穷大量'}],
      tagline: '比较"谁更快趋于 0"，决定极限能不能直接看出来',
      points: [
        '无穷小是"以 0 为极限的变量"，不是"很小的数"（0 是唯一的常数无穷小）。',
        '阶的比较看比值：$0$ 高阶、非零常数同阶、$\\infty$ 低阶。',
        '等价无穷小替换只适用于乘除，加减中替换会丢高阶项。',
        '无穷大与无穷小互为倒数（要求非零），但"无界"不等于"趋于无穷"。'
      ],
      defs: [
        { name: '等价无穷小', tex: '$\\lim\\frac{\\alpha}{\\beta}=1\\ \\Leftrightarrow\\ \\alpha\\sim\\beta$' },
        { name: '常用等价', tex: '$\\sin x\\sim x,\\ 1-\\cos x\\sim\\frac{x^2}{2},\\ \\ln(1+x)\\sim x,\\ e^x-1\\sim x$' }
      ],
      pitfalls: [
        '在 $\\sin x-x$ 这类减法里直接用 $\\sin x\\sim x$，得出 0 的错误结论。',
        '把"无界变量"当成"无穷大量"（如 $x\\sin x$）。'
      ]
    },
    {
      id: '1-5', pdf: 'files/lecture/1-5.pdf', no: '1.5', title: '函数的连续性', pages: 76, level: 'A4', widget: null, videos: [{p: 39, t: '函数在一点连续'}, {p: 40, t: '间断点及其分类'}, {p: 44, t: '初等函数的连续性'}],
      tagline: '连续 = 极限等于函数值；闭区间连续则"有界、有最值、能取中间值"',
      points: [
        '连续三要素：有定义、极限存在、极限等于函数值——缺一不可。',
        '间断点分四类：可去、跳跃、无穷、振荡；左右极限都存在是第一层判断。',
        '闭区间上连续：有界、取到最值、介值（零点定理）。',
        '连续推不出可导（$|x|$ 在 0 处），可导必连续。'
      ],
      defs: [
        { name: '连续', tex: '$\\lim_{x\\to x_0}f(x)=f(x_0)$' },
        { name: '零点定理', tex: '$f\\in C[a,b],\\ f(a)f(b)<0\\Rightarrow\\exists c,\\ f(c)=0$' }
      ],
      pitfalls: [
        '分段函数在分界点直接说"两段都连续所以连续"，不查左右极限。',
        '把最值定理用在开区间上（$x$ 在 $(0,1)$ 上没有最大值）。'
      ]
    },
    {
      id: '2-1', pdf: 'files/lecture/2-1.pdf', no: '2.1', title: '导数的概念', pages: 41, level: 'A2', widget: 'tangent', videos: [{p: 45, t: '导数的定义'}, {p: 46, t: '导函数和几何意义'}],
      tagline: '导数 = 差商的极限 = 切线斜率 = 瞬时变化率',
      points: [
        '定义式 $f\'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}{h}$，分母是 $h$ 不是 $x$。',
        '左导数、右导数都存在且相等才可导。',
        '可导必连续，连续不一定可导；可导与可微在一元情形等价。',
        '导数的几何意义是切线斜率，物理意义是瞬时速度。'
      ],
      defs: [
        { name: '导数定义', tex: '$f\'(x_0)=\\lim_{\\Delta x\\to0}\\frac{\\Delta y}{\\Delta x}$' },
        { name: '可微', tex: '$\\Delta y=f\'(x_0)\\Delta x+o(\\Delta x)$' }
      ],
      pitfalls: [
        '用割线斜率 $\\frac{f(b)-f(a)}{b-a}$ 冒充某点导数。',
        '把 $|x|$ 在 0 处判成可导（左右导数不相等）。'
      ]
    },
    {
      id: '2-2', pdf: 'files/lecture/2-2.pdf', no: '2.2', title: '求导法则与初等函数求导', pages: 30, level: 'A2', widget: null, videos: [{p: 48, t: '反函数的导数'}, {p: 49, t: '复合函数求导'}, {p: 50, t: '求导公式'}, {p: 52, t: '高阶导数'}],
      tagline: '四则、反函数、复合三条法则，加上一张基本导数表',
      points: [
        '乘积法则 $(uv)\'=u\'v+uv\'$，不是 $u\'v\'$。',
        '链式法则：外层导数 × 内层导数，漏乘内层是最常见的错。',
        '幂指函数 $u^v$ 既不是幂函数也不是指数函数，要取对数或写成 $e^{v\\ln u}$。',
        '高阶导数逐次求导，每步都要完整用一次法则。'
      ],
      defs: [
        { name: '链式法则', tex: '$\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$' },
        { name: '基本表', tex: '$(a^x)\'=a^x\\ln a,\\ (\\ln x)\'=\\frac1x,\\ (\\arctan x)\'=\\frac{1}{1+x^2}$' }
      ],
      pitfalls: [
        '$(a^x)\'$ 写成 $xa^{x-1}$（把指数函数当幂函数）。',
        '隐函数求导时漏掉 $y\'$（如 $x^2+y^2=1$ 对 $y^2$ 求导写成 $2y$）。'
      ]
    },
    {
      id: '2-3', pdf: 'files/lecture/2-3.pdf', no: '2.3', title: '函数的微分', pages: 39, level: 'A2', widget: 'tangent', videos: [{p: 53, t: '微分'}, {p: 54, t: '高阶微分'}, {p: 55, t: '微分在近似计算的应用'}],
      tagline: '微分是增量的线性主部，$dy=f\'(x)dx$',
      points: [
        '一元函数可导与可微等价，$dy=f\'(x)\\,dx$。',
        '微分形式不变性：无论 $x$ 是自变量还是中间变量，$dy=f\'(u)du$ 都成立。',
        '近似计算 $f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$，误差是 $o(\\Delta x)$。',
        '高阶微分 $d^ny=f^{(n)}(x)dx^n$ 只在 $x$ 为自变量时形式简单。'
      ],
      defs: [
        { name: '微分', tex: '$dy=f\'(x)\\,dx$' },
        { name: '近似', tex: '$f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$' }
      ],
      pitfalls: [
        '把 $\\Delta y$ 与 $dy$ 混为一谈（前者含高阶无穷小）。',
        '高阶微分直接写 $d^2y=f\'\'(x)dx^2$ 却不说明 $x$ 是自变量。'
      ]
    },
    {
      id: '2-4', pdf: 'files/lecture/2-4.pdf', no: '2.4', title: '微分中值定理与洛必达法则', pages: 44, level: 'A3', widget: 'mvt', videos: [{p: 56, t: '罗尔中值定理'}, {p: 57, t: '拉格朗日中值定理'}, {p: 60, t: '柯西中值定理'}, {p: 61, t: '洛必达法则1'}],
      tagline: '罗尔 → 拉格朗日 → 柯西，一条推论链',
      points: [
        '罗尔：闭区间连续、开区间可导、端点相等 $\\Rightarrow$ 存在 $\\xi$ 使 $f\'(\\xi)=0$。',
        '拉格朗日：$f(b)-f(a)=f\'(\\xi)(b-a)$，是罗尔的推广（构造辅助函数）。',
        '洛必达只对 $\\frac00$ 或 $\\frac{\\infty}{\\infty}$ 且导数之比极限存在时可用。',
        '导数之比不存在 ≠ 原极限不存在（如 $\\frac{x+\\sin x}{x}$）。'
      ],
      defs: [
        { name: '拉格朗日', tex: '$f(b)-f(a)=f\'(\\xi)(b-a)$' },
        { name: '柯西', tex: '$\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f\'(\\xi)}{g\'(\\xi)}$' }
      ],
      pitfalls: [
        '不验证"闭区间连续、开区间可导"就用定理（$1/x$ 在 $[-1,1]$ 上）。',
        '对非未定式用洛必达（如 $\\frac{x^2+1}{x+1}$ 在 $x=1$）。'
      ]
    },
    {
      id: '2-5', pdf: 'files/lecture/2-5.pdf', no: '2.5', title: '泰勒公式', pages: 65, level: 'A3', widget: 'taylor', videos: [{p: 64, t: '泰勒公式1'}, {p: 65, t: '泰勒公式2'}, {p: 66, t: '泰勒公式3'}],
      tagline: '用多项式局部逼近函数，阶数决定精度',
      points: [
        '带佩亚诺余项：$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o((x-x_0)^n)$。',
        '常用展开：$e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$\\frac{1}{1-x}$。',
        '求极限时展开到与分母同阶，阶数不够会得出错误的 0。',
        '拉格朗日余项可用于估计误差、证明不等式。'
      ],
      defs: [
        { name: '泰勒公式', tex: '$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x)$' },
        { name: '麦克劳林', tex: '$e^x=1+x+\\frac{x^2}{2!}+\\cdots+o(x^n)$' }
      ],
      pitfalls: [
        '分母是 $x^3$，却只展开到 $x^2$，余项阶数不够。',
        '把 $o(x^n)$ 当成 0 直接约掉。'
      ]
    },
    {
      id: '2-6', pdf: 'files/lecture/2-6.pdf', no: '2.6', title: '单调性、极值与凹凸性', pages: 38, level: 'A4', widget: null, videos: [{p: 59, t: '单调函数'}, {p: 67, t: '函数的极值与最大（小）值1'}, {p: 70, t: '函数的凸凹性'}, {p: 71, t: '拐点'}],
      tagline: '用导数符号读函数形状',
      points: [
        '$f\'>0$ 严格递增，$f\'\\ge0$ 只是单调不减。',
        '极值的必要条件：可导点处 $f\'=0$；充分条件看一阶变号或二阶符号。',
        '闭区间最值必须比较驻点与端点。',
        '凹凸性看 $f\'\'$ 的符号，拐点是凹凸性改变的点（$f\'\'=0$ 或不存在）。'
      ],
      defs: [
        { name: '极值判定', tex: '$f\'(x_0)=0,\\ f\'\'(x_0)>0\\Rightarrow$ 极小' },
        { name: '拐点', tex: '$f\'\'$ 在 $x_0$ 两侧变号' }
      ],
      pitfalls: [
        '$f\'(x_0)=0$ 就断言是极值点（$x^3$ 在 0 处）。',
        '$f\'\'(x_0)=0$ 就断言不是极值（$x^4$ 在 0 处是极小）。'
      ]
    }
  ],
  /* 线性代数侧的交互演示（暂挂一个行列式） */
  labs: [
    { id: 'epsilon-n', title: 'ε-N 语言', chapter: '1-2', desc: '拖动 ε，看 N 怎么变大' },
    { id: 'epsilon-delta', title: 'ε-δ 语言', chapter: '1-3', desc: 'δ 取大了会怎样' },
    { id: 'mvt', title: '中值定理', chapter: '2-4', desc: '割线与切线平行的那一点' },
    { id: 'taylor', title: '泰勒逼近', chapter: '2-5', desc: '阶数越高，贴得越近' },
    { id: 'tangent', title: '导数与切线', chapter: '2-1', desc: 'h 趋于 0 时割线变切线' },
    { id: 'det2', title: '行列式的几何意义', chapter: null, desc: '2×2 行列式 = 平行四边形面积' }
  ]
};
