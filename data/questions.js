/* 自动生成，请勿手改；改题请改 tools/bank_parts/*.py 后重跑 build_site_data.py */
window.BANK = {
 "meta": {
  "title": "微积分与线性代数 · 闯关练习",
  "version": "1.0",
  "built": "2026-11-07",
  "count": 325
 },
 "tracks": [
  {
   "id": "sf",
   "name": "数学分析",
   "sub": "极限 → 微分",
   "desc": "从 ε-N 定义到微分中值定理，含 20 道改错题"
  },
  {
   "id": "la",
   "name": "线性代数",
   "sub": "行列式 → 矩阵运算",
   "desc": "从行列式性质到矩阵求逆与秩，含 20 道改错题"
  }
 ],
 "levels": [
  {
   "id": "A1",
   "track": "sf",
   "name": "性质选择题",
   "desc": "极限、连续、导数的定义与基本性质辨析",
   "questions": [
    {
     "id": "A1-01",
     "type": "single",
     "kp": "数列极限的 ε-N 定义",
     "difficulty": 1,
     "stem": "$\\lim_{n\\to\\infty}a_n=A$ 的下列表述中，与定义等价的是（　）",
     "options": [
      {
       "label": "A",
       "text": "存在 $\\varepsilon>0$，对任意正整数 $N$，当 $n>N$ 时 $|a_n-A|<\\varepsilon$"
      },
      {
       "label": "B",
       "text": "对任意 $\\varepsilon>0$，存在正整数 $N$，当 $n>N$ 时 $|a_n-A|<\\varepsilon$"
      },
      {
       "label": "C",
       "text": "对任意正整数 $N$，存在 $\\varepsilon>0$，当 $n>N$ 时 $|a_n-A|<\\varepsilon$"
      },
      {
       "label": "D",
       "text": "存在正整数 $N$，对任意 $\\varepsilon>0$，当 $n>N$ 时 $|a_n-A|<\\varepsilon$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\varepsilon$-$N$ 定义：$\\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N}^+,\\ \\forall n>N:\\ |a_n-A|<\\varepsilon$。",
      "steps": "关键词是“任意 $\\varepsilon$、存在 $N$”，且 $N$ 与 $n$ 无关。逐项比对量词顺序即可。",
      "pitfall": "把“任意 $\\varepsilon$”写成“存在 $\\varepsilon$”，等于只验证了某一个小误差，不是极限。",
      "ref": "同济《高等数学》上册 §1.2（定义，题型）"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A1-02",
     "type": "single",
     "kp": "收敛数列的有界性",
     "difficulty": 1,
     "stem": "下列命题中正确的是（　）",
     "options": [
      {
       "label": "A",
       "text": "有界数列一定收敛"
      },
      {
       "label": "B",
       "text": "收敛数列一定有界"
      },
      {
       "label": "C",
       "text": "单调数列一定收敛"
      },
      {
       "label": "D",
       "text": "无界数列可能有极限"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "收敛 $\\Rightarrow$ 有界；有界 $\\not\\Rightarrow$ 收敛（如 $a_n=(-1)^n$）。",
      "steps": "由定义取 $\\varepsilon=1$，则 $n>N$ 时 $|a_n|<|A|+1$，前 $N$ 项取最大值即得上界。",
      "pitfall": "把“有界”当“收敛”。$(-1)^n$、$\\sin n$ 都是有界但不收敛的反例。",
      "ref": "同济《高等数学》上册 §1.2 定理 2（收敛数列的有界性）"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A1-03",
     "type": "single",
     "kp": "收敛数列的保号性",
     "difficulty": 1,
     "stem": "若 $\\lim_{n\\to\\infty}a_n=2$，则下列一定成立的是（　）",
     "options": [
      {
       "label": "A",
       "text": "存在正整数 $N$，当 $n>N$ 时 $a_n>1$"
      },
      {
       "label": "B",
       "text": "对任意 $n$ 都有 $a_n>1$"
      },
      {
       "label": "C",
       "text": "存在 $n$ 使 $a_n=2$"
      },
      {
       "label": "D",
       "text": "$\\{a_n\\}$ 单调递增"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "保号性：若 $\\lim a_n=A>0$，则存在 $N$，当 $n>N$ 时 $a_n>\\dfrac{A}{2}>0$。",
      "steps": "取 $\\varepsilon=1$，则 $n>N$ 时 $|a_n-2|<1$，得 $a_n>1$。",
      "pitfall": "把“最终成立”扩大成“每一项都成立”；数列前有限项可以任意取。",
      "ref": "同济《高等数学》上册 §1.2 定理 3（保号性）"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A1-04",
     "type": "single",
     "kp": "极限的唯一性",
     "difficulty": 1,
     "stem": "若 $\\{a_n\\}$ 的奇数项子列收敛于 $1$、偶数项子列收敛于 $2$，则 $\\{a_n\\}$（　）",
     "options": [
      {
       "label": "A",
       "text": "收敛于 $1$"
      },
      {
       "label": "B",
       "text": "收敛于 $2$"
      },
      {
       "label": "C",
       "text": "不收敛"
      },
      {
       "label": "D",
       "text": "可能收敛，取决于具体构造"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "若数列收敛，则其任何子列收敛于同一极限（极限唯一）。",
      "steps": "两个子列极限不同，与唯一性矛盾，故原数列发散。如 $a_n=1+(-1)^{n+1}$ 即为此型。",
      "pitfall": "以为“两半都收敛”就等于“整体收敛”，忽略了子列必须收敛到同一值。",
      "ref": "同济《高等数学》上册 §1.2（极限的唯一性）"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A1-05",
     "type": "single",
     "kp": "夹逼准则",
     "difficulty": 1,
     "stem": "设 $a_n\\le b_n\\le c_n$，且 $\\lim a_n=\\lim c_n=L$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\{b_n\\}$ 收敛于 $L$"
      },
      {
       "label": "B",
       "text": "$\\{b_n\\}$ 可能发散"
      },
      {
       "label": "C",
       "text": "$\\{b_n\\}$ 收敛但极限未知"
      },
      {
       "label": "D",
       "text": "还需要 $\\{b_n\\}$ 单调才能判断"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "夹逼准则：两侧夹逼且极限相同，中间数列必收敛于同一极限。",
      "steps": "任给 $\\varepsilon>0$，取两边的 $N_1,N_2$，取较大者，则有 $L-\\varepsilon<a_n\\le b_n\\le c_n<L+\\varepsilon$。",
      "pitfall": "忘了“两侧极限相等”这个前提；两侧极限不同时不能用。",
      "ref": "同济《高等数学》上册 §1.6 准则 I（夹逼准则）"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A1-06",
     "type": "single",
     "kp": "单调有界准则",
     "difficulty": 1,
     "stem": "单调递增且有上界的数列（　）",
     "options": [
      {
       "label": "A",
       "text": "必定发散"
      },
      {
       "label": "B",
       "text": "必定收敛"
      },
      {
       "label": "C",
       "text": "极限一定等于该上界"
      },
      {
       "label": "D",
       "text": "不一定收敛，要看是否连续"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "单调有界准则：单调递增且有上界的数列必有极限。",
      "steps": "上确界存在，用定义证明数列以该上确界为极限，但极限只是 $\\le$ 上界，未必取到。",
      "pitfall": "把“有上界”误当成“极限等于上界”；如 $a_n=1-\\dfrac1n$ 的上界是 $1$，极限也是 $1$，但 $a_n=1-\\dfrac1n$ 型并非总是取到。",
      "ref": "同济《高等数学》上册 §1.6 准则 II"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A1-07",
     "type": "single",
     "kp": "无穷小的性质",
     "difficulty": 1,
     "stem": "若 $\\alpha_n$ 是无穷小，$\\{b_n\\}$ 有界，则 $\\alpha_n b_n$（　）",
     "options": [
      {
       "label": "A",
       "text": "必为无穷大"
      },
      {
       "label": "B",
       "text": "必为无穷小"
      },
      {
       "label": "C",
       "text": "可能无极限"
      },
      {
       "label": "D",
       "text": "不能确定，与 $b_n$ 的具体值有关"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "无穷小与有界量之积仍是无穷小。",
      "steps": "设 $|b_n|\\le M$，则 $|\\alpha_n b_n|\\le M|\\alpha_n|$，右端趋于 $0$。",
      "pitfall": "把“有界”当成“收敛”；这里只要求有界，不要求 $b_n$ 有极限。",
      "ref": "同济《高等数学》上册 §1.4（无穷小的性质）"
     },
     "source": "同济·高数上 §1.4"
    },
    {
     "id": "A1-08",
     "type": "single",
     "kp": "函数极限的 ε-δ 定义",
     "difficulty": 2,
     "stem": "在 $\\lim_{x\\to x_0}f(x)=A$ 的 $\\varepsilon$-$\\delta$ 定义中，“对任意 $\\varepsilon>0$，存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\varepsilon$”，其中 $\\delta$（　）",
     "options": [
      {
       "label": "A",
       "text": "可以任意取"
      },
      {
       "label": "B",
       "text": "一般与 $\\varepsilon$ 有关"
      },
      {
       "label": "C",
       "text": "与 $\\varepsilon$ 无关"
      },
      {
       "label": "D",
       "text": "必须取 $\\delta=\\varepsilon$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\delta$ 是“对任意 $\\varepsilon$”之后才取的，因此允许依赖于 $\\varepsilon$。",
      "steps": "逻辑顺序为 $\\forall\\varepsilon\\ \\exists\\delta$，$\\delta$ 是 $\\varepsilon$ 的函数（一般随 $\\varepsilon$ 变小而变小）。",
      "pitfall": "把量词顺序颠倒：若 $\\delta$ 与 $\\varepsilon$ 无关，等于断言“存在一个统一的邻域对所有精度都成立”，这是错的。",
      "ref": "华师《数学分析》上册 §1.3（函数极限定义）"
     },
     "source": "华师·数分上 §1.3"
    },
    {
     "id": "A1-09",
     "type": "single",
     "kp": "可导与连续的关系",
     "difficulty": 1,
     "stem": "关于函数在一点的可导性与连续性，下列说法正确的是（　）",
     "options": [
      {
       "label": "A",
       "text": "可导必连续"
      },
      {
       "label": "B",
       "text": "连续必可导"
      },
      {
       "label": "C",
       "text": "不连续也可能可导"
      },
      {
       "label": "D",
       "text": "可导与连续没有关系"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "可导 $\\Rightarrow$ 连续；反之不成立。",
      "steps": "由 $f'(x_0)$ 存在可推出 $\\Delta y\\to0$，即连续；反例 $f(x)=|x|$ 在 $0$ 处连续但不可导。",
      "pitfall": "把定理方向记反。这是最常被考、也最容易在证明里被误用的一条。",
      "ref": "同济《高等数学》上册 §2.1（可导与连续的关系）"
     },
     "source": "同济·高数上 §2.1"
    },
    {
     "id": "A1-10",
     "type": "single",
     "kp": "间断点的分类",
     "difficulty": 1,
     "stem": "$f(x)=\\dfrac{\\sin x}{x}$ 在 $x=0$ 处（　）",
     "options": [
      {
       "label": "A",
       "text": "是可去间断点"
      },
      {
       "label": "B",
       "text": "是跳跃间断点"
      },
      {
       "label": "C",
       "text": "是无穷间断点"
      },
      {
       "label": "D",
       "text": "是振荡间断点"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$ 存在，而 $f(0)$ 无定义，属可去间断点。",
      "steps": "左、右极限都存在且相等，只差在该点无定义（或定义值不等于极限）。",
      "pitfall": "看到分母为 $0$ 就判为无穷间断点；要先算极限再分类。",
      "ref": "同济《高等数学》上册 §1.8（间断点分类）"
     },
     "source": "同济·高数上 §1.8"
    },
    {
     "id": "A1-11",
     "type": "single",
     "kp": "海涅定理（数列与函数极限）",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to x_0}f(x)=A$ 的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "对某个数列 $x_n\\to x_0$ 有 $f(x_n)\\to A$"
      },
      {
       "label": "B",
       "text": "对任意满足 $x_n\\to x_0$ 且 $x_n\\ne x_0$ 的数列，都有 $f(x_n)\\to A$"
      },
      {
       "label": "C",
       "text": "$f$ 在 $x_0$ 处连续"
      },
      {
       "label": "D",
       "text": "$f$ 在 $x_0$ 的某邻域内有界"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "海涅定理：函数极限存在 $\\iff$ 对任意趋近数列，对应的函数值列都收敛到同一值。",
      "steps": "若只对“某个”数列成立，则只能得该子列的信息，不能推出整体极限。",
      "pitfall": "把“某个”读成“任意”，等价性就丢了。",
      "ref": "华师《数学分析》上册 §1.3（海涅定理）"
     },
     "source": "华师·数分上 §1.3"
    },
    {
     "id": "A1-12",
     "type": "single",
     "kp": "无穷小的阶",
     "difficulty": 2,
     "stem": "若 $\\alpha,\\beta$ 均为无穷小且 $\\lim\\dfrac{\\alpha}{\\beta}=c\\ (0<|c|<\\infty)$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\alpha$ 是 $\\beta$ 的高阶无穷小"
      },
      {
       "label": "B",
       "text": "$\\alpha$ 与 $\\beta$ 是同阶无穷小"
      },
      {
       "label": "C",
       "text": "$\\alpha$ 是 $\\beta$ 的低阶无穷小"
      },
      {
       "label": "D",
       "text": "两者不可比较"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "同阶无穷小的定义：比的极限为非零常数。",
      "steps": "比趋于 $c\\ne0$ 说明两者“量级相同”，只是差一个常数倍。",
      "pitfall": "把“比为常数”误判成“高阶”（高阶要求比为 $0$）。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A1-13",
     "type": "single",
     "kp": "连续函数的运算",
     "difficulty": 1,
     "stem": "若 $f,g$ 都在 $x_0$ 处连续，则下列不一定连续的是（　）",
     "options": [
      {
       "label": "A",
       "text": "$f+g$"
      },
      {
       "label": "B",
       "text": "$f\\cdot g$"
      },
      {
       "label": "C",
       "text": "$\\dfrac{f}{g}$（已知 $g(x_0)\\ne0$）"
      },
      {
       "label": "D",
       "text": "$\\dfrac{f}{g}$（仅知 $g(x_0)=0$）"
      }
     ],
     "answer": "D",
     "solution": {
      "def": "连续函数对四则运算封闭，但作除法要求分母在该点**不为零**。",
      "steps": "A、B、C 分别由和、积、商的连续性保证；D 中分母在 $x_0$ 为零，函数在 $x_0$ 处无定义。",
      "pitfall": "把“连续”当成“可除”，忘了分母非零这个前提。",
      "ref": "同济《高等数学》上册 §1.9"
     },
     "source": "同济·高数上 §1.9"
    },
    {
     "id": "A1-14",
     "type": "single",
     "kp": "间断点的分类",
     "difficulty": 2,
     "stem": "$f(x)=\\begin{cases}x,&x<0\\\\1+x,&x\\ge0\\end{cases}$ 在 $x=0$ 处（　）",
     "options": [
      {
       "label": "A",
       "text": "连续"
      },
      {
       "label": "B",
       "text": "可去间断点"
      },
      {
       "label": "C",
       "text": "跳跃间断点"
      },
      {
       "label": "D",
       "text": "无穷间断点"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "左极限 $\\lim_{x\\to0^-}f(x)=0$，右极限 $\\lim_{x\\to0^+}f(x)=1$。",
      "steps": "左右极限都存在但不相等，属跳跃间断点（跳跃度为 $1$）。",
      "pitfall": "把“左右极限都存在”当成“连续”；连续还要求两者相等且等于函数值。",
      "ref": "同济《高等数学》上册 §1.8"
     },
     "source": "同济·高数上 §1.8"
    },
    {
     "id": "A1-15",
     "type": "single",
     "kp": "导数的定义",
     "difficulty": 1,
     "stem": "$f'(x_0)$ 的定义是（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\lim_{h\\to0}\\dfrac{f(x_0+h)-f(x_0-h)}{2h}$"
      },
      {
       "label": "B",
       "text": "$\\lim_{h\\to0}\\dfrac{f(x_0+h)-f(x_0)}{h}$"
      },
      {
       "label": "C",
       "text": "$\\lim_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x}$"
      },
      {
       "label": "D",
       "text": "$\\lim_{h\\to0}\\dfrac{f(x_0+h)-f(x_0)}{h^2}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$f'(x_0)=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。",
      "steps": "C 的分母少了 $-x_0$，量纲都不对；A 是对称差商，只在导数存在时才相等。",
      "pitfall": "对称差商与导数定义不是一回事，这是常见的“看起来像”。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1"
    },
    {
     "id": "A1-16",
     "type": "single",
     "kp": "可导与可微",
     "difficulty": 2,
     "stem": "对一元函数 $y=f(x)$，下列正确的是（　）",
     "options": [
      {
       "label": "A",
       "text": "可导与可微等价"
      },
      {
       "label": "B",
       "text": "可微必可导，反之不然"
      },
      {
       "label": "C",
       "text": "可导必可微，反之不然"
      },
      {
       "label": "D",
       "text": "两者没有关系"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "一元函数：可导 $\\iff$ 可微，且 $\\mathrm dy=f'(x)\\mathrm dx$。",
      "steps": "由 $\\Delta y=f'(x)\\Delta x+o(\\Delta x)$ 与差商极限可互相推出。",
      "pitfall": "把多元函数“可偏导不一定可微”的结论套到一元上。",
      "ref": "同济《高等数学》上册 §2.5"
     },
     "source": "同济·高数上 §2.5"
    },
    {
     "id": "A1-17",
     "type": "single",
     "kp": "洛尔定理的条件",
     "difficulty": 1,
     "stem": "罗尔定理的三个条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "连续、可导、端点函数值相等"
      },
      {
       "label": "B",
       "text": "连续、可导、单调"
      },
      {
       "label": "C",
       "text": "可导、有界、端点相等"
      },
      {
       "label": "D",
       "text": "连续、有界、端点相等"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f\\in C[a,b]$，$f$ 在 $(a,b)$ 可导，$f(a)=f(b)$ $\\Rightarrow$ 存在 $\\xi$ 使 $f'(\\xi)=0$。",
      "steps": "三个条件分别保证“能取到最值”“极值点导数为零”“最值不在端点”。",
      "pitfall": "漏掉 $f(a)=f(b)$，是最常见的条件遗漏。",
      "ref": "同济《高等数学》上册 §3.1 定理 1"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A1-18",
     "type": "single",
     "kp": "拉格朗日中值定理的结论",
     "difficulty": 2,
     "stem": "$f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导，则存在 $\\xi\\in(a,b)$ 使（　）",
     "options": [
      {
       "label": "A",
       "text": "$f'(\\xi)=0$"
      },
      {
       "label": "B",
       "text": "$f(b)-f(a)=f'(\\xi)(b-a)$"
      },
      {
       "label": "C",
       "text": "$f'(\\xi)=\\dfrac{f(b)+f(a)}{2}$"
      },
      {
       "label": "D",
       "text": "$f'(\\xi)=\\dfrac{f(b)-f(a)}{b+a}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "拉格朗日中值定理：$f(b)-f(a)=f'(\\xi)(b-a)$。",
      "steps": "几何意义是“存在一点，其切线平行于两端点连线”。",
      "pitfall": "把罗尔的 $f'(\\xi)=0$ 与拉格朗日的结论混在一起。",
      "ref": "同济《高等数学》上册 §3.1 定理 2"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A1-19",
     "type": "single",
     "kp": "极值的必要条件",
     "difficulty": 2,
     "stem": "若 $f$ 在 $x_0$ 处可导且取得极值，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$f'(x_0)>0$"
      },
      {
       "label": "B",
       "text": "$f'(x_0)<0$"
      },
      {
       "label": "C",
       "text": "$f'(x_0)=0$"
      },
      {
       "label": "D",
       "text": "$f''(x_0)=0$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "费马定理：可导的极值点必是驻点。",
      "steps": "若 $f'(x_0)\\ne0$，由导数符号可在邻域内判断单调，与取极值矛盾。",
      "pitfall": "把必要条件当充分条件：$f'(x_0)=0$ 不一定是极值点（如 $x^3$）。",
      "ref": "同济《高等数学》上册 §3.1 定理 3"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A1-20",
     "type": "single",
     "kp": "函数极限的局部有界性",
     "difficulty": 2,
     "stem": "若 $\\lim_{x\\to x_0}f(x)=A$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$f$ 在 $x_0$ 的某去心邻域内有界"
      },
      {
       "label": "B",
       "text": "$f$ 在整个定义域内有界"
      },
      {
       "label": "C",
       "text": "$f$ 在 $x_0$ 处连续"
      },
      {
       "label": "D",
       "text": "$f$ 在 $x_0$ 处可导"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "局部有界性：极限存在 $\\Rightarrow$ 存在去心邻域使 $f$ 有界。",
      "steps": "取 $\\varepsilon=1$，在 $0<|x-x_0|<\\delta$ 内 $|f(x)|<|A|+1$。",
      "pitfall": "把“局部”扩大到“整体”；极限只约束附近的点。",
      "ref": "同济《高等数学》上册 §1.3"
     },
     "source": "同济·高数上 §1.3"
    },
    {
     "id": "A1-21",
     "type": "single",
     "kp": "无穷大量与无界变量",
     "difficulty": 2,
     "stem": "关于无界变量与无穷大量，正确的是（　）",
     "options": [
      {
       "label": "A",
       "text": "无界变量一定是无穷大量"
      },
      {
       "label": "B",
       "text": "无穷大量一定是无界变量"
      },
      {
       "label": "C",
       "text": "两者等价"
      },
      {
       "label": "D",
       "text": "两者没有关系"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "无穷大量要求 $|f|\\to+\\infty$；无界只要求在任意大范围内都能取到很大的值。",
      "steps": "反例 $f(x)=x\\sin x$：无界，但不趋于无穷大（有零点，也有极大值交替）。",
      "pitfall": "把“无界”当成“趋于无穷”，这是两个不同强度的概念。",
      "ref": "华师《数学分析》上册 §1.4"
     },
     "source": "华师·数分上 §1.4"
    },
    {
     "id": "A1-22",
     "type": "single",
     "kp": "复合函数的连续性",
     "difficulty": 2,
     "stem": "若 $g$ 在 $x_0$ 连续、$f$ 在 $g(x_0)$ 连续，则 $f\\circ g$（　）",
     "options": [
      {
       "label": "A",
       "text": "在 $x_0$ 连续"
      },
      {
       "label": "B",
       "text": "在 $x_0$ 不一定连续"
      },
      {
       "label": "C",
       "text": "在 $x_0$ 可导"
      },
      {
       "label": "D",
       "text": "在 $x_0$ 有极限但不连续"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "连续函数的复合仍连续：$f(g(x))\\to f(g(x_0))$。",
      "steps": "由 $g(x)\\to g(x_0)$ 与 $f$ 在 $g(x_0)$ 连续，复合极限法则可直接套用。",
      "pitfall": "把“外层连续”这个条件丢掉后，复合极限就不一定成立。",
      "ref": "同济《高等数学》上册 §1.9"
     },
     "source": "同济·高数上 §1.9"
    },
    {
     "id": "A1-23",
     "type": "single",
     "kp": "初等函数的连续性",
     "difficulty": 1,
     "stem": "下列函数在其定义域内连续的是（　）",
     "options": [
      {
       "label": "A",
       "text": "$f(x)=\\dfrac{1}{x}$"
      },
      {
       "label": "B",
       "text": "$f(x)=\\sqrt{x}$"
      },
      {
       "label": "C",
       "text": "$f(x)=\\dfrac{\\sin x}{x}$"
      },
      {
       "label": "D",
       "text": "$f(x)=\\begin{cases}0,&x\\ne0\\\\1,&x=0\\end{cases}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "初等函数在其**定义域**内连续。",
      "steps": "A、C 的定义域已挖去 $x=0$，它们定义域内确实连续；题目问的是“在其定义域内都连续”，D 在 $0$ 处不连续。",
      "pitfall": "忽略“定义域”三个字，把无定义点当成间断点。",
      "ref": "同济《高等数学》上册 §1.9"
     },
     "source": "同济·高数上 §1.9"
    },
    {
     "id": "A1-24",
     "type": "single",
     "kp": "介值定理",
     "difficulty": 2,
     "stem": "若 $f\\in C[a,b]$，$f(a)<0<f(b)$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "存在 $c\\in(a,b)$ 使 $f(c)=0$"
      },
      {
       "label": "B",
       "text": "$f$ 在 $(a,b)$ 内恒正"
      },
      {
       "label": "C",
       "text": "$f$ 在 $(a,b)$ 内无零点"
      },
      {
       "label": "D",
       "text": "一定存在两个零点"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "零点定理（介值定理的推论）：端点异号则内部至少有一个零点。",
      "steps": "取 $k=0$ 属于 $f(a)$ 与 $f(b)$ 之间的值，由介值定理得证。",
      "pitfall": "把“至少一个”说成“恰好一个”或“两个”。",
      "ref": "同济《高等数学》上册 §1.10 定理 2"
     },
     "source": "同济·高数上 §1.10"
    },
    {
     "id": "A1-25",
     "type": "single",
     "kp": "导数符号与单调性",
     "difficulty": 2,
     "stem": "若在 $(a,b)$ 内 $f'(x)>0$，则 $f$ 在 $(a,b)$ 上（　）",
     "options": [
      {
       "label": "A",
       "text": "严格单调递增"
      },
      {
       "label": "B",
       "text": "单调递增但不一定严格"
      },
      {
       "label": "C",
       "text": "严格单调递减"
      },
      {
       "label": "D",
       "text": "不单调"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f'>0\\Rightarrow f$ 严格递增；$f'\\ge0$ 只能得单调不减。",
      "steps": "对 $x_1<x_2$，由拉格朗日中值定理 $f(x_2)-f(x_1)=f'(\\xi)(x_2-x_1)>0$。",
      "pitfall": "把严格与不严格混用；若 $f'\\ge0$ 且导数不恒为零才是严格递增。",
      "ref": "同济《高等数学》上册 §3.3"
     },
     "source": "同济·高数上 §3.3"
    }
   ]
  },
  {
   "id": "A2",
   "track": "sf",
   "name": "简单计算选择题",
   "desc": "四则运算、重要极限、基本求导",
   "questions": [
    {
     "id": "A2-01",
     "type": "single",
     "kp": "有理式的极限",
     "difficulty": 1,
     "stem": "$\\lim_{n\\to\\infty}\\dfrac{3n^2+2n-1}{2n^2-n+3}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac32$"
      },
      {
       "label": "B",
       "text": "$\\dfrac23$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分子分母同除最高次幂 $n^2$。",
      "steps": "$\\dfrac{3+2/n-1/n^2}{2-1/n+3/n^2}\\to\\dfrac32$。",
      "pitfall": "只看系数不看次数；次数相同才是系数之比。",
      "ref": "同济《高等数学》上册 §1.5 例 3"
     },
     "source": "同济·高数上 §1.5"
    },
    {
     "id": "A2-02",
     "type": "single",
     "kp": "重要极限 $(1+1/x)^x$",
     "difficulty": 1,
     "stem": "$\\lim_{n\\to\\infty}\\left(1+\\dfrac{2}{n}\\right)^{n}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$e$"
      },
      {
       "label": "B",
       "text": "$e^{2}$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$2e$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\lim_{x\\to\\infty}\\left(1+\\dfrac1x\\right)^x=e$，可推广为 $\\left(1+\\dfrac{k}{n}\\right)^n\\to e^{k}$。",
      "steps": "令 $t=n/2$，则原式 $=\\left[\\left(1+\\dfrac1t\\right)^{t}\\right]^{2}\\to e^{2}$。",
      "pitfall": "把指数上的 $2$ 丢掉，直接答 $e$；换元时指数要一起换。",
      "ref": "同济《高等数学》上册 §1.6 例 4"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A2-03",
     "type": "single",
     "kp": "第一个重要极限",
     "difficulty": 1,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\sin 3x}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$3$"
      },
      {
       "label": "C",
       "text": "$\\dfrac13$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$。",
      "steps": "$\\dfrac{\\sin3x}{x}=3\\cdot\\dfrac{\\sin3x}{3x}\\to3\\cdot1=3$。",
      "pitfall": "漏掉凑系数的那一步，直接当成 $1$。",
      "ref": "同济《高等数学》上册 §1.6 例 1"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A2-04",
     "type": "single",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^{2}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$1-\\cos x\\sim\\dfrac{x^{2}}{2}$。",
      "steps": "$\\dfrac{1-\\cos x}{x^2}\\to\\dfrac{1}{2}$；或分子分母同乘 $1+\\cos x$ 用 $\\sin^2x$ 化简。",
      "pitfall": "把 $1-\\cos x$ 当作 $x$（它其实与 $x^2$ 同阶）。",
      "ref": "同济《高等数学》上册 §1.7 常用等价无穷小"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-05",
     "type": "single",
     "kp": "有理化",
     "difficulty": 1,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分子有理化：$\\dfrac{\\sqrt{1+x}-1}{x}=\\dfrac{1}{\\sqrt{1+x}+1}$。",
      "steps": "上下同乘 $\\sqrt{1+x}+1$，得 $\\dfrac{x}{x(\\sqrt{1+x}+1)}\\to\\dfrac12$。",
      "pitfall": "直接令 $x=0$ 得 $\\dfrac00$；遇到根式差先有理化或直接用等价无穷小 $\\sqrt{1+x}-1\\sim\\dfrac x2$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-06",
     "type": "single",
     "kp": "等价无穷小 $e^x-1\\sim x$",
     "difficulty": 1,
     "stem": "$\\lim_{x\\to0}\\dfrac{e^{x}-1}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$e$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$e^{x}-1\\sim x\\ (x\\to0)$。",
      "steps": "直接替换得 $1$；也可用洛必达：$\\dfrac{e^x}{1}\\to1$。",
      "pitfall": "把 $e^x$ 在 $0$ 处的值 $1$ 直接代进去，得到 $\\dfrac00$ 却没继续算。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-07",
     "type": "single",
     "kp": "无穷小与有界量",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}x\\sin\\dfrac1x=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "不存在"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\sin\\dfrac1x$ 有界，$x$ 是无穷小，无穷小乘有界量是无穷小。",
      "steps": "$|x\\sin\\frac1x|\\le|x|\\to0$，故极限为 $0$。",
      "pitfall": "以为 $\\sin\\frac1x$ 当 $x\\to0$ 无极限，所以整体无极限；这是“有界 $\\times$ 无穷小”的经典陷阱。",
      "ref": "同济《高等数学》上册 §1.4 例 5"
     },
     "source": "同济·高数上 §1.4"
    },
    {
     "id": "A2-08",
     "type": "single",
     "kp": "乘积求导法则",
     "difficulty": 2,
     "stem": "设 $f(x)=x^{3}\\ln x\\ (x>0)$，则 $f'(1)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$0$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(uv)'=u'v+uv'$。",
      "steps": "$f'(x)=3x^2\\ln x+x^3\\cdot\\dfrac1x=3x^2\\ln x+x^2$，在 $x=1$ 处为 $0+1=1$。",
      "pitfall": "只对 $x^3$ 求导、漏掉 $\\ln x$ 那一项，得到 $0$。",
      "ref": "同济《高等数学》上册 §2.2 定理 2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-09",
     "type": "single",
     "kp": "复合函数求导",
     "difficulty": 1,
     "stem": "设 $f(x)=\\sin 2x$，则 $f'(0)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$2$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "链式法则：$(\\sin u)'=\\cos u\\cdot u'$。",
      "steps": "$f'(x)=2\\cos2x$，$f'(0)=2\\cos0=2$。",
      "pitfall": "漏乘内层导数 $2$，答成 $1$；或把 $\\sin2x$ 在 $0$ 的值 $0$ 当成斜率。",
      "ref": "同济《高等数学》上册 §2.2 定理 3"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-10",
     "type": "single",
     "kp": "复合函数求导",
     "difficulty": 2,
     "stem": "设 $y=\\ln(1+x^{2})$，则 $y'(1)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$2$"
      },
      {
       "label": "D",
       "text": "$\\dfrac14$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(\\ln u)'=\\dfrac{u'}{u}$。",
      "steps": "$y'=\\dfrac{2x}{1+x^2}$，在 $x=1$ 处 $\\dfrac{2}{2}=1$。",
      "pitfall": "把 $\\ln(1+x^2)$ 求导写成 $\\dfrac{1}{1+x^2}$（漏乘 $2x$）。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-11",
     "type": "single",
     "kp": "有理式的极限",
     "difficulty": 1,
     "stem": "$\\lim_{n\\to\\infty}\\dfrac{n+1}{2n-3}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "分子分母同除 $n$。",
      "steps": "$\\dfrac{1+1/n}{2-3/n}\\to\\dfrac12$。",
      "pitfall": "只比最高次项的系数却比反了，答成 $2$。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5"
    },
    {
     "id": "A2-12",
     "type": "single",
     "kp": "重要极限",
     "difficulty": 1,
     "stem": "$\\lim_{n\\to\\infty}\\left(1+\\dfrac{3}{n}\\right)^{n}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$e$"
      },
      {
       "label": "B",
       "text": "$e^{3}$"
      },
      {
       "label": "C",
       "text": "$3e$"
      },
      {
       "label": "D",
       "text": "$1$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\left(1+\\dfrac{k}{n}\\right)^n\\to e^{k}$。",
      "steps": "令 $t=n/3$，化为 $\\left[(1+1/t)^{t}\\right]^{3}\\to e^{3}$。",
      "pitfall": "漏掉指数上的 $3$，答成 $e$。",
      "ref": "同济《高等数学》上册 §1.6"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A2-13",
     "type": "single",
     "kp": "重要极限",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\sin 5x}{\\sin 2x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac52$"
      },
      {
       "label": "B",
       "text": "$\\dfrac25$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$\\dfrac{5}{2}x$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\dfrac{\\sin ax}{\\sin bx}\\to\\dfrac{a}{b}$。",
      "steps": "$\\dfrac{\\sin5x}{\\sin2x}=\\dfrac{\\sin5x}{5x}\\cdot\\dfrac{2x}{\\sin2x}\\cdot\\dfrac{5}{2}\\to\\dfrac52$。",
      "pitfall": "漏掉凑系数，直接写成 $1$；或写成 $\\frac25$（把顺序弄反）。",
      "ref": "同济《高等数学》上册 §1.6"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A2-14",
     "type": "single",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{1-\\cos 2x}{x^{2}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$\\dfrac12$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$1-\\cos u\\sim\\dfrac{u^{2}}{2}$。",
      "steps": "$1-\\cos2x\\sim\\dfrac{(2x)^2}{2}=2x^{2}$，故极限为 $2$。",
      "pitfall": "忘把 $2x$ 代进公式，用成 $\\frac{x^2}{2}$ 得 $\\frac12$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-15",
     "type": "single",
     "kp": "有理化",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\sqrt{x+4}-2}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac14$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分子有理化：乘 $\\sqrt{x+4}+2$。",
      "steps": "$\\dfrac{x}{x(\\sqrt{x+4}+2)}\\to\\dfrac{1}{4}$。",
      "pitfall": "直接令 $x=0$ 得 $0/0$ 就判“极限不存在”。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-16",
     "type": "single",
     "kp": "等价无穷小",
     "difficulty": 1,
     "stem": "$\\lim_{x\\to0}\\dfrac{e^{2x}-1}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$e$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$e^{u}-1\\sim u$，取 $u=2x$。",
      "steps": "$\\dfrac{e^{2x}-1}{x}=2\\cdot\\dfrac{e^{2x}-1}{2x}\\to2$。",
      "pitfall": "把 $e^{2x}-1$ 当成 $x$，漏掉系数 $2$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-17",
     "type": "single",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\ln(1+3x)}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$3$"
      },
      {
       "label": "C",
       "text": "$\\dfrac13$"
      },
      {
       "label": "D",
       "text": "$e^{3}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\ln(1+u)\\sim u$，取 $u=3x$。",
      "steps": "$\\dfrac{\\ln(1+3x)}{3x}\\cdot3\\to3$。",
      "pitfall": "漏掉系数 $3$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A2-18",
     "type": "single",
     "kp": "乘积求导法则",
     "difficulty": 2,
     "stem": "设 $f(x)=x^{2}e^{x}$，则 $f'(0)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$2$"
      },
      {
       "label": "D",
       "text": "$e$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(uv)'=u'v+uv'$。",
      "steps": "$f'(x)=2xe^{x}+x^{2}e^{x}$，在 $0$ 处为 $0$。",
      "pitfall": "漏项后得 $2$ 或 $1$；注意 $x^2$ 在 $0$ 处导数为 $0$。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-19",
     "type": "single",
     "kp": "链式法则",
     "difficulty": 2,
     "stem": "设 $y=\\cos^{2}x$，则 $y'\\left(\\dfrac{\\pi}{4}\\right)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-1$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$-\\dfrac12$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(\\cos^2x)'=2\\cos x\\cdot(-\\sin x)=-\\sin2x$。",
      "steps": "$y'=-\\sin2x$，在 $\\frac\\pi4$ 处为 $-\\sin\\frac\\pi2=-1$。",
      "pitfall": "漏掉内层导数，写成 $2\\cos x$。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-20",
     "type": "single",
     "kp": "商的求导法则",
     "difficulty": 2,
     "stem": "设 $y=\\dfrac{x}{1+x}$，则 $y'(1)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac14$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^{2}}$。",
      "steps": "$y'=\\dfrac{(1+x)-x}{(1+x)^2}=\\dfrac{1}{(1+x)^2}$，在 $1$ 处为 $\\frac14$。",
      "pitfall": "漏掉平方，或把分子算成 $1+x$。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-21",
     "type": "single",
     "kp": "复合函数求导",
     "difficulty": 2,
     "stem": "设 $y=\\ln(\\sin x)$，则 $y'\\left(\\dfrac{\\pi}{2}\\right)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$\\dfrac{1}{2}$"
      },
      {
       "label": "D",
       "text": "不存在"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(\\ln u)'=\\dfrac{u'}{u}$。",
      "steps": "$y'=\\dfrac{\\cos x}{\\sin x}=\\cot x$，在 $\\frac\\pi2$ 处为 $0$。",
      "pitfall": "写成 $\\frac{1}{\\sin x}$，漏掉分子的 $\\cos x$。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-22",
     "type": "single",
     "kp": "隐函数求导",
     "difficulty": 3,
     "stem": "设 $x^{2}+y^{2}=4$ 确定 $y=y(x)$，则在点 $(1,\\sqrt3)$ 处 $y'=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-\\dfrac{1}{\\sqrt3}$"
      },
      {
       "label": "B",
       "text": "$\\dfrac{1}{\\sqrt3}$"
      },
      {
       "label": "C",
       "text": "$-\\sqrt3$"
      },
      {
       "label": "D",
       "text": "$\\sqrt3$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两边求导：$2x+2yy'=0$，故 $y'=-\\dfrac xy$。",
      "steps": "代入 $(1,\\sqrt3)$ 得 $y'=-\\dfrac{1}{\\sqrt3}$。",
      "pitfall": "忘记 $y$ 是函数，或把 $-\\frac{x}{y}$ 的符号写反。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4"
    },
    {
     "id": "A2-23",
     "type": "single",
     "kp": "参数方程求导",
     "difficulty": 3,
     "stem": "设 $\\begin{cases}x=t^{2}\\\\y=t^{3}\\end{cases}$，则 $\\dfrac{dy}{dx}\\Big|_{t=1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac23$"
      },
      {
       "label": "B",
       "text": "$\\dfrac32$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$3$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\dfrac{dy}{dx}=\\dfrac{y'(t)}{x'(t)}$。",
      "steps": "$y'=3t^{2}$，$x'=2t$，故 $\\dfrac{dy}{dx}=\\dfrac{3t^{2}}{2t}=\\dfrac32 t$，在 $t=1$ 处为 $\\frac32$。",
      "pitfall": "把 $\\frac{dy}{dx}$ 当成 $\\frac{y}{x}=\\frac{t^3}{t^2}=t$。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4"
    },
    {
     "id": "A2-24",
     "type": "single",
     "kp": "链式法则",
     "difficulty": 2,
     "stem": "设 $y=e^{\\sin x}$，则 $y'(0)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$e$"
      },
      {
       "label": "D",
       "text": "$\\cos 1$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$(e^{u})'=e^{u}u'$。",
      "steps": "$y'=e^{\\sin x}\\cos x$，在 $0$ 处为 $1\\cdot1=1$。",
      "pitfall": "漏掉内层 $\\cos x$，得 $e^{\\sin0}=1$ 却以为乘上了。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    },
    {
     "id": "A2-25",
     "type": "single",
     "kp": "多项式求导",
     "difficulty": 2,
     "stem": "设 $f(x)=x^{3}-3x^{2}+1$，则 $f'(2)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$-3$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$-1$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f'(x)=3x^{2}-6x$。",
      "steps": "$f'(2)=12-12=0$。",
      "pitfall": "把 $+1$ 也求导成 $1$，得 $-1$。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2"
    }
   ]
  },
  {
   "id": "A3",
   "track": "sf",
   "name": "中等难度选择题",
   "desc": "需要换元、等价无穷小、洛必达或中值定理",
   "questions": [
    {
     "id": "A3-01",
     "type": "single",
     "kp": "重要极限的变形",
     "difficulty": 2,
     "stem": "$\\lim_{n\\to\\infty}\\left(1-\\dfrac1n\\right)^{n}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$e$"
      },
      {
       "label": "B",
       "text": "$e^{-1}$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$\\left(1+\\dfrac{x}{n}\\right)^n\\to e^{x}$，此处 $x=-1$。",
      "steps": "$\\left(1-\\frac1n\\right)^n=\\left[\\left(1+\\frac{1}{-n}\\right)^{-n}\\right]^{-1}\\to e^{-1}$。",
      "pitfall": "符号处理反了，答成 $e$。负号要跟着指数走。",
      "ref": "同济《高等数学》上册 §1.6"
     },
     "source": "同济·高数上 §1.6"
    },
    {
     "id": "A3-02",
     "type": "single",
     "kp": "泰勒展开/等价无穷小",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$\\dfrac13$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\tan x-\\sin x=\\sin x\\left(\\dfrac{1}{\\cos x}-1\\right)=\\sin x\\cdot\\dfrac{1-\\cos x}{\\cos x}$。",
      "steps": "$\\sin x\\sim x$，$1-\\cos x\\sim\\dfrac{x^2}{2}$，$\\cos x\\to1$，故原式 $\\to\\dfrac{x\\cdot x^2/2}{x^3}=\\dfrac12$。",
      "pitfall": "以为 $\\tan x-\\sin x$ 是高阶无穷小、直接等于 $0$；或分别替换时把减法拆成 $\\tan x\\sim x$、$\\sin x\\sim x$ 得 $0$——**加减法不能随意替换**。",
      "ref": "裴礼文《数学分析中的典型问题与方法》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4"
    },
    {
     "id": "A3-03",
     "type": "single",
     "kp": "指数函数的极限",
     "difficulty": 2,
     "stem": "设 $a>0,\\ b>0$，则 $\\lim_{x\\to0}\\dfrac{a^{x}-b^{x}}{x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\ln\\dfrac{a}{b}$"
      },
      {
       "label": "B",
       "text": "$a-b$"
      },
      {
       "label": "C",
       "text": "$\\ln(ab)$"
      },
      {
       "label": "D",
       "text": "$\\dfrac{a}{b}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$a^{x}=e^{x\\ln a}$，且 $e^{u}-1\\sim u$。",
      "steps": "$\\dfrac{a^x-b^x}{x}=\\dfrac{(e^{x\\ln a}-1)-(e^{x\\ln b}-1)}{x}\\to\\ln a-\\ln b=\\ln\\dfrac ab$。",
      "pitfall": "直接把 $x=0$ 代入得 $\\dfrac{1-1}{0}$，或者误答 $a-b$。",
      "ref": "裴礼文《数学分析中的典型问题与方法》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4"
    },
    {
     "id": "A3-04",
     "type": "single",
     "kp": "洛必达法则的适用条件",
     "difficulty": 3,
     "stem": "下列极限中，**不能**直接用洛必达法则求解的是（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\lim_{x\\to0}\\dfrac{\\sin x}{x}$"
      },
      {
       "label": "B",
       "text": "$\\lim_{x\\to0}\\dfrac{e^{x}-1}{x}$"
      },
      {
       "label": "C",
       "text": "$\\lim_{x\\to0}\\dfrac{x^{2}\\sin\\frac1x}{x}$"
      },
      {
       "label": "D",
       "text": "$\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^{2}}$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "洛必达法则要求 $\\dfrac00$ 或 $\\dfrac{\\infty}{\\infty}$，**且** $\\dfrac{f'}{g'}$ 的极限存在（或为 $\\infty$）。",
      "steps": "C 中分子求导得 $2x\\sin\\frac1x-\\cos\\frac1x$，当 $x\\to0$ 时**无极限**（振荡），不满足条件；但原极限 $=\\lim x\\sin\\frac1x=0$ 确实存在。",
      "pitfall": "只检查 $\\dfrac00$ 型就动手求导。导函数之比的极限不存在，不代表原极限不存在。",
      "ref": "同济《高等数学》上册 §3.2（洛必达法则条件）"
     },
     "source": "同济·高数上 §3.2"
    },
    {
     "id": "A3-05",
     "type": "single",
     "kp": "数列极限与对数",
     "difficulty": 2,
     "stem": "$\\lim_{n\\to\\infty}\\sqrt[n]{n}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$e$"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "设 $y_n=\\sqrt[n]{n}$，取对数 $\\ln y_n=\\dfrac{\\ln n}{n}\\to0$。",
      "steps": "由 $\\ln y_n\\to0$ 得 $y_n\\to e^{0}=1$；也可用 $n^{1/n}=e^{\\ln n/n}$。",
      "pitfall": "以为 $\\sqrt[n]{n}\\to\\infty$（底数在涨）；指数 $1/n\\to0$ 更快，结果趋 $1$。",
      "ref": "华师《数学分析》上册 §1.4 例"
     },
     "source": "华师·数分上 §1.4"
    },
    {
     "id": "A3-06",
     "type": "single",
     "kp": "拉格朗日中值定理的条件",
     "difficulty": 1,
     "stem": "拉格朗日中值定理的条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$f$ 在 $[a,b]$ 上连续即可"
      },
      {
       "label": "B",
       "text": "$f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导"
      },
      {
       "label": "C",
       "text": "$f$ 在 $(a,b)$ 内可导即可"
      },
      {
       "label": "D",
       "text": "对 $f$ 无任何要求"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "闭区间连续 + 开区间可导 $\\Rightarrow$ 存在 $\\xi\\in(a,b)$，使 $f(b)-f(a)=f'(\\xi)(b-a)$。",
      "steps": "两个条件缺一不可：$f(x)=|x|$ 在 $[-1,1]$ 连续但 $0$ 处不可导，结论失效。",
      "pitfall": "只记“连续”忘了“可导”，或把开闭区间记反。",
      "ref": "同济《高等数学》上册 §3.1 定理 2"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A3-07",
     "type": "single",
     "kp": "导数的定义",
     "difficulty": 3,
     "stem": "设 $f(x)=x^{2}\\sin\\dfrac1x\\ (x\\ne0)$，$f(0)=0$，则 $f$ 在 $x=0$ 处（　）",
     "options": [
      {
       "label": "A",
       "text": "不连续"
      },
      {
       "label": "B",
       "text": "连续但不可导"
      },
      {
       "label": "C",
       "text": "可导且 $f'(0)=0$"
      },
      {
       "label": "D",
       "text": "可导且 $f'(0)=1$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "用导数定义：$f'(0)=\\lim_{x\\to0}\\dfrac{f(x)-f(0)}{x}$。",
      "steps": "$\\dfrac{x^2\\sin(1/x)-0}{x}=x\\sin\\dfrac1x\\to0$，故 $f'(0)=0$。而 $x\\ne0$ 时 $f'(x)=2x\\sin\\frac1x-\\cos\\frac1x$，在 $0$ 附近无极限（导函数不连续）。",
      "pitfall": "看到 $\\sin\\frac1x$ 就判“不可导”。可导性只看定义式极限是否存在。",
      "ref": "华师《数学分析》上册 §3.1 例"
     },
     "source": "华师·数分上 §3.1"
    },
    {
     "id": "A3-08",
     "type": "single",
     "kp": "极值的判定",
     "difficulty": 2,
     "stem": "函数 $f(x)=x^{3}-3x$ 的极小值点是（　）",
     "options": [
      {
       "label": "A",
       "text": "$x=1$"
      },
      {
       "label": "B",
       "text": "$x=-1$"
      },
      {
       "label": "C",
       "text": "$x=0$"
      },
      {
       "label": "D",
       "text": "没有极小值点"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f'(x)=3x^{2}-3=3(x-1)(x+1)$，驻点 $x=\\pm1$。",
      "steps": "$f''(x)=6x$：$f''(1)=6>0$，$x=1$ 为极小值点；$f''(-1)=-6<0$，$x=-1$ 为极大值点。",
      "pitfall": "只用 $f'=0$ 判断，不区分极大极小；或把“极值点”当成“极值”。",
      "ref": "同济《高等数学》上册 §3.4（极值判定）"
     },
     "source": "同济·高数上 §3.4"
    },
    {
     "id": "A3-09",
     "type": "single",
     "kp": "隐函数求导",
     "difficulty": 2,
     "stem": "设 $x^{2}+y^{2}=1$ 确定 $y=y(x)$，则在点 $(0,1)$ 处 $\\dfrac{dy}{dx}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "不存在"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两边对 $x$ 求导：$2x+2yy'=0$，得 $y'=-\\dfrac{x}{y}$。",
      "steps": "在 $(0,1)$ 处 $y'=-\\dfrac{0}{1}=0$，几何上是圆的最高点，切线水平。",
      "pitfall": "忘记 $y$ 是 $x$ 的函数、对 $y^2$ 求导时漏乘 $y'$。",
      "ref": "同济《高等数学》上册 §2.4（隐函数求导）"
     },
     "source": "同济·高数上 §2.4"
    },
    {
     "id": "A3-10",
     "type": "single",
     "kp": "高阶导数",
     "difficulty": 2,
     "stem": "设 $y=xe^{x}$，则 $y''=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$e^{x}$"
      },
      {
       "label": "B",
       "text": "$(x+1)e^{x}$"
      },
      {
       "label": "C",
       "text": "$(x+2)e^{x}$"
      },
      {
       "label": "D",
       "text": "$xe^{x}$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "乘积求导法则逐次求导。",
      "steps": "$y'=e^{x}+xe^{x}=(x+1)e^{x}$；$y''=e^{x}+(x+1)e^{x}=(x+2)e^{x}$。",
      "pitfall": "第一次就漏项，或者把 $y'$ 直接当成 $y''$。",
      "ref": "同济《高等数学》上册 §2.3（高阶导数）"
     },
     "source": "同济·高数上 §2.3"
    },
    {
     "id": "A3-11",
     "type": "single",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{1-\\cos x}{x\\sin x}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$1-\\cos x\\sim\\dfrac{x^{2}}{2}$，$\\sin x\\sim x$。",
      "steps": "分母 $\\sim x^{2}$，故极限为 $\\dfrac12$。",
      "pitfall": "把分母当成 $x$，得 $0$。",
      "ref": "裴礼文《典型问题》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4"
    },
    {
     "id": "A3-12",
     "type": "single",
     "kp": "泰勒展开",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0}\\dfrac{e^{x}-1-x}{x^{2}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$0$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$。",
      "steps": "分子 $=\\dfrac{x^{2}}{2}+o(x^{2})$，故极限为 $\\dfrac12$。",
      "pitfall": "用一次洛必达后仍是 $0/0$，不再继续就卡住或算错。",
      "ref": "裴礼文《典型问题》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4"
    },
    {
     "id": "A3-13",
     "type": "single",
     "kp": "泰勒展开",
     "difficulty": 3,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\ln(1+x)-x}{x^{2}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$-1$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\ln(1+x)=x-\\dfrac{x^{2}}{2}+o(x^{2})$。",
      "steps": "分子 $=-\\dfrac{x^{2}}{2}+o(x^{2})$，极限为 $-\\dfrac12$。",
      "pitfall": "用 $\\ln(1+x)\\sim x$ 直接替换，得到 $0$——加减法不能用等价替换。",
      "ref": "裴礼文《典型问题》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4"
    },
    {
     "id": "A3-14",
     "type": "single",
     "kp": "有理化",
     "difficulty": 3,
     "stem": "$\\lim_{n\\to\\infty}n\\left(\\sqrt{n^{2}+1}-n\\right)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac12$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$\\infty$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分子有理化：$n\\cdot\\dfrac{1}{\\sqrt{n^{2}+1}+n}$。",
      "steps": "原式 $=\\dfrac{n}{\\sqrt{n^{2}+1}+n}\\to\\dfrac12$。",
      "pitfall": "以为 $\\sqrt{n^2+1}-n\\to0$ 就整体为 $0$，忽略了乘的 $n$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A3-15",
     "type": "single",
     "kp": "洛必达法则",
     "difficulty": 3,
     "stem": "$\\lim_{x\\to0}\\dfrac{\\tan x-x}{x^{3}}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac13$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两次洛必达或泰勒：$\\tan x=x+\\dfrac{x^{3}}{3}+o(x^{3})$。",
      "steps": "原式 $\\to\\dfrac13$。",
      "pitfall": "只做一次洛必达得 $\\frac{\\sec^2x-1}{3x^2}$ 就停手，得到 $\\frac00$ 判错。",
      "ref": "同济《高等数学》上册 §3.2"
     },
     "source": "同济·高数上 §3.2"
    },
    {
     "id": "A3-16",
     "type": "single",
     "kp": "未定式与极限",
     "difficulty": 2,
     "stem": "$\\lim_{x\\to0^{+}}x\\ln x=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$-\\infty$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "不存在"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "化为 $\\dfrac{\\ln x}{1/x}$，属 $\\dfrac{\\infty}{\\infty}$ 型。",
      "steps": "洛必达：$\\dfrac{1/x}{-1/x^{2}}=-x\\to0$。",
      "pitfall": "直接说“$0\\cdot(-\\infty)$ 是负无穷”；先化成商再算。",
      "ref": "同济《高等数学》上册 §3.2"
     },
     "source": "同济·高数上 §3.2"
    },
    {
     "id": "A3-17",
     "type": "single",
     "kp": "拉格朗日中值定理的应用",
     "difficulty": 2,
     "stem": "对 $f(x)=x^{2}$ 在 $[0,2]$ 上，拉格朗日中值定理中的 $\\xi=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$\\dfrac12$"
      },
      {
       "label": "C",
       "text": "$\\sqrt2$"
      },
      {
       "label": "D",
       "text": "$2$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f(2)-f(0)=f'(\\xi)(2-0)$。",
      "steps": "$4=2\\xi\\cdot2$，故 $\\xi=1\\in(0,2)$。",
      "pitfall": "忘记乘区间长度 $2$，解出 $\\xi=2$（还在端点，不合要求）。",
      "ref": "同济《高等数学》上册 §3.1"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A3-18",
     "type": "single",
     "kp": "函数的极值",
     "difficulty": 3,
     "stem": "函数 $f(x)=x\\ln x\\ (x>0)$ 的极小值点是（　）",
     "options": [
      {
       "label": "A",
       "text": "$x=\\dfrac1e$"
      },
      {
       "label": "B",
       "text": "$x=e$"
      },
      {
       "label": "C",
       "text": "$x=1$"
      },
      {
       "label": "D",
       "text": "$x=0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$f'(x)=\\ln x+1$，令其为 $0$ 得 $x=\\dfrac1e$。",
      "steps": "$f''(x)=\\dfrac1x>0$，故为极小值点，极小值 $f\\left(\\frac1e\\right)=-\\frac1e$。",
      "pitfall": "把 $\\ln x+1=0$ 解成 $x=e$（符号错）。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4"
    },
    {
     "id": "A3-19",
     "type": "single",
     "kp": "拐点",
     "difficulty": 3,
     "stem": "曲线 $y=x^{3}-3x^{2}$ 的拐点是（　）",
     "options": [
      {
       "label": "A",
       "text": "$(1,-2)$"
      },
      {
       "label": "B",
       "text": "$(0,0)$"
      },
      {
       "label": "C",
       "text": "$(2,-4)$"
      },
      {
       "label": "D",
       "text": "$(1,0)$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$y''=6x-6$，令其为 $0$ 得 $x=1$。",
      "steps": "$y''$ 在 $x=1$ 两侧变号，故 $(1,-2)$ 是拐点。",
      "pitfall": "把驻点 $x=0,2$ 当拐点；拐点看的是 $y''$ 变号。",
      "ref": "同济《高等数学》上册 §3.5"
     },
     "source": "同济·高数上 §3.5"
    },
    {
     "id": "A3-20",
     "type": "single",
     "kp": "渐近线",
     "difficulty": 3,
     "stem": "曲线 $y=\\dfrac{x^{2}+1}{x}$ 的斜渐近线是（　）",
     "options": [
      {
       "label": "A",
       "text": "$y=x$"
      },
      {
       "label": "B",
       "text": "$y=x+1$"
      },
      {
       "label": "C",
       "text": "$y=2x$"
      },
      {
       "label": "D",
       "text": "$y=\\dfrac{1}{x}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$y=\\dfrac{x^{2}+1}{x}=x+\\dfrac1x$。",
      "steps": "当 $x\\to\\infty$ 时 $\\dfrac1x\\to0$，故斜渐近线为 $y=x$（另有铅直渐近线 $x=0$）。",
      "pitfall": "只看到 $x^2/x=x$ 就写 $y=x+1$，把 $\\frac1x$ 当成常数 $1$。",
      "ref": "同济《高等数学》上册 §3.5"
     },
     "source": "同济·高数上 §3.5"
    },
    {
     "id": "A3-21",
     "type": "single",
     "kp": "高阶导数",
     "difficulty": 3,
     "stem": "设 $y=x^{2}e^{x}$，则 $y'''(0)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$6$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$24$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "逐次用乘积法则：$y'=(x^{2}+2x)e^{x}$，$y''=(x^{2}+4x+2)e^{x}$，$y'''=(x^{2}+6x+6)e^{x}$。",
      "steps": "代入 $x=0$ 得 $6$。",
      "pitfall": "次数少求一次，得 $2$。",
      "ref": "同济《高等数学》上册 §2.3"
     },
     "source": "同济·高数上 §2.3"
    },
    {
     "id": "A3-22",
     "type": "single",
     "kp": "闭区间上的最值",
     "difficulty": 2,
     "stem": "$f(x)=x^{3}-3x$ 在 $[-2,2]$ 上的最大值是（　）",
     "options": [
      {
       "label": "A",
       "text": "$2$"
      },
      {
       "label": "B",
       "text": "$0$"
      },
      {
       "label": "C",
       "text": "$-2$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "比较驻点与端点：$f(-2)=-2$，$f(-1)=2$，$f(1)=-2$，$f(2)=2$。",
      "steps": "最大值 $2$（在 $x=-1$ 与 $x=2$ 处取得）。",
      "pitfall": "只比较驻点，漏掉端点；或只算 $x=2$ 得 $2$ 却不知道还有一处。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4"
    },
    {
     "id": "A3-23",
     "type": "single",
     "kp": "泰勒公式",
     "difficulty": 2,
     "stem": "$e^{x}$ 在 $x=0$ 处的三阶泰勒多项式是（　）",
     "options": [
      {
       "label": "A",
       "text": "$1+x+\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}$"
      },
      {
       "label": "B",
       "text": "$1+x+x^{2}+x^{3}$"
      },
      {
       "label": "C",
       "text": "$1+x+\\dfrac{x^{2}}{2}$"
      },
      {
       "label": "D",
       "text": "$x+\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$e^{x}=\\sum_{k=0}^{n}\\dfrac{x^{k}}{k!}+o(x^{n})$。",
      "steps": "取到 $x^{3}$ 项：$1+x+\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}$。",
      "pitfall": "漏掉常数项 $1$（即写成 $x+\\cdots$）。",
      "ref": "同济《高等数学》上册 §3.3"
     },
     "source": "同济·高数上 §3.3"
    },
    {
     "id": "A3-24",
     "type": "single",
     "kp": "隐函数的二阶导数",
     "difficulty": 3,
     "stem": "设 $x^{2}+y^{2}=4$，则在 $(1,\\sqrt3)$ 处 $y''=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-\\dfrac{4}{3\\sqrt3}$"
      },
      {
       "label": "B",
       "text": "$-\\dfrac13$"
      },
      {
       "label": "C",
       "text": "$\\dfrac{1}{\\sqrt3}$"
      },
      {
       "label": "D",
       "text": "$-\\sqrt3$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$y'=-\\dfrac{x}{y}$，再对 $x$ 求导：$y''=-\\dfrac{y-xy'}{y^{2}}$。",
      "steps": "代入 $y'=-\\frac{1}{\\sqrt3}$、$x=1$、$y=\\sqrt3$，得 $y''=-\\dfrac{\\sqrt3+\\frac{1}{\\sqrt3}}{3}=-\\dfrac{4}{3\\sqrt3}$。",
      "pitfall": "把 $y'$ 当常数再求导得 $0$。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4"
    },
    {
     "id": "A3-25",
     "type": "single",
     "kp": "可导性判定",
     "difficulty": 2,
     "stem": "$f(x)=|x-1|$ 在 $x=1$ 处（　）",
     "options": [
      {
       "label": "A",
       "text": "连续且可导"
      },
      {
       "label": "B",
       "text": "连续但不可导"
      },
      {
       "label": "C",
       "text": "不连续"
      },
      {
       "label": "D",
       "text": "可导但不连续"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "左导数 $-1$、右导数 $1$，二者不等。",
      "steps": "$f$ 在 $1$ 处连续，但左右导数不同，故不可导。",
      "pitfall": "看到绝对值就以为“处处不可导”；只有尖点处不可导。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1"
    }
   ]
  },
  {
   "id": "A4",
   "track": "sf",
   "name": "判断题",
   "desc": "一句话命题，考条件与反例",
   "questions": [
    {
     "id": "A4-01",
     "type": "judge",
     "kp": "收敛数列的性质",
     "difficulty": 1,
     "stem": "收敛数列一定是单调数列。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "收敛只要求趋于定值，与单调性无关。",
      "steps": "反例 $a_n=\\dfrac{(-1)^n}{n}\\to0$，但正负交替，不单调。",
      "pitfall": "把“单调有界”这个充分条件当成了必要条件。",
      "ref": "同济《高等数学》上册 §1.2"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A4-02",
     "type": "judge",
     "kp": "有界与收敛",
     "difficulty": 1,
     "stem": "有界数列一定收敛。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "有界只是收敛的必要条件，不是充分条件。",
      "steps": "反例 $a_n=(-1)^{n}$ 有界（$|a_n|\\le1$），但极限不存在。",
      "pitfall": "把“收敛 $\\Rightarrow$ 有界”的箭头画反。",
      "ref": "同济《高等数学》上册 §1.2 定理 2"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A4-03",
     "type": "judge",
     "kp": "绝对值的极限",
     "difficulty": 1,
     "stem": "若 $\\lim_{n\\to\\infty}a_n=A$，则 $\\lim_{n\\to\\infty}|a_n|=|A|$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "由 $||a_n|-|A||\\le|a_n-A|$（绝对值不等式）即可。",
      "steps": "任给 $\\varepsilon>0$，当 $n>N$ 时 $|a_n-A|<\\varepsilon$，从而 $||a_n|-|A||<\\varepsilon$。",
      "pitfall": "怀疑符号翻转会出问题；取绝对值是连续映射，保持极限。",
      "ref": "华师《数学分析》上册 §1.2"
     },
     "source": "华师·数分上 §1.2"
    },
    {
     "id": "A4-04",
     "type": "judge",
     "kp": "绝对值的极限（逆）",
     "difficulty": 2,
     "stem": "若 $\\lim_{n\\to\\infty}|a_n|=1$，则 $\\lim_{n\\to\\infty}a_n=1$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "逆命题不成立：$|a_n|\\to L$ 只说明极限的绝对值为 $L$。",
      "steps": "反例 $a_n=(-1)^{n}$：$|a_n|=1\\to1$，但 $\\{a_n\\}$ 发散。",
      "pitfall": "与上一题混淆，以为“取绝对值”可逆。",
      "ref": "华师《数学分析》上册 §1.2"
     },
     "source": "华师·数分上 §1.2"
    },
    {
     "id": "A4-05",
     "type": "judge",
     "kp": "无穷小的性质",
     "difficulty": 2,
     "stem": "无穷小量的倒数一定是无穷大量。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "必须要求该无穷小量**不为零**。",
      "steps": "反例 $a_n=0$（恒为零的数列是无穷小），其倒数无意义；又如 $a_n=\\dfrac{(-1)^n}{n}$，倒数为 $(-1)^n n$，是振荡的无穷大，不能简单称“趋于无穷大”。",
      "pitfall": "忽略“非零”这个前提 与“无穷大”的严格定义（不是某个确定的正数）。",
      "ref": "同济《高等数学》上册 §1.4"
     },
     "source": "同济·高数上 §1.4"
    },
    {
     "id": "A4-06",
     "type": "judge",
     "kp": "闭区间上连续函数的性质",
     "difficulty": 1,
     "stem": "闭区间上的连续函数一定有界。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "有界性定理：若 $f\\in C[a,b]$，则 $f$ 在 $[a,b]$ 上有界。",
      "steps": "若不然，可构造点列使 $|f(x_n)|\\to\\infty$，取收敛子列导出与连续性矛盾。",
      "pitfall": "把“闭区间”丢掉。开区间上不成立：$f(x)=1/x$ 在 $(0,1)$ 上连续但无界。",
      "ref": "同济《高等数学》上册 §1.10 定理 1"
     },
     "source": "同济·高数上 §1.10"
    },
    {
     "id": "A4-07",
     "type": "judge",
     "kp": "导函数的连续性",
     "difficulty": 2,
     "stem": "可导函数的导函数一定连续。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "可导只保证 $f'$ 存在，不保证 $f'$ 连续（但 $f'$ 具有介值性，即达布定理）。",
      "steps": "反例 $f(x)=x^{2}\\sin\\dfrac1x\\ (x\\ne0)$，$f(0)=0$：$f'(0)=0$，而 $f'(x)=2x\\sin\\frac1x-\\cos\\frac1x$ 在 $0$ 附近无极限。",
      "pitfall": "把“导数存在”与“导数连续”（即 $f\\in C^1$）混为一谈。",
      "ref": "华师《数学分析》上册 §3.1"
     },
     "source": "华师·数分上 §3.1"
    },
    {
     "id": "A4-08",
     "type": "judge",
     "kp": "驻点与极值",
     "difficulty": 2,
     "stem": "若 $f'(x_0)=0$，则 $x_0$ 一定是 $f$ 的极值点。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$f'(x_0)=0$ 只是取极值的**必要**条件（且要求 $f$ 在该点可导）。",
      "steps": "反例 $f(x)=x^{3}$，$f'(0)=0$，但 $x=0$ 不是极值点（单调递增）。",
      "pitfall": "看到驻点就判极值；要再用一阶导数变号或二阶导数符号判断。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4"
    },
    {
     "id": "A4-09",
     "type": "judge",
     "kp": "连续与可导",
     "difficulty": 1,
     "stem": "函数在 $x_0$ 处连续是它在 $x_0$ 处可导的必要条件。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "可导 $\\Rightarrow$ 连续，故连续是可导的必要条件。",
      "steps": "由可导定义 $\\dfrac{\\Delta y}{\\Delta x}\\to f'(x_0)$ 可推出 $\\Delta y\\to0$。",
      "pitfall": "把“必要条件”和“充分条件”读反；连续是必要不充分。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1"
    },
    {
     "id": "A4-10",
     "type": "judge",
     "kp": "无穷小的比较",
     "difficulty": 2,
     "stem": "两个无穷小量之商一定有极限。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "两个无穷小之商可能有极限、可能是无穷大、也可能无极限，取决于阶的比较。",
      "steps": "反例：$\\dfrac{\\sin x}{x}\\to1$；$\\dfrac{x}{x^{2}}\\to\\infty$；$\\dfrac{x\\sin(1/x)}{x}=\\sin\\dfrac1x$ 无极限。",
      "pitfall": "以为“$\\dfrac00$ 型就一定有结果”，这正是需要算的原因。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7"
    },
    {
     "id": "A4-11",
     "type": "judge",
     "kp": "收敛数列的有界性",
     "difficulty": 1,
     "stem": "收敛数列一定有界。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "收敛 $\\Rightarrow$ 有界。",
      "steps": "取 $\\varepsilon=1$，$n>N$ 时 $|a_n|<|A|+1$，前有限项取最大即得界。",
      "pitfall": "不要与“有界 $\\Rightarrow$ 收敛”混淆。",
      "ref": "同济《高等数学》上册 §1.2"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A4-12",
     "type": "judge",
     "kp": "无界与发散",
     "difficulty": 1,
     "stem": "无界数列一定发散。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "收敛必有界，故无界必不收敛。",
      "steps": "逆否命题：无界 $\\Rightarrow$ 不收敛（发散）。",
      "pitfall": "“发散”包括无界与振荡两类，无界只是其中一种。",
      "ref": "同济《高等数学》上册 §1.2"
     },
     "source": "同济·高数上 §1.2"
    },
    {
     "id": "A4-13",
     "type": "judge",
     "kp": "连续的定义",
     "difficulty": 1,
     "stem": "若 $f$ 在 $x_0$ 连续，则 $\\lim_{x\\to x_0}f(x)=f(x_0)$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "这是连续的等价定义。",
      "steps": "连续要求极限存在且等于函数值。",
      "pitfall": "把“连续”只理解成“图像不断开”，说不出定量条件。",
      "ref": "同济《高等数学》上册 §1.8"
     },
     "source": "同济·高数上 §1.8"
    },
    {
     "id": "A4-14",
     "type": "judge",
     "kp": "导函数的连续性",
     "difficulty": 2,
     "stem": "若 $f$ 在 $(a,b)$ 内可导，则 $f'$ 在 $(a,b)$ 内连续。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "可导只保证导数存在，不保证导数连续。",
      "steps": "反例 $f(x)=x^{2}\\sin\\frac1x\\ (x\\ne0)$，$f(0)=0$：$f'(0)=0$，但 $f'$ 在 $0$ 附近无极限。",
      "pitfall": "把“可导”与“$C^1$”混为一谈。",
      "ref": "华师《数学分析》上册 §3.1"
     },
     "source": "华师·数分上 §3.1"
    },
    {
     "id": "A4-15",
     "type": "judge",
     "kp": "导数符号与单调性",
     "difficulty": 3,
     "stem": "若 $f'(x_0)>0$，则存在 $x_0$ 的某邻域，使 $f$ 在该邻域内单调递增。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "单点导数为正只能给出局部增量估计，不能保证整段单调。",
      "steps": "反例 $f(x)=x+2x^{2}\\sin\\frac{1}{x^{2}}\\ (x\\ne0)$，$f(0)=0$：$f'(0)=1>0$，但在任意邻域内导数变号、不单调。",
      "pitfall": "把“$f'(x_0)>0$”当成“邻域单调”，这是经典反例。",
      "ref": "华师《数学分析》上册 §4.1"
     },
     "source": "华师·数分上 §4.1"
    },
    {
     "id": "A4-16",
     "type": "judge",
     "kp": "最值定理",
     "difficulty": 1,
     "stem": "闭区间上的连续函数一定取到最大值与最小值。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "最值定理：$f\\in C[a,b]\\Rightarrow$ 存在 $\\xi,\\eta$ 使 $f(\\xi),f(\\eta)$ 分别为最小、最大值。",
      "steps": "由有界性定理与确界可达性证明。",
      "pitfall": "把“闭区间”换成开区间就不成立，如 $1/x$ 在 $(0,1)$。",
      "ref": "同济《高等数学》上册 §1.10"
     },
     "source": "同济·高数上 §1.10"
    },
    {
     "id": "A4-17",
     "type": "judge",
     "kp": "极限与连续",
     "difficulty": 2,
     "stem": "若 $\\lim_{x\\to x_0}f(x)$ 存在，则 $f$ 在 $x_0$ 处连续。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "连续还要求函数在该点有定义且极限值等于函数值。",
      "steps": "反例 $f(x)=\\dfrac{\\sin x}{x}\\ (x\\ne0)$，$f(0)=0$：极限为 $1\\ne f(0)$，故不连续。",
      "pitfall": "把“极限存在”当成“连续”。",
      "ref": "同济《高等数学》上册 §1.8"
     },
     "source": "同济·高数上 §1.8"
    },
    {
     "id": "A4-18",
     "type": "judge",
     "kp": "无穷小的运算",
     "difficulty": 2,
     "stem": "有限个无穷小之和仍是无穷小。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "有限个无穷小之和为无穷小。",
      "steps": "用 $\\varepsilon/N$ 的取法即可证明；关键是“有限个”。",
      "pitfall": "把结论推广到无穷多个（不成立）。",
      "ref": "同济《高等数学》上册 §1.4"
     },
     "source": "同济·高数上 §1.4"
    },
    {
     "id": "A4-19",
     "type": "judge",
     "kp": "无穷小的运算",
     "difficulty": 3,
     "stem": "无穷多个无穷小之和一定是无穷小。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "无穷多个无穷小之和不一定是无穷小。",
      "steps": "反例：$\\dfrac1n$ 相加 $n$ 项得 $1$；或 $\\sum_{k=1}^{n}\\dfrac1n=1$ 不趋于 $0$。",
      "pitfall": "有限与无限的差别，正是“一致收敛”要解决的问题。",
      "ref": "华师《数学分析》上册 §1.4"
     },
     "source": "华师·数分上 §1.4"
    },
    {
     "id": "A4-20",
     "type": "judge",
     "kp": "极值的必要条件",
     "difficulty": 2,
     "stem": "若 $f$ 在 $x_0$ 处可导且取得极值，则 $f'(x_0)=0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "费马定理。",
      "steps": "若 $f'(x_0)\\ne0$，导数符号在邻域内固定，函数单调，与极值矛盾。",
      "pitfall": "可导这个前提不能丢；$|x|$ 在 $0$ 处取极小值但不可导。",
      "ref": "同济《高等数学》上册 §3.1"
     },
     "source": "同济·高数上 §3.1"
    },
    {
     "id": "A4-21",
     "type": "judge",
     "kp": "极值的第二充分条件",
     "difficulty": 3,
     "stem": "若 $f''(x_0)>0$，则 $x_0$ 一定是 $f$ 的极小值点。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "第二充分条件要求 $f'(x_0)=0$ 且 $f''(x_0)>0$ 才判定极小。",
      "steps": "反例 $f(x)=x$，$f''(0)=0$ 不适用；取 $f(x)=x+x^{2}$ 在 $x_0=0$ 处 $f''=2>0$，但 $f'(0)=1\\ne0$，$0$ 不是极值点。",
      "pitfall": "漏掉“驻点”这个前提。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4"
    },
    {
     "id": "A4-22",
     "type": "judge",
     "kp": "子列与极限",
     "difficulty": 2,
     "stem": "若数列 $\\{a_n\\}$ 存在一个收敛的子列，则 $\\{a_n\\}$ 收敛。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "单个子列收敛不足以保证整体收敛。",
      "steps": "反例 $a_n=(-1)^{n}$：偶数项子列恒为 $1$ 收敛，但原数列发散。",
      "pitfall": "致密性定理只保证“有”收敛子列，不保证整体收敛。",
      "ref": "华师《数学分析》上册 §1.2"
     },
     "source": "华师·数分上 §1.2"
    },
    {
     "id": "A4-23",
     "type": "judge",
     "kp": "绝对值与连续",
     "difficulty": 2,
     "stem": "若 $|f|$ 在 $x_0$ 连续，则 $f$ 在 $x_0$ 连续。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "取绝对值会“抹掉”符号信息。",
      "steps": "反例 $f(x)=\\begin{cases}1,&x\\ge0\\\\-1,&x<0\\end{cases}$：$|f|\\equiv1$ 连续，但 $f$ 在 $0$ 处跳跃。",
      "pitfall": "把“$f$ 连续 $\\Rightarrow|f|$ 连续”的方向反过来用。",
      "ref": "同济《高等数学》上册 §1.9"
     },
     "source": "同济·高数上 §1.9"
    },
    {
     "id": "A4-24",
     "type": "judge",
     "kp": "单调有界准则的适用范围",
     "difficulty": 2,
     "stem": "单调有界准则对函数也直接成立：若 $f$ 在 $(a,b)$ 上单调有界，则 $\\lim_{x\\to a^{+}}f(x)$ 存在。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "函数版单调有界定理：单调有界函数的单侧极限存在。",
      "steps": "取单调数列 $x_n\\to a^+$，则 $f(x_n)$ 单调有界，收敛；再用单调性说明与数列选取无关。",
      "pitfall": "以为该准则只适用于数列。",
      "ref": "华师《数学分析》上册 §1.3"
     },
     "source": "华师·数分上 §1.3"
    },
    {
     "id": "A4-25",
     "type": "judge",
     "kp": "单调性判定",
     "difficulty": 2,
     "stem": "若 $f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导且 $f'(x)>0$，则 $f$ 在 $[a,b]$ 上严格单调递增。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "由拉格朗日中值定理 $f(x_2)-f(x_1)=f'(\\xi)(x_2-x_1)>0$。",
      "steps": "对任意 $a\\le x_1<x_2\\le b$ 都成立，故严格递增。",
      "pitfall": "把“$f'\\ge0$”也当成严格递增（那只保证单调不减）。",
      "ref": "同济《高等数学》上册 §3.3"
     },
     "source": "同济·高数上 §3.3"
    }
   ]
  },
  {
   "id": "A5",
   "track": "sf",
   "name": "改错题",
   "desc": "给出一段错误解法，找出错在哪一句",
   "questions": [
    {
     "id": "A5-01",
     "type": "find_error",
     "kp": "ε-N 定义的使用",
     "difficulty": 2,
     "stem": "下面是用 $\\varepsilon$-$N$ 语言“证明”$\\lim_{n\\to\\infty}\\dfrac{2n+1}{n}=2$ 的过程，请指出其中的错误。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确写法：对任意 $\\varepsilon>0$，取 $N=\\left\\lceil\\dfrac1\\varepsilon\\right\\rceil$；当 $n>N$ 时 $\\dfrac1n<\\dfrac1N\\le\\varepsilon$。",
      "steps": "指出“应给出与 $n$ 无关的 $N$，并证对一切 $n>N$ 成立”即算对；若指出“$\\frac1n<\\varepsilon$ 不成立”则算错（在该 $n$ 下它成立）。",
      "pitfall": "$N$ 必须只依赖 $\\varepsilon$，不能依赖 $n$；这是本定义最容易被写错的量词。",
      "ref": "同济《高等数学》上册 §1.2 定义"
     },
     "source": "同济·高数上 §1.2",
     "findError": {
      "wrong": "对任意 $\\varepsilon>0$，取 $n=\\left\\lceil\\dfrac1\\varepsilon\\right\\rceil+1$，则 $\\left|\\dfrac{2n+1}{n}-2\\right|=\\dfrac1n<\\varepsilon$，故 $\\lim_{n\\to\\infty}\\dfrac{2n+1}{n}=2$。",
      "span": "“取 $n=\\left\\lceil 1/\\varepsilon\\right\\rceil+1$”这一句：只验证了**某一个** $n$，没有给出与 $n$ 无关的 $N$，也没有说明“对一切 $n>N$ 成立”。",
      "kind": "量词错误：把“对所有 $n>N$”降级为“存在某个 $n$”",
      "verdict": "指出“应给出与 $n$ 无关的 $N$，并证对一切 $n>N$ 成立”即算对；若指出“$\\frac1n<\\varepsilon$ 不成立”则算错（在该 $n$ 下它成立）。",
      "sentences": [
       "对任意 $\\varepsilon>0$，",
       "取 $n=\\left\\lceil\\dfrac1\\varepsilon\\right\\rceil+1$，",
       "则 $\\left|\\dfrac{2n+1}{n}-2\\right|=\\dfrac1n<\\varepsilon$，",
       "故 $\\lim_{n\\to\\infty}\\dfrac{2n+1}{n}=2$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-02",
     "type": "find_error",
     "kp": "洛必达法则的适用前提",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to1}\\dfrac{x^{2}+1}{x+1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确解法：$\\lim_{x\\to1}\\dfrac{x^2+1}{x+1}=\\dfrac{1+1}{1+1}=1$。",
      "steps": "指出“不是 $0/0$ 型、不能洛必达、直接代值得 $1$”即算对；只说“答案错”而不指错因，算部分对。",
      "pitfall": "洛必达的第一步永远是“确认 $0/0$ 或 $\\infty/\\infty$”，这一步跳过去就全错。",
      "ref": "同济《高等数学》上册 §3.2"
     },
     "source": "同济·高数上 §3.2",
     "findError": {
      "wrong": "当 $x\\to1$ 时，分子分母都趋于 $2$，属 $\\dfrac00$ 型，由洛必达法则：原式 $=\\lim_{x\\to1}\\dfrac{2x}{1}=2$。",
      "span": "“分子分母都趋于 $2$，属 $\\dfrac00$ 型”这一句：$\\dfrac{2}{2}=1$，**根本不是未定式**，不能使用洛必达法则。",
      "kind": "未验证未定式条件就用洛必达（把 $\\frac22$ 误认为 $\\frac00$）",
      "verdict": "指出“不是 $0/0$ 型、不能洛必达、直接代值得 $1$”即算对；只说“答案错”而不指错因，算部分对。",
      "sentences": [
       "当 $x\\to1$ 时，",
       "分子分母都趋于 $2$，",
       "属 $\\dfrac00$ 型，",
       "由洛必达法则：",
       "原式 $=\\lim_{x\\to1}\\dfrac{2x}{1}=2$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-03",
     "type": "find_error",
     "kp": "极限的四则运算",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{n\\to\\infty}\\left(n+\\left(-n+\\dfrac1n\\right)\\right)$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确解法：原式 $=\\lim_{n\\to\\infty}\\dfrac1n=0$。",
      "steps": "指出“先合并再求极限，不能拆开，且 $\\infty-\\infty$ 是未定式”即算对。",
      "pitfall": "四则运算的前提是“各部分的极限都存在且为有限数”，这条前提最常被漏。",
      "ref": "同济《高等数学》上册 §1.5（极限运算法则）"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "先把括号拆开：原式 $=\\lim_{n\\to\\infty}n+\\lim_{n\\to\\infty}\\left(-n+\\dfrac1n\\right)$。第一个极限趋于 $+\\infty$，第二个趋于 $-\\infty$，于是原式 $=+\\infty-\\infty=0$。",
      "span": "“$=\\lim n+\\lim(-n+\\frac1n)$”这一句：两个极限都不存在（不是有限数），**极限的四则运算法则不能对发散数列使用**；后面的 $\\infty-\\infty=0$ 更是把未定式当成了确定值。",
      "kind": "对发散数列滥用四则运算法则；把未定式 $\\infty-\\infty$ 当作 $0$",
      "verdict": "指出“先合并再求极限，不能拆开，且 $\\infty-\\infty$ 是未定式”即算对。",
      "sentences": [
       "先把括号拆开：",
       "原式 $=\\lim_{n\\to\\infty}n+\\lim_{n\\to\\infty}\\left(-n+\\dfrac1n\\right)$。",
       "第一个极限趋于 $+\\infty$，",
       "第二个趋于 $-\\infty$，",
       "于是原式 $=+\\infty-\\infty=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-04",
     "type": "find_error",
     "kp": "乘积求导法则",
     "difficulty": 1,
     "stem": "下面求 $f(x)=x^{2}\\sin x$ 的导数，过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'(x)=2x\\sin x+x^{2}\\cos x$。",
      "steps": "指出“应用乘积法则，漏掉 $2x\\sin x$ 一项”即算对。",
      "pitfall": "$u'v'$ 只在极特殊情形下才等于 $(uv)'$；必须按法则展开。",
      "ref": "同济《高等数学》上册 §2.2 定理 2"
     },
     "source": "同济·高数上 §2.2",
     "findError": {
      "wrong": "乘积求导时，先把两个因子的导数分别求出：$(x^{2})'=2x$，$(\\sin x)'=\\cos x$。再相乘，得 $f'(x)=2x\\cos x$。",
      "span": "整行都用错了：乘积的导数**不是**“导数的乘积”，应为 $(uv)'=u'v+uv'$。",
      "kind": "法则误用：把 $(uv)'$ 写成 $u'v'$",
      "verdict": "指出“应用乘积法则，漏掉 $2x\\sin x$ 一项”即算对。",
      "sentences": [
       "乘积求导时，",
       "先把两个因子的导数分别求出：",
       "$(x^{2})'=2x$，",
       "$(\\sin x)'=\\cos x$。",
       "再相乘，",
       "得 $f'(x)=2x\\cos x$。"
      ],
      "badIndex": 5,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-05",
     "type": "find_error",
     "kp": "连续与可导",
     "difficulty": 2,
     "stem": "下面判断 $f(x)=|x|$ 在 $x=0$ 处是否可导，过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'_{-}(0)=\\lim_{h\\to0^-}\\dfrac{|h|-0}{h}=-1$，$f'_{+}(0)=1$，二者不等，故不可导。",
      "steps": "指出“需分别算左右导数，得到 $-1$ 与 $1$，故不可导”即算对。",
      "pitfall": "“可导必连续”是正确的，但其逆命题不成立——这是全章最容易被误用的一条。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1",
     "findError": {
      "wrong": "$f(x)=|x|$ 在 $x=0$ 处连续，而连续函数在其定义域内处处可导，故 $f'(0)$ 存在；又因为图像关于 $y$ 轴对称，所以 $f'(0)=0$。",
      "span": "“连续函数处处可导”这一句：连续**推不出**可导。且“图像对称所以导数为 $0$”也没有依据（对称只说明若可导则导数为 $0$）。",
      "kind": "把“连续”当“可导”的充分条件；用几何直观代替左右导数计算",
      "verdict": "指出“需分别算左右导数，得到 $-1$ 与 $1$，故不可导”即算对。",
      "sentences": [
       "$f(x)=|x|$ 在 $x=0$ 处连续，",
       "而连续函数在其定义域内处处可导，",
       "故 $f'(0)$ 存在；",
       "又因为图像关于 $y$ 轴对称，",
       "所以 $f'(0)=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-06",
     "type": "find_error",
     "kp": "极限的保序性",
     "difficulty": 2,
     "stem": "下面由 $a_n=\\dfrac1n>0$ 推出极限符号的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\lim\\dfrac1n=0$，恰好取等号。",
      "steps": "指出“应得 $\\ge0$，反例 $1/n$ 的极限为 $0$”即算对。",
      "pitfall": "保序性：$a_n\\le b_n\\Rightarrow \\lim a_n\\le\\lim b_n$；若把 $\\le$ 换成 $<$，一般不对。",
      "ref": "同济《高等数学》上册 §1.2（保号性/保序性）"
     },
     "source": "同济·高数上 §1.2",
     "findError": {
      "wrong": "因为对每个 $n$ 都有 $a_n=\\dfrac1n>0$，所以 $\\lim_{n\\to\\infty}a_n>0$。",
      "span": "“所以极限 $>0$”这一句：由 $a_n>0$ 取极限只能得到 $\\lim a_n\\ge0$，等号可以成立。",
      "kind": "把严格不等式直接传到极限上（保序性只保证“$\\ge$”）",
      "verdict": "指出“应得 $\\ge0$，反例 $1/n$ 的极限为 $0$”即算对。",
      "sentences": [
       "因为对每个 $n$ 都有 $a_n=\\dfrac1n>0$，",
       "所以 $\\lim_{n\\to\\infty}a_n>0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-07",
     "type": "find_error",
     "kp": "中值定理的条件",
     "difficulty": 3,
     "stem": "下面在 $[-1,1]$ 上对 $f(x)=\\dfrac1x$ 使用拉格朗日中值定理的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确做法：先检验 $f\\in C[-1,1]$，不满足就**不能**用该定理；此事例正说明条件不可省。",
      "steps": "指出“$1/x$ 在 $0$ 处不连续，定理失效”即算对；若只指出“$\\xi^2=-1$ 无解”则未抓到根因。",
      "pitfall": "套公式前先核对三个条件：闭区间连续、开区间可导。",
      "ref": "同济《高等数学》上册 §3.1 定理 2"
     },
     "source": "同济·高数上 §3.1",
     "findError": {
      "wrong": "由拉格朗日中值定理，存在 $\\xi\\in(-1,1)$ 使 $\\dfrac{f(1)-f(-1)}{1-(-1)}=f'(\\xi)$，即 $\\dfrac{1-(-1)}{2}=\\dfrac{-1}{\\xi^{2}}$，得 $\\xi^{2}=-1$；虽无实根，但定理仍保证这样的 $\\xi$ 存在。",
      "span": "前提就不成立：$f(x)=\\dfrac1x$ 在 $x=0$ 处**无定义、不连续**，不满足“闭区间连续”这一条件，定理不能使用。（此后推出的 $\\xi^2=-1$ 恰好是条件失效的信号。）",
      "kind": "忽略定理条件（闭区间连续）就套用结论",
      "verdict": "指出“$1/x$ 在 $0$ 处不连续，定理失效”即算对；若只指出“$\\xi^2=-1$ 无解”则未抓到根因。",
      "sentences": [
       "由拉格朗日中值定理，",
       "存在 $\\xi\\in(-1,1)$ 使 $\\dfrac{f(1)-f(-1)}{1-(-1)}=f'(\\xi)$，",
       "即 $\\dfrac{1-(-1)}{2}=\\dfrac{-1}{\\xi^{2}}$，",
       "得 $\\xi^{2}=-1$；",
       "虽无实根，",
       "但定理仍保证这样的 $\\xi$ 存在。"
      ],
      "badIndex": 2,
      "badKind": "whole"
     }
    },
    {
     "id": "A5-08",
     "type": "find_error",
     "kp": "等价无穷小的使用范围",
     "difficulty": 3,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{\\sin x-x}{x^{3}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\sin x-x=-\\dfrac{x^{3}}{6}+o(x^{3})$，故原极限为 $-\\dfrac16$。",
      "steps": "指出“加减法不能直接替换，需展开到同阶（$\\sin x=x-\\frac{x^3}{6}+o(x^3)$）”即算对。",
      "pitfall": "$\\sin x\\sim x$ 只说“比值趋于 1”，不包含差值的信息；减法必须看更高阶。",
      "ref": "裴礼文《数学分析中的典型问题与方法》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4",
     "findError": {
      "wrong": "当 $x\\to0$ 时 $\\sin x\\sim x$，故 $\\sin x-x\\sim x-x=0$，从而原式 $=0$。",
      "span": "“$\\sin x\\sim x$，故 $\\sin x-x\\sim0$”这一句：等价无穷小替换只适用于**乘除**，在加减中直接替换会丢掉高阶项。",
      "kind": "加减法中滥用等价无穷小替换",
      "verdict": "指出“加减法不能直接替换，需展开到同阶（$\\sin x=x-\\frac{x^3}{6}+o(x^3)$）”即算对。",
      "sentences": [
       "当 $x\\to0$ 时 $\\sin x\\sim x$，",
       "故 $\\sin x-x\\sim x-x=0$，",
       "从而原式 $=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-09",
     "type": "find_error",
     "kp": "导数的定义",
     "difficulty": 3,
     "stem": "下面用对称差商判断 $f(x)=|x|$ 在 $0$ 处可导的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'_{-}(0)=-1$，$f'_{+}(0)=1$，不相等，故不可导。对称差商存在的函数也可能不可导。",
      "steps": "指出“须用左右导数分别验证，得 $-1$ 与 $1$，故不可导”即算对。",
      "pitfall": "凡“先假设导数存在再用某种平均变化率求值”的写法，都要回头检查存在性。",
      "ref": "华师《数学分析》上册 §3.1"
     },
     "source": "华师·数分上 §3.1",
     "findError": {
      "wrong": "$f'(0)=\\lim_{h\\to0}\\dfrac{f(h)-f(-h)}{2h}=\\lim_{h\\to0}\\dfrac{|h|-|-h|}{2h}=0$，故 $f'(0)=0$。",
      "span": "“$f'(0)=\\lim\\dfrac{f(h)-f(-h)}{2h}$”这一句：导数的定义是 $\\lim\\dfrac{f(0+h)-f(0)}{h}$，对称差商只是在**导数存在时**才等于导数，不能用来判定可导性。",
      "kind": "用对称差商冒充导数定义（存在性未验证就套用等式）",
      "verdict": "指出“须用左右导数分别验证，得 $-1$ 与 $1$，故不可导”即算对。",
      "sentences": [
       "$f'(0)=\\lim_{h\\to0}\\dfrac{f(h)-f(-h)}{2h}=\\lim_{h\\to0}\\dfrac{|h|-|-h|}{2h}=0$，",
       "故 $f'(0)=0$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-10",
     "type": "find_error",
     "kp": "导数符号与单调性",
     "difficulty": 2,
     "stem": "下面由 $f'(x)\\ge0$ 推出严格单调的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'\\ge0\\Rightarrow f$ 单调不减；若另有 $f'$ 不在任何子区间恒为 $0$，才是严格递增。",
      "steps": "指出“应得单调不减，反例是常函数”即算对。",
      "pitfall": "反例 $f(x)\\equiv c$：$f'=0\\ge0$，但不严格递增。",
      "ref": "同济《高等数学》上册 §3.3（单调性判定）"
     },
     "source": "同济·高数上 §3.3",
     "findError": {
      "wrong": "因为对一切 $x\\in(a,b)$ 有 $f'(x)\\ge0$，所以 $f$ 在 $(a,b)$ 上严格单调递增。",
      "span": "“所以严格单调递增”这一句：$f'\\ge0$ 只能推出**单调不减**；要严格递增还需 $f'$ 在任意子区间上不恒为零。",
      "kind": "把“单调不减”加强成“严格单调递增”",
      "verdict": "指出“应得单调不减，反例是常函数”即算对。",
      "sentences": [
       "因为对一切 $x\\in(a,b)$ 有 $f'(x)\\ge0$，",
       "所以 $f$ 在 $(a,b)$ 上严格单调递增。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-11",
     "type": "find_error",
     "kp": "极限的四则运算",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{n\\to\\infty}n\\cdot\\dfrac{1}{n^{2}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$n\\cdot\\dfrac{1}{n^{2}}=\\dfrac1n\\to0$，这是先化简再取极限，而不是拆极限。",
      "steps": "指出“$\\lim n$ 不存在，不能拆，应先化简为 $1/n$”即算对。注意：结论 $0$ 碰巧是对的。",
      "pitfall": "“答案对”不等于“过程对”，这类错误在答辩时最容易被追问。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "由极限的乘法法则，把它拆成两个极限之积：$\\lim_{n\\to\\infty}n$ 与 $\\lim_{n\\to\\infty}\\dfrac{1}{n^{2}}$；前者为 $+\\infty$，后者为 $0$，故原式 $=0$。",
      "span": "“把它拆成两个极限之积”这一句：$\\lim n$ 不存在，乘法法则要求两个极限都存在且有限。",
      "kind": "对不存在的极限使用四则运算法则",
      "verdict": "指出“$\\lim n$ 不存在，不能拆，应先化简为 $1/n$”即算对。注意：结论 $0$ 碰巧是对的。",
      "sentences": [
       "由极限的乘法法则，",
       "把它拆成两个极限之积：",
       "$\\lim_{n\\to\\infty}n$ 与 $\\lim_{n\\to\\infty}\\dfrac{1}{n^{2}}$；",
       "前者为 $+\\infty$，",
       "后者为 $0$，",
       "故原式 $=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-12",
     "type": "find_error",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^{2}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$1-\\cos x\\sim\\dfrac{x^{2}}{2}$，故原极限为 $\\dfrac12$。",
      "steps": "指出“$1-\\cos x\\sim\\frac{x^2}{2}$，极限应为 $\\frac12$”即算对。",
      "pitfall": "$1-\\cos x$ 是二阶无穷小，和 $x$ 不同阶，这是最常被记错的一个。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7",
     "findError": {
      "wrong": "当 $x\\to0$ 时，$1-\\cos x$ 与 $x$ 都是无穷小，且 $1-\\cos x\\sim x$。代入得 $\\lim\\dfrac{x}{x^{2}}=\\lim\\dfrac1x=+\\infty$。",
      "span": "“$1-\\cos x\\sim x$”这一句：正确结论是 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$，阶数弄错了。",
      "kind": "等价无穷小记错（把二阶记成一阶）",
      "verdict": "指出“$1-\\cos x\\sim\\frac{x^2}{2}$，极限应为 $\\frac12$”即算对。",
      "sentences": [
       "当 $x\\to0$ 时，",
       "$1-\\cos x$ 与 $x$ 都是无穷小，",
       "且 $1-\\cos x\\sim x$。",
       "代入得 $\\lim\\dfrac{x}{x^{2}}=\\lim\\dfrac1x=+\\infty$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-13",
     "type": "find_error",
     "kp": "商的极限法则",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{\\sin x}{x^{2}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\dfrac{\\sin x}{x^{2}}=\\dfrac{\\sin x}{x}\\cdot\\dfrac1x\\to1\\cdot\\infty$，即无界、极限不存在（两侧异号）。",
      "steps": "指出“先化简为 $\\frac{\\sin x}{x}\\cdot\\frac1x$，再用已知极限”即算对。",
      "pitfall": "$\\frac00$ 只是“未定式”，不是结论；先化简再判断。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "由商的极限法则，原式 $=\\dfrac{\\lim_{x\\to0}\\sin x}{\\lim_{x\\to0}x^{2}}=\\dfrac{0}{0}$；分母极限为 $0$，故该极限不存在。",
      "span": "“$=\\dfrac{\\lim\\sin x}{\\lim x^{2}}$”这一句：商的法则要求分母极限不为零，此处分母趋于 $0$，法则不适用。",
      "kind": "分母极限为 0 时仍套用商的极限法则",
      "verdict": "指出“先化简为 $\\frac{\\sin x}{x}\\cdot\\frac1x$，再用已知极限”即算对。",
      "sentences": [
       "由商的极限法则，",
       "原式 $=\\dfrac{\\lim_{x\\to0}\\sin x}{\\lim_{x\\to0}x^{2}}=\\dfrac{0}{0}$；",
       "分母极限为 $0$，",
       "故该极限不存在。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-14",
     "type": "find_error",
     "kp": "未定式",
     "difficulty": 1,
     "stem": "下面求 $\\lim_{x\\to2}\\dfrac{x^{2}-4}{x-2}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\dfrac{x^{2}-4}{x-2}=x+2\\to4$。",
      "steps": "指出“应约去 $x-2$，得 $x+2\\to4$”即算对。",
      "pitfall": "“代入得 $\\frac00$”只说明该点无定义，不说明极限不存在。",
      "ref": "同济《高等数学》上册 §1.3"
     },
     "source": "同济·高数上 §1.3",
     "findError": {
      "wrong": "把 $x=2$ 代入，分子分母都是 $0$，即 $\\dfrac00$；分母为零时分式无意义，故该极限不存在。",
      "span": "“故该极限不存在”这一句：$\\frac00$ 是未定式，说明需要化简，而不是不存在。",
      "kind": "把未定式当成“极限不存在”",
      "verdict": "指出“应约去 $x-2$，得 $x+2\\to4$”即算对。",
      "sentences": [
       "把 $x=2$ 代入，",
       "分子分母都是 $0$，",
       "即 $\\dfrac00$；",
       "分母为零时分式无意义，",
       "故该极限不存在。"
      ],
      "badIndex": 4,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-15",
     "type": "find_error",
     "kp": "无穷小的阶",
     "difficulty": 2,
     "stem": "下面判断无穷小阶数的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$x^{2}$ 是 $x$ 的高阶无穷小，记作 $x^{2}=o(x)$。",
      "steps": "指出“比为 $0$ 是高阶，$x^2=o(x)$”即算对。",
      "pitfall": "阶的比较看比值：$0$ 高阶、非零常数同阶、$\\infty$ 低阶。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7",
     "findError": {
      "wrong": "当 $x\\to0$ 时，$\\lim\\dfrac{x^{2}}{x}=\\lim x=0$；比值为 $0$，说明两者量级相同，故 $x^{2}$ 与 $x$ 是同阶无穷小。",
      "span": "“比值为 $0$，说明量级相同”这一句：比为 $0$ 说明分子是分母的**高阶**无穷小，同阶要求比值为非零常数。",
      "kind": "把“比为 0”判成“同阶”",
      "verdict": "指出“比为 $0$ 是高阶，$x^2=o(x)$”即算对。",
      "sentences": [
       "当 $x\\to0$ 时，",
       "$\\lim\\dfrac{x^{2}}{x}=\\lim x=0$；",
       "比值为 $0$，",
       "说明两者量级相同，",
       "故 $x^{2}$ 与 $x$ 是同阶无穷小。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-16",
     "type": "find_error",
     "kp": "分段函数的连续性",
     "difficulty": 2,
     "stem": "设 $f(x)=\\begin{cases}x^{2},&x<1\\\\2x,&x\\ge1\\end{cases}$，下面判断其在 $x=1$ 连续的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\lim_{x\\to1^-}f=1$，$\\lim_{x\\to1^+}f=2$，左右极限不等，$x=1$ 为跳跃间断点。",
      "steps": "指出“左极限为 $1$、右极限为 $2$，不等，故是跳跃间断点”即算对。",
      "pitfall": "分段函数的“接缝”永远是检查重点。",
      "ref": "同济《高等数学》上册 §1.8"
     },
     "source": "同济·高数上 §1.8",
     "findError": {
      "wrong": "$x<1$ 时 $f=x^{2}$ 是多项式，$x\\ge1$ 时 $f=2x$ 也是多项式，多项式处处连续；所以 $f$ 在 $x=1$ 处连续。",
      "span": "“所以 $f$ 在 $x=1$ 处连续”这一句：分段点的连续性必须用左右极限验证，两段各自连续不能保证拼起来连续。",
      "kind": "用“各段连续”代替“分段点连续”",
      "verdict": "指出“左极限为 $1$、右极限为 $2$，不等，故是跳跃间断点”即算对。",
      "sentences": [
       "$x<1$ 时 $f=x^{2}$ 是多项式，",
       "$x\\ge1$ 时 $f=2x$ 也是多项式，",
       "多项式处处连续；",
       "所以 $f$ 在 $x=1$ 处连续。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-17",
     "type": "find_error",
     "kp": "洛必达法则的失效",
     "difficulty": 3,
     "stem": "下面求 $\\lim_{x\\to\\infty}\\dfrac{x+\\sin x}{x}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$1+\\dfrac{\\sin x}{x}\\to1+0=1$，极限存在。",
      "steps": "指出“应改写为 $1+\\frac{\\sin x}{x}\\to1$”即算对。",
      "pitfall": "洛必达是充分条件，不满足时原极限仍可能很好算——先看看能不能直接变形。",
      "ref": "同济《高等数学》上册 §3.2"
     },
     "source": "同济·高数上 §3.2",
     "findError": {
      "wrong": "该式为 $\\dfrac{\\infty}{\\infty}$ 型，由洛必达法则，原式 $=\\lim_{x\\to\\infty}\\dfrac{1+\\cos x}{1}$；而 $\\cos x$ 在无穷远处没有极限，故原极限不存在。",
      "span": "“故原极限不存在”这一句：导数之比没有极限，只能说明**洛必达失效**，不能推出原极限不存在。",
      "kind": "把“洛必达失效”当成“原极限不存在”",
      "verdict": "指出“应改写为 $1+\\frac{\\sin x}{x}\\to1$”即算对。",
      "sentences": [
       "该式为 $\\dfrac{\\infty}{\\infty}$ 型，",
       "由洛必达法则，",
       "原式 $=\\lim_{x\\to\\infty}\\dfrac{1+\\cos x}{1}$；",
       "而 $\\cos x$ 在无穷远处没有极限，",
       "故原极限不存在。"
      ],
      "badIndex": 4,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-18",
     "type": "find_error",
     "kp": "导数的定义",
     "difficulty": 2,
     "stem": "下面求 $f(x)=x^{2}$ 在 $x=3$ 处导数的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'(x)=2x$，故 $f'(3)=6$；等价地 $\\lim_{h\\to0}\\frac{(3+h)^2-9}{h}=6$。",
      "steps": "指出“应取 $f'(3)=\\lim_{h\\to0}\\frac{f(3+h)-f(3)}{h}=6$”即算对。",
      "pitfall": "导数定义里必须“动一个点、靠近另一个点”，不能跨到另一个固定点。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1",
     "findError": {
      "wrong": "由导数的定义，$f'(3)=\\dfrac{f(3)-f(0)}{3-0}=\\dfrac{9-0}{3}=3$。",
      "span": "“$f'(3)=\\frac{f(3)-f(0)}{3-0}$”这一句：这是 $[0,3]$ 上的**平均变化率**，不是 $x=3$ 处的导数。",
      "kind": "用割线斜率代替切线斜率",
      "verdict": "指出“应取 $f'(3)=\\lim_{h\\to0}\\frac{f(3+h)-f(3)}{h}=6$”即算对。",
      "sentences": [
       "由导数的定义，",
       "$f'(3)=\\dfrac{f(3)-f(0)}{3-0}=\\dfrac{9-0}{3}=3$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-19",
     "type": "find_error",
     "kp": "复合函数求导",
     "difficulty": 1,
     "stem": "下面求 $y=\\sin(x^{2})$ 的导数，过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$y'=\\cos(x^{2})\\cdot2x=2x\\cos(x^{2})$。",
      "steps": "指出“应为 $y'=2x\\cos(x^{2})$”即算对。",
      "pitfall": "$\\sin(x^2)$ 与 $\\sin^2x$ 的求导完全不同，先看清内层是谁。",
      "ref": "同济《高等数学》上册 §2.2"
     },
     "source": "同济·高数上 §2.2",
     "findError": {
      "wrong": "由 $(\\sin u)'=\\cos u$，把 $u=x^{2}$ 代入，得 $y'=\\cos(x^{2})$。",
      "span": "“得 $y'=\\cos(x^{2})$”这一句：链式法则要求再乘内层导数 $(x^{2})'=2x$。",
      "kind": "漏乘内层导数",
      "verdict": "指出“应为 $y'=2x\\cos(x^{2})$”即算对。",
      "sentences": [
       "由 $(\\sin u)'=\\cos u$，",
       "把 $u=x^{2}$ 代入，",
       "得 $y'=\\cos(x^{2})$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-20",
     "type": "find_error",
     "kp": "隐函数求导",
     "difficulty": 2,
     "stem": "由 $x^{2}+y^{2}=1$ 求 $y'$，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$2x+2yy'=0\\Rightarrow y'=-\\dfrac{x}{y}$。",
      "steps": "指出“应得 $y'=-\\frac{x}{y}$”即算对。",
      "pitfall": "可以用具体点验证符号：$(1,0)$ 处切线竖直、$(0,1)$ 处切线水平，符号错一眼能看出。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4",
     "findError": {
      "wrong": "两边对 $x$ 求导得 $2x+2yy'=0$，移项得 $2yy'=2x$，故 $y'=\\dfrac{x}{y}$。",
      "span": "“移项得 $2yy'=2x$”这一句：应为 $2yy'=-2x$，符号弄错了。",
      "kind": "移项时丢失负号",
      "verdict": "指出“应得 $y'=-\\frac{x}{y}$”即算对。",
      "sentences": [
       "两边对 $x$ 求导得 $2x+2yy'=0$，",
       "移项得 $2yy'=2x$，",
       "故 $y'=\\dfrac{x}{y}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-21",
     "type": "find_error",
     "kp": "闭区间上的最值",
     "difficulty": 2,
     "stem": "求 $f(x)=x^{3}-3x$ 在 $[0,2]$ 上的最大值，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f(0)=0$，$f(1)=-2$，$f(2)=2$，故最大值为 $2$，在 $x=2$ 处取得。",
      "steps": "指出“要比较 $f(0),f(1),f(2)$，最大值为 $2$（在 $x=2$ 处）”即算对。",
      "pitfall": "驻点只是“候选”，端点也是候选，闭区间上两者都要看。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4",
     "findError": {
      "wrong": "$f'(x)=3x^{2}-3$，令其为 $0$ 得 $x=\\pm1$；取区间内的 $x=1$，故最大值为 $f(1)=-2$。",
      "span": "“故最大值为 $f(1)$”这一句：求闭区间最值必须把驻点值与端点值一起比较，$f(2)=2>-2$。",
      "kind": "只比较驻点、漏掉端点",
      "verdict": "指出“要比较 $f(0),f(1),f(2)$，最大值为 $2$（在 $x=2$ 处）”即算对。",
      "sentences": [
       "$f'(x)=3x^{2}-3$，",
       "令其为 $0$ 得 $x=\\pm1$；",
       "取区间内的 $x=1$，",
       "故最大值为 $f(1)=-2$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-22",
     "type": "find_error",
     "kp": "最值定理的适用范围",
     "difficulty": 3,
     "stem": "下面求 $f(x)=x$ 在开区间 $(0,1)$ 上最大值的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f$ 在 $(0,1)$ 上无最大值、无最小值，只有上确界 $1$ 与下确界 $0$（都取不到）。",
      "steps": "指出“开区间上不保证取到最值，本题无最大值”即算对。",
      "pitfall": "定理的条件不是摆设：把开区间当闭区间，结论就崩了。",
      "ref": "同济《高等数学》上册 §1.10"
     },
     "source": "同济·高数上 §1.10",
     "findError": {
      "wrong": "$f(x)=x$ 在 $(0,1)$ 上连续，由闭区间上连续函数的最值定理，它一定能取到最大值；又 $f$ 单调递增，故最大值在 $x=1$ 处取得，为 $1$。",
      "span": "“由最值定理”这一句：最值定理要求**闭区间**，$(0,1)$ 不是闭区间；而 $x=1$ 根本不在定义域内。",
      "kind": "把最值定理的条件（闭区间）丢掉",
      "verdict": "指出“开区间上不保证取到最值，本题无最大值”即算对。",
      "sentences": [
       "$f(x)=x$ 在 $(0,1)$ 上连续，",
       "由闭区间上连续函数的最值定理，",
       "它一定能取到最大值；",
       "又 $f$ 单调递增，",
       "故最大值在 $x=1$ 处取得，",
       "为 $1$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-23",
     "type": "find_error",
     "kp": "幂指型未定式",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to0}(1+x)^{1/x}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\ln$ 后 $\\dfrac{\\ln(1+x)}{x}\\to1$，故原式 $=e$。",
      "steps": "指出“应取对数或化为 $e^{\\frac{\\ln(1+x)}{x}}$”即算对。",
      "pitfall": "$1^\\infty$、$0^0$、$\\infty^0$ 都是未定式，必须先取对数。",
      "ref": "同济《高等数学》上册 §1.6"
     },
     "source": "同济·高数上 §1.6",
     "findError": {
      "wrong": "当 $x\\to0$ 时 $1+x\\to1$，指数 $\\dfrac1x\\to\\infty$；而 $1$ 的任何次幂都是 $1$，故原极限为 $1$。",
      "span": "“$1$ 的任何次幂都是 $1$”这一句：底数趋于 $1$、指数趋于 $\\infty$ 是 $1^{\\infty}$ 型**未定式**，不能直接代入。",
      "kind": "把 $1^{\\infty}$ 型未定式当作 $1$",
      "verdict": "指出“应取对数或化为 $e^{\\frac{\\ln(1+x)}{x}}$”即算对。",
      "sentences": [
       "当 $x\\to0$ 时 $1+x\\to1$，",
       "指数 $\\dfrac1x\\to\\infty$；",
       "而 $1$ 的任何次幂都是 $1$，",
       "故原极限为 $1$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-24",
     "type": "find_error",
     "kp": "幂指函数求导",
     "difficulty": 3,
     "stem": "下面求 $y=x^{x}\\ (x>0)$ 的导数，过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$y'=x^{x}(\\ln x+1)$（由 $y'/y=\\ln x+1$ 得到）。",
      "steps": "指出“应取对数：$\\ln y=x\\ln x$，再求导得 $y'=x^{x}(\\ln x+1)$”即算对。",
      "pitfall": "看到“底数变量、指数变量”就想到取对数，这是标准解法。",
      "ref": "同济《高等数学》上册 §2.2 例"
     },
     "source": "同济·高数上 §2.2",
     "findError": {
      "wrong": "由幂函数求导公式 $(x^{n})'=nx^{n-1}$，把指数 $x$ 看作 $n$，得 $y'=x\\cdot x^{x-1}=x^{x}$。",
      "span": "“把指数 $x$ 看作 $n$”这一句：$x^{x}$ 的底数与指数都含 $x$，不是幂函数，不能套那个公式。",
      "kind": "幂指函数误用幂函数公式",
      "verdict": "指出“应取对数：$\\ln y=x\\ln x$，再求导得 $y'=x^{x}(\\ln x+1)$”即算对。",
      "sentences": [
       "由幂函数求导公式 $(x^{n})'=nx^{n-1}$，",
       "把指数 $x$ 看作 $n$，",
       "得 $y'=x\\cdot x^{x-1}=x^{x}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A5-25",
     "type": "find_error",
     "kp": "可导与连续的逻辑",
     "difficulty": 2,
     "stem": "下面关于“$f$ 在 $x_0$ 可导”的推理有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：只能由可导推连续；要证可导必须回到定义或求导法则。",
      "steps": "指出“连续是可导的必要条件而非充分条件”即算对。",
      "pitfall": "“可导 ⇒ 连续”是对的，“连续 ⇒ 可导”是错的，方向不能反。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1",
     "findError": {
      "wrong": "已知 $f$ 在 $x_0$ 处可导，由“可导必连续”得 $f$ 在 $x_0$ 处连续；又由“连续函数在定义域内可导”，故 $f$ 在 $x_0$ 处可导，从而可以对其求导。",
      "span": "“又由‘连续函数在定义域内可导’”这一句：连续推不出可导（如 $|x|$ 在 $0$ 处），这里是循环论证。",
      "kind": "把“可导 ⇒ 连续”反过来用，构成循环论证",
      "verdict": "指出“连续是可导的必要条件而非充分条件”即算对。",
      "sentences": [
       "已知 $f$ 在 $x_0$ 处可导，",
       "由“可导必连续”得 $f$ 在 $x_0$ 处连续；",
       "又由“连续函数在定义域内可导”，",
       "故 $f$ 在 $x_0$ 处可导，",
       "从而可以对其求导。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    }
   ]
  },
  {
   "id": "B1",
   "track": "la",
   "name": "性质选择题",
   "desc": "行列式与矩阵的基本性质",
   "questions": [
    {
     "id": "B1-01",
     "type": "single",
     "kp": "行列式的转置性质",
     "difficulty": 1,
     "stem": "设 $A$ 为 $n$ 阶方阵，则 $|A^{\\mathrm T}|$ 与 $|A|$ 的关系是（　）",
     "options": [
      {
       "label": "A",
       "text": "$|A^{\\mathrm T}|=|A|$"
      },
      {
       "label": "B",
       "text": "$|A^{\\mathrm T}|=-|A|$"
      },
      {
       "label": "C",
       "text": "$|A^{\\mathrm T}|=|A|^{n-1}$"
      },
      {
       "label": "D",
       "text": "没有确定关系"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "行列式与其转置行列式相等：$|A^{\\mathrm T}|=|A|$。",
      "steps": "按行展开与按列展开的代数余子式结构相同，故数值相等。",
      "pitfall": "误以为转置会变号（变号只在交换两行时发生）。",
      "ref": "同济《线性代数》§1.2 性质 1"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-02",
     "type": "single",
     "kp": "行列式的换行性质",
     "difficulty": 1,
     "stem": "将 $n$ 阶行列式 $|A|$ 的任意两行互换，所得行列式等于（　）",
     "options": [
      {
       "label": "A",
       "text": "$|A|$"
      },
      {
       "label": "B",
       "text": "$-|A|$"
      },
      {
       "label": "C",
       "text": "$n|A|$"
      },
      {
       "label": "D",
       "text": "$|A|^{-1}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "互换两行，行列式变号。",
      "steps": "由行列式的交错性（反对称性）直接得到。",
      "pitfall": "把“换行变号”和“某行乘 $k$”混淆。",
      "ref": "同济《线性代数》§1.2 性质 2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-03",
     "type": "single",
     "kp": "行列式的倍乘性质",
     "difficulty": 1,
     "stem": "若 $|A|=5$，将 $A$ 的某一行所有元素乘以 $2$ 得 $B$，则 $|B|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$5$"
      },
      {
       "label": "B",
       "text": "$10$"
      },
      {
       "label": "C",
       "text": "$20$"
      },
      {
       "label": "D",
       "text": "$2^{n}\\cdot5$，$n$ 未知无法确定"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "某一行乘 $k$，行列式乘 $k$（只乘一行，不是整个矩阵）。",
      "steps": "$|B|=2|A|=10$。",
      "pitfall": "与 $|kA|=k^{n}|A|$ 混淆——那是**每行都乘 $k$** 的情形。",
      "ref": "同济《线性代数》§1.2 性质 3"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-04",
     "type": "single",
     "kp": "行列式的乘法性质",
     "difficulty": 1,
     "stem": "设 $A,B$ 均为 $n$ 阶方阵，则 $|AB|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$|A|+|B|$"
      },
      {
       "label": "B",
       "text": "$|A|\\cdot|B|$"
      },
      {
       "label": "C",
       "text": "$|A|^{n}|B|$"
      },
      {
       "label": "D",
       "text": "$|A|-|B|$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|AB|=|A||B|$（同阶方阵）。",
      "steps": "利用初等变换可把 $A$ 化为三角阵，逐次提取因子即得。",
      "pitfall": "与 $|A+B|$ 混淆：$|A+B|$ 一般**不等于** $|A|+|B|$。",
      "ref": "同济《线性代数》§1.2 性质 5"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-05",
     "type": "single",
     "kp": "数乘矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=2$，则 $|3A|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$6$"
      },
      {
       "label": "B",
       "text": "$18$"
      },
      {
       "label": "C",
       "text": "$54$"
      },
      {
       "label": "D",
       "text": "$24$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "$|kA|=k^{n}|A|$（$n$ 为阶数）。",
      "steps": "$3A$ 的每一行都乘了 $3$，共 $3$ 行，故 $|3A|=3^{3}\\cdot2=54$。",
      "pitfall": "只乘一次 $3$，答成 $6$。数乘是“每行都乘”。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-06",
     "type": "single",
     "kp": "行列式为零的判定",
     "difficulty": 1,
     "stem": "若 $n$ 阶行列式中有两行完全相同，则其值为（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "等于该行元素的平方和"
      },
      {
       "label": "D",
       "text": "不确定，与其余各行有关"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两行相同（或成比例），行列式为 $0$。",
      "steps": "互换这两行后行列式变号，但行列式本身不变，故 $|A|=-|A|$，得 $|A|=0$。",
      "pitfall": "以为要注意其余行；只要存在这种线性相关的两行，值必为 $0$。",
      "ref": "同济《线性代数》§1.2 性质 2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-07",
     "type": "single",
     "kp": "三角行列式",
     "difficulty": 1,
     "stem": "上三角行列式的值等于（　）",
     "options": [
      {
       "label": "A",
       "text": "主对角线上元素之和"
      },
      {
       "label": "B",
       "text": "主对角线上元素之积"
      },
      {
       "label": "C",
       "text": "所有元素之和"
      },
      {
       "label": "D",
       "text": "副对角线元素之积"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "三角行列式等于主对角线元素之积。",
      "steps": "按第一列（或第一行）反复展开即可。",
      "pitfall": "把“之积”记成“之和”。",
      "ref": "同济《线性代数》§1.3 例"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B1-08",
     "type": "single",
     "kp": "伴随矩阵",
     "difficulty": 2,
     "stem": "设 $A$ 为 $n$ 阶方阵，$A^{*}$ 为其伴随矩阵，则 $AA^{*}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$A$"
      },
      {
       "label": "B",
       "text": "$|A|E$"
      },
      {
       "label": "C",
       "text": "$E$"
      },
      {
       "label": "D",
       "text": "$|A|^{n-1}E$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$AA^{*}=A^{*}A=|A|E$。",
      "steps": "由代数余子式的展开定理：$\\sum a_{ik}A_{jk}$ 当 $i=j$ 时为 $|A|$，否则为 $0$。",
      "pitfall": "与 $|A^{*}|=|A|^{n-1}$ 混淆（一个是矩阵等式，一个是数值）。",
      "ref": "同济《线性代数》§2.2 伴随矩阵"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-09",
     "type": "single",
     "kp": "可逆的充要条件",
     "difficulty": 1,
     "stem": "$n$ 阶方阵 $A$ 可逆的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$|A|=0$"
      },
      {
       "label": "B",
       "text": "$|A|\\ne0$"
      },
      {
       "label": "C",
       "text": "$A$ 的元素均非零"
      },
      {
       "label": "D",
       "text": "$A$ 为上三角矩阵"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$A$ 可逆 $\\iff |A|\\ne0$。",
      "steps": "若 $|A|\\ne0$，取 $A^{-1}=\\dfrac{1}{|A|}A^{*}$；反之若可逆，由 $|A||A^{-1}|=|E|=1$ 得 $|A|\\ne0$。",
      "pitfall": "把“元素非零”当可逆条件；元素全非零也可能行列式为 $0$。",
      "ref": "同济《线性代数》§2.2 定理"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-10",
     "type": "single",
     "kp": "矩阵的秩与可逆",
     "difficulty": 1,
     "stem": "设 $A$ 为 $n$ 阶方阵，则 $r(A)=n$ 是 $A$ 可逆的（　）",
     "options": [
      {
       "label": "A",
       "text": "充分不必要条件"
      },
      {
       "label": "B",
       "text": "必要不充分条件"
      },
      {
       "label": "C",
       "text": "充要条件"
      },
      {
       "label": "D",
       "text": "既非充分也非必要"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "$n$ 阶方阵满秩 $\\iff$ 可逆 $\\iff$ $|A|\\ne0$。",
      "steps": "满秩说明行（列）向量组线性无关，从而 $|A|\\ne0$，可逆；反之亦然。",
      "pitfall": "把“满秩”与“行列式非零”当成两个独立条件，其实二者等价。",
      "ref": "同济《线性代数》§3.2（秩与可逆）"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B1-11",
     "type": "single",
     "kp": "行列式按列展开",
     "difficulty": 1,
     "stem": "$n$ 阶行列式（　）",
     "options": [
      {
       "label": "A",
       "text": "只能按第一行展开"
      },
      {
       "label": "B",
       "text": "只能按行展开，不能按列"
      },
      {
       "label": "C",
       "text": "可以按任意一行或任意一列展开"
      },
      {
       "label": "D",
       "text": "只能按主对角线展开"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "行列式按行（列）展开定理：$|A|=\\sum_{k=1}^{n}a_{ik}A_{ik}=\\sum_{k=1}^{n}a_{kj}A_{kj}$。",
      "steps": "由 $|A|=|A^{\\mathrm T}|$，按列展开等价于对转置按行展开。",
      "pitfall": "以为只有第一行能展开，导致计算绕远路。",
      "ref": "同济《线性代数》§1.3 定理"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B1-12",
     "type": "single",
     "kp": "行列式为零的判定",
     "difficulty": 1,
     "stem": "若 $n$ 阶行列式有一行元素全为零，则该行列式（　）",
     "options": [
      {
       "label": "A",
       "text": "等于 $0$"
      },
      {
       "label": "B",
       "text": "等于 $1$"
      },
      {
       "label": "C",
       "text": "等于该行元素个数"
      },
      {
       "label": "D",
       "text": "与其余各行有关，不能确定"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "某行全为零，按该行展开各项均为 $0$。",
      "steps": "$|A|=\\sum 0\\cdot A_{ij}=0$。",
      "pitfall": "以为还要看别的行；只要存在零行，行列式必为 $0$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B1-13",
     "type": "single",
     "kp": "行列式的乘法性质",
     "difficulty": 2,
     "stem": "设 $A$ 为 $n$ 阶方阵，$k$ 为正整数，则 $|A^{k}|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$k|A|$"
      },
      {
       "label": "B",
       "text": "$|A|^{k}$"
      },
      {
       "label": "C",
       "text": "$|A|$"
      },
      {
       "label": "D",
       "text": "$k^{n}|A|$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A^{k}|=|A|^{k}$（行列式的乘法性质反复使用）。",
      "steps": "$|A^2|=|A||A|=|A|^2$，归纳得 $|A^k|=|A|^k$。",
      "pitfall": "与 $|kA|=k^{n}|A|$ 混淆：一个是矩阵的幂，一个是数乘。",
      "ref": "同济《线性代数》§1.2 性质 5"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-14",
     "type": "single",
     "kp": "逆矩阵与转置",
     "difficulty": 2,
     "stem": "设 $A$ 可逆，则下列等式正确的是（　）",
     "options": [
      {
       "label": "A",
       "text": "$(A^{\\mathrm T})^{-1}=A^{-1}$"
      },
      {
       "label": "B",
       "text": "$(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$"
      },
      {
       "label": "C",
       "text": "$(A^{\\mathrm T})^{-1}=A$"
      },
      {
       "label": "D",
       "text": "$(A^{\\mathrm T})^{-1}=|A|A^{-1}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "转置与求逆可交换：$(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$。",
      "steps": "由 $A^{\\mathrm T}(A^{-1})^{\\mathrm T}=(A^{-1}A)^{\\mathrm T}=E$ 即可验证。",
      "pitfall": "把转置与求逆写成可交换但顺序颠倒的形式（其实两者就是相等）。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-15",
     "type": "single",
     "kp": "逆矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 可逆，$|A|=3$，则 $|A^{-1}|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$3$"
      },
      {
       "label": "B",
       "text": "$-3$"
      },
      {
       "label": "C",
       "text": "$\\dfrac13$"
      },
      {
       "label": "D",
       "text": "$9$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "由 $|A||A^{-1}|=|E|=1$ 得 $|A^{-1}|=\\dfrac{1}{|A|}$。",
      "steps": "$|A^{-1}|=\\dfrac13$。",
      "pitfall": "以为逆矩阵的行列式是 $|A|$ 的相反数。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-16",
     "type": "single",
     "kp": "转置的性质",
     "difficulty": 1,
     "stem": "设 $A,B$ 为同阶方阵，则 $(A+B)^{\\mathrm T}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$A^{\\mathrm T}+B^{\\mathrm T}$"
      },
      {
       "label": "B",
       "text": "$A^{\\mathrm T}B^{\\mathrm T}$"
      },
      {
       "label": "C",
       "text": "$B^{\\mathrm T}A^{\\mathrm T}$"
      },
      {
       "label": "D",
       "text": "$-(A^{\\mathrm T}+B^{\\mathrm T})$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "转置对矩阵加法是线性的：$(A+B)^{\\mathrm T}=A^{\\mathrm T}+B^{\\mathrm T}$。",
      "steps": "逐元素比较即可；加法不涉及乘法顺序。",
      "pitfall": "把加法与乘法的转置规则混用（只有乘法要反序）。",
      "ref": "同济《线性代数》§2.1 性质"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B1-17",
     "type": "single",
     "kp": "可逆矩阵的判定",
     "difficulty": 3,
     "stem": "设 $A,B$ 为 $n$ 阶方阵且 $AB=E$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$A,B$ 都可逆且 $BA=E$"
      },
      {
       "label": "B",
       "text": "$A$ 可逆但 $B$ 不一定"
      },
      {
       "label": "C",
       "text": "只能得 $|AB|=1$，不能判可逆"
      },
      {
       "label": "D",
       "text": "$BA$ 不一定有意义"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$AB=E\\Rightarrow|A||B|=1\\Rightarrow|A|\\ne0$，故 $A,B$ 均可逆；再左乘 $A^{-1}$ 得 $B=A^{-1}$，从而 $BA=E$。",
      "steps": "关键是由行列式非零先判可逆，再用逆的性质。",
      "pitfall": "以为方阵要“左右都乘一次等于 E”才可逆——同阶时单侧即可。",
      "ref": "同济《线性代数》§2.2 定理"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-18",
     "type": "single",
     "kp": "初等矩阵的行列式",
     "difficulty": 2,
     "stem": "交换单位矩阵 $E$ 的第 $i,j$ 两行所得的初等矩阵 $P$，其行列式 $|P|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$-1$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$n$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "交换两行行列式变号，而 $|E|=1$，故 $|P|=-1$。",
      "steps": "$|P|=-|E|=-1$；左乘 $P$ 相当于交换 $A$ 的两行，$|PA|=-|A|$。",
      "pitfall": "以为初等矩阵行列式都是 $1$（只有倍乘与倍加型是）。",
      "ref": "同济《线性代数》§2.3"
     },
     "source": "同济·线代 §2.3"
    },
    {
     "id": "B1-19",
     "type": "single",
     "kp": "三角矩阵可逆性",
     "difficulty": 2,
     "stem": "上三角方阵可逆的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "主对角线元素全不为零"
      },
      {
       "label": "B",
       "text": "主对角线元素之和不为零"
      },
      {
       "label": "C",
       "text": "上三角部分元素全不为零"
      },
      {
       "label": "D",
       "text": "主对角线元素全为正"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "上三角行列式 $=$ 主对角线之积，故 $|A|\\ne0\\iff$ 对角元全不为零。",
      "steps": "$|A|=a_{11}a_{22}\\cdots a_{nn}\\ne0$。",
      "pitfall": "看非对角元；它们不影响三角矩阵的行列式。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B1-20",
     "type": "single",
     "kp": "伴随矩阵的秩",
     "difficulty": 3,
     "stem": "设 $A$ 为 $n\\ (\\ge2)$ 阶方阵且 $r(A)=n-1$，则 $r(A^{*})=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$n-1$"
      },
      {
       "label": "D",
       "text": "$n$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$r(A)=n\\Rightarrow r(A^*)=n$；$r(A)=n-1\\Rightarrow r(A^*)=1$；$r(A)\\le n-2\\Rightarrow r(A^*)=0$。",
      "steps": "$r(A)=n-1$ 时 $|A|=0$，但存在 $n-1$ 阶非零子式，故 $A^*$ 非零；又 $AA^*=|A|E=O$，说明 $A^*$ 的列都是 $Ax=0$ 的解，而解空间维数为 $1$。",
      "pitfall": "以为 $r(A)=n-1$ 就一定 $r(A^*)=n-1$。",
      "ref": "同济《线性代数》§2.2 习题"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B1-21",
     "type": "single",
     "kp": "行列式的行变换性质",
     "difficulty": 2,
     "stem": "把行列式某一行乘以 $k$ 后加到另一行，行列式的值（　）",
     "options": [
      {
       "label": "A",
       "text": "不变"
      },
      {
       "label": "B",
       "text": "乘以 $k$"
      },
      {
       "label": "C",
       "text": "变为相反数"
      },
      {
       "label": "D",
       "text": "变为 $0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "倍加变换不改变行列式。",
      "steps": "这是三种初等行变换中唯一“保行列式”的一种（其余两种分别变号与乘数）。",
      "pitfall": "与“某行乘 $k$”混淆，后者会把行列式乘 $k$。",
      "ref": "同济《线性代数》§1.2 性质 4"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B1-22",
     "type": "single",
     "kp": "分块三角矩阵的行列式",
     "difficulty": 3,
     "stem": "设 $A$ 为 $m$ 阶方阵，$D$ 为 $n$ 阶方阵，$B$ 为 $m\\times n$ 矩阵，则 $\\begin{vmatrix}A&B\\\\O&D\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$|A|+|D|$"
      },
      {
       "label": "B",
       "text": "$|A|\\cdot|D|$"
      },
      {
       "label": "C",
       "text": "$|A|-|D|$"
      },
      {
       "label": "D",
       "text": "$|A||D|+|B|$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "分块上（下）三角矩阵的行列式等于对角块行列式之积。",
      "steps": "对 $A$ 的阶数归纳，或利用分块矩阵的初等变换（倍加不改变行列式）。",
      "pitfall": "以为要减去与 $B$ 有关的项；$B$ 不影响结果。",
      "ref": "同济《线性代数》§1.4（分块行列式）"
     },
     "source": "同济·线代 §1.4"
    },
    {
     "id": "B1-23",
     "type": "single",
     "kp": "矩阵的秩与行向量组",
     "difficulty": 2,
     "stem": "矩阵 $A$ 的秩等于（　）",
     "options": [
      {
       "label": "A",
       "text": "非零元素的个数"
      },
      {
       "label": "B",
       "text": "非零行的个数（已化为行阶梯形后）"
      },
      {
       "label": "C",
       "text": "行数与列数之积"
      },
      {
       "label": "D",
       "text": "非零子式的个数"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "秩 $=$ 行阶梯形中非零行的个数 $=$ 行向量组的极大线性无关组所含向量个数。",
      "steps": "初等行变换不改变秩，化到阶梯形数非零行即可。",
      "pitfall": "拿原矩阵直接数非零行（未化简时非零行数 $\\ge$ 秩）。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B1-24",
     "type": "single",
     "kp": "齐次线性方程组",
     "difficulty": 3,
     "stem": "设 $A$ 为 $m\\times n$ 矩阵，则齐次方程组 $Ax=0$ 有非零解的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$r(A)<n$"
      },
      {
       "label": "B",
       "text": "$r(A)<m$"
      },
      {
       "label": "C",
       "text": "$r(A)=n$"
      },
      {
       "label": "D",
       "text": "$|A|=0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$Ax=0$ 的解空间维数为 $n-r(A)$，故有非零解 $\\iff n-r(A)>0\\iff r(A)<n$。",
      "steps": "当 $m<n$（方程个数少于未知数个数）时必然有非零解，但充要条件看的是 $r(A)$ 与 $n$。",
      "pitfall": "写成 $r(A)<m$ 或 $|A|=0$（后者只对方阵有意义）。",
      "ref": "同济《线性代数》§3.3"
     },
     "source": "同济·线代 §3.3"
    },
    {
     "id": "B1-25",
     "type": "single",
     "kp": "矩阵等价",
     "difficulty": 3,
     "stem": "两个同型矩阵 $A,B$ 等价的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$r(A)=r(B)$"
      },
      {
       "label": "B",
       "text": "$|A|=|B|$"
      },
      {
       "label": "C",
       "text": "$A=B$"
      },
      {
       "label": "D",
       "text": "两者都非零"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "同型矩阵等价 $\\iff$ 秩相同。",
      "steps": "等价即存在可逆 $P,Q$ 使 $PAQ=B$；左乘、右乘可逆矩阵不改变秩，反之可由初等变换把两者化到同一标准形 $\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}$。",
      "pitfall": "把“等价”当成“相等”或“行列式相等”。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    }
   ]
  },
  {
   "id": "B2",
   "track": "la",
   "name": "简单计算选择题",
   "desc": "二阶三阶行列式、逆矩阵、秩",
   "questions": [
    {
     "id": "B2-01",
     "type": "single",
     "kp": "二阶行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-2$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$10$"
      },
      {
       "label": "D",
       "text": "$-10$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "二阶行列式 $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$。",
      "steps": "$1\\times4-2\\times3=4-6=-2$。",
      "pitfall": "算成 $ad+bc$。",
      "ref": "同济《线性代数》§1.1"
     },
     "source": "同济·线代 §1.1"
    },
    {
     "id": "B2-02",
     "type": "single",
     "kp": "含零行的行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}1&2&3\\\\0&0&0\\\\4&5&6\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$-3$"
      },
      {
       "label": "D",
       "text": "无法确定"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "某行（列）元素全为 $0$，则行列式为 $0$。",
      "steps": "按第二行展开，各项均含因子 $0$。",
      "pitfall": "以为要算出具体数字；零行直接判零。",
      "ref": "同济《线性代数》§1.3 展开定理"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-03",
     "type": "single",
     "kp": "三角行列式的计算",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}2&1&3\\\\0&-1&2\\\\0&0&4\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-8$"
      },
      {
       "label": "B",
       "text": "$8$"
      },
      {
       "label": "C",
       "text": "$-4$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "上三角行列式 $=$ 主对角线元素之积。",
      "steps": "$2\\times(-1)\\times4=-8$。",
      "pitfall": "逐项乘以后算错符号；负对角元要带着符号乘。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-04",
     "type": "single",
     "kp": "数乘矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=3$，则 $|2A|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$6$"
      },
      {
       "label": "B",
       "text": "$12$"
      },
      {
       "label": "C",
       "text": "$24$"
      },
      {
       "label": "D",
       "text": "$48$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "$|kA|=k^{n}|A|$，此处 $n=3$。",
      "steps": "$|2A|=2^{3}\\cdot|A|=8\\times3=24$。",
      "pitfall": "只乘一次 $2$ 得 $6$。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B2-05",
     "type": "single",
     "kp": "转置的性质",
     "difficulty": 1,
     "stem": "设 $A$ 为 $m\\times n$ 矩阵，$B$ 为 $n\\times s$ 矩阵，则 $(AB)^{\\mathrm T}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$A^{\\mathrm T}B^{\\mathrm T}$"
      },
      {
       "label": "B",
       "text": "$B^{\\mathrm T}A^{\\mathrm T}$"
      },
      {
       "label": "C",
       "text": "$AB$"
      },
      {
       "label": "D",
       "text": "$(BA)^{\\mathrm T}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$（顺序反转）。",
      "steps": "$B^{\\mathrm T}$ 为 $s\\times n$，$A^{\\mathrm T}$ 为 $n\\times m$，乘积为 $s\\times m$，与 $(AB)^{\\mathrm T}$ 同型。",
      "pitfall": "忘记反序：转置把乘法顺序倒过来。",
      "ref": "同济《线性代数》§2.1 性质"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-06",
     "type": "single",
     "kp": "二阶矩阵求逆",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}4&-2\\\\ -3&1\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}1&-2\\\\ -3&4\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}2&-1\\\\ -\\frac32&\\frac12\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "二阶矩阵 $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$。",
      "steps": "$|A|=1\\times4-2\\times3=-2$，故 $A^{-1}=\\dfrac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}$。",
      "pitfall": "忘记除以行列式（选 B 就是只写了伴随矩阵）。",
      "ref": "同济《线性代数》§2.2 例"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B2-07",
     "type": "single",
     "kp": "矩阵的幂",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$，$n$ 为正整数，则 $A^{n}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}n&1\\\\0&n\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}1&1\\\\0&n\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}1&0\\\\n&1\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "用数学归纳法：$A^{n}=\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$。",
      "steps": "$A^{2}=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$，设 $A^{k}=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}$，则 $A^{k+1}=A^{k}A=\\begin{pmatrix}1&k+1\\\\0&1\\end{pmatrix}$。",
      "pitfall": "把对角线元素 $1$ 的幂算成 $1^n=1$ 却把右上角写成 $1$（那只是 $A$ 本身）。",
      "ref": "同济《线性代数》§2.1 例"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-08",
     "type": "single",
     "kp": "矩阵的秩",
     "difficulty": 2,
     "stem": "矩阵 $A=\\begin{pmatrix}1&2&3\\\\2&4&6\\end{pmatrix}$ 的秩 $r(A)=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "秩 $=$ 非零子式的最高阶数 $=$ 行（列）向量组的秩。",
      "steps": "第二行是第一行的 $2$ 倍，两行线性相关，只剩一个非零行，故 $r(A)=1$。",
      "pitfall": "看矩阵是 $2\\times3$ 就答 $2$；秩受行线性相关性限制。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B2-09",
     "type": "single",
     "kp": "矩阵乘法的不可交换性",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，则（　）",
     "options": [
      {
       "label": "A",
       "text": "$AB=BA$"
      },
      {
       "label": "B",
       "text": "$AB\\ne BA$"
      },
      {
       "label": "C",
       "text": "$AB$ 不存在"
      },
      {
       "label": "D",
       "text": "$AB=0$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "矩阵乘法一般不满足交换律。",
      "steps": "$AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$，$BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$，二者不等。",
      "pitfall": "用数乘的习惯直接交换顺序；乘法可交换只对特殊矩阵（如数量矩阵）成立。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-10",
     "type": "single",
     "kp": "逆矩阵的性质",
     "difficulty": 1,
     "stem": "设 $A$ 可逆，则 $(A^{-1})^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$A^{-1}$"
      },
      {
       "label": "B",
       "text": "$A$"
      },
      {
       "label": "C",
       "text": "$A^{\\mathrm T}$"
      },
      {
       "label": "D",
       "text": "$E$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "逆矩阵的逆是自身：$(A^{-1})^{-1}=A$。",
      "steps": "由 $A^{-1}A=E$ 知 $A$ 是 $A^{-1}$ 的逆，再由逆的唯一性得证。",
      "pitfall": "与 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$ 混淆。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B2-11",
     "type": "single",
     "kp": "三角行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}3&0&0\\\\1&2&0\\\\4&5&6\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$36$"
      },
      {
       "label": "B",
       "text": "$30$"
      },
      {
       "label": "C",
       "text": "$12$"
      },
      {
       "label": "D",
       "text": "$6$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "下三角行列式 $=$ 主对角线元素之积。",
      "steps": "$3\\times2\\times6=36$。",
      "pitfall": "把三角行列式记成“元素之和”得 $21$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-12",
     "type": "single",
     "kp": "三角行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}1&2&3&4\\\\0&2&5&6\\\\0&0&3&7\\\\0&0&0&4\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$24$"
      },
      {
       "label": "B",
       "text": "$10$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$120$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "上三角行列式等于主对角线之积。",
      "steps": "$1\\times2\\times3\\times4=24$。",
      "pitfall": "把右上角的元素也算了进去。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-13",
     "type": "single",
     "kp": "数乘矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=2$，则 $|-A|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-2$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$-8$"
      },
      {
       "label": "D",
       "text": "$8$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|kA|=k^{n}|A|$，此处 $k=-1,\\ n=3$。",
      "steps": "$|-A|=(-1)^{3}\\cdot2=-2$。",
      "pitfall": "只用一次 $-1$ 得 $-2$ 是对的，但很多人会写成 $(-1)\\cdot 2$ 却算成 $2$；或者误用 $|-A|=|A|$。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B2-14",
     "type": "single",
     "kp": "两行相同的行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}1&1\\\\1&1\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$2$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两行相同（成比例）$\\Rightarrow$ 行列式为 $0$。",
      "steps": "$1\\times1-1\\times1=0$。",
      "pitfall": "按定义算成 $1+1=2$。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B2-15",
     "type": "single",
     "kp": "矩阵乘法",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，则 $AB=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}0&2\\\\3&0\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "矩阵乘法：$(AB)_{ij}=\\sum_k a_{ik}b_{kj}$。",
      "steps": "$AB$ 相当于把 $A$ 的两列交换：$\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$。",
      "pitfall": "把 $B$ 作用于列/行搞反，得到 $BA$。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-16",
     "type": "single",
     "kp": "转置",
     "difficulty": 1,
     "stem": "设 $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$，则 $A^{\\mathrm T}$ 是（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}6&5&4\\\\3&2&1\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}1&2\\\\3&4\\\\5&6\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "转置把 $m\\times n$ 矩阵变成 $n\\times m$，元素按主对角线翻折。",
      "steps": "第 $i$ 行变成第 $i$ 列，得 $3\\times2$ 矩阵。",
      "pitfall": "只把元素顺序倒过来（那是“翻转”，不是转置）。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-17",
     "type": "single",
     "kp": "对角矩阵求逆",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}2&0&0\\\\0&3&0\\\\0&0&5\\end{pmatrix}$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}\\frac12&0&0\\\\0&\\frac13&0\\\\0&0&\\frac15\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}5&0&0\\\\0&3&0\\\\0&0&2\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}\\frac15&0&0\\\\0&\\frac13&0\\\\0&0&\\frac12\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$A$ 不可逆"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "对角矩阵可逆 $\\iff$ 对角元全非零，且逆矩阵的对角元取倒数。",
      "steps": "直接对每个对角元取倒数；可验证 $AA^{-1}=E$。",
      "pitfall": "把对角元顺序倒过来（那是“副对角线”的错觉）。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B2-18",
     "type": "single",
     "kp": "矩阵的秩",
     "difficulty": 2,
     "stem": "矩阵 $A=\\begin{pmatrix}1&2&3\\\\1&2&3\\\\0&0&0\\end{pmatrix}$ 的秩为（　）",
     "options": [
      {
       "label": "A",
       "text": "$3$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "第一、二行相同，第三行为零行，只剩一个非零行。",
      "steps": "化行阶梯形后只有 $1$ 个非零行，故 $r(A)=1$。",
      "pitfall": "数“非零元素的个数”，或按阶数答 $3$。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B2-19",
     "type": "single",
     "kp": "矩阵的幂",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，则 $A^{2}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$O$"
      },
      {
       "label": "B",
       "text": "$A$"
      },
      {
       "label": "C",
       "text": "$E$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "直接相乘：$A^{2}=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}=O$。",
      "steps": "第一行乘各列都得 $0$，故结果是零矩阵。",
      "pitfall": "以为 $A\\ne O$ 则 $A^2\\ne O$（矩阵有零因子）。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-20",
     "type": "single",
     "kp": "对角行列式",
     "difficulty": 1,
     "stem": "$\\begin{vmatrix}2&0&0\\\\0&3&0\\\\0&0&4\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$24$"
      },
      {
       "label": "B",
       "text": "$9$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$6$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "对角行列式等于对角元之积。",
      "steps": "$2\\times3\\times4=24$。",
      "pitfall": "相加得 $9$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-21",
     "type": "single",
     "kp": "二阶矩阵求逆",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}2&-1\\\\-1&1\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}-1&1\\\\1&-2\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$。",
      "steps": "$|A|=2\\times1-1\\times1=1$，故 $A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$。",
      "pitfall": "忘记 $ad-bc$；这里恰为 $1$，容易掩盖错误习惯。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B2-22",
     "type": "single",
     "kp": "矩阵乘法",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}2&0\\\\1&1\\end{pmatrix}$，则 $AB$ 的第一行是（　）",
     "options": [
      {
       "label": "A",
       "text": "$(4,\\ 2)$"
      },
      {
       "label": "B",
       "text": "$(2,\\ 2)$"
      },
      {
       "label": "C",
       "text": "$(4,\\ 4)$"
      },
      {
       "label": "D",
       "text": "$(1,\\ 0)$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(AB)_{1j}=\\sum_k a_{1k}b_{kj}$。",
      "steps": "第一行：$1\\times2+2\\times1=4$，$1\\times0+2\\times1=2$，即 $(4,2)$。",
      "pitfall": "把 $A$ 的列当行乘，得到 $(2,2)$。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B2-23",
     "type": "single",
     "kp": "三阶行列式",
     "difficulty": 2,
     "stem": "$\\begin{vmatrix}1&2&3\\\\0&1&4\\\\0&0&1\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$0$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$5$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "上三角行列式 $=$ 主对角线之积。",
      "steps": "$1\\times1\\times1=1$。",
      "pitfall": "把元素都加起来得 $11$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B2-24",
     "type": "single",
     "kp": "矩阵的秩",
     "difficulty": 3,
     "stem": "矩阵 $A=\\begin{pmatrix}1&2\\\\2&4\\\\1&1\\end{pmatrix}$ 的秩为（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "第 $2$ 行是第 $1$ 行的 $2$ 倍，但第 $3$ 行与前两行不成比例。",
      "steps": "$\\begin{vmatrix}1&2\\\\1&1\\end{vmatrix}=-1\\ne0$，存在 $2$ 阶非零子式，故 $r(A)=2$。",
      "pitfall": "看到两行成比例就答 $1$，忽略了还有第三行。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B2-25",
     "type": "single",
     "kp": "矩阵的幂",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$，则 $A^{3}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$E$"
      },
      {
       "label": "C",
       "text": "$-E$"
      },
      {
       "label": "D",
       "text": "$O$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "对角矩阵的幂等于对角元各自求幂：$A^{k}=\\mathrm{diag}(1^{k},(-1)^{k})$。",
      "steps": "$A^{2}=E$，故 $A^{3}=A$。",
      "pitfall": "直接算 $(-1)^3=-1$ 却把第一个对角元也算成 $-1$。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    }
   ]
  },
  {
   "id": "B3",
   "track": "la",
   "name": "中等难度选择题",
   "desc": "含参行列式、伴随矩阵、分块与秩",
   "questions": [
    {
     "id": "B3-01",
     "type": "single",
     "kp": "三阶行列式的计算",
     "difficulty": 2,
     "stem": "$\\begin{vmatrix}1&2&3\\\\4&5&6\\\\7&8&10\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-3$"
      },
      {
       "label": "B",
       "text": "$0$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$-1$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "按第一行展开：$a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}$。",
      "steps": "$1(5\\times10-6\\times8)-2(4\\times10-6\\times7)+3(4\\times8-5\\times7)=1\\cdot2-2\\cdot(-2)+3\\cdot(-3)=-3$。",
      "pitfall": "按行展开时代数余子式的符号 $(-1)^{i+j}$ 写错，第一行是 $+,-,+$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B3-02",
     "type": "single",
     "kp": "含参数的行列式",
     "difficulty": 3,
     "stem": "使行列式 $\\begin{vmatrix}k&1&1\\\\1&k&1\\\\1&1&k\\end{vmatrix}=0$ 的 $k$ 的值为（　）",
     "options": [
      {
       "label": "A",
       "text": "$k=1$ 或 $k=-2$"
      },
      {
       "label": "B",
       "text": "$k=1$"
      },
      {
       "label": "C",
       "text": "$k=-2$"
      },
      {
       "label": "D",
       "text": "$k=\\pm1$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "把第 2、3 列加到第 1 列，提出公因子 $(k+2)$，再降阶。",
      "steps": "$|A|=(k+2)\\begin{vmatrix}1&1&1\\\\1&k&1\\\\1&1&k\\end{vmatrix}=(k+2)(k-1)^{2}$；令其为 $0$ 得 $k=1$ 或 $k=-2$。",
      "pitfall": "只看出 $k=1$ 使三行相同，漏掉 $k=-2$（此时三行之和为 $0$，线性相关）。",
      "ref": "同济《线性代数》§1.4 例"
     },
     "source": "同济·线代 §1.4"
    },
    {
     "id": "B3-03",
     "type": "single",
     "kp": "伴随矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$A^{*}$ 为 $A$ 的伴随矩阵，则 $|A^{*}|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-2$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$4$"
      },
      {
       "label": "D",
       "text": "$-4$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|A^{*}|=|A|^{n-1}$（$n$ 为阶数）。",
      "steps": "$|A|=1\\times4-2\\times3=-2$，$n=2$，故 $|A^{*}|=|A|^{1}=-2$。也可直接算 $A^{*}=\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$，其行列式为 $-2$。",
      "pitfall": "套用 $|A^{*}|=|A|^{n}$（多乘一次）。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-04",
     "type": "single",
     "kp": "伴随矩阵的行列式（三阶）",
     "difficulty": 2,
     "stem": "设 $A$ 为 $3$ 阶方阵且 $|A|=2$，则 $|A^{*}|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$2$"
      },
      {
       "label": "B",
       "text": "$4$"
      },
      {
       "label": "C",
       "text": "$8$"
      },
      {
       "label": "D",
       "text": "$1$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A^{*}|=|A|^{n-1}=|A|^{2}$（此处 $n=3$）。",
      "steps": "$|A^{*}|=2^{2}=4$。",
      "pitfall": "记成 $|A|^{n}=8$。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-05",
     "type": "single",
     "kp": "矩阵的秩（范德蒙型）",
     "difficulty": 2,
     "stem": "矩阵 $A=\\begin{pmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{pmatrix}$ 的秩为（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$0$"
      }
     ],
     "answer": "C",
     "solution": {
      "def": "Vandermonde 行列式：节点 $1,2,3$ 互不相同，则行列式非零。",
      "steps": "$|A|=(2-1)(3-1)(3-2)=2\\ne0$，故 $A$ 满秩，$r(A)=3$。",
      "pitfall": "看到每行元素递增就以为线性相关。",
      "ref": "同济《线性代数》§3.2（秩）"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-06",
     "type": "single",
     "kp": "含参数的秩",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}1&1&1\\\\2&3&4\\\\1&2&a\\end{pmatrix}$，若 $r(A)=2$，则 $a=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$3$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$1$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$r(A)<3 \\iff |A|=0$；再验证 $a$ 取该值时秩确实为 $2$。",
      "steps": "$|A|=1(3a-8)-1(2a-4)+1(4-3)=a-3$，故 $a=3$；此时第三行 $=(1,2,3)=(2,3,4)-(1,1,1)$，与另两行线性相关，$r(A)=2$。",
      "pitfall": "只解 $|A|=0$ 就下结论，不回头验证秩是否恰好等于 $2$（可能更低）。",
      "ref": "同济《线性代数》§3.2 例"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-07",
     "type": "single",
     "kp": "矩阵乘法的分配律与交换条件",
     "difficulty": 2,
     "stem": "等式 $(A+B)(A-B)=A^{2}-B^{2}$ 成立的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$A=B$"
      },
      {
       "label": "B",
       "text": "$AB=BA$"
      },
      {
       "label": "C",
       "text": "$A,B$ 都可逆"
      },
      {
       "label": "D",
       "text": "对任意方阵 $A,B$ 都成立"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "展开得 $(A+B)(A-B)=A^{2}-AB+BA-B^{2}$。",
      "steps": "要使其等于 $A^{2}-B^{2}$，需 $-AB+BA=0$，即 $AB=BA$。",
      "pitfall": "直接套用整式的平方差公式，忽略矩阵乘法不可交换。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B3-08",
     "type": "single",
     "kp": "幂零矩阵与逆矩阵",
     "difficulty": 3,
     "stem": "设 $A^{2}=O$，则 $(E+A)^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$E-A$"
      },
      {
       "label": "B",
       "text": "$E+A$"
      },
      {
       "label": "C",
       "text": "$E$"
      },
      {
       "label": "D",
       "text": "$A$ 不可逆，故无逆"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "幂零矩阵 $A$ 满足 $E+A$ 可逆，且 $(E+A)(E-A)=E-A^{2}=E$。",
      "steps": "$A^{2}=O$，故 $(E+A)(E-A)=E-A^{2}+A-A=E$，由逆的唯一性得 $(E+A)^{-1}=E-A$。",
      "pitfall": "以为 $A$ 不可逆就说明 $E+A$ 也不可逆——$E+A$ 完全可能可逆。",
      "ref": "同济《线性代数》§2.2 习题"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-09",
     "type": "single",
     "kp": "分块对角矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 为 $2$ 阶方阵、$|A|=3$，$B$ 为 $3$ 阶方阵、$|B|=-2$，则分块对角矩阵 $\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}$ 的行列式为（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$-6$"
      },
      {
       "label": "C",
       "text": "$6$"
      },
      {
       "label": "D",
       "text": "$-1$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "分块对角矩阵的行列式 $=$ 各分块行列式之积。",
      "steps": "$\\begin{vmatrix}A&O\\\\O&B\\end{vmatrix}=|A||B|=3\\times(-2)=-6$。",
      "pitfall": "按阶数相加去算（$2+3=5$ 阶，误以为要 $5$ 个因子）。",
      "ref": "同济《线性代数》§1.4（分块行列式）"
     },
     "source": "同济·线代 §1.4"
    },
    {
     "id": "B3-10",
     "type": "single",
     "kp": "矩阵乘积的秩",
     "difficulty": 2,
     "stem": "设 $A$ 为 $m\\times n$ 矩阵，$B$ 为 $n\\times s$ 矩阵，则 $r(AB)$ 满足（　）",
     "options": [
      {
       "label": "A",
       "text": "$r(AB)=r(A)\\cdot r(B)$"
      },
      {
       "label": "B",
       "text": "$r(AB)\\le\\min\\{r(A),r(B)\\}$"
      },
      {
       "label": "C",
       "text": "$r(AB)=r(A)+r(B)$"
      },
      {
       "label": "D",
       "text": "$r(AB)\\ge\\max\\{r(A),r(B)\\}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$r(AB)\\le\\min\\{r(A),r(B)\\}$。",
      "steps": "$AB$ 的列向量是 $A$ 的列向量的线性组合，故 $r(AB)\\le r(A)$；同理 $\\le r(B)$。",
      "pitfall": "把秩当成“可加/可乘”的量。",
      "ref": "同济《线性代数》§3.2 定理"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-11",
     "type": "single",
     "kp": "三对角行列式",
     "difficulty": 2,
     "stem": "$\\begin{vmatrix}2&-1&0\\\\-1&2&-1\\\\0&-1&2\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$4$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$6$"
      },
      {
       "label": "D",
       "text": "$8$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "按第一行展开：$2\\begin{vmatrix}2&-1\\\\-1&2\\end{vmatrix}-(-1)\\begin{vmatrix}-1&-1\\\\0&2\\end{vmatrix}$。",
      "steps": "$=2\\times3+1\\times(-2)=6-2=4$。",
      "pitfall": "展开时把第二项的符号算错（第一行是 $+,-,+$）。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B3-12",
     "type": "single",
     "kp": "三角矩阵求逆",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\0&0&1\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}1&-1&1\\\\0&1&-1\\\\0&0&1\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}1&0&0\\\\-1&1&0\\\\0&-1&1\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "用 $(A\\mid E)$ 行变换求逆，或设 $A^{-1}$ 为上三角待定系数。",
      "steps": "验证：$A\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\0&0&1\\end{pmatrix}=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$。",
      "pitfall": "把逆矩阵的右上角写成 $+1$：注意 $(E+N)^{-1}=E-N+N^{2}-\\cdots$ 的符号交替。",
      "ref": "同济《线性代数》§2.3"
     },
     "source": "同济·线代 §2.3"
    },
    {
     "id": "B3-13",
     "type": "single",
     "kp": "逆矩阵的运算",
     "difficulty": 3,
     "stem": "设 $A,B$ 均可逆，则 $(A^{-1}B)^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$B^{-1}A$"
      },
      {
       "label": "B",
       "text": "$A^{-1}B^{-1}$"
      },
      {
       "label": "C",
       "text": "$AB^{-1}$"
      },
      {
       "label": "D",
       "text": "$B^{-1}A^{-1}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(XY)^{-1}=Y^{-1}X^{-1}$，取 $X=A^{-1},Y=B$。",
      "steps": "$(A^{-1}B)^{-1}=B^{-1}(A^{-1})^{-1}=B^{-1}A$。",
      "pitfall": "漏掉反序，或把 $(A^{-1})^{-1}$ 当成 $A^{-1}$。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-14",
     "type": "single",
     "kp": "逆矩阵的运算",
     "difficulty": 2,
     "stem": "设 $A,B$ 均可逆，则 $(AB)^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$A^{-1}B^{-1}$"
      },
      {
       "label": "B",
       "text": "$B^{-1}A^{-1}$"
      },
      {
       "label": "C",
       "text": "$AB$"
      },
      {
       "label": "D",
       "text": "$(BA)^{-1}$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$(AB)^{-1}=B^{-1}A^{-1}$。",
      "steps": "由 $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=E$ 验证。",
      "pitfall": "顺序写反；注意 $A^{-1}B^{-1}$ 一般不等于 $(AB)^{-1}$。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-15",
     "type": "single",
     "kp": "由矩阵方程求逆",
     "difficulty": 3,
     "stem": "设方阵 $A$ 满足 $A^{2}-3A+2E=O$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\dfrac{1}{2}(3E-A)$"
      },
      {
       "label": "B",
       "text": "$\\dfrac{1}{2}(A-3E)$"
      },
      {
       "label": "C",
       "text": "$3E-A$"
      },
      {
       "label": "D",
       "text": "$A-3E$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "由 $A^{2}-3A=-2E$ 提公因子：$A(3E-A)=2E$。",
      "steps": "故 $A\\cdot\\dfrac{3E-A}{2}=E$，得 $A^{-1}=\\dfrac{3E-A}{2}$。",
      "pitfall": "直接写 $A^{-1}=3E-A$，忘了除 $2$。",
      "ref": "同济《线性代数》§2.2 习题"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-16",
     "type": "single",
     "kp": "矩阵的秩",
     "difficulty": 2,
     "stem": "矩阵 $A=\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\\\0&0&0\\end{pmatrix}$ 的秩为（　）",
     "options": [
      {
       "label": "A",
       "text": "$1$"
      },
      {
       "label": "B",
       "text": "$2$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "$4$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "第 $2$ 行 $=2\\times$ 第 $1$ 行，第 $4$ 行为零行；第 $1、3$ 行不成比例。",
      "steps": "$\\begin{vmatrix}1&2\\\\1&1\\end{vmatrix}=-1\\ne0$，存在 $2$ 阶非零子式，故 $r(A)=2$。",
      "pitfall": "看到零行就答 $3$，或看到成比例就答 $1$。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-17",
     "type": "single",
     "kp": "含参数的可逆性",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\2&a\\end{pmatrix}$，则 $A$ 可逆的充要条件是（　）",
     "options": [
      {
       "label": "A",
       "text": "$a\\ne4$"
      },
      {
       "label": "B",
       "text": "$a\\ne2$"
      },
      {
       "label": "C",
       "text": "$a>0$"
      },
      {
       "label": "D",
       "text": "对任意 $a$ 都可逆"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|A|=a-4$，可逆 $\\iff|A|\\ne0$。",
      "steps": "$a-4\\ne0$，即 $a\\ne4$。",
      "pitfall": "只检查对角线元素非零，忽略 $|A|$。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-18",
     "type": "single",
     "kp": "伴随矩阵的行列式",
     "difficulty": 3,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=3$，则 $|A^{*}|=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$3$"
      },
      {
       "label": "B",
       "text": "$9$"
      },
      {
       "label": "C",
       "text": "$27$"
      },
      {
       "label": "D",
       "text": "$1$"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A^{*}|=|A|^{n-1}=|A|^{2}$。",
      "steps": "$|A^{*}|=3^{2}=9$。",
      "pitfall": "套成 $|A|^{n}=27$。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-19",
     "type": "single",
     "kp": "分块对角矩阵求逆",
     "difficulty": 2,
     "stem": "设 $A,B$ 均可逆，则 $\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}A^{-1}&O\\\\O&B^{-1}\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}B^{-1}&O\\\\O&A^{-1}\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}A^{-1}&O\\\\O&B\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}A&A^{-1}\\\\B^{-1}&B\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分块对角矩阵求逆：各块分别取逆。",
      "steps": "直接验证 $\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}\\begin{pmatrix}A^{-1}&O\\\\O&B^{-1}\\end{pmatrix}=E$。",
      "pitfall": "把两个块的位置互换（那是对“副对角”分块才需要的）。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-20",
     "type": "single",
     "kp": "行列式的符号",
     "difficulty": 3,
     "stem": "$\\begin{vmatrix}0&0&1\\\\0&2&0\\\\3&0&0\\end{vmatrix}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$-6$"
      },
      {
       "label": "B",
       "text": "$6$"
      },
      {
       "label": "C",
       "text": "$0$"
      },
      {
       "label": "D",
       "text": "$3$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "把第 $1$、$3$ 行交换化为对角矩阵，共交换一次，故变号。",
      "steps": "原式 $=-\\begin{vmatrix}3&0&0\\\\0&2&0\\\\0&0&1\\end{vmatrix}=-6$。",
      "pitfall": "直接把对角元相乘得 $6$，忽略排列的奇偶性。",
      "ref": "同济《线性代数》§1.2 性质 2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B3-21",
     "type": "single",
     "kp": "二阶矩阵求逆",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&5\\end{pmatrix}$，则 $A^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$\\begin{pmatrix}-5&2\\\\3&-1\\end{pmatrix}$"
      },
      {
       "label": "B",
       "text": "$\\begin{pmatrix}5&-2\\\\-3&1\\end{pmatrix}$"
      },
      {
       "label": "C",
       "text": "$\\begin{pmatrix}5&2\\\\3&1\\end{pmatrix}$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}-1&2\\\\3&-5\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$A^{-1}=\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$，此处 $ad-bc=-1$。",
      "steps": "$A^{-1}=\\dfrac{1}{-1}\\begin{pmatrix}5&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-5&2\\\\3&-1\\end{pmatrix}$。",
      "pitfall": "忘记负号，直接写伴随矩阵。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B3-22",
     "type": "single",
     "kp": "矩阵的多项式",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$，则 $(A-E)^{2}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$O$"
      },
      {
       "label": "B",
       "text": "$E$"
      },
      {
       "label": "C",
       "text": "$A$"
      },
      {
       "label": "D",
       "text": "$\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "先算 $A-E=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，这是幂零矩阵。",
      "steps": "$(A-E)^{2}=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}^{2}=O$。",
      "pitfall": "把 $(A-E)^2$ 展开成 $A^2-2A+E$ 后逐项算错；这里直接平方更快。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B3-23",
     "type": "single",
     "kp": "含参数的秩",
     "difficulty": 3,
     "stem": "设 $A=\\begin{pmatrix}1&1&1\\\\1&2&3\\\\1&4&a\\end{pmatrix}$，使 $r(A)<3$ 的 $a$ 为（　）",
     "options": [
      {
       "label": "A",
       "text": "$7$"
      },
      {
       "label": "B",
       "text": "$5$"
      },
      {
       "label": "C",
       "text": "$3$"
      },
      {
       "label": "D",
       "text": "不存在"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$r(A)<3\\iff|A|=0$。",
      "steps": "$|A|=1(2a-12)-1(a-3)+1(4-2)=a-7$，故 $a=7$；此时第三行 $=2\\times$ 第二行 $-$ 第一行，$r(A)=2$。",
      "pitfall": "只解 $|A|=0$ 就结束，不回头验证秩确实是 $2$。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-24",
     "type": "single",
     "kp": "幂零矩阵的秩",
     "difficulty": 2,
     "stem": "设 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，则 $r(A^{2})=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$0$"
      },
      {
       "label": "B",
       "text": "$1$"
      },
      {
       "label": "C",
       "text": "$2$"
      },
      {
       "label": "D",
       "text": "不存在"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$A^{2}=O$，零矩阵的秩为 $0$。",
      "steps": "幂零矩阵的幂终将变成零矩阵。",
      "pitfall": "以为 $r(A^2)=(r(A))^2=1$。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B3-25",
     "type": "single",
     "kp": "转置与逆的组合",
     "difficulty": 3,
     "stem": "设 $A,B$ 均可逆，则 $(A^{\\mathrm T}B)^{-1}=$（　）",
     "options": [
      {
       "label": "A",
       "text": "$B^{-1}(A^{-1})^{\\mathrm T}$"
      },
      {
       "label": "B",
       "text": "$(A^{-1})^{\\mathrm T}B^{-1}$"
      },
      {
       "label": "C",
       "text": "$B(A^{-1})^{\\mathrm T}$"
      },
      {
       "label": "D",
       "text": "$A^{\\mathrm T}B^{-1}$"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$(XY)^{-1}=Y^{-1}X^{-1}$，且 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$。",
      "steps": "$(A^{\\mathrm T}B)^{-1}=B^{-1}(A^{\\mathrm T})^{-1}=B^{-1}(A^{-1})^{\\mathrm T}$。",
      "pitfall": "顺序不反，直接写 $(A^{-1})^{\\mathrm T}B^{-1}$。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    }
   ]
  },
  {
   "id": "B4",
   "track": "la",
   "name": "判断题",
   "desc": "可逆性、乘法法则、常见误区",
   "questions": [
    {
     "id": "B4-01",
     "type": "judge",
     "kp": "可逆的判定",
     "difficulty": 1,
     "stem": "$n$ 阶方阵 $A$ 可逆的充要条件是 $|A|\\ne0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$A$ 可逆 $\\iff|A|\\ne0$。",
      "steps": "$|A|=0$ 时 $A$ 不可逆（否则 $|A||A^{-1}|=1$ 矛盾）；$|A|\\ne0$ 时 $A^{-1}=\\frac{1}{|A|}A^{*}$ 存在。",
      "pitfall": "与“$A$ 的秩为 $n$”割裂记忆，两者其实等价。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B4-02",
     "type": "judge",
     "kp": "行列式的加法",
     "difficulty": 1,
     "stem": "对同阶方阵 $A,B$，有 $|A+B|=|A|+|B|$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "行列式对矩阵加法**没有**分配律。",
      "steps": "反例：$A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$，$|A|=|B|=0$，但 $|A+B|=1\\ne0$。",
      "pitfall": "把行列式当成对元素“逐项可加”的线性函数（它只对**单行**线性）。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B4-03",
     "type": "judge",
     "kp": "行列式的乘法性质",
     "difficulty": 1,
     "stem": "对同阶方阵 $A,B$，有 $|AB|=|BA|$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|AB|=|A||B|=|B||A|=|BA|$。",
      "steps": "虽然 $AB\\ne BA$ 一般成立，但**行列式**是数，乘法可交换。",
      "pitfall": "由 $AB\\ne BA$ 误推 $|AB|\\ne|BA|$。",
      "ref": "同济《线性代数》§1.2 性质 5"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B4-04",
     "type": "judge",
     "kp": "行列式为零的充分条件",
     "difficulty": 2,
     "stem": "若 $|A|=0$，则 $A$ 必有某一行全为零。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A|=0$ 只说明行（列）向量组线性相关，不要求出现零行。",
      "steps": "反例 $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$：第二行是第一行的 $2$ 倍，$|A|=0$，但没有零行。",
      "pitfall": "把“线性相关”窄化成“存在零行”。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B4-05",
     "type": "judge",
     "kp": "矩阵乘法的结合律",
     "difficulty": 1,
     "stem": "矩阵乘法满足结合律：$(AB)C=A(BC)$（只要乘法有意义）。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "矩阵乘法满足结合律。",
      "steps": "两边第 $(i,j)$ 元都等于 $\\sum_{k}\\sum_{l}a_{ik}b_{kl}c_{lj}$。",
      "pitfall": "把“不可交换”误当成“不可结合”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-06",
     "type": "judge",
     "kp": "矩阵乘法的交换律",
     "difficulty": 1,
     "stem": "矩阵乘法满足交换律：$AB=BA$（只要两者同阶）。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "矩阵乘法一般不满足交换律。",
      "steps": "反例 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$：$AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}\\ne BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$。",
      "pitfall": "把数的乘法习惯直接搬到矩阵上。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-07",
     "type": "judge",
     "kp": "转置与求逆的交换",
     "difficulty": 2,
     "stem": "若 $A$ 可逆，则 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "转置与求逆可交换顺序。",
      "steps": "由 $A^{\\mathrm T}(A^{-1})^{\\mathrm T}=(A^{-1}A)^{\\mathrm T}=E^{\\mathrm T}=E$，故 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$。",
      "pitfall": "顺序写反成 $(A^{-1})^{\\mathrm T}=(A^{\\mathrm T})^{-1}$ 的形式却证明错方向（其实结论就是这两个相等）。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B4-08",
     "type": "judge",
     "kp": "零因子的存在",
     "difficulty": 2,
     "stem": "若 $AB=O$，则必有 $A=O$ 或 $B=O$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "矩阵乘法有零因子：两个非零矩阵之积可以为零矩阵。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$，$AB=O$，但 $A\\ne O$，$B\\ne O$。",
      "pitfall": "用实数的“乘积为零则至少一个为零”去推矩阵。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-09",
     "type": "judge",
     "kp": "初等变换与秩",
     "difficulty": 2,
     "stem": "对矩阵施行初等变换不改变矩阵的秩。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "初等变换对应乘可逆矩阵，$r(PAQ)=r(A)$。",
      "steps": "三种初等行变换都是可逆的，且左乘（右乘）可逆矩阵不改变秩。",
      "pitfall": "把“初等变换改变行列式”与“改变秩”混淆——行列式会变，秩不变。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B4-10",
     "type": "judge",
     "kp": "幂等矩阵",
     "difficulty": 2,
     "stem": "若 $A^{2}=A$，则 $A=E$ 或 $A=O$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "幂等矩阵 $A^{2}=A$ 是投影矩阵，不限于 $E$ 与 $O$。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$：$A^{2}=A$，但 $A\\ne E$ 且 $A\\ne O$。",
      "pitfall": "把 $A^{2}=A$ 当作可约去的方程（矩阵不能随意约去）。",
      "ref": "同济《线性代数》§2.1 习题"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-11",
     "type": "judge",
     "kp": "行列式的转置性质",
     "difficulty": 1,
     "stem": "$|A^{\\mathrm T}|=|A|$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "行列式与转置行列式相等。",
      "steps": "按行展开与按列展开结构相同。",
      "pitfall": "误以为转置会变号（变号发生在换行）。",
      "ref": "同济《线性代数》§1.2 性质 1"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B4-12",
     "type": "judge",
     "kp": "单位矩阵的行列式",
     "difficulty": 1,
     "stem": "对任意阶单位矩阵 $E$，$|E|=1$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "单位矩阵是对角元全为 $1$ 的三角矩阵，行列式为对角元之积 $1$。",
      "steps": "按任意一行展开即可验证。",
      "pitfall": "把单位矩阵与“全 1 矩阵”混淆（后者行列式未必为 $1$）。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B4-13",
     "type": "judge",
     "kp": "可逆的判定",
     "difficulty": 1,
     "stem": "若 $|A|=1$，则 $A$ 可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "可逆 $\\iff|A|\\ne0$，$|A|=1\\ne0$。",
      "steps": "此时 $A^{-1}=\\dfrac{1}{|A|}A^{*}=A^{*}$。",
      "pitfall": "把 $|A|=1$ 与 $A=E$ 混淆。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B4-14",
     "type": "judge",
     "kp": "矩阵乘法的分配律",
     "difficulty": 1,
     "stem": "矩阵乘法对加法满足左、右分配律：$A(B+C)=AB+AC$，$(B+C)A=BA+CA$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "分配律成立（只要乘法有意义）。",
      "steps": "逐元素展开即得。",
      "pitfall": "把“不可交换”误当成“不可分配”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-15",
     "type": "judge",
     "kp": "矩阵的平方公式",
     "difficulty": 2,
     "stem": "对同阶方阵 $A,B$，$(A+B)^{2}=A^{2}+2AB+B^{2}$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "矩阵乘法不可交换，正确展开为 $A^{2}+AB+BA+B^{2}$。",
      "steps": "只有 $AB=BA$ 时才能合并为 $2AB$。",
      "pitfall": "把整式公式直接搬到矩阵上。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-16",
     "type": "judge",
     "kp": "转置与可逆",
     "difficulty": 2,
     "stem": "若 $A$ 可逆，则 $A^{\\mathrm T}$ 也可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|A^{\\mathrm T}|=|A|\\ne0$，故可逆；且 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$。",
      "steps": "由转置不改变行列式即得。",
      "pitfall": "担心转置会破坏可逆性。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B4-17",
     "type": "judge",
     "kp": "对合矩阵",
     "difficulty": 2,
     "stem": "若 $A^{2}=E$，则 $A=E$ 或 $A=-E$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$A^{2}=E$ 的解很多，不限于 $\\pm E$。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$：$A^{2}=E$，但 $A\\ne\\pm E$。",
      "pitfall": "把实数的结论（$x^2=1$）搬到矩阵上。",
      "ref": "同济《线性代数》§2.1 习题"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-18",
     "type": "judge",
     "kp": "对角矩阵",
     "difficulty": 2,
     "stem": "两个同阶对角矩阵的乘积与顺序无关。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "对角矩阵相乘等于对角元逐项相乘，而数的乘法可交换。",
      "steps": "$\\mathrm{diag}(a_1,\\dots,a_n)\\mathrm{diag}(b_1,\\dots,b_n)=\\mathrm{diag}(a_1b_1,\\dots,a_nb_n)$。",
      "pitfall": "把对角矩阵的特殊性与一般矩阵混淆。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-19",
     "type": "judge",
     "kp": "行列式的乘法性质",
     "difficulty": 2,
     "stem": "若 $|AB|=0$，则 $|A|=0$ 或 $|B|=0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|AB|=|A||B|$，两个数之积为 $0$，至少一个为 $0$。",
      "steps": "这是数乘的性质，直接由乘法公式得到。",
      "pitfall": "把结论反用到矩阵上（$|AB|=0$ 推不出 $A=O$ 或 $B=O$）。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B4-20",
     "type": "judge",
     "kp": "秩的上界",
     "difficulty": 2,
     "stem": "对 $m\\times n$ 矩阵 $A$，有 $r(A)\\le\\min\\{m,n\\}$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "秩不超过行数，也不超过列数。",
      "steps": "秩 = 最大线性无关行（列）数，不可能超过总行（列）数。",
      "pitfall": "以为秩可以大于阶数。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B4-21",
     "type": "judge",
     "kp": "矩阵等价",
     "difficulty": 3,
     "stem": "两个同型矩阵若秩相等，则它们等价。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "同型矩阵等价 $\\iff$ 秩相同。",
      "steps": "两者都可用初等变换化为同一标准形 $\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}$。",
      "pitfall": "把“等价”理解成“相等”。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B4-22",
     "type": "judge",
     "kp": "初等矩阵",
     "difficulty": 2,
     "stem": "任何初等矩阵都可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "三类初等矩阵对应的行列式分别为 $k\\ (k\\ne0)$、$-1$、$1$，均非零。",
      "steps": "故初等矩阵可逆，且逆矩阵仍是同类型的初等矩阵。",
      "pitfall": "以为“倍乘 $k$”的初等矩阵在 $k=0$ 时也算（$k=0$ 不是初等变换）。",
      "ref": "同济《线性代数》§2.3"
     },
     "source": "同济·线代 §2.3"
    },
    {
     "id": "B4-23",
     "type": "judge",
     "kp": "消去律的条件",
     "difficulty": 3,
     "stem": "若 $AB=AC$ 且 $A\\ne O$，则 $B=C$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "消去律需要 $A$ 可逆，$A\\ne O$ 不够。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$，$C=O$：$AB=AC=O$，但 $B\\ne C$。",
      "pitfall": "把“非零”当成“可逆”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B4-24",
     "type": "judge",
     "kp": "转置与秩",
     "difficulty": 2,
     "stem": "$r(A^{\\mathrm T})=r(A)$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "转置不改变秩。",
      "steps": "行秩等于列秩，转置把行与列互换。",
      "pitfall": "以为转置会把秩“翻”成列数。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B4-25",
     "type": "judge",
     "kp": "伴随矩阵的可逆性",
     "difficulty": 3,
     "stem": "$n$ 阶方阵 $A$ 的伴随矩阵 $A^{*}$ 一定可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A^{*}|=|A|^{n-1}$，当 $|A|=0$ 时 $A^{*}$ 可能不可逆甚至为 $O$。",
      "steps": "反例 $A=O$：$A^{*}=O$，不可逆。又如 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$|A|=0$，$A^{*}=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$ 也不可逆。",
      "pitfall": "只记住“$A$ 可逆 $\\Rightarrow A^*$ 可逆”，把条件丢了。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    }
   ]
  },
  {
   "id": "B5",
   "track": "la",
   "name": "判断题（第二组）",
   "desc": "行列式展开、消去律、秩的定义",
   "questions": [
    {
     "id": "B5-01",
     "type": "judge",
     "kp": "行列式的倍乘性质",
     "difficulty": 1,
     "stem": "行列式某一行所有元素的公因子可以提到行列式记号外面。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "某一行乘 $k$，行列式乘 $k$。",
      "steps": "由性质：$\\begin{vmatrix}ka_{11}&ka_{12}\\\\a_{21}&a_{22}\\end{vmatrix}=k\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}$。",
      "pitfall": "误以为“可以对整行整体提因子”与“可以对整个矩阵提因子”是一回事。",
      "ref": "同济《线性代数》§1.2 性质 3"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-02",
     "type": "judge",
     "kp": "行列式为零的判定",
     "difficulty": 1,
     "stem": "若行列式中有两行成比例，则该行列式为 $0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两行成比例（含相等）时行向量组线性相关，行列式为 $0$。",
      "steps": "例如第二行 $=2\\times$ 第一行时，用 $r_2-2r_1$ 得到零行，行列式为 $0$。",
      "pitfall": "以为只有“完全相同”才为零。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-03",
     "type": "judge",
     "kp": "行列式的展开定理",
     "difficulty": 1,
     "stem": "$n$ 阶行列式等于任意一行的各元素与其对应代数余子式乘积之和。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "按行（列）展开定理：$|A|=\\sum_{k=1}^{n}a_{ik}A_{ik}$。",
      "steps": "这是行列式的基本展开定理，对任意一行（列）都成立。",
      "pitfall": "误以为只有第一行可以展开。",
      "ref": "同济《线性代数》§1.3 定理"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B5-04",
     "type": "judge",
     "kp": "行列式相等的含义",
     "difficulty": 2,
     "stem": "若 $|A|=|B|$，则 $A=B$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "行列式相等只说明两个数相等，不能推出矩阵相等。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$，$B=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ 与 $C=\\begin{pmatrix}2&0\\\\0&\\frac12\\end{pmatrix}$：$|C|=1=|A|$，但 $C\\ne A$。",
      "pitfall": "把“行列式”当成矩阵的唯一标识。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-05",
     "type": "judge",
     "kp": "转置与乘积",
     "difficulty": 2,
     "stem": "$(AB)^{\\mathrm T}=A^{\\mathrm T}B^{\\mathrm T}$（只要乘法有意义）。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "正确公式是 $(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$，顺序要反转。",
      "steps": "取 $A=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}1&0\\\\3&0\\end{pmatrix}$ 可验证 $(AB)^{\\mathrm T}\\ne A^{\\mathrm T}B^{\\mathrm T}$。",
      "pitfall": "漏掉反序。只有当 $A,B$ 可交换等特殊情形才可能碰巧成立。",
      "ref": "同济《线性代数》§2.1 性质"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B5-06",
     "type": "judge",
     "kp": "逆矩阵的唯一性",
     "difficulty": 1,
     "stem": "若 $A$ 可逆，则其逆矩阵唯一。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "设 $B,C$ 都是 $A$ 的逆，则 $B=B(AC)=(BA)C=C$。",
      "steps": "利用结合律与 $AB=BA=E$ 直接推出 $B=C$。",
      "pitfall": "担心“同一个矩阵有两个逆”；由结合律即可排除。",
      "ref": "同济《线性代数》§2.2 定理"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-07",
     "type": "judge",
     "kp": "伴随矩阵的可逆性",
     "difficulty": 2,
     "stem": "若 $A$ 可逆，则其伴随矩阵 $A^{*}$ 也可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|A^{*}|=|A|^{n-1}$，$|A|\\ne0$ 时 $|A^{*}|\\ne0$，故可逆。",
      "steps": "$A$ 可逆 $\\Rightarrow|A|\\ne0\\Rightarrow|A^{*}|=|A|^{n-1}\\ne0\\Rightarrow A^{*}$ 可逆。",
      "pitfall": "认为“伴随矩阵总是可逆”，忽略了 $|A|=0$ 时 $A^{*}$ 不可逆。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-08",
     "type": "judge",
     "kp": "秩的定义",
     "difficulty": 3,
     "stem": "若 $r(A)=r$，则 $A$ 中存在一个 $r+1$ 阶非零子式。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "秩为 $r$ 的含义是：**存在** $r$ 阶非零子式，且**所有** $r+1$ 阶子式全为零。",
      "steps": "若存在 $r+1$ 阶非零子式，则 $r(A)\\ge r+1$，与 $r(A)=r$ 矛盾。",
      "pitfall": "把“最高阶非零子式的阶数”记反，误以为高阶也存在非零子式。",
      "ref": "同济《线性代数》§3.2 定义"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B5-09",
     "type": "judge",
     "kp": "可逆矩阵的和",
     "difficulty": 2,
     "stem": "两个同阶可逆矩阵之和一定可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "可逆矩阵之和对**加法**不封闭。",
      "steps": "反例 $A=E$，$B=-E$，两者均可逆，但 $A+B=O$ 不可逆。",
      "pitfall": "把“可逆”当成对加法封闭的性质。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-10",
     "type": "judge",
     "kp": "可逆矩阵的消去律",
     "difficulty": 2,
     "stem": "若 $A$ 可逆且 $AB=AC$，则 $B=C$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "左乘 $A^{-1}$ 即可消去 $A$。",
      "steps": "$A^{-1}(AB)=A^{-1}(AC)\\Rightarrow EB=EC\\Rightarrow B=C$。",
      "pitfall": "把消去律当成对任意矩阵成立；这里 $A$ 可逆是关键前提。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B5-11",
     "type": "judge",
     "kp": "行列式的倍乘性质",
     "difficulty": 1,
     "stem": "行列式某列所有元素的公因子可以提到行列式记号外面。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "行列式对每一列（每一行）都是线性的。",
      "steps": "$\\begin{vmatrix}ka_{11}&a_{12}\\\\ka_{21}&a_{22}\\end{vmatrix}=k\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}$。",
      "pitfall": "误以为“整列提因子”与“整个矩阵提因子”是一回事。",
      "ref": "同济《线性代数》§1.2 性质 3"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-12",
     "type": "judge",
     "kp": "行列式为零的判定",
     "difficulty": 1,
     "stem": "若行列式中有两列相同，则行列式为 $0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "两列相同说明列向量组线性相关，行列式为 $0$。",
      "steps": "用列变换 $c_2-c_1$ 可造出零列，故行列式为 $0$。",
      "pitfall": "以为只有“行”相同才成立；行列式对行、列对称。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-13",
     "type": "judge",
     "kp": "行列式的单行线性",
     "difficulty": 2,
     "stem": "行列式可以按某一行拆成两个行列式之和（其余行保持不变）。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "行列式对单独一行是线性的（不是对整个矩阵）。",
      "steps": "$\\begin{vmatrix}a_{11}+b_{11}&a_{12}+b_{12}\\\\a_{21}&a_{22}\\end{vmatrix}=\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}+\\begin{vmatrix}b_{11}&b_{12}\\\\a_{21}&a_{22}\\end{vmatrix}$。",
      "pitfall": "把单行可加性误推广成“整个矩阵可加性”$|A+B|=|A|+|B|$。",
      "ref": "同济《线性代数》§1.2 性质 4"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-14",
     "type": "judge",
     "kp": "行列式为零的含义",
     "difficulty": 3,
     "stem": "若 $n$ 阶行列式 $|A|=0$，则 $A$ 的某一行可以由其余各行线性表示。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|A|=0\\iff$ 行向量组线性相关 $\\iff$ 至少一行可由其余行线性表示。",
      "steps": "由秩 $r(A)<n$ 与“线性相关”的定义即得。",
      "pitfall": "把“某一行可由其余行表示”窄化成“某一行为零行”。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B5-15",
     "type": "judge",
     "kp": "零行与可逆性",
     "difficulty": 1,
     "stem": "若方阵 $A$ 有一行全为零，则 $A$ 不可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "零行使 $|A|=0$，故不可逆。",
      "steps": "按零行展开得 $|A|=0$。",
      "pitfall": "以为只影响计算、不影响可逆性。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3"
    },
    {
     "id": "B5-16",
     "type": "judge",
     "kp": "可逆矩阵的和",
     "difficulty": 2,
     "stem": "若 $A,B$ 都可逆，则 $A+B$ 一定可逆。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "可逆矩阵之和对加法不封闭。",
      "steps": "反例 $A=E$，$B=-E$：两者都可逆，但 $A+B=O$ 不可逆。",
      "pitfall": "把“可逆”当成对加法封闭的性质。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-17",
     "type": "judge",
     "kp": "伴随矩阵与逆",
     "difficulty": 2,
     "stem": "若 $A$ 可逆，则 $A^{*}=|A|A^{-1}$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "由 $AA^{*}=|A|E$ 两边左乘 $A^{-1}$ 即可。",
      "steps": "$A^{*}=|A|A^{-1}$；这也是“伴随矩阵是逆矩阵的 $|A|$ 倍”的来源。",
      "pitfall": "写成 $A^{-1}=|A|A^{*}$（两者差了倒数关系）。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-18",
     "type": "judge",
     "kp": "伴随矩阵为零",
     "difficulty": 3,
     "stem": "若 $|A|=0$，则 $A^{*}=O$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "$|A|=0$ 时 $A^{*}$ 未必为零，只有当 $r(A)\\le n-2$ 时才为零。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$：$|A|=0$，但 $A^{*}=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}\\ne O$。",
      "pitfall": "把“$A$ 不可逆”与“伴随矩阵为零”混为一谈。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2"
    },
    {
     "id": "B5-19",
     "type": "judge",
     "kp": "秩为零",
     "difficulty": 2,
     "stem": "矩阵的秩为 $0$ 当且仅当它为零矩阵。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "秩为 $0$ 说明不存在非零子式，即所有元素为 $0$。",
      "steps": "非零矩阵至少有一个非零元素，即存在 $1$ 阶非零子式，秩 $\\ge1$。",
      "pitfall": "以为“秩很小”就等于“全零”，其实只有 $0$ 才是全零。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B5-20",
     "type": "judge",
     "kp": "满秩的含义",
     "difficulty": 2,
     "stem": "$n$ 阶方阵 $A$ 满足 $r(A)=n$ 的充要条件是它的行向量组线性无关。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "秩 = 行向量组的极大无关组所含向量个数。",
      "steps": "$r(A)=n$ 说明 $n$ 个行向量线性无关；反之亦然。",
      "pitfall": "把“满秩”只理解成“行列式不为零”，忘了它同时等价于行（列）向量组无关。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    },
    {
     "id": "B5-21",
     "type": "judge",
     "kp": "列相关与行列式",
     "difficulty": 2,
     "stem": "若 $n$ 阶方阵 $A$ 的列向量组线性相关，则 $|A|=0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "列向量组线性相关 $\\iff|A|=0$（方阵）。",
      "steps": "相关说明存在非零解 $Ax=0$，故 $A$ 不可逆，$|A|=0$。",
      "pitfall": "只把“行”相关与行列式联系起来，忘了列同样成立。",
      "ref": "同济《线性代数》§3.3"
     },
     "source": "同济·线代 §3.3"
    },
    {
     "id": "B5-22",
     "type": "judge",
     "kp": "零因子与行列式",
     "difficulty": 3,
     "stem": "若 $AB=O$（$A,B$ 为同阶方阵），则 $|A|=0$ 或 $|B|=0$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$|AB|=|A||B|=0$，两个数之积为零至少一个为零。",
      "steps": "由此可得：若 $A$ 可逆，则 $B=O$。",
      "pitfall": "把结论说成“$A=O$ 或 $B=O$”（矩阵层面不成立）。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2"
    },
    {
     "id": "B5-23",
     "type": "judge",
     "kp": "A^TA 的性质",
     "difficulty": 3,
     "stem": "若实矩阵 $A$ 满足 $A^{\\mathrm T}A=O$，则 $A=O$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$A^{\\mathrm T}A$ 的对角元是 $A$ 各列元素的平方和，全为零则每列全为零。",
      "steps": "$(A^{\\mathrm T}A)_{jj}=\\sum_i a_{ij}^{2}=0\\Rightarrow a_{ij}=0$。",
      "pitfall": "以为“转置乘自己为零”与“两个不同矩阵相乘为零”一样有零因子。",
      "ref": "同济《线性代数》§2.1 习题"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B5-24",
     "type": "judge",
     "kp": "幂等且可逆",
     "difficulty": 3,
     "stem": "若 $A$ 可逆且 $A^{2}=A$，则 $A=E$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "A",
     "solution": {
      "def": "$A^{2}=A$ 两边左乘 $A^{-1}$ 得 $A=E$。",
      "steps": "可逆是这里能“约去”的关键；不可逆时 $A$ 可以是任意投影矩阵。",
      "pitfall": "忽略可逆条件，直接说“$A^2=A$ 只有 $E$ 与 $O$”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1"
    },
    {
     "id": "B5-25",
     "type": "judge",
     "kp": "矩阵等价与行列式",
     "difficulty": 3,
     "stem": "若同阶方阵 $A$ 与 $B$ 等价，则 $|A|=|B|$。",
     "options": [
      {
       "label": "A",
       "text": "正确"
      },
      {
       "label": "B",
       "text": "错误"
      }
     ],
     "answer": "B",
     "solution": {
      "def": "等价只保证秩相同，不保证行列式相等。",
      "steps": "反例 $A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$，$B=\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix}$：两者秩都为 $2$、故等价，但 $|A|=1\\ne2=|B|$。",
      "pitfall": "把“等价”当成“相似”或“相等”。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2"
    }
   ]
  },
  {
   "id": "A6",
   "track": "sf",
   "name": "改错题（进阶）",
   "desc": "证明与求导里的典型错误",
   "questions": [
    {
     "id": "A6-01",
     "type": "find_error",
     "kp": "子列收敛与整体收敛",
     "difficulty": 2,
     "stem": "下面由「存在收敛子列」推出「数列收敛」的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$a_{2n}\\to1$，$a_{2n-1}\\to-1$，两者不同，故 $\\{a_n\\}$ 发散。",
      "steps": "指出“子列收敛不等于整体收敛，奇数项子列趋于 $-1$”即算对。",
      "pitfall": "致密性定理只保证“有界数列必有收敛子列”，仅此而已。",
      "ref": "华师《数学分析》上册 §1.2（子列与极限）"
     },
     "source": "华师·数分上 §1.2",
     "findError": {
      "wrong": "数列 $\\{(-1)^n\\}$ 有界，由致密性定理存在收敛子列；取子列 $a_{2n}=1$，它收敛于 $1$，所以 $\\lim_{n\\to\\infty}a_n=1$。",
      "span": "“所以 $\\lim_{n\\to\\infty}a_n=1$”这一句：子列收敛**不能**推出原数列收敛，还要看其它子列。",
      "kind": "把「存在收敛子列」当作「原数列收敛」",
      "verdict": "指出“子列收敛不等于整体收敛，奇数项子列趋于 $-1$”即算对。",
      "sentences": [
       "数列 $\\{(-1)^n\\}$ 有界，",
       "由致密性定理存在收敛子列；",
       "取子列 $a_{2n}=1$，",
       "它收敛于 $1$，",
       "所以 $\\lim_{n\\to\\infty}a_n=1$。"
      ],
      "badIndex": 4,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-02",
     "type": "find_error",
     "kp": "极限的四则运算",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to\\infty}\\dfrac{1}{x}\\cdot x$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\dfrac1x\\cdot x=1$，故原式 $=1$（先化简再取极限）。",
      "steps": "指出“不能拆开，$\\lim x$ 不存在，$0\\cdot\\infty$ 是未定式”即算对。",
      "pitfall": "拆极限是初学者最常犯的错误：先确认各部分极限都存在，再拆。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "原式可以拆成两个极限之积：$\\lim_{x\\to\\infty}\\dfrac1x$ 与 $\\lim_{x\\to\\infty}x$。前者是无穷小，后者是无穷大，而无穷小乘无穷大等于 $1$。",
      "span": "“$\\lim$ 拆成两个 $\\lim$ 之积”这一句：四则运算法则要求每个极限都存在且为**有限数**，而 $\\lim_{x\\to\\infty}x$ 不存在。",
      "kind": "对不存在的极限使用四则运算；把未定式 $0\\cdot\\infty$ 当成确定值",
      "verdict": "指出“不能拆开，$\\lim x$ 不存在，$0\\cdot\\infty$ 是未定式”即算对。",
      "sentences": [
       "原式可以拆成两个极限之积：",
       "$\\lim_{x\\to\\infty}\\dfrac1x$ 与 $\\lim_{x\\to\\infty}x$。",
       "前者是无穷小，",
       "后者是无穷大，",
       "而无穷小乘无穷大等于 $1$。"
      ],
      "badIndex": 4,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-03",
     "type": "find_error",
     "kp": "等价无穷小的使用范围",
     "difficulty": 3,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{\\ln(1+x)-x}{x^{2}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\ln(1+x)-x=-\\dfrac{x^{2}}{2}+o(x^{2})$，故原极限为 $-\\dfrac12$。",
      "steps": "指出“需展开到二阶：$\\ln(1+x)=x-\\frac{x^2}{2}+o(x^2)$”即算对。",
      "pitfall": "$\\ln(1+x)\\sim x$ 不含差的信息；两项同阶相减必须看到下一阶。",
      "ref": "裴礼文《数学分析中的典型问题与方法》§1.4"
     },
     "source": "裴礼文·典型问题 §1.4",
     "findError": {
      "wrong": "当 $x\\to0$ 时 $\\ln(1+x)\\sim x$，故 $\\ln(1+x)-x\\sim x-x=0$，所以原式 $=0$。",
      "span": "“$\\ln(1+x)\\sim x$，故 $\\ln(1+x)-x\\sim0$”这一句：等价替换只适用于**乘除**，加减中直接换会丢掉高阶项。",
      "kind": "加减法中滥用等价无穷小替换",
      "verdict": "指出“需展开到二阶：$\\ln(1+x)=x-\\frac{x^2}{2}+o(x^2)$”即算对。",
      "sentences": [
       "当 $x\\to0$ 时 $\\ln(1+x)\\sim x$，",
       "故 $\\ln(1+x)-x\\sim x-x=0$，",
       "所以原式 $=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-04",
     "type": "find_error",
     "kp": "指数函数的导数",
     "difficulty": 1,
     "stem": "下面求 $\\left(a^{x}\\right)'$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\left(a^{x}\\right)'=a^{x}\\ln a$；特例 $\\left(e^{x}\\right)'=e^{x}$。",
      "steps": "指出“应写成 $a^x=e^{x\\ln a}$ 再求导，结果为 $a^x\\ln a$”即算对。",
      "pitfall": "幂函数 $x^n$（底是变量）与指数函数 $a^x$（指数是变量）的公式完全不同。",
      "ref": "同济《高等数学》上册 §2.2（基本求导公式）"
     },
     "source": "同济·高数上 §2.2",
     "findError": {
      "wrong": "由幂函数求导公式 $\\left(x^{n}\\right)'=nx^{n-1}$，把底数 $a$ 看成参数、指数 $x$ 看成幂次，得 $\\left(a^{x}\\right)'=x\\,a^{x-1}$。",
      "span": "“把指数 $x$ 看成幂次”这一句：$a^{x}$ 是**指数函数**（变量在指数上），不是幂函数，公式用错了对象。",
      "kind": "把指数函数当幂函数，套错求导公式",
      "verdict": "指出“应写成 $a^x=e^{x\\ln a}$ 再求导，结果为 $a^x\\ln a$”即算对。",
      "sentences": [
       "由幂函数求导公式 $\\left(x^{n}\\right)'=nx^{n-1}$，",
       "把底数 $a$ 看成参数、指数 $x$ 看成幂次，",
       "得 $\\left(a^{x}\\right)'=x\\,a^{x-1}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-05",
     "type": "find_error",
     "kp": "复合函数的极限",
     "difficulty": 3,
     "stem": "设 $f(t)=\\begin{cases}1,&t\\ne0\\\\0,&t=0\\end{cases}$，求 $\\lim_{x\\to0}f(\\sin x)$。下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$x\\ne0$ 且充分接近 $0$ 时 $\\sin x\\ne0$，故 $f(\\sin x)\\equiv1$，极限为 $1$。",
      "steps": "指出“$f$ 在 $0$ 处不连续，不能直接代入”即算对。",
      "pitfall": "$\\lim f(g(x))=f(\\lim g(x))$ 成立的前提是 $f$ 在极限点连续，这条最容易被省略。",
      "ref": "同济《高等数学》上册 §1.5（复合函数极限）"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "当 $x\\to0$ 时 $\\sin x\\to0$，由复合函数的极限运算法则，$\\lim_{x\\to0}f(\\sin x)=f\\left(\\lim_{x\\to0}\\sin x\\right)=f(0)=0$。",
      "span": "“$=f(\\lim\\sin x)=f(0)$”这一句：把极限移进 $f$ 里，要求外层函数在对应点**连续**，而 $f$ 在 $t=0$ 处不连续。",
      "kind": "复合函数极限法则漏掉「外层连续」的条件",
      "verdict": "指出“$f$ 在 $0$ 处不连续，不能直接代入”即算对。",
      "sentences": [
       "当 $x\\to0$ 时 $\\sin x\\to0$，",
       "由复合函数的极限运算法则，",
       "$\\lim_{x\\to0}f(\\sin x)=f\\left(\\lim_{x\\to0}\\sin x\\right)=f(0)=0$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-06",
     "type": "find_error",
     "kp": "隐函数求导",
     "difficulty": 2,
     "stem": "由 $x^{2}+xy+y^{2}=3$ 求 $y'$，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$2x+(y+xy')+2yy'=0$，故 $y'=-\\dfrac{2x+y}{x+2y}$。",
      "steps": "指出“$(xy)'=y+xy'$，应得 $2x+y+xy'+2yy'=0$”即算对。",
      "pitfall": "看到 $y$ 就当常数是隐函数求导最典型的错误。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4",
     "findError": {
      "wrong": "两边对 $x$ 求导：$2x+y+2yy'=0$，解得 $y'=-\\dfrac{2x+y}{2y}$。",
      "span": "“$2x+y+2yy'=0$”中的 $y$ 这一项：$y=y(x)$，故 $(xy)'=y+xy'$，漏掉了 $xy'$。",
      "kind": "对含 $y$ 的乘积项求导时漏掉 $y'$",
      "verdict": "指出“$(xy)'=y+xy'$，应得 $2x+y+xy'+2yy'=0$”即算对。",
      "sentences": [
       "两边对 $x$ 求导：",
       "$2x+y+2yy'=0$，",
       "解得 $y'=-\\dfrac{2x+y}{2y}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-07",
     "type": "find_error",
     "kp": "罗尔定理的条件",
     "difficulty": 2,
     "stem": "下面用罗尔定理推出的结论有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：罗尔定理需要 ① $[a,b]$ 连续 ② $(a,b)$ 可导 ③ $f(a)=f(b)$，三个条件缺一不可。",
      "steps": "指出“缺 $f(a)=f(b)$ 这一条，故定理不能使用”即算对。",
      "pitfall": "由“矛盾”反推“定理错”，是最常见的逻辑倒置——先查条件。",
      "ref": "同济《高等数学》上册 §3.1 定理 1"
     },
     "source": "同济·高数上 §3.1",
     "findError": {
      "wrong": "$f(x)=x$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，满足罗尔定理的条件，故存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=0$；但 $f'(x)\\equiv1$，于是 $1=0$，说明定理不成立。",
      "span": "“满足罗尔定理的条件”这一句：罗尔定理还要求 $f(0)=f(1)$，而此处 $0\\ne1$。",
      "kind": "忽略罗尔定理的第三个条件（端点函数值相等）",
      "verdict": "指出“缺 $f(a)=f(b)$ 这一条，故定理不能使用”即算对。",
      "sentences": [
       "$f(x)=x$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，",
       "满足罗尔定理的条件，",
       "故存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=0$；",
       "但 $f'(x)\\equiv1$，",
       "于是 $1=0$，",
       "说明定理不成立。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-08",
     "type": "find_error",
     "kp": "极值的第二充分条件",
     "difficulty": 3,
     "stem": "下面判断 $f(x)=x^{4}$ 在 $x=0$ 处极值的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$x^{4}\\ge0=f(0)$，故 $x=0$ 是极小值点（也是最小值点）。",
      "steps": "指出“第二充分条件要求 $f''(x_0)\\ne0$，此处失效，应改用定义或一阶导数变号”即算对。",
      "pitfall": "“判不了”不等于“不成立”，这是二阶导判据最容易踩的坑。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4",
     "findError": {
      "wrong": "$f'(x)=4x^{3}$，故 $f'(0)=0$；又 $f''(x)=12x^{2}$，$f''(0)=0$。由极值第二充分条件，$f''(0)=0$ 说明 $x=0$ 不是极值点。",
      "span": "“$f''(0)=0$ 说明不是极值点”这一句：第二充分条件只在 $f''(x_0)\\ne0$ 时给结论；$f''=0$ 时它**失效**，必须另判。",
      "kind": "把「$f''=0$」误当成「非极值」的判据",
      "verdict": "指出“第二充分条件要求 $f''(x_0)\\ne0$，此处失效，应改用定义或一阶导数变号”即算对。",
      "sentences": [
       "$f'(x)=4x^{3}$，",
       "故 $f'(0)=0$；",
       "又 $f''(x)=12x^{2}$，",
       "$f''(0)=0$。",
       "由极值第二充分条件，",
       "$f''(0)=0$ 说明 $x=0$ 不是极值点。"
      ],
      "badIndex": 5,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-09",
     "type": "find_error",
     "kp": "ε-δ 定义中的 δ",
     "difficulty": 3,
     "stem": "下面用定义证明 $\\lim_{x\\to2}x^{2}=4$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：先限制 $|x-2|<1$，得 $|x+2|<5$；再取 $\\delta=\\min\\left\\{1,\\dfrac{\\varepsilon}{5}\\right\\}$。",
      "steps": "指出“$\\delta$ 只能依赖 $\\varepsilon$，应先限制 $|x-2|<1$ 再取 $\\delta=\\min\\{1,\\varepsilon/5\\}$”即算对。",
      "pitfall": "$\\delta$ 里出现 $x$ 是 $\\varepsilon$-$\\delta$ 证明最隐蔽的错误。",
      "ref": "华师《数学分析》上册 §1.3"
     },
     "source": "华师·数分上 §1.3",
     "findError": {
      "wrong": "对任意 $\\varepsilon>0$，取 $\\delta=|x-2|$；当 $0<|x-2|<\\delta$ 时，$|x^{2}-4|=|x-2|\\cdot|x+2|<5|x-2|<\\varepsilon$，故极限为 $4$。",
      "span": "“取 $\\delta=|x-2|$”这一句：$\\delta$ 必须只依赖于 $\\varepsilon$，不能含有 $x$（否则是循环定义，且对某些 $x$ 不成立）。",
      "kind": "δ 依赖 x（量词错误）",
      "verdict": "指出“$\\delta$ 只能依赖 $\\varepsilon$，应先限制 $|x-2|<1$ 再取 $\\delta=\\min\\{1,\\varepsilon/5\\}$”即算对。",
      "sentences": [
       "对任意 $\\varepsilon>0$，",
       "取 $\\delta=|x-2|$；",
       "当 $0<|x-2|<\\delta$ 时，",
       "$|x^{2}-4|=|x-2|\\cdot|x+2|<5|x-2|<\\varepsilon$，",
       "故极限为 $4$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-10",
     "type": "find_error",
     "kp": "商的极限法则",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{n\\to\\infty}\\dfrac{1/n}{1/n^{2}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\dfrac{1/n}{1/n^{2}}=n\\to+\\infty$，即极限不存在（发散到无穷）。",
      "steps": "指出“应先化简为 $n$，再判断它趋于 $+\\infty$”即算对。",
      "pitfall": "$\\dfrac00$ 只是“未定式”，不是结论；先化简再说。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "由商的极限法则，原式 $=\\dfrac{\\lim_{n\\to\\infty}1/n}{\\lim_{n\\to\\infty}1/n^{2}}=\\dfrac{0}{0}$，分母为 $0$ 无意义，故原极限不存在。",
      "span": "“$=\\dfrac{\\lim 1/n}{\\lim 1/n^{2}}$”这一句：商的法则要求**分母极限不为 0**，此处分母趋于 $0$，法则不适用。",
      "kind": "分母极限为 0 时仍套用商的极限法则",
      "verdict": "指出“应先化简为 $n$，再判断它趋于 $+\\infty$”即算对。",
      "sentences": [
       "由商的极限法则，",
       "原式 $=\\dfrac{\\lim_{n\\to\\infty}1/n}{\\lim_{n\\to\\infty}1/n^{2}}=\\dfrac{0}{0}$，",
       "分母为 $0$ 无意义，",
       "故原极限不存在。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-11",
     "type": "find_error",
     "kp": "递推数列的极限",
     "difficulty": 3,
     "stem": "设 $a_1=1$，$a_{n+1}=2a_n$，下面求 $\\lim a_n$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$a_n=2^{n-1}\\to+\\infty$，极限不存在。",
      "steps": "指出“必须先证收敛（如单调有界），本题 $a_n=2^{n-1}$ 发散”即算对。",
      "pitfall": "“设极限为 A 代进去解”是标准套路，但前提是极限存在——这一步常被跳过。",
      "ref": "同济《高等数学》上册 §1.6"
     },
     "source": "同济·高数上 §1.6",
     "findError": {
      "wrong": "设 $\\lim_{n\\to\\infty}a_n=A$，对递推式两边取极限得 $A=2A$，解得 $A=0$，故 $\\lim a_n=0$。",
      "span": "“设 $\\lim a_n=A$”这一句：**先要证明极限存在**，才能设它为 $A$ 并代入递推式；此处 $a_n=2^{n-1}$ 发散。",
      "kind": "未证明极限存在就设极限",
      "verdict": "指出“必须先证收敛（如单调有界），本题 $a_n=2^{n-1}$ 发散”即算对。",
      "sentences": [
       "设 $\\lim_{n\\to\\infty}a_n=A$，",
       "对递推式两边取极限得 $A=2A$，",
       "解得 $A=0$，",
       "故 $\\lim a_n=0$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-12",
     "type": "find_error",
     "kp": "夹逼准则的条件",
     "difficulty": 3,
     "stem": "下面用夹逼准则求极限的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：夹逼准则要求 $a_n\\le b_n\\le c_n$ 且 $\\lim a_n=\\lim c_n$；本题只能得到 $0\\le\\liminf\\le\\limsup\\le1$，无法定值。",
      "steps": "指出“两侧极限不同，夹逼不成立”即算对。",
      "pitfall": "不等式成立不等于能用夹逼；两侧必须“夹到同一点”。",
      "ref": "同济《高等数学》上册 §1.6 准则 I"
     },
     "source": "同济·高数上 §1.6",
     "findError": {
      "wrong": "因为 $0\\le a_n\\le 1+\\dfrac{(-1)^{n}}{n}$，右端趋于 $1$，由夹逼准则得 $\\lim a_n=1$。",
      "span": "“由夹逼准则得 $a_n\\to1$”这一句：夹逼要求两侧极限**相同**，这里左端是 $0$、右端是 $1$，条件不满足。",
      "kind": "忽略“两侧极限相等”这个前提",
      "verdict": "指出“两侧极限不同，夹逼不成立”即算对。",
      "sentences": [
       "因为 $0\\le a_n\\le 1+\\dfrac{(-1)^{n}}{n}$，",
       "右端趋于 $1$，",
       "由夹逼准则得 $\\lim a_n=1$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-13",
     "type": "find_error",
     "kp": "洛必达法则的前提",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{|x|}{x}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：左极限为 $-1$、右极限为 $1$，故原极限不存在。",
      "steps": "指出“$|x|$ 在 $0$ 处不可导，应分左右极限讨论”即算对。",
      "pitfall": "洛必达前先确认两件事：$0/0$ 或 $\\infty/\\infty$、且在邻域内可导。",
      "ref": "同济《高等数学》上册 §3.2"
     },
     "source": "同济·高数上 §3.2",
     "findError": {
      "wrong": "分子分母都趋于 $0$，属 $\\dfrac00$ 型；由洛必达法则，原式 $=\\lim_{x\\to0}\\dfrac{(|x|)'}{(x)'}=\\lim_{x\\to0}\\dfrac11=1$。",
      "span": "“由洛必达法则”这一句：$|x|$ 在 $x=0$ 处**不可导**，洛必达要求在该点附近可导，前提不成立。",
      "kind": "对不可导的函数使用洛必达法则",
      "verdict": "指出“$|x|$ 在 $0$ 处不可导，应分左右极限讨论”即算对。",
      "sentences": [
       "分子分母都趋于 $0$，",
       "属 $\\dfrac00$ 型；",
       "由洛必达法则，",
       "原式 $=\\lim_{x\\to0}\\dfrac{(|x|)'}{(x)'}=\\lim_{x\\to0}\\dfrac11=1$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-14",
     "type": "find_error",
     "kp": "泰勒展开的阶数",
     "difficulty": 3,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{e^{x}-1-x-\\frac{x^{2}}{2}}{x^{3}}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$e^{x}=1+x+\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}+o(x^{3})$，故极限为 $\\dfrac16$。",
      "steps": "指出“应展开到 $x^{3}$ 项，得 $\\frac{x^3}{6}+o(x^3)$”即算对。",
      "pitfall": "分母是 $x^k$ 就要展开到 $x^k$ 项，否则余项的阶数判断会出错。",
      "ref": "同济《高等数学》上册 §3.3"
     },
     "source": "同济·高数上 §3.3",
     "findError": {
      "wrong": "由 $e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$，分子 $=o(x^{2})$，所以原式 $=\\lim\\dfrac{o(x^{2})}{x^{3}}=0$。",
      "span": "“分子 $=o(x^2)$，故极限为 $0$”这一句：$o(x^2)/x^3$ **不是** $0$（阶数不够，$x^3$ 项漏掉了）。",
      "kind": "泰勒展开阶数不足，误判余项",
      "verdict": "指出“应展开到 $x^{3}$ 项，得 $\\frac{x^3}{6}+o(x^3)$”即算对。",
      "sentences": [
       "由 $e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$，",
       "分子 $=o(x^{2})$，",
       "所以原式 $=\\lim\\dfrac{o(x^{2})}{x^{3}}=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-15",
     "type": "find_error",
     "kp": "导函数的极限与导数值",
     "difficulty": 3,
     "stem": "设 $f(x)=\\begin{cases}x^{2}\\sin\\dfrac1x,&x\\ne0\\\\0,&x=0\\end{cases}$，下面判断 $f'(0)$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f'(0)=0$；但 $f'$ 在 $0$ 处不连续（该点导数值与导函数极限不等）。",
      "steps": "指出“要用定义算：$\\lim\\frac{f(x)-f(0)}{x}=\\lim x\\sin\\frac1x=0$”即算对。",
      "pitfall": "$f'(x_0)$ 与 $\\lim_{x\\to x_0}f'(x)$ 是两回事，只有 $f'$ 连续时二者才相等。",
      "ref": "华师《数学分析》上册 §3.1"
     },
     "source": "华师·数分上 §3.1",
     "findError": {
      "wrong": "当 $x\\ne0$ 时 $f'(x)=2x\\sin\\dfrac1x-\\cos\\dfrac1x$；当 $x\\to0$ 时 $\\cos\\dfrac1x$ 无极限，故 $f'(0)$ 不存在。",
      "span": "“故 $f'(0)$ 不存在”这一句：$x\\to0$ 时 $f'(x)$ 无极限，只能说明**导函数不连续**，不能说明 $f'(0)$ 不存在。",
      "kind": "用导函数的极限代替导数值",
      "verdict": "指出“要用定义算：$\\lim\\frac{f(x)-f(0)}{x}=\\lim x\\sin\\frac1x=0$”即算对。",
      "sentences": [
       "当 $x\\ne0$ 时 $f'(x)=2x\\sin\\dfrac1x-\\cos\\dfrac1x$；",
       "当 $x\\to0$ 时 $\\cos\\dfrac1x$ 无极限，",
       "故 $f'(0)$ 不存在。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-16",
     "type": "find_error",
     "kp": "单调性与定义域",
     "difficulty": 3,
     "stem": "下面判断 $f(x)=\\dfrac1x$ 单调性的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f$ 在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 上分别递减，但在整个定义域上不单调。",
      "steps": "指出“只能在每一段上分别单调递减；反例 $f(-1)=-1<f(1)=1$”即算对。",
      "pitfall": "单调性的结论必须限定在**区间**上，跨过间断点就失效。",
      "ref": "同济《高等数学》上册 §3.3"
     },
     "source": "同济·高数上 §3.3",
     "findError": {
      "wrong": "$f'(x)=-\\dfrac{1}{x^{2}}<0$ 对一切 $x\\ne0$ 成立，故 $f$ 在其定义域内单调递减。",
      "span": "“故 $f$ 在其定义域内单调递减”这一句：定义域 $(-\\infty,0)\\cup(0,+\\infty)$ 不连通，不能把两段的单调性合并。",
      "kind": "在分离的定义域上直接合并单调性",
      "verdict": "指出“只能在每一段上分别单调递减；反例 $f(-1)=-1<f(1)=1$”即算对。",
      "sentences": [
       "$f'(x)=-\\dfrac{1}{x^{2}}<0$ 对一切 $x\\ne0$ 成立，",
       "故 $f$ 在其定义域内单调递减。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-17",
     "type": "find_error",
     "kp": "等价无穷小",
     "difficulty": 2,
     "stem": "下面求 $\\lim_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\sqrt{1+x}-1=\\dfrac{x}{\\sqrt{1+x}+1}\\to\\dfrac12$。",
      "steps": "指出“应为 $\\frac{x}{2}$，极限是 $\\frac12$”即算对。",
      "pitfall": "$(1+x)^{\\alpha}-1\\sim\\alpha x$，$\\alpha=\\frac12$ 时是 $\\frac{x}{2}$ 而不是 $x$。",
      "ref": "同济《高等数学》上册 §1.7"
     },
     "source": "同济·高数上 §1.7",
     "findError": {
      "wrong": "当 $x\\to0$ 时 $\\sqrt{1+x}-1\\sim x$，代入得原式 $=\\lim\\dfrac{x}{x}=1$。",
      "span": "“$\\sqrt{1+x}-1\\sim x$”这一句：正确结果为 $\\sqrt{1+x}-1\\sim\\dfrac{x}{2}$。",
      "kind": "等价无穷小系数错误",
      "verdict": "指出“应为 $\\frac{x}{2}$，极限是 $\\frac12$”即算对。",
      "sentences": [
       "当 $x\\to0$ 时 $\\sqrt{1+x}-1\\sim x$，",
       "代入得原式 $=\\lim\\dfrac{x}{x}=1$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-18",
     "type": "find_error",
     "kp": "极值与最值",
     "difficulty": 2,
     "stem": "下面求 $f(x)=x^{3}-3x$ 最小值的说法有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f$ 在 $\\mathbb{R}$ 上无下界、无上界，$-2$ 与 $2$ 分别是局部极小、极大值。",
      "steps": "指出“函数无下界，最小值不存在；$-2$ 是局部极小值”即算对。",
      "pitfall": "极值是“局部”概念，最值是“整体”概念；开放式定义域要检查两端行为。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4",
     "findError": {
      "wrong": "$f'(x)=3x^{2}-3$，驻点为 $x=\\pm1$；因为 $f$ 先减后增，故最小值是 $f(1)=-2$。",
      "span": "“故最小值是 $f(1)$”这一句：$x^3-3x$ 当 $x\\to-\\infty$ 时趋于 $-\\infty$，**没有最小值**；$-2$ 只是极小值。",
      "kind": "把极小值当成最小值",
      "verdict": "指出“函数无下界，最小值不存在；$-2$ 是局部极小值”即算对。",
      "sentences": [
       "$f'(x)=3x^{2}-3$，",
       "驻点为 $x=\\pm1$；",
       "因为 $f$ 先减后增，",
       "故最小值是 $f(1)=-2$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-19",
     "type": "find_error",
     "kp": "极限的四则运算",
     "difficulty": 3,
     "stem": "下面由商式极限反推分子分母极限的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\sin x\\to0$ 要单独验证（如 $|\\sin x|\\le|x|$），不能由商的极限反推。",
      "steps": "指出“法则没有逆命题，要单独论证”即算对。",
      "pitfall": "运算法则是“已知各部分 → 得整体”，反向推理在各部分极限不存在时会失效。",
      "ref": "同济《高等数学》上册 §1.5"
     },
     "source": "同济·高数上 §1.5",
     "findError": {
      "wrong": "已知 $\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$，且 $f(x)=\\dfrac{\\sin x}{x}$；由商的极限法则，分母 $x\\to0$，故分子 $\\sin x\\to0$。",
      "span": "“由商的极限法则，分母 $\\to0$，故分子 $\\to0$”这一句：法则只能由“分子、分母的极限都存在”推出商的极限，不能反过来用。",
      "kind": "把极限四则运算法则倒着用",
      "verdict": "指出“法则没有逆命题，要单独论证”即算对。",
      "sentences": [
       "已知 $\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$，",
       "且 $f(x)=\\dfrac{\\sin x}{x}$；",
       "由商的极限法则，",
       "分母 $x\\to0$，",
       "故分子 $\\sin x\\to0$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-20",
     "type": "find_error",
     "kp": "可去间断点与连续",
     "difficulty": 2,
     "stem": "下面关于 $f(x)=\\dfrac{\\sin x}{x}$ 在 $x=0$ 处连续性的说法有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$f$ 在 $x=0$ 无定义，是**可去间断点**；令 $f(0)=1$ 后可连续延拓。",
      "steps": "指出“$0$ 处无定义，属可去间断点；补充定义后才连续”即算对。",
      "pitfall": "连续的三要素：有定义、极限存在、极限等于函数值——缺一不可。",
      "ref": "同济《高等数学》上册 §1.8"
     },
     "source": "同济·高数上 §1.8",
     "findError": {
      "wrong": "因为 $\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$ 存在，所以 $f$ 在 $x=0$ 处连续，且 $f(0)=1$。",
      "span": "“所以 $f$ 在 $x=0$ 处连续”这一句：$f$ 在 $0$ 处**没有定义**，谈不上连续；$f(0)=1$ 是人为补充的。",
      "kind": "把“补充定义后连续”说成“本来就连续”",
      "verdict": "指出“$0$ 处无定义，属可去间断点；补充定义后才连续”即算对。",
      "sentences": [
       "因为 $\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$ 存在，",
       "所以 $f$ 在 $x=0$ 处连续，",
       "且 $f(0)=1$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-21",
     "type": "find_error",
     "kp": "高阶导数",
     "difficulty": 2,
     "stem": "下面求 $y=x^{2}e^{x}$ 二阶导数的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$y'=(x^{2}+2x)e^{x}$，$y''=(x^{2}+4x+2)e^{x}$。",
      "steps": "指出“应得 $y''=(x^{2}+4x+2)e^{x}$”即算对。",
      "pitfall": "每求一次导都要完整地用一次乘积法则。",
      "ref": "同济《高等数学》上册 §2.3"
     },
     "source": "同济·高数上 §2.3",
     "findError": {
      "wrong": "$y'=2xe^{x}+x^{2}e^{x}$；再求导得 $y''=2e^{x}+x^{2}e^{x}=(x^{2}+2)e^{x}$。",
      "span": "“$y''=2e^{x}+x^{2}e^{x}$”这一句：对 $x^{2}e^{x}$ 再求导时又漏了乘积的第二项，应为 $(x^{2}+2x)e^{x}$。",
      "kind": "二阶求导时漏项",
      "verdict": "指出“应得 $y''=(x^{2}+4x+2)e^{x}$”即算对。",
      "sentences": [
       "$y'=2xe^{x}+x^{2}e^{x}$；",
       "再求导得 $y''=2e^{x}+x^{2}e^{x}=(x^{2}+2)e^{x}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-22",
     "type": "find_error",
     "kp": "隐函数在竖直切线处",
     "difficulty": 3,
     "stem": "对 $x^{2}+y^{2}=1$，下面求点 $(1,0)$ 处导数的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：在 $(1,0)$ 处切线为 $x=1$，竖直，$\\dfrac{dy}{dx}$ 不存在。",
      "steps": "指出“该点切线竖直，$y'$ 不存在”即算对。",
      "pitfall": "隐函数求导后要检查分母是否为零，零点处要看切线方向。",
      "ref": "同济《高等数学》上册 §2.4"
     },
     "source": "同济·高数上 §2.4",
     "findError": {
      "wrong": "由 $y'=-\\dfrac{x}{y}$，代入 $(1,0)$ 得 $y'=-\\dfrac{1}{0}$；因为分母为 $0$，所以 $y'=0$。",
      "span": "“因为分母为 $0$，所以 $y'=0$”这一句：分母为 $0$ 说明导数**不存在**（切线竖直），不是 $0$。",
      "kind": "把“分母为 0”判成导数为 0",
      "verdict": "指出“该点切线竖直，$y'$ 不存在”即算对。",
      "sentences": [
       "由 $y'=-\\dfrac{x}{y}$，",
       "代入 $(1,0)$ 得 $y'=-\\dfrac{1}{0}$；",
       "因为分母为 $0$，",
       "所以 $y'=0$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-23",
     "type": "find_error",
     "kp": "导数的符号与极值",
     "difficulty": 2,
     "stem": "下面由 $f'(x_0)>0$ 推出极值的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：极值的必要条件是可导点处 $f'(x_0)=0$；$f'(x_0)>0$ 时函数在该点附近严格递增。",
      "steps": "指出“$f'(x_0)>0$ 说明递增，不是极值点”即算对。",
      "pitfall": "极值点只能在驻点或不可导点中找，导数为正的点先排除。",
      "ref": "同济《高等数学》上册 §3.4"
     },
     "source": "同济·高数上 §3.4",
     "findError": {
      "wrong": "因为 $f'(x_0)>0$，函数在 $x_0$ 处上升，所以 $x_0$ 一定是 $f$ 的极小值点。",
      "span": "“所以 $x_0$ 一定是极小值点”这一句：导数为正说明在该点附近**递增**，递增点不可能是极值点。",
      "kind": "把“递增”当成“极小值”",
      "verdict": "指出“$f'(x_0)>0$ 说明递增，不是极值点”即算对。",
      "sentences": [
       "因为 $f'(x_0)>0$，",
       "函数在 $x_0$ 处上升，",
       "所以 $x_0$ 一定是 $f$ 的极小值点。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-24",
     "type": "find_error",
     "kp": "导数的定义式",
     "difficulty": 2,
     "stem": "下面用定义求 $f(x)=x^{2}$ 在 $x_0$ 处导数的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\lim_{x\\to x_0}\\dfrac{x^{2}-x_0^{2}}{x-x_0}=\\lim_{x\\to x_0}(x+x_0)=2x_0$。",
      "steps": "指出“分母应为 $x-x_0$，结果为 $2x_0$”即算对。",
      "pitfall": "分母写成 $x$ 会让量纲与极限值都错，这是“看起来差不多”的典型错误。",
      "ref": "同济《高等数学》上册 §2.1"
     },
     "source": "同济·高数上 §2.1",
     "findError": {
      "wrong": "由定义 $f'(x_0)=\\lim_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x}$，代入得 $\\lim_{x\\to x_0}\\dfrac{x^{2}-x_0^{2}}{x}=\\lim_{x\\to x_0}\\left(x-\\dfrac{x_0^{2}}{x}\\right)=0$。",
      "span": "“$\\frac{f(x)-f(x_0)}{x}$”这一句：分母应为 $x-x_0$，漏了 $-x_0$。",
      "kind": "导数定义的分母写错",
      "verdict": "指出“分母应为 $x-x_0$，结果为 $2x_0$”即算对。",
      "sentences": [
       "由定义 $f'(x_0)=\\lim_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x}$，",
       "代入得 $\\lim_{x\\to x_0}\\dfrac{x^{2}-x_0^{2}}{x}=\\lim_{x\\to x_0}\\left(x-\\dfrac{x_0^{2}}{x}\\right)=0$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "A6-25",
     "type": "find_error",
     "kp": "极限的保序性",
     "difficulty": 3,
     "stem": "下面由严格不等式推出极限严格不等式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$a_n<b_n\\Rightarrow\\lim a_n\\le\\lim b_n$；本例两者都趋于 $0$。",
      "steps": "指出“只能得 $\\le$，反例 $a_n=\\frac1n,\\ b_n=\\frac2n$”即算对。",
      "pitfall": "“逐项严格”取极限后可能“相等”，这是保序性的边界。",
      "ref": "同济《高等数学》上册 §1.2"
     },
     "source": "同济·高数上 §1.2",
     "findError": {
      "wrong": "已知 $a_n<b_n$ 对一切 $n$ 成立，且两数列都收敛，故 $\\lim a_n<\\lim b_n$。",
      "span": "“故 $\\lim a_n<\\lim b_n$”这一句：保序性只能给出 $\\le$，等号可以成立。",
      "kind": "把极限的保序性加强成严格不等",
      "verdict": "指出“只能得 $\\le$，反例 $a_n=\\frac1n,\\ b_n=\\frac2n$”即算对。",
      "sentences": [
       "已知 $a_n<b_n$ 对一切 $n$ 成立，",
       "且两数列都收敛，",
       "故 $\\lim a_n<\\lim b_n$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    }
   ]
  },
  {
   "id": "B6",
   "track": "la",
   "name": "改错题",
   "desc": "行列式与矩阵运算的常见错误",
   "questions": [
    {
     "id": "B6-01",
     "type": "find_error",
     "kp": "行列式的加法",
     "difficulty": 1,
     "stem": "下面计算行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$A+B=3E$，$|A+B|=3^{2}=9$。反例即可说明分配律不成立。",
      "steps": "指出“行列式只对**某一行**线性，对矩阵加法没有分配律”即算对。",
      "pitfall": "行列式是“多重线性”的：只对单独一行成立，对整体矩阵不成立。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "设 $A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$，$B=\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$。由行列式对矩阵加法可分配，$|A+B|=|A|+|B|=1+4=5$。",
      "span": "“由行列式对矩阵加法可分配”这一句：行列式**不是**对矩阵加法线性的，$|A+B|\\ne|A|+|B|$。",
      "kind": "误以为 $|A+B|=|A|+|B|$",
      "verdict": "指出“行列式只对**某一行**线性，对矩阵加法没有分配律”即算对。",
      "sentences": [
       "设 $A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$，",
       "$B=\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$。",
       "由行列式对矩阵加法可分配，",
       "$|A+B|=|A|+|B|=1+4=5$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-02",
     "type": "find_error",
     "kp": "数乘矩阵的行列式",
     "difficulty": 2,
     "stem": "设 $A$ 为 $3$ 阶方阵且 $|A|=3$，求 $|2A|$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|2A|=2^{3}\\cdot3=24$。",
      "steps": "指出“$|kA|=k^{n}|A|$，此处 $n=3$，结果应为 $24$”即算对。",
      "pitfall": "把“某一行乘 $k$”与“整个矩阵乘 $k$”混为一谈。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "$|2A|$ 只是把 $|A|$ 乘上 $2$，所以 $|2A|=2|A|$。代入 $|A|=3$，得 $|2A|=6$。",
      "span": "“$|2A|=2|A|$”：$2A$ 是**每一行**都乘以 $2$，$3$ 阶时要提 $3$ 次，故 $|2A|=2^{3}|A|$。",
      "kind": "数乘矩阵时行列式的倍数只提了一次",
      "verdict": "指出“$|kA|=k^{n}|A|$，此处 $n=3$，结果应为 $24$”即算对。",
      "sentences": [
       "$|2A|$ 只是把 $|A|$ 乘上 $2$，",
       "所以 $|2A|=2|A|$。",
       "代入 $|A|=3$，",
       "得 $|2A|=6$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-03",
     "type": "find_error",
     "kp": "行列式的换行性质",
     "difficulty": 1,
     "stem": "下面关于行列式换行的结论有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$，交换两行得 $\\begin{vmatrix}c&d\\\\a&b\\end{vmatrix}=bc-ad=-(ad-bc)$。",
      "steps": "指出“互换两行后行列式等于原来的相反数”即算对。",
      "pitfall": "若换行不变号，则两行相同的行列式将推出 $|A|=-|A|$ 之外的结论，整个理论都塌了。",
      "ref": "同济《线性代数》§1.2 性质 2"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "交换行列式的两行，只是元素换了位置，行与行的集体不变，所以行列式的值不变。",
      "span": "“所以行列式的值不变”这一句：交换两行行列式**变号**。",
      "kind": "漏掉换行变号",
      "verdict": "指出“互换两行后行列式等于原来的相反数”即算对。",
      "sentences": [
       "交换行列式的两行，",
       "只是元素换了位置，",
       "行与行的集体不变，",
       "所以行列式的值不变。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-04",
     "type": "find_error",
     "kp": "二阶矩阵求逆",
     "difficulty": 1,
     "stem": "求 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ 的逆矩阵，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=-2$，故 $A^{-1}=\\dfrac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}$。",
      "steps": "指出“还应除以 $|A|=-2$”即算对。",
      "pitfall": "伴随矩阵只是“半个答案”，行列式因子不能丢。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "把主对角线元素互换、副对角线元素变号，得 $A^{-1}=\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$。",
      "span": "整段都少了 $1/|A|$：二阶矩阵的逆是 $\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$。",
      "kind": "只写了伴随矩阵，忘了除以行列式",
      "verdict": "指出“还应除以 $|A|=-2$”即算对。",
      "sentences": [
       "把主对角线元素互换、副对角线元素变号，",
       "得 $A^{-1}=\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-05",
     "type": "find_error",
     "kp": "转置与乘积",
     "difficulty": 1,
     "stem": "下面关于转置的推导有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$。可用二阶矩阵直接验证。",
      "steps": "指出“应为 $(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$”即算对。",
      "pitfall": "顺序反了在大多数情况下结果不同，只有当 $A,B$ 可交换时才碰巧相等。",
      "ref": "同济《线性代数》§2.1 性质"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "设 $A,B$ 为同阶方阵，由转置逐项分配，$(AB)^{\\mathrm T}=A^{\\mathrm T}B^{\\mathrm T}$。",
      "span": "“$(AB)^{\\mathrm T}=A^{\\mathrm T}B^{\\mathrm T}$”：转置会把乘法顺序**反过来**，应为 $B^{\\mathrm T}A^{\\mathrm T}$。",
      "kind": "转置后未交换乘法顺序",
      "verdict": "指出“应为 $(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$”即算对。",
      "sentences": [
       "设 $A,B$ 为同阶方阵，",
       "由转置逐项分配，",
       "$(AB)^{\\mathrm T}=A^{\\mathrm T}B^{\\mathrm T}$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-06",
     "type": "find_error",
     "kp": "按行展开定理",
     "difficulty": 2,
     "stem": "下面按第一行展开行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=\\sum_{j=1}^{3}(-1)^{1+j}a_{1j}M_{1j}=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$。",
      "steps": "指出“应为 $a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$”即算对。",
      "pitfall": "正负号按 $(-1)^{i+j}$ 走，第一行是 $+,-,+$。",
      "ref": "同济《线性代数》§1.3 定理"
     },
     "source": "同济·线代 §1.3",
     "findError": {
      "wrong": "按第一行展开：$|A|=a_{11}M_{11}+a_{12}M_{12}+a_{13}M_{13}$，其中 $M_{1j}$ 是划去第 1 行第 $j$ 列后的余子式。",
      "span": "“$a_{11}M_{11}+a_{12}M_{12}+a_{13}M_{13}$”这一句：展开定理用的是**代数**余子式 $A_{1j}=(-1)^{1+j}M_{1j}$，符号为 $+,-,+$。",
      "kind": "用余子式代替代数余子式，漏掉符号因子",
      "verdict": "指出“应为 $a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$”即算对。",
      "sentences": [
       "按第一行展开：",
       "$|A|=a_{11}M_{11}+a_{12}M_{12}+a_{13}M_{13}$，",
       "其中 $M_{1j}$ 是划去第 1 行第 $j$ 列后的余子式。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-07",
     "type": "find_error",
     "kp": "二阶行列式的定义",
     "difficulty": 1,
     "stem": "下面计算二阶行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=1\\times4-2\\times3=-2$。",
      "steps": "指出“应为 $1\\times4-2\\times3=-2$”即算对。",
      "pitfall": "符号错一位，后面三阶展开、求逆、解方程会连锁全错。",
      "ref": "同济《线性代数》§1.1"
     },
     "source": "同济·线代 §1.1",
     "findError": {
      "wrong": "二阶行列式按对角线计算：主对角线之积为 $1\\times4=4$；副对角线之积为 $2\\times3=6$；两者相加得 $10$。",
      "span": "“$1\\times4+2\\times3$”：二阶行列式是主对角线之积**减去**副对角线之积，即 $ad-bc$。",
      "kind": "定义记成 $ad+bc$",
      "verdict": "指出“应为 $1\\times4-2\\times3=-2$”即算对。",
      "sentences": [
       "二阶行列式按对角线计算：",
       "主对角线之积为 $1\\times4=4$；",
       "副对角线之积为 $2\\times3=6$；",
       "两者相加得 $10$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-08",
     "type": "find_error",
     "kp": "伴随矩阵的基本关系",
     "difficulty": 2,
     "stem": "下面关于伴随矩阵的结论有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$AA^{*}=A^{*}A=|A|E$；由此还可推出 $A^{-1}=\\dfrac{1}{|A|}A^{*}$（要求 $|A|\\ne0$）。",
      "steps": "指出“应为 $AA^{*}=|A|E$”即算对。",
      "pitfall": "伴随矩阵与逆矩阵差一个 $1/|A|$，这两条最容易被记混。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "按伴随矩阵的定义逐项相乘：$i=j$ 时结果为 $|A|$，$i\\ne j$ 时为 $0$，所以 $AA^{*}$ 的主对角线全是 $|A|$。把 $|A|$ 提出来，就得到 $AA^{*}=E$。",
      "span": "“$AA^{*}=E$”这一句：应为 $AA^{*}=|A|E$，只有当 $|A|=1$ 时才等于 $E$。",
      "kind": "把 $|A|E$ 记成 $E$",
      "verdict": "指出“应为 $AA^{*}=|A|E$”即算对。",
      "sentences": [
       "按伴随矩阵的定义逐项相乘：",
       "$i=j$ 时结果为 $|A|$，",
       "$i\\ne j$ 时为 $0$，",
       "所以 $AA^{*}$ 的主对角线全是 $|A|$。",
       "把 $|A|$ 提出来，",
       "就得到 $AA^{*}=E$。"
      ],
      "badIndex": 5,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-09",
     "type": "find_error",
     "kp": "伴随矩阵的计算",
     "difficulty": 2,
     "stem": "求 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ 的伴随矩阵，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$A^{*}=\\begin{pmatrix}A_{11}&A_{21}\\\\A_{12}&A_{22}\\end{pmatrix}=\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$（其中 $A_{11}=4,\\ A_{12}=-3,\\ A_{21}=-2,\\ A_{22}=1$）。",
      "steps": "指出“$A^{*}$ 的 $(i,j)$ 元是 $A_{ji}$（代数余子式），应为 $\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$”即算对。",
      "pitfall": "先算代数余子式矩阵，再转置——顺序和位置都要对。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "伴随矩阵就是转置，故 $A^{*}=A^{\\mathrm T}=\\begin{pmatrix}1&3\\\\2&4\\end{pmatrix}$。",
      "span": "“伴随矩阵就是转置”这一句：伴随矩阵的元素是**代数余子式**，不是原矩阵元素的转置。",
      "kind": "把伴随矩阵当成转置矩阵",
      "verdict": "指出“$A^{*}$ 的 $(i,j)$ 元是 $A_{ji}$（代数余子式），应为 $\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$”即算对。",
      "sentences": [
       "伴随矩阵就是转置，",
       "故 $A^{*}=A^{\\mathrm T}=\\begin{pmatrix}1&3\\\\2&4\\end{pmatrix}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-10",
     "type": "find_error",
     "kp": "矩阵的秩",
     "difficulty": 2,
     "stem": "下面求秩的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A)=1$（非零子式的最高阶数为 $1$）。",
      "steps": "指出“两行成比例，只有 $1$ 个非零行，$r(A)=1$”即算对。",
      "pitfall": "秩是“线性无关行（列）的最大个数”，不是矩阵的阶数。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "$A=\\begin{pmatrix}1&2&3\\\\2&4&6\\end{pmatrix}$ 是 $2\\times3$ 矩阵，秩不超过行数 $2$；矩阵又不是零矩阵，故 $r(A)=2$。",
      "span": "“故 $r(A)=2$”这一句：第二行是第一行的 $2$ 倍，两行线性相关，秩只能为 $1$。",
      "kind": "用矩阵形状代替秩的定义，忽略行之间的线性相关性",
      "verdict": "指出“两行成比例，只有 $1$ 个非零行，$r(A)=1$”即算对。",
      "sentences": [
       "$A=\\begin{pmatrix}1&2&3\\\\2&4&6\\end{pmatrix}$ 是 $2\\times3$ 矩阵，",
       "秩不超过行数 $2$；",
       "矩阵又不是零矩阵，",
       "故 $r(A)=2$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-11",
     "type": "find_error",
     "kp": "行列式的转置",
     "difficulty": 1,
     "stem": "下面关于转置行列式的说法有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A^{\\mathrm T}|=|A|$；变号只发生在**交换两行（列）**时。",
      "steps": "指出“转置行列式与原行列式相等”即算对。",
      "pitfall": "“行变列”不等于“换行”，两者对行列式的影响完全不同。",
      "ref": "同济《线性代数》§1.2 性质 1"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "转置会把行列式的行与列互换，互换相当于交换了一次顺序，所以 $|A^{\\mathrm T}|=-|A|$。",
      "span": "“所以 $|A^{\\mathrm T}|=-|A|$”这一句：转置不改变行列式，$|A^{\\mathrm T}|=|A|$。",
      "kind": "误以为转置要变号",
      "verdict": "指出“转置行列式与原行列式相等”即算对。",
      "sentences": [
       "转置会把行列式的行与列互换，",
       "互换相当于交换了一次顺序，",
       "所以 $|A^{\\mathrm T}|=-|A|$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-12",
     "type": "find_error",
     "kp": "倍加变换不改变行列式",
     "difficulty": 2,
     "stem": "计算 $\begin{vmatrix}2&4\\1&3\\end{vmatrix}$ 时用倍加变换化简，下面的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{vmatrix}2&4\\\\1&3\\end{vmatrix}=2\\times3-4\\times1=2$；倍加后 $\\begin{vmatrix}2&4\\\\3&5\\end{vmatrix}=-2$ 与原式未必相等，因为这里算错的行变换本身也不合法。",
      "steps": "指出“倍加不改变行列式，答案应为 $2$”即算对。",
      "pitfall": "三种初等行变换对行列式的影响：换行变号、倍乘提因子、倍加不变。",
      "ref": "同济《线性代数》§1.2 性质 4"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "为把第二行化零，把第一行乘以 $2$ 后减到第二行，得 $\begin{vmatrix}2&4\\3&5\\end{vmatrix}$；因为中间乘了 $2$，所以原行列式 $=2\times(10-12)=-4$。",
      "span": "“因为中间乘了 $2$，所以原行列式 $=2\\times\\cdots$”这一句：倍加变换**不改变**行列式，不需要补偿系数；原式本应等于 $2\\times3-4\\times1=2$。",
      "kind": "把“倍加”与“倍乘”混淆，多乘了一个系数",
      "verdict": "指出“倍加不改变行列式，答案应为 $2$”即算对。",
      "sentences": [
       "为把第二行化零，",
       "把第一行乘以 $2$ 后减到第二行，",
       "得 $\begin{vmatrix}2&4\\3&5\\end{vmatrix}$；",
       "因为中间乘了 $2$，",
       "所以原行列式 $=2\times(10-12)=-4$。"
      ],
      "badIndex": 4,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-13",
     "type": "find_error",
     "kp": "按行展开的符号",
     "difficulty": 2,
     "stem": "下面按第一行展开行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$1(45-48)-2(36-42)+3(32-35)=-3+12-9=0$。",
      "steps": "指出“第二项应为 $-2\\det$，符号是 $+,-,+$”即算对。",
      "pitfall": "符号按 $(-1)^{1+j}$ 走：$j=1$ 时为正、$j=2$ 时为负、$j=3$ 时为正。",
      "ref": "同济《线性代数》§1.3 定理"
     },
     "source": "同济·线代 §1.3",
     "findError": {
      "wrong": "按第一行展开时，三个代数余子式的符号都取正号。于是 $\\begin{vmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{vmatrix}=1\\begin{vmatrix}5&6\\\\8&9\\end{vmatrix}+2\\begin{vmatrix}4&6\\\\7&9\\end{vmatrix}+3\\begin{vmatrix}4&5\\\\7&8\\end{vmatrix}$；代入计算得 $-3+12-9=0$。",
      "span": "“三个代数余子式的符号都取正号”这一句：第一行展开的符号是 $+,-,+$，第二项前应为负号。",
      "kind": "代数余子式的符号 $(-1)^{i+j}$ 用错",
      "verdict": "指出“第二项应为 $-2\\det$，符号是 $+,-,+$”即算对。",
      "sentences": [
       "按第一行展开时，",
       "三个代数余子式的符号都取正号。",
       "于是 $\\begin{vmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{vmatrix}=1\\begin{vmatrix}5&6\\\\8&9\\end{vmatrix}+2\\begin{vmatrix}4&6\\\\7&9\\end{vmatrix}+3\\begin{vmatrix}4&5\\\\7&8\\end{vmatrix}$；",
       "代入计算得 $-3+12-9=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-14",
     "type": "find_error",
     "kp": "行列式的单行可加性",
     "difficulty": 2,
     "stem": "下面计算行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=1\\times4-2\\times3=-2$；若要拆，只能拆一行：$\\begin{vmatrix}1&0\\\\3&4\\end{vmatrix}+\\begin{vmatrix}0&2\\\\3&4\\end{vmatrix}=4+(-6)=-2$。",
      "steps": "指出“只能拆一行，且其余行不变；本题应为 $1\\times4-2\\times3=-2$”即算对。",
      "pitfall": "行列式是“多重线性”的：一次只能动一行。",
      "ref": "同济《线性代数》§1.2 性质 4"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "$\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=\begin{vmatrix}1&0\\\\3&0\\end{vmatrix}+\begin{vmatrix}0&2\\\\0&4\\end{vmatrix}=0+0=0$，因为行列式对每个元素都是线性的。",
      "span": "“因为行列式对每个元素都是线性的”这一句：行列式只对**单独一行（列）**线性，不能把所有元素拆开；拆分要求其余行保持不变。",
      "kind": "把“单行线性”误用成“逐元素线性”",
      "verdict": "指出“只能拆一行，且其余行不变；本题应为 $1\\times4-2\\times3=-2$”即算对。",
      "sentences": [
       "$\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=\begin{vmatrix}1&0\\\\3&0\\end{vmatrix}+\begin{vmatrix}0&2\\\\0&4\\end{vmatrix}=0+0=0$，",
       "因为行列式对每个元素都是线性的。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-15",
     "type": "find_error",
     "kp": "矩阵和的逆",
     "difficulty": 2,
     "stem": "下面关于逆矩阵的推导有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(A+B)^{-1}\\ne A^{-1}+B^{-1}$。反例 $A=E,B=-E$ 时 $A+B=O$ 根本不可逆。",
      "steps": "指出“$AB^{-1}+BA^{-1}$ 一般不为零，结论不成立”即算对。",
      "pitfall": "矩阵没有“$\\frac{1}{A+B}$”这种拆分，逆矩阵对加法不分配。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "设 $A,B$ 均可逆，则 $(A+B)\\left(A^{-1}+B^{-1}\\right)=E+AB^{-1}+BA^{-1}+E=2E$，故 $(A+B)^{-1}=\\dfrac12\\left(A^{-1}+B^{-1}\\right)$。",
      "span": "“故 $(A+B)^{-1}=\\frac12(A^{-1}+B^{-1})$”这一句：$(A+B)(A^{-1}+B^{-1})=2E+AB^{-1}+BA^{-1}$ 一般**不等于** $2E$，且中间两项不能消去。",
      "kind": "把数的运算规律搬到矩阵上",
      "verdict": "指出“$AB^{-1}+BA^{-1}$ 一般不为零，结论不成立”即算对。",
      "sentences": [
       "设 $A,B$ 均可逆，",
       "则 $(A+B)\\left(A^{-1}+B^{-1}\\right)=E+AB^{-1}+BA^{-1}+E=2E$，",
       "故 $(A+B)^{-1}=\\dfrac12\\left(A^{-1}+B^{-1}\\right)$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-16",
     "type": "find_error",
     "kp": "乘积的逆",
     "difficulty": 2,
     "stem": "下面关于 $(AB)^{-1}$ 的推导有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(AB)(B^{-1}A^{-1})=E$，故 $(AB)^{-1}=B^{-1}A^{-1}$。",
      "steps": "指出“应为 $(AB)^{-1}=B^{-1}A^{-1}$”即算对。",
      "pitfall": "$(A^{-1}B^{-1})$ 与 $(B^{-1}A^{-1})$ 一般不相等，顺序不能省。",
      "ref": "同济《线性代数》§2.2 性质"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "因为 $(AB)^{-1}$ 是把 $A$、$B$ 分别取逆，所以 $(AB)^{-1}=A^{-1}B^{-1}$。",
      "span": "“所以 $(AB)^{-1}=A^{-1}B^{-1}$”这一句：转置与求逆都会**反序**，应为 $B^{-1}A^{-1}$。",
      "kind": "求逆时未交换乘法顺序",
      "verdict": "指出“应为 $(AB)^{-1}=B^{-1}A^{-1}$”即算对。",
      "sentences": [
       "因为 $(AB)^{-1}$ 是把 $A$、$B$ 分别取逆，",
       "所以 $(AB)^{-1}=A^{-1}B^{-1}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-17",
     "type": "find_error",
     "kp": "零因子",
     "difficulty": 2,
     "stem": "下面由 $A^{2}=O$ 推出 $A=O$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\ne O$，但 $A^{2}=O$。",
      "steps": "指出“举出 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ 即可反驳”即算对。",
      "pitfall": "矩阵没有除法、没有开方；只能用乘法验证。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "若 $A^{2}=O$，两边开方得 $A=O$；因为只有零矩阵的平方才是零矩阵。",
      "span": "“两边开方得 $A=O$”这一句：矩阵不能“开方”消去，存在非零的幂零矩阵满足 $A^{2}=O$。",
      "kind": "对矩阵做“开方”运算",
      "verdict": "指出“举出 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ 即可反驳”即算对。",
      "sentences": [
       "若 $A^{2}=O$，",
       "两边开方得 $A=O$；",
       "因为只有零矩阵的平方才是零矩阵。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-18",
     "type": "find_error",
     "kp": "伴随矩阵的行列式",
     "difficulty": 3,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=2$，下面求 $|A^{*}|$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A||A^{*}|=|A|^{3}\\Rightarrow|A^{*}|=|A|^{2}=4$。",
      "steps": "指出“应为 $|A^{*}|=|A|^{n-1}=4$”即算对。",
      "pitfall": "$||A|E|=|A|^{n}$，别把 $|A|^{n}$ 直接当成 $|A^*|$。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "由 $AA^{*}=|A|E$ 两边取行列式得 $|A||A^{*}|=|A|^{3}$，又 $|A|=2$，故 $|A^{*}|=2^{3}=8$。",
      "span": "“故 $|A^{*}|=2^{3}=8$”这一句：左边是 $|A||A^{*}|$，应先把 $|A|$ 除过去，得 $|A^{*}|=|A|^{2}=4$。",
      "kind": "取行列式后漏除 $|A|$",
      "verdict": "指出“应为 $|A^{*}|=|A|^{n-1}=4$”即算对。",
      "sentences": [
       "由 $AA^{*}=|A|E$ 两边取行列式得 $|A||A^{*}|=|A|^{3}$，",
       "又 $|A|=2$，",
       "故 $|A^{*}|=2^{3}=8$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-19",
     "type": "find_error",
     "kp": "矩阵乘法的交换律",
     "difficulty": 1,
     "stem": "下面计算 $AB$ 与 $BA$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$，$BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$，二者不等。",
      "steps": "指出“不可交换，$BA$ 需另算，结果为 $\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$”即算对。",
      "pitfall": "矩阵乘法只满足结合律与分配律，不满足交换律。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "$A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$；因为矩阵乘法满足交换律，所以 $AB=BA=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$。",
      "span": "“因为矩阵乘法满足交换律”这一句：矩阵乘法**不满足**交换律；此处 $BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}\\ne AB$。",
      "kind": "默认矩阵乘法可交换",
      "verdict": "指出“不可交换，$BA$ 需另算，结果为 $\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$”即算对。",
      "sentences": [
       "$A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，",
       "$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$；",
       "因为矩阵乘法满足交换律，",
       "所以 $AB=BA=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-20",
     "type": "find_error",
     "kp": "初等变换求逆",
     "difficulty": 3,
     "stem": "下面用初等变换求 $A^{-1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(A\\mid E)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1})$。",
      "steps": "指出“右侧即为 $A^{-1}$，不能转置”即算对。",
      "pitfall": "转置只能通过 $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$ 这类关系出现，不是求逆的步骤。",
      "ref": "同济《线性代数》§2.3"
     },
     "source": "同济·线代 §2.3",
     "findError": {
      "wrong": "对 $A$ 施行行变换化为 $E$，同时记录所用的变换；把这些变换依次作用在 $E$ 上，再把结果取转置，就得到 $A^{-1}$。",
      "span": "“再把结果取转置”这一句：$(A\\mid E)\\to(E\\mid A^{-1})$ 右侧直接就是 $A^{-1}$，不需要转置。",
      "kind": "多做了转置，得到的是 $(A^{-1})^{\\mathrm T}$",
      "verdict": "指出“右侧即为 $A^{-1}$，不能转置”即算对。",
      "sentences": [
       "对 $A$ 施行行变换化为 $E$，",
       "同时记录所用的变换；",
       "把这些变换依次作用在 $E$ 上，",
       "再把结果取转置，",
       "就得到 $A^{-1}$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-21",
     "type": "find_error",
     "kp": "秩的次可加性",
     "difficulty": 2,
     "stem": "下面关于秩的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A+B)\\le r(A)+r(B)$，且 $r(AB)\\le\\min\\{r(A),r(B)\\}$。",
      "steps": "指出“应为 $\\le$，反例 $A=E,B=-E$ 时左边 $0$、右边 $2n$”即算对。",
      "pitfall": "“相加”会带来抵消，秩只会变小不会变大。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "$r(A+B)=r(A)+r(B)$，因为秩是“行向量组的维数”，两个矩阵相加，维数自然相加。",
      "span": "“$r(A+B)=r(A)+r(B)$”这一句：秩只有次可加性 $r(A+B)\\le r(A)+r(B)$，等号一般不成立。",
      "kind": "把秩当成可加的维数",
      "verdict": "指出“应为 $\\le$，反例 $A=E,B=-E$ 时左边 $0$、右边 $2n$”即算对。",
      "sentences": [
       "$r(A+B)=r(A)+r(B)$，",
       "因为秩是“行向量组的维数”，",
       "两个矩阵相加，",
       "维数自然相加。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-22",
     "type": "find_error",
     "kp": "行列式相等与矩阵相等",
     "difficulty": 1,
     "stem": "下面由 $|A|=|B|$ 推出 $A=B$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=|B|$ 只说明两个数相等；矩阵相等要求每个元素相等。",
      "steps": "指出“$|A|=|B|$ 推不出 $A=B$，需举反例”即算对。",
      "pitfall": "行列式是“压缩成一个数”的信息，丢失了很多结构。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "因为行列式是矩阵的唯一数值特征，所以 $|A|=|B|$ 时就一定有 $A=B$。",
      "span": "“行列式是矩阵的唯一数值特征”这一句：行列式只是一个数，不能确定矩阵；反例 $E$ 与 $\\mathrm{diag}(2,\\frac12)$ 行列式都是 $1$。",
      "kind": "把行列式当成矩阵的完整特征",
      "verdict": "指出“$|A|=|B|$ 推不出 $A=B$，需举反例”即算对。",
      "sentences": [
       "因为行列式是矩阵的唯一数值特征，",
       "所以 $|A|=|B|$ 时就一定有 $A=B$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-23",
     "type": "find_error",
     "kp": "矩阵方程",
     "difficulty": 2,
     "stem": "解矩阵方程 $AX=B$（$A$ 可逆）的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$AX=B\\Rightarrow X=A^{-1}B$（左乘）；写成 $BA^{-1}$ 是错的。",
      "steps": "指出“应左乘 $A^{-1}$，且顺序不能变”即算对。",
      "pitfall": "“除以 A”在矩阵里对应“左乘 $A^{-1}$”，左右顺序有意义。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "两边同时除以 $A$，得 $X=\\dfrac{B}{A}$。",
      "span": "“两边同时除以 $A$”这一句：矩阵没有除法，只能左乘 $A^{-1}$，得 $X=A^{-1}B$。",
      "kind": "对矩阵使用除法",
      "verdict": "指出“应左乘 $A^{-1}$，且顺序不能变”即算对。",
      "sentences": [
       "两边同时除以 $A$，",
       "得 $X=\\dfrac{B}{A}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-24",
     "type": "find_error",
     "kp": "秩的上界",
     "difficulty": 2,
     "stem": "下面求秩的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A)\\le\\min\\{m,n\\}$；例如两列成比例时 $r(A)=1$。",
      "steps": "指出“只能得 $r(A)\\le2$，具体值要算”即算对。",
      "pitfall": "“最多是 2”和“就是 2”差一个线性无关的验证。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "$A$ 是 $3\\times2$ 矩阵，所以 $r(A)\\le3$；又 $A$ 有两列，所以 $r(A)=2$。",
      "span": "“所以 $r(A)=2$”这一句：秩不超过 $\\min\\{3,2\\}=2$，但**不一定取到** $2$，要看列向量是否线性无关。",
      "kind": "把秩的上界当成秩的值",
      "verdict": "指出“只能得 $r(A)\\le2$，具体值要算”即算对。",
      "sentences": [
       "$A$ 是 $3\\times2$ 矩阵，",
       "所以 $r(A)\\le3$；",
       "又 $A$ 有两列，",
       "所以 $r(A)=2$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B6-25",
     "type": "find_error",
     "kp": "按列展开的符号",
     "difficulty": 2,
     "stem": "下面按第二列展开行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=-2\\begin{vmatrix}0&3\\\\2&1\\end{vmatrix}+1\\cdot\\begin{vmatrix}1&0\\\\2&1\\end{vmatrix}=-2\\times(-6)+1=13$。",
      "steps": "指出“位置 $(1,2)$ 的符号为 $(-1)^{1+2}=-1$，第一项前应是减号”即算对。",
      "pitfall": "行、列的展开符号规则完全相同，都按 $(-1)^{i+j}$。",
      "ref": "同济《线性代数》§1.3"
     },
     "source": "同济·线代 §1.3",
     "findError": {
      "wrong": "按第二列展开，取元素 $2$ 与 $1$；因为“按列展开不改变符号”，它们的代数余子式符号都取正。于是 $|A|=2\\begin{vmatrix}0&3\\\\2&1\\end{vmatrix}+1\\begin{vmatrix}1&0\\\\2&1\\end{vmatrix}=2\\times(-6)+1=-11$。",
      "span": "“按列展开不改变符号”这一句：列的符号同样按 $(-1)^{i+j}$ 取；位置 $(1,2)$ 应为负号。",
      "kind": "误以为按列展开不带符号",
      "verdict": "指出“位置 $(1,2)$ 的符号为 $(-1)^{1+2}=-1$，第一项前应是减号”即算对。",
      "sentences": [
       "按第二列展开，",
       "取元素 $2$ 与 $1$；",
       "因为“按列展开不改变符号”，",
       "它们的代数余子式符号都取正。",
       "于是 $|A|=2\\begin{vmatrix}0&3\\\\2&1\\end{vmatrix}+1\\begin{vmatrix}1&0\\\\2&1\\end{vmatrix}=2\\times(-6)+1=-11$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    }
   ]
  },
  {
   "id": "B7",
   "track": "la",
   "name": "改错题（进阶）",
   "desc": "伴随、秩与特殊矩阵的推理错误",
   "questions": [
    {
     "id": "B7-01",
     "type": "find_error",
     "kp": "伴随矩阵的行列式",
     "difficulty": 3,
     "stem": "设 $A$ 为 $3$ 阶方阵且 $|A|=2$，求 $|A^{*}|$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|AA^{*}|=||A|E|$ 给出 $|A|\\,|A^{*}|=|A|^{3}$，故 $|A^{*}|=|A|^{2}=4$（通式 $|A^{*}|=|A|^{n-1}$）。",
      "steps": "指出“应得 $|A^{*}|=|A|^{n-1}=|A|^{2}=4$”即算对；若只说“答案错”不指出去向，算部分对。",
      "pitfall": "$||A|E|$ 是数乘矩阵的行列式，等于 $|A|^{n}$；这一步和“约去 $|A|$”都不能漏。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "由 $AA^{*}=|A|E$，两边取行列式得 $|A|\\cdot|A^{*}|=\\big||A|E\\big|=|A|^{3}$；因为 $|A|=2$，所以 $|A^{*}|=|A|^{3}=8$。",
      "span": "“所以 $|A^{*}|=|A|^{3}=8$”这一句：左边是 $|A|\\cdot|A^{*}|$，要先把 $|A|$ 除过去，得 $|A^{*}|=|A|^{2}=4$。",
      "kind": "取行列式后没有除以 $|A|$，把 $|A|^{n}$ 直接当成 $|A^{*}|$",
      "verdict": "指出“应得 $|A^{*}|=|A|^{n-1}=|A|^{2}=4$”即算对；若只说“答案错”不指出去向，算部分对。",
      "sentences": [
       "由 $AA^{*}=|A|E$，",
       "两边取行列式得 $|A|\\cdot|A^{*}|=\\big||A|E\\big|=|A|^{3}$；",
       "因为 $|A|=2$，",
       "所以 $|A^{*}|=|A|^{3}=8$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-02",
     "type": "find_error",
     "kp": "分块对角行列式",
     "difficulty": 2,
     "stem": "下面计算分块对角矩阵行列式的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{vmatrix}A&O\\\\O&B\\end{vmatrix}=|A|\\,|B|$（用 Laplace 展开或按行列式的乘性）。",
      "steps": "指出“应为 $|A|\\cdot|B|$”即算对。",
      "pitfall": "这类题可以用 $2\\times2$ 的具体矩阵验证，一眼能看出是乘不是加。",
      "ref": "同济《线性代数》§1.4（分块行列式）"
     },
     "source": "同济·线代 §1.4",
     "findError": {
      "wrong": "$\\begin{vmatrix}A&O\\\\O&B\\end{vmatrix}$ 就是两个行列式拼在一起，所以它等于 $|A|+|B|$。",
      "span": "“等于 $|A|+|B|$”这一句：分块对角矩阵的行列式是各块行列式之**积**，即 $|A|\\cdot|B|$。",
      "kind": "把分块行列式的乘法写成了加法",
      "verdict": "指出“应为 $|A|\\cdot|B|$”即算对。",
      "sentences": [
       "$\\begin{vmatrix}A&O\\\\O&B\\end{vmatrix}$ 就是两个行列式拼在一起，",
       "所以它等于 $|A|+|B|$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-03",
     "type": "find_error",
     "kp": "矩阵乘法不可交换",
     "difficulty": 2,
     "stem": "下面展开 $(A+B)^{2}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(A+B)^2=A^2+AB+BA+B^2$；当且仅当 $AB=BA$ 时等于 $A^2+2AB+B^2$。",
      "steps": "指出“应保留 $AB+BA$ 两项，除非已知交换”即算对。",
      "pitfall": "$(A+B)(A-B)=A^2-B^2$ 同样需要 $AB=BA$，这一对公式经常一起错。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "按整式乘法公式，$(A+B)^{2}=A^{2}+2AB+B^{2}$。",
      "span": "“$=A^{2}+2AB+B^{2}$”这一句：矩阵乘法不可交换，正确展开是 $A^{2}+AB+BA+B^{2}$，只有 $AB=BA$ 时才能合并成 $2AB$。",
      "kind": "把整式公式直接搬到矩阵上",
      "verdict": "指出“应保留 $AB+BA$ 两项，除非已知交换”即算对。",
      "sentences": [
       "按整式乘法公式，",
       "$(A+B)^{2}=A^{2}+2AB+B^{2}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-04",
     "type": "find_error",
     "kp": "零因子",
     "difficulty": 3,
     "stem": "下面证明「$AB=O\\Rightarrow A=O$ 或 $B=O$」的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：命题不成立。反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$，$AB=O$ 但 $A,B$ 均非零。",
      "steps": "指出“$A\\ne O$ 不代表 $A$ 可逆，命题本身是假的”即算对。",
      "pitfall": "矩阵世界里“非零”与“可逆”差得很远，只有方阵且 $|A|\\ne0$ 才可逆。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "设 $AB=O$ 且 $A\\ne O$，两边同时左乘 $A^{-1}$，得 $B=A^{-1}O=O$，故结论成立。",
      "span": "“两边同时左乘 $A^{-1}$”这一句：$A\\ne O$ 并不保证 $A$ 可逆，不可逆时 $A^{-1}$ 不存在。",
      "kind": "从「非零」推出「可逆」",
      "verdict": "指出“$A\\ne O$ 不代表 $A$ 可逆，命题本身是假的”即算对。",
      "sentences": [
       "设 $AB=O$ 且 $A\\ne O$，",
       "两边同时左乘 $A^{-1}$，",
       "得 $B=A^{-1}O=O$，",
       "故结论成立。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-05",
     "type": "find_error",
     "kp": "初等变换求逆",
     "difficulty": 3,
     "stem": "下面用初等变换求 $A^{-1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(A\\mid E)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1})$；想用列变换则应对转置矩阵做。",
      "steps": "指出“求逆只能用行变换，或统一改为列变换”即算对。",
      "pitfall": "混用后得到的是某个 $PAQ$ 的逆，不是 $A^{-1}$。",
      "ref": "同济《线性代数》§2.3（初等变换求逆）"
     },
     "source": "同济·线代 §2.3",
     "findError": {
      "wrong": "对 $A$ 施行行变换把它化成 $E$，同时为加快速度，对右侧的 $E$ 只做列变换；最终右侧矩阵就是 $A^{-1}$。",
      "span": "“对右侧的 $E$ 只做列变换”这一句：$(A\\mid E)$ 只能用**行**变换（或对 $(A^{T}\\mid E)$ 用列变换），两侧必须做同一种变换。",
      "kind": "行变换与列变换混用，破坏了等价关系",
      "verdict": "指出“求逆只能用行变换，或统一改为列变换”即算对。",
      "sentences": [
       "对 $A$ 施行行变换把它化成 $E$，",
       "同时为加快速度，",
       "对右侧的 $E$ 只做列变换；",
       "最终右侧矩阵就是 $A^{-1}$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-06",
     "type": "find_error",
     "kp": "行列式为零与秩",
     "difficulty": 3,
     "stem": "下面的推理有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=0\\Rightarrow r(A)\\le2$；$a=3$ 时第三行 $=(2,3,4)-(1,1,1)$，故 $r(A)=2$。",
      "steps": "指出“$|A|=0$ 只能得 $r(A)<3$，还要看是否存在 $2$ 阶非零子式”即算对。",
      "pitfall": "秩与行列式的关系是：$n$ 阶方阵满秩 $\\iff|A|\\ne0$；为 $0$ 时只能说“不满秩”。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "$A=\\begin{pmatrix}1&1&1\\\\2&3&4\\\\1&2&a\\end{pmatrix}$，算得 $|A|=a-3$。令 $|A|=0$ 得 $a=3$，于是 $r(A)=0$。",
      "span": "“于是 $r(A)=0$”这一句：$|A|=0$ 只说明 $A$ 不满秩，秩可能是 $n-1$ 甚至更小，远不是 $0$。",
      "kind": "把「行列式为 0」直接等同于「秩为 0」",
      "verdict": "指出“$|A|=0$ 只能得 $r(A)<3$，还要看是否存在 $2$ 阶非零子式”即算对。",
      "sentences": [
       "$A=\\begin{pmatrix}1&1&1\\\\2&3&4\\\\1&2&a\\end{pmatrix}$，",
       "算得 $|A|=a-3$。",
       "令 $|A|=0$ 得 $a=3$，",
       "于是 $r(A)=0$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-07",
     "type": "find_error",
     "kp": "幂等矩阵",
     "difficulty": 3,
     "stem": "下面由 $A^{2}=A$ 推出 $A=E$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：满足 $A^2=A$ 的矩阵很多（幂等矩阵/投影矩阵），例如 $\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，既不是 $E$ 也不是 $O$。",
      "steps": "指出“$A^2=A$ 推不出 $A$ 可逆，反例 $\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$”即算对。",
      "pitfall": "矩阵乘法没有“除法”，消去律要求可逆这个前提。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "由 $A^{2}=A$ 得 $A(A-E)=O$；两边同时除以 $A$（即左乘 $A^{-1}$）得 $A-E=O$，所以 $A=E$。",
      "span": "“两边同时除以 $A$”这一句：$A$ 未必可逆（例如投影矩阵 $A^{2}=A$ 但 $|A|=0$），不能约去。",
      "kind": "无条件下使用消去律",
      "verdict": "指出“$A^2=A$ 推不出 $A$ 可逆，反例 $\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$”即算对。",
      "sentences": [
       "由 $A^{2}=A$ 得 $A(A-E)=O$；",
       "两边同时除以 $A$（即左乘 $A^{-1}$）得 $A-E=O$，",
       "所以 $A=E$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-08",
     "type": "find_error",
     "kp": "克拉默法则",
     "difficulty": 3,
     "stem": "下面用克拉默法则解方程组的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：两方程等价，解集为 $\\{(t,\\,1-t)\\mid t\\in\\mathbb{R}\\}$，无穷多解。",
      "steps": "指出“$D=0$ 时克拉默法则失效，此方程组有无穷多解”即算对。",
      "pitfall": "$D=0$ 时方程可能无解、也可能无穷多解，必须单独讨论。",
      "ref": "同济《线性代数》§3.3（克拉默法则）"
     },
     "source": "同济·线代 §3.3",
     "findError": {
      "wrong": "方程组 $\\begin{cases}x+y=1\\\\2x+2y=2\\end{cases}$ 的系数行列式 $D=0$，而 $D_{1}=0$，由克拉默法则 $x=\\dfrac{D_{1}}{D}=\\dfrac00=1$；同理 $y=1$。",
      "span": "“由克拉默法则 $x=\\frac{D_1}{D}$”这一句：克拉默法则的前提是 $D\\ne0$，此处 $D=0$，法则根本不适用。",
      "kind": "在系数行列式为 0 时套用克拉默法则，并把 $0/0$ 算成 1",
      "verdict": "指出“$D=0$ 时克拉默法则失效，此方程组有无穷多解”即算对。",
      "sentences": [
       "方程组 $\\begin{cases}x+y=1\\\\2x+2y=2\\end{cases}$ 的系数行列式 $D=0$，",
       "而 $D_{1}=0$，",
       "由克拉默法则 $x=\\dfrac{D_{1}}{D}=\\dfrac00=1$；",
       "同理 $y=1$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-09",
     "type": "find_error",
     "kp": "矩阵级数与逆",
     "difficulty": 3,
     "stem": "下面求 $(E+A)^{-1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：若 $A^{2}=O$，则 $(E+A)^{-1}=E-A$（有限项，可直接验证）；一般情形应用 $(E+A)^{-1}$ 的定义去解。",
      "steps": "指出“矩阵级数需要 $A$ 的范数足够小才收敛，不能直接套用”即算对。",
      "pitfall": "幂零矩阵是这类题的标准设定，看到 $A^2=O$ 就该想到有限项截断。",
      "ref": "同济《线性代数》§2.2 习题"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "利用数学中 $\\dfrac{1}{1+x}=1-x+x^{2}-x^{3}+\\cdots$，把 $x$ 换成矩阵 $A$，得 $(E+A)^{-1}=E-A+A^{2}-A^{3}+\\cdots$。",
      "span": "“$=E-A+A^{2}-A^{3}+\\cdots$”这一句：矩阵级数不一定收敛，且这里给出的是**无穷项**，未必有意义。",
      "kind": "把数项级数公式直接搬到矩阵上，忽略收敛性",
      "verdict": "指出“矩阵级数需要 $A$ 的范数足够小才收敛，不能直接套用”即算对。",
      "sentences": [
       "利用数学中 $\\dfrac{1}{1+x}=1-x+x^{2}-x^{3}+\\cdots$，",
       "把 $x$ 换成矩阵 $A$，",
       "得 $(E+A)^{-1}=E-A+A^{2}-A^{3}+\\cdots$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-10",
     "type": "find_error",
     "kp": "矩阵乘积的秩",
     "difficulty": 2,
     "stem": "下面关于 $r(AB)$ 的结论有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(AB)\\le\\min\\{r(A),r(B)\\}$。反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$：$AB=O$，故 $r(AB)=0<1=\\min\\{r(A),r(B)\\}$。",
      "steps": "指出“$r(AB)\\le\\min\\{r(A),r(B)\\}$，等号一般不成立”即算对。",
      "pitfall": "秩有次可加性 $r(A+B)\\le r(A)+r(B)$ 与乘积不等式，但都不是等式。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "秩是一个数，矩阵乘法对应数的乘法，故 $r(AB)=r(A)\\cdot r(B)$。",
      "span": "“$r(AB)=r(A)\\cdot r(B)$”这一句：秩不是乘性的，正确的估计是 $r(AB)\\le\\min\\{r(A),r(B)\\}$。",
      "kind": "把秩当成可乘的量",
      "verdict": "指出“$r(AB)\\le\\min\\{r(A),r(B)\\}$，等号一般不成立”即算对。",
      "sentences": [
       "秩是一个数，",
       "矩阵乘法对应数的乘法，",
       "故 $r(AB)=r(A)\\cdot r(B)$。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-11",
     "type": "find_error",
     "kp": "消去律的条件",
     "difficulty": 3,
     "stem": "下面由 $AB=AC$ 推出 $B=C$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：反例 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$，$C=O$：$AB=AC=O$ 但 $B\\ne C$。",
      "steps": "指出“需要 $|A|\\ne0$ 才能约去；否则有反例”即算对。",
      "pitfall": "消去律的前提是“可逆”，不是“非零”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "由 $AB=AC$ 得 $A(B-C)=O$；两边同时左乘 $A^{-1}$，得 $B-C=O$，即 $B=C$。",
      "span": "“两边同时左乘 $A^{-1}$”这一句：只有当 $A$ 可逆时才存在 $A^{-1}$，题目并未给出这个条件。",
      "kind": "无条件下使用消去律",
      "verdict": "指出“需要 $|A|\\ne0$ 才能约去；否则有反例”即算对。",
      "sentences": [
       "由 $AB=AC$ 得 $A(B-C)=O$；",
       "两边同时左乘 $A^{-1}$，",
       "得 $B-C=O$，",
       "即 $B=C$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-12",
     "type": "find_error",
     "kp": "线性方程组解的判定",
     "difficulty": 3,
     "stem": "下面判断方程组解的情况有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A)=r(A|b)=r$ 时有解；$r=n$ 唯一，$r<n$ 无穷多解。",
      "steps": "指出“还需比较 $r(A)$ 与未知数个数 $n$”即算对。",
      "pitfall": "三句口诀：无解看 $r(A)\\ne r(A|b)$；唯一看 $r=n$；无穷多看 $r<n$。",
      "ref": "同济《线性代数》§3.3"
     },
     "source": "同济·线代 §3.3",
     "findError": {
      "wrong": "对方程组 $Ax=b$，算得 $r(A)=r(A\\mid b)=3$，方程个数也是 $3$；秩相等说明方程组有唯一解。",
      "span": "“秩相等说明方程组有唯一解”这一句：秩相等只保证**有解**；唯一解还要求 $r(A)=n$（未知数个数）。",
      "kind": "把“有解”当成“唯一解”",
      "verdict": "指出“还需比较 $r(A)$ 与未知数个数 $n$”即算对。",
      "sentences": [
       "对方程组 $Ax=b$，",
       "算得 $r(A)=r(A\\mid b)=3$，",
       "方程个数也是 $3$；",
       "秩相等说明方程组有唯一解。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-13",
     "type": "find_error",
     "kp": "可逆的前提",
     "difficulty": 3,
     "stem": "下面求 $A^{-1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：可逆 $\\iff|A|\\ne0$；$|A|=0$ 时 $A^{-1}$ 不存在（不要写 $\\frac{1}{0}$）。",
      "steps": "指出“$|A|=0$ 时 $A$ 不可逆，公式失效”即算对。",
      "pitfall": "公式的适用条件往往写在定理第一行，抄公式时别漏。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "已知 $A$ 为 $3$ 阶方阵且 $|A|=0$，由公式 $A^{-1}=\\dfrac{1}{|A|}A^{*}$ 得 $A^{-1}=\\dfrac{1}{0}A^{*}$，即 $A^{-1}$ 不存在但与 $A^{*}$ 有关。",
      "span": "“由公式 $A^{-1}=\\frac{1}{|A|}A^{*}$”这一句：该公式**只对 $|A|\\ne0$ 成立**，$|A|=0$ 时 $A$ 根本不可逆，公式不能套。",
      "kind": "在不可逆时使用逆矩阵公式",
      "verdict": "指出“$|A|=0$ 时 $A$ 不可逆，公式失效”即算对。",
      "sentences": [
       "已知 $A$ 为 $3$ 阶方阵且 $|A|=0$，",
       "由公式 $A^{-1}=\\dfrac{1}{|A|}A^{*}$ 得 $A^{-1}=\\dfrac{1}{0}A^{*}$，",
       "即 $A^{-1}$ 不存在但与 $A^{*}$ 有关。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-14",
     "type": "find_error",
     "kp": "矩阵乘法不可交换",
     "difficulty": 2,
     "stem": "下面展开 $(A+B)(A-B)$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(A+B)(A-B)=A^{2}-AB+BA-B^{2}$；当且仅当 $AB=BA$ 时才等于 $A^{2}-B^{2}$。",
      "steps": "指出“应保留 $-AB+BA$，除非已知 $AB=BA$”即算对。",
      "pitfall": "$(A+B)^2=A^2+2AB+B^2$ 同样需要 $AB=BA$。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "按平方差公式，$(A+B)(A-B)=A^{2}-B^{2}$。",
      "span": "“按平方差公式”这一句：矩阵乘法不可交换，正确展开是 $A^{2}-AB+BA-B^{2}$。",
      "kind": "把整式乘法公式直接套到矩阵上",
      "verdict": "指出“应保留 $-AB+BA$，除非已知 $AB=BA$”即算对。",
      "sentences": [
       "按平方差公式，",
       "$(A+B)(A-B)=A^{2}-B^{2}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-15",
     "type": "find_error",
     "kp": "矩阵方程与因式",
     "difficulty": 3,
     "stem": "下面由 $A^{3}=E$ 推出 $A=E$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$A^{3}=E$ 推不出 $A=E$。反例 $A=\\begin{pmatrix}0&0&1\\\\1&0&0\\\\0&1&0\\end{pmatrix}$（循环置换矩阵）：$A^{3}=E$，但 $A\\ne E$。",
      "steps": "指出“矩阵存在零因子，无法判断哪个因子为零”即算对。",
      "pitfall": "矩阵的因式分解不能配合“乘积为零则因子为零”。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "由 $A^{3}=E$ 得 $A^{3}-E=O$，即 $(A-E)(A^{2}+A+E)=O$；因为两个因子相乘为零矩阵，至少一个为零矩阵，故 $A-E=O$，即 $A=E$。",
      "span": "“至少一个为零矩阵”这一句：矩阵有零因子，两个非零矩阵之积可以是零矩阵，不能这样推出 $A-E=O$。",
      "kind": "把“数乘为零”的结论搬到矩阵上",
      "verdict": "指出“矩阵存在零因子，无法判断哪个因子为零”即算对。",
      "sentences": [
       "由 $A^{3}=E$ 得 $A^{3}-E=O$，",
       "即 $(A-E)(A^{2}+A+E)=O$；",
       "因为两个因子相乘为零矩阵，",
       "至少一个为零矩阵，",
       "故 $A-E=O$，",
       "即 $A=E$。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-16",
     "type": "find_error",
     "kp": "副对角分块矩阵求逆",
     "difficulty": 3,
     "stem": "设 $A,B$ 可逆，下面求 $\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}=\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$。",
      "steps": "指出“结果应为 $\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$，可用直接相乘验证”即算对。",
      "pitfall": "验证方法：把两个矩阵相乘，看是否得到单位矩阵。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "分块矩阵求逆就是把各块分别取逆，故 $\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}=\\begin{pmatrix}O&A^{-1}\\\\B^{-1}&O\\end{pmatrix}$。",
      "span": "“就是把各块分别取逆”这一句：副对角分块的逆需要**把两块位置对调**，且这两块还要“穿过”对方。",
      "kind": "分块求逆忽略非对角块的位置",
      "verdict": "指出“结果应为 $\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$，可用直接相乘验证”即算对。",
      "sentences": [
       "分块矩阵求逆就是把各块分别取逆，",
       "故 $\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}=\\begin{pmatrix}O&A^{-1}\\\\B^{-1}&O\\end{pmatrix}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-17",
     "type": "find_error",
     "kp": "矩阵和的行列式",
     "difficulty": 3,
     "stem": "下面计算 $|A+kE|$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A+kE|$ 要用具体矩阵算，没有一般公式；反例 $A=E$、$k=1$：$|A+E|=2^{n}$，而 $|A|+1=2$。",
      "steps": "指出“没有分配律；例如 $A=-E$ 时 $|A+E|=0$ 而 $|A|+1=0$ 只是巧合，需具体计算”即算对。",
      "pitfall": "行列式只在“单独一行”上线性，整体相加没有公式。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "由行列式对加法可分配，$|A+kE|=|A|+|kE|=|A|+k^{n}$。",
      "span": "“由行列式对加法可分配”这一句：行列式对矩阵加法**没有**分配律，$|A+kE|$ 不能这样拆。",
      "kind": "把 $|A+B|$ 当成 $|A|+|B|$",
      "verdict": "指出“没有分配律；例如 $A=-E$ 时 $|A+E|=0$ 而 $|A|+1=0$ 只是巧合，需具体计算”即算对。",
      "sentences": [
       "由行列式对加法可分配，",
       "$|A+kE|=|A|+|kE|=|A|+k^{n}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-18",
     "type": "find_error",
     "kp": "数乘逆矩阵的行列式",
     "difficulty": 3,
     "stem": "设 $A$ 为 $3$ 阶方阵，$|A|=2$，下面计算 $|3A^{-1}|$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|3A^{-1}|=3^{3}\\cdot|A^{-1}|=27\\times\\dfrac12=\\dfrac{27}{2}$。",
      "steps": "指出“应为 $k^{n}|A^{-1}|=\\frac{27}{2}$”即算对。",
      "pitfall": "$|kA|=k^{n}|A|$ 是最常被漏掉指数的一条。",
      "ref": "同济《线性代数》§1.2 推论"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "由 $|kA|=k|A|$ 与 $|A^{-1}|=\\dfrac{1}{|A|}$，得 $|3A^{-1}|=3\\cdot\\dfrac{1}{2}=\\dfrac32$。",
      "span": "“由 $|kA|=k|A|$”这一句：应为 $|kA|=k^{n}|A|$，此处 $n=3$，故 $|3A^{-1}|=3^{3}\\cdot\\frac{1}{2}=\\frac{27}{2}$。",
      "kind": "数乘矩阵的行列式少算了阶数次方",
      "verdict": "指出“应为 $k^{n}|A^{-1}|=\\frac{27}{2}$”即算对。",
      "sentences": [
       "由 $|kA|=k|A|$ 与 $|A^{-1}|=\\dfrac{1}{|A|}$，",
       "得 $|3A^{-1}|=3\\cdot\\dfrac{1}{2}=\\dfrac32$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-19",
     "type": "find_error",
     "kp": "克拉默法则的适用条件",
     "difficulty": 3,
     "stem": "下面用克拉默法则求解方程组的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：由第一个方程 $z=1-x-y$，取 $x=y$（第二个方程 $x-y=0$），得解集 $\\{(t,\\ t,\\ 1-2t)\\mid t\\in\\mathbb{R}\\}$，无穷多解。",
      "steps": "指出“克拉默法则要求系数矩阵是方阵且行列式非零；本题应有无穷多解”即算对。",
      "pitfall": "克拉默法则的三个前提：方阵、$D\\ne0$、右端项为列向量——缺一不可。",
      "ref": "同济《线性代数》§3.3"
     },
     "source": "同济·线代 §3.3",
     "findError": {
      "wrong": "方程组 $\\begin{cases}x+y+z=1\\\\x-y=0\\end{cases}$ 有 $3$ 个未知数；取其系数矩阵的前两列构成行列式 $D=\\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix}=-2\\ne0$，由克拉默法则解得 $x=\\dfrac12,\\ y=\\dfrac12$，故方程组有唯一解。",
      "span": "“取其系数矩阵的前两列构成行列式”这一句：克拉默法则只适用于**方程个数等于未知数个数**的方阵方程组，此题 $2$ 个方程 $3$ 个未知数，不能套用。",
      "kind": "对方程个数与未知数个数不等的方程组使用克拉默法则",
      "verdict": "指出“克拉默法则要求系数矩阵是方阵且行列式非零；本题应有无穷多解”即算对。",
      "sentences": [
       "方程组 $\\begin{cases}x+y+z=1\\\\x-y=0\\end{cases}$ 有 $3$ 个未知数；",
       "取其系数矩阵的前两列构成行列式 $D=\\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix}=-2\\ne0$，",
       "由克拉默法则解得 $x=\\dfrac12,\\ y=\\dfrac12$，",
       "故方程组有唯一解。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-20",
     "type": "find_error",
     "kp": "解的个数判定",
     "difficulty": 3,
     "stem": "下面判断方程组解的情况有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A)=r(A|b)=2<3$，自由度为 $3-2=1$，故有无穷多解。",
      "steps": "指出“$r=2<3$ 时有无穷多解”即算对。",
      "pitfall": "四方程三未知数也可能无穷多解，关键看秩与 $n$ 的关系。",
      "ref": "同济《线性代数》§3.3"
     },
     "source": "同济·线代 §3.3",
     "findError": {
      "wrong": "设 $A$ 为 $4\\times3$ 矩阵，算得 $r(A)=r(A\\mid b)=2<3$；因为秩相等，所以方程组有唯一解。",
      "span": "“因为秩相等，所以有唯一解”这一句：$r<3$（未知数个数）时应为**无穷多解**，唯一解要求 $r=n=3$。",
      "kind": "混淆“唯一解”与“有解”",
      "verdict": "指出“$r=2<3$ 时有无穷多解”即算对。",
      "sentences": [
       "设 $A$ 为 $4\\times3$ 矩阵，",
       "算得 $r(A)=r(A\\mid b)=2<3$；",
       "因为秩相等，",
       "所以方程组有唯一解。"
      ],
      "badIndex": 2,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-21",
     "type": "find_error",
     "kp": "逆矩阵与伴随矩阵",
     "difficulty": 2,
     "stem": "下面关于逆矩阵的公式有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$A^{-1}=\\dfrac{1}{|A|}A^{*}$；等价地 $A^{*}=|A|A^{-1}$。",
      "steps": "指出“应为 $A^{-1}=\\frac{1}{|A|}A^{*}$”即算对。",
      "pitfall": "这两个式子互为倒数关系，抄的时候容易反过来。",
      "ref": "同济《线性代数》§2.2"
     },
     "source": "同济·线代 §2.2",
     "findError": {
      "wrong": "由 $AA^{*}=|A|E$，两边除以 $|A|$ 得 $A\\cdot\\dfrac{A^{*}}{|A|}=E$，故 $A^{-1}=|A|A^{*}$。",
      "span": "“故 $A^{-1}=|A|A^{*}$”这一句：中间已经除以 $|A|$，结果应是 $A^{-1}=\\dfrac{A^{*}}{|A|}$，不是乘。",
      "kind": "整理等式时把除法写成乘法",
      "verdict": "指出“应为 $A^{-1}=\\frac{1}{|A|}A^{*}$”即算对。",
      "sentences": [
       "由 $AA^{*}=|A|E$，",
       "两边除以 $|A|$ 得 $A\\cdot\\dfrac{A^{*}}{|A|}=E$，",
       "故 $A^{-1}=|A|A^{*}$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-22",
     "type": "find_error",
     "kp": "秩的定义",
     "difficulty": 3,
     "stem": "下面关于秩的推理有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(A)=r$ 指存在 $r$ 阶非零子式，且所有 $r+1$ 阶子式为零。",
      "steps": "指出“只需存在一个非零的 $2$ 阶子式”即算对。",
      "pitfall": "“存在”与“所有”的量词差别，是秩定义题的高频陷阱。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "若 $r(A)=2$，则 $A$ 的所有 $2$ 阶子式都非零；否则某个 $2$ 阶子式为零，秩就会小于 $2$。",
      "span": "“所有 $2$ 阶子式都非零”这一句：秩为 $2$ 只要求**存在**一个 $2$ 阶非零子式，其余可以为 $0$。",
      "kind": "把“存在”写成“所有”",
      "verdict": "指出“只需存在一个非零的 $2$ 阶子式”即算对。",
      "sentences": [
       "若 $r(A)=2$，",
       "则 $A$ 的所有 $2$ 阶子式都非零；",
       "否则某个 $2$ 阶子式为零，",
       "秩就会小于 $2$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-23",
     "type": "find_error",
     "kp": "初等变换与秩",
     "difficulty": 2,
     "stem": "下面求秩的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$r(PAQ)=r(A)$（$P,Q$ 可逆）；初等变换对应左乘或右乘可逆矩阵。",
      "steps": "指出“初等变换不改变秩，只有行列式会变”即算对。",
      "pitfall": "行列式会变（变号、乘 $k$），秩不变——两者别混。",
      "ref": "同济《线性代数》§3.2"
     },
     "source": "同济·线代 §3.2",
     "findError": {
      "wrong": "对 $A$ 先做一次行交换，再做一次把某行乘以 $2$，此时矩阵已经“变大了”，故 $r(A)$ 会随之增大。",
      "span": "“故 $r(A)$ 会随之增大”这一句：初等变换（换行、倍乘非零数、倍加）都**不改变**秩。",
      "kind": "误以为初等变换会改变秩",
      "verdict": "指出“初等变换不改变秩，只有行列式会变”即算对。",
      "sentences": [
       "对 $A$ 先做一次行交换，",
       "再做一次把某行乘以 $2$，",
       "此时矩阵已经“变大了”，",
       "故 $r(A)$ 会随之增大。"
      ],
      "badIndex": 3,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-24",
     "type": "find_error",
     "kp": "行列式与矩阵和",
     "difficulty": 3,
     "stem": "下面由 $|A|=|B|=0$ 推出 $|A+B|=0$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$|A|=|B|=0$ 但 $|A+B|$ 可以非零；上面反例给出 $|A+B|=1$。",
      "steps": "指出“$|A+B|$ 不能拆，举反例即可”即算对。",
      "pitfall": "矩阵“零因子 + 加法”的组合最容易出错，遇到就举 $2\\times2$ 反例。",
      "ref": "同济《线性代数》§1.2"
     },
     "source": "同济·线代 §1.2",
     "findError": {
      "wrong": "因为 $|A|=0$ 且 $|B|=0$，两个为零的行列式相加还是零，故 $|A+B|=|A|+|B|=0$。",
      "span": "“$|A+B|=|A|+|B|$”这一句：行列式对矩阵加法没有分配律；反例 $A=\\mathrm{diag}(1,0)$，$B=\\mathrm{diag}(0,1)$，$A+B=E$，$|A+B|=1$。",
      "kind": "把行列式当成对矩阵加法线性",
      "verdict": "指出“$|A+B|$ 不能拆，举反例即可”即算对。",
      "sentences": [
       "因为 $|A|=0$ 且 $|B|=0$，",
       "两个为零的行列式相加还是零，",
       "故 $|A+B|=|A|+|B|=0$。"
      ],
      "badIndex": 1,
      "badKind": "clause"
     }
    },
    {
     "id": "B7-25",
     "type": "find_error",
     "kp": "矩阵乘积的幂",
     "difficulty": 3,
     "stem": "下面展开 $(AB)^{2}$ 的过程有错，请指出。",
     "options": [],
     "answer": "",
     "solution": {
      "def": "正确：$(AB)^{2}=ABAB$；若 $AB=BA$，才可写成 $A^{2}B^{2}$。",
      "steps": "指出“应为 $ABAB$，只有 $AB=BA$ 时才等于 $A^{2}B^{2}$”即算对。",
      "pitfall": "矩阵的幂必须先写开再合并，不能跳步。",
      "ref": "同济《线性代数》§2.1"
     },
     "source": "同济·线代 §2.1",
     "findError": {
      "wrong": "由幂的运算法则 $(xy)^{2}=x^{2}y^{2}$，得 $(AB)^{2}=A^{2}B^{2}$。",
      "span": "“由幂的运算法则”这一句：该法则要求 $A,B$ 可交换；一般 $(AB)^{2}=ABAB\\ne A^{2}B^{2}$。",
      "kind": "把数的幂法则套到矩阵上",
      "verdict": "指出“应为 $ABAB$，只有 $AB=BA$ 时才等于 $A^{2}B^{2}$”即算对。",
      "sentences": [
       "由幂的运算法则 $(xy)^{2}=x^{2}y^{2}$，",
       "得 $(AB)^{2}=A^{2}B^{2}$。"
      ],
      "badIndex": 0,
      "badKind": "clause"
     }
    }
   ]
  }
 ],
 "kps": [
  {
   "kp": "A^TA 的性质",
   "ids": [
    "B5-23"
   ],
   "level": "B5"
  },
  {
   "kp": "ε-N 定义的使用",
   "ids": [
    "A5-01"
   ],
   "level": "A5"
  },
  {
   "kp": "ε-δ 定义中的 δ",
   "ids": [
    "A6-09"
   ],
   "level": "A6"
  },
  {
   "kp": "三对角行列式",
   "ids": [
    "B3-11"
   ],
   "level": "B3"
  },
  {
   "kp": "三角矩阵可逆性",
   "ids": [
    "B1-19"
   ],
   "level": "B1"
  },
  {
   "kp": "三角矩阵求逆",
   "ids": [
    "B3-12"
   ],
   "level": "B3"
  },
  {
   "kp": "三角行列式",
   "ids": [
    "B1-07",
    "B2-11",
    "B2-12"
   ],
   "level": "B1"
  },
  {
   "kp": "三角行列式的计算",
   "ids": [
    "B2-03"
   ],
   "level": "B2"
  },
  {
   "kp": "三阶行列式",
   "ids": [
    "B2-23"
   ],
   "level": "B2"
  },
  {
   "kp": "三阶行列式的计算",
   "ids": [
    "B3-01"
   ],
   "level": "B3"
  },
  {
   "kp": "两行相同的行列式",
   "ids": [
    "B2-14"
   ],
   "level": "B2"
  },
  {
   "kp": "中值定理的条件",
   "ids": [
    "A5-07"
   ],
   "level": "A5"
  },
  {
   "kp": "乘积求导法则",
   "ids": [
    "A2-08",
    "A2-18",
    "A5-04"
   ],
   "level": "A2"
  },
  {
   "kp": "乘积的逆",
   "ids": [
    "B6-16"
   ],
   "level": "B6"
  },
  {
   "kp": "二阶矩阵求逆",
   "ids": [
    "B2-06",
    "B2-21",
    "B3-21",
    "B6-04"
   ],
   "level": "B2"
  },
  {
   "kp": "二阶行列式",
   "ids": [
    "B2-01"
   ],
   "level": "B2"
  },
  {
   "kp": "二阶行列式的定义",
   "ids": [
    "B6-07"
   ],
   "level": "B6"
  },
  {
   "kp": "介值定理",
   "ids": [
    "A1-24"
   ],
   "level": "A1"
  },
  {
   "kp": "伴随矩阵",
   "ids": [
    "B1-08"
   ],
   "level": "B1"
  },
  {
   "kp": "伴随矩阵与逆",
   "ids": [
    "B5-17"
   ],
   "level": "B5"
  },
  {
   "kp": "伴随矩阵为零",
   "ids": [
    "B5-18"
   ],
   "level": "B5"
  },
  {
   "kp": "伴随矩阵的可逆性",
   "ids": [
    "B4-25",
    "B5-07"
   ],
   "level": "B4"
  },
  {
   "kp": "伴随矩阵的基本关系",
   "ids": [
    "B6-08"
   ],
   "level": "B6"
  },
  {
   "kp": "伴随矩阵的秩",
   "ids": [
    "B1-20"
   ],
   "level": "B1"
  },
  {
   "kp": "伴随矩阵的行列式",
   "ids": [
    "B3-03",
    "B3-18",
    "B6-18",
    "B7-01"
   ],
   "level": "B3"
  },
  {
   "kp": "伴随矩阵的行列式（三阶）",
   "ids": [
    "B3-04"
   ],
   "level": "B3"
  },
  {
   "kp": "伴随矩阵的计算",
   "ids": [
    "B6-09"
   ],
   "level": "B6"
  },
  {
   "kp": "倍加变换不改变行列式",
   "ids": [
    "B6-12"
   ],
   "level": "B6"
  },
  {
   "kp": "克拉默法则",
   "ids": [
    "B7-08"
   ],
   "level": "B7"
  },
  {
   "kp": "克拉默法则的适用条件",
   "ids": [
    "B7-19"
   ],
   "level": "B7"
  },
  {
   "kp": "函数极限的 ε-δ 定义",
   "ids": [
    "A1-08"
   ],
   "level": "A1"
  },
  {
   "kp": "函数极限的局部有界性",
   "ids": [
    "A1-20"
   ],
   "level": "A1"
  },
  {
   "kp": "函数的极值",
   "ids": [
    "A3-18"
   ],
   "level": "A3"
  },
  {
   "kp": "分块三角矩阵的行列式",
   "ids": [
    "B1-22"
   ],
   "level": "B1"
  },
  {
   "kp": "分块对角矩阵求逆",
   "ids": [
    "B3-19"
   ],
   "level": "B3"
  },
  {
   "kp": "分块对角矩阵的行列式",
   "ids": [
    "B3-09"
   ],
   "level": "B3"
  },
  {
   "kp": "分块对角行列式",
   "ids": [
    "B7-02"
   ],
   "level": "B7"
  },
  {
   "kp": "分段函数的连续性",
   "ids": [
    "A5-16"
   ],
   "level": "A5"
  },
  {
   "kp": "列相关与行列式",
   "ids": [
    "B5-21"
   ],
   "level": "B5"
  },
  {
   "kp": "初等函数的连续性",
   "ids": [
    "A1-23"
   ],
   "level": "A1"
  },
  {
   "kp": "初等变换与秩",
   "ids": [
    "B4-09",
    "B7-23"
   ],
   "level": "B4"
  },
  {
   "kp": "初等变换求逆",
   "ids": [
    "B6-20",
    "B7-05"
   ],
   "level": "B6"
  },
  {
   "kp": "初等矩阵",
   "ids": [
    "B4-22"
   ],
   "level": "B4"
  },
  {
   "kp": "初等矩阵的行列式",
   "ids": [
    "B1-18"
   ],
   "level": "B1"
  },
  {
   "kp": "副对角分块矩阵求逆",
   "ids": [
    "B7-16"
   ],
   "level": "B7"
  },
  {
   "kp": "单位矩阵的行列式",
   "ids": [
    "B4-12"
   ],
   "level": "B4"
  },
  {
   "kp": "单调性与定义域",
   "ids": [
    "A6-16"
   ],
   "level": "A6"
  },
  {
   "kp": "单调性判定",
   "ids": [
    "A4-25"
   ],
   "level": "A4"
  },
  {
   "kp": "单调有界准则",
   "ids": [
    "A1-06"
   ],
   "level": "A1"
  },
  {
   "kp": "单调有界准则的适用范围",
   "ids": [
    "A4-24"
   ],
   "level": "A4"
  },
  {
   "kp": "参数方程求导",
   "ids": [
    "A2-23"
   ],
   "level": "A2"
  },
  {
   "kp": "可去间断点与连续",
   "ids": [
    "A6-20"
   ],
   "level": "A6"
  },
  {
   "kp": "可导与可微",
   "ids": [
    "A1-16"
   ],
   "level": "A1"
  },
  {
   "kp": "可导与连续的关系",
   "ids": [
    "A1-09"
   ],
   "level": "A1"
  },
  {
   "kp": "可导与连续的逻辑",
   "ids": [
    "A5-25"
   ],
   "level": "A5"
  },
  {
   "kp": "可导性判定",
   "ids": [
    "A3-25"
   ],
   "level": "A3"
  },
  {
   "kp": "可逆的充要条件",
   "ids": [
    "B1-09"
   ],
   "level": "B1"
  },
  {
   "kp": "可逆的判定",
   "ids": [
    "B4-01",
    "B4-13"
   ],
   "level": "B4"
  },
  {
   "kp": "可逆的前提",
   "ids": [
    "B7-13"
   ],
   "level": "B7"
  },
  {
   "kp": "可逆矩阵的判定",
   "ids": [
    "B1-17"
   ],
   "level": "B1"
  },
  {
   "kp": "可逆矩阵的和",
   "ids": [
    "B5-09",
    "B5-16"
   ],
   "level": "B5"
  },
  {
   "kp": "可逆矩阵的消去律",
   "ids": [
    "B5-10"
   ],
   "level": "B5"
  },
  {
   "kp": "含参数的可逆性",
   "ids": [
    "B3-17"
   ],
   "level": "B3"
  },
  {
   "kp": "含参数的秩",
   "ids": [
    "B3-06",
    "B3-23"
   ],
   "level": "B3"
  },
  {
   "kp": "含参数的行列式",
   "ids": [
    "B3-02"
   ],
   "level": "B3"
  },
  {
   "kp": "含零行的行列式",
   "ids": [
    "B2-02"
   ],
   "level": "B2"
  },
  {
   "kp": "商的极限法则",
   "ids": [
    "A5-13",
    "A6-10"
   ],
   "level": "A5"
  },
  {
   "kp": "商的求导法则",
   "ids": [
    "A2-20"
   ],
   "level": "A2"
  },
  {
   "kp": "复合函数求导",
   "ids": [
    "A2-09",
    "A2-10",
    "A2-21",
    "A5-19"
   ],
   "level": "A2"
  },
  {
   "kp": "复合函数的极限",
   "ids": [
    "A6-05"
   ],
   "level": "A6"
  },
  {
   "kp": "复合函数的连续性",
   "ids": [
    "A1-22"
   ],
   "level": "A1"
  },
  {
   "kp": "多项式求导",
   "ids": [
    "A2-25"
   ],
   "level": "A2"
  },
  {
   "kp": "夹逼准则",
   "ids": [
    "A1-05"
   ],
   "level": "A1"
  },
  {
   "kp": "夹逼准则的条件",
   "ids": [
    "A6-12"
   ],
   "level": "A6"
  },
  {
   "kp": "子列与极限",
   "ids": [
    "A4-22"
   ],
   "level": "A4"
  },
  {
   "kp": "子列收敛与整体收敛",
   "ids": [
    "A6-01"
   ],
   "level": "A6"
  },
  {
   "kp": "对合矩阵",
   "ids": [
    "B4-17"
   ],
   "level": "B4"
  },
  {
   "kp": "对角矩阵",
   "ids": [
    "B4-18"
   ],
   "level": "B4"
  },
  {
   "kp": "对角矩阵求逆",
   "ids": [
    "B2-17"
   ],
   "level": "B2"
  },
  {
   "kp": "对角行列式",
   "ids": [
    "B2-20"
   ],
   "level": "B2"
  },
  {
   "kp": "导函数的极限与导数值",
   "ids": [
    "A6-15"
   ],
   "level": "A6"
  },
  {
   "kp": "导函数的连续性",
   "ids": [
    "A4-07",
    "A4-14"
   ],
   "level": "A4"
  },
  {
   "kp": "导数的定义",
   "ids": [
    "A1-15",
    "A3-07",
    "A5-09",
    "A5-18"
   ],
   "level": "A1"
  },
  {
   "kp": "导数的定义式",
   "ids": [
    "A6-24"
   ],
   "level": "A6"
  },
  {
   "kp": "导数的符号与极值",
   "ids": [
    "A6-23"
   ],
   "level": "A6"
  },
  {
   "kp": "导数符号与单调性",
   "ids": [
    "A1-25",
    "A4-15",
    "A5-10"
   ],
   "level": "A1"
  },
  {
   "kp": "幂指函数求导",
   "ids": [
    "A5-24"
   ],
   "level": "A5"
  },
  {
   "kp": "幂指型未定式",
   "ids": [
    "A5-23"
   ],
   "level": "A5"
  },
  {
   "kp": "幂等且可逆",
   "ids": [
    "B5-24"
   ],
   "level": "B5"
  },
  {
   "kp": "幂等矩阵",
   "ids": [
    "B4-10",
    "B7-07"
   ],
   "level": "B4"
  },
  {
   "kp": "幂零矩阵与逆矩阵",
   "ids": [
    "B3-08"
   ],
   "level": "B3"
  },
  {
   "kp": "幂零矩阵的秩",
   "ids": [
    "B3-24"
   ],
   "level": "B3"
  },
  {
   "kp": "拉格朗日中值定理的应用",
   "ids": [
    "A3-17"
   ],
   "level": "A3"
  },
  {
   "kp": "拉格朗日中值定理的条件",
   "ids": [
    "A3-06"
   ],
   "level": "A3"
  },
  {
   "kp": "拉格朗日中值定理的结论",
   "ids": [
    "A1-18"
   ],
   "level": "A1"
  },
  {
   "kp": "拐点",
   "ids": [
    "A3-19"
   ],
   "level": "A3"
  },
  {
   "kp": "指数函数的导数",
   "ids": [
    "A6-04"
   ],
   "level": "A6"
  },
  {
   "kp": "指数函数的极限",
   "ids": [
    "A3-03"
   ],
   "level": "A3"
  },
  {
   "kp": "按列展开的符号",
   "ids": [
    "B6-25"
   ],
   "level": "B6"
  },
  {
   "kp": "按行展开定理",
   "ids": [
    "B6-06"
   ],
   "level": "B6"
  },
  {
   "kp": "按行展开的符号",
   "ids": [
    "B6-13"
   ],
   "level": "B6"
  },
  {
   "kp": "收敛数列的保号性",
   "ids": [
    "A1-03"
   ],
   "level": "A1"
  },
  {
   "kp": "收敛数列的性质",
   "ids": [
    "A4-01"
   ],
   "level": "A4"
  },
  {
   "kp": "收敛数列的有界性",
   "ids": [
    "A1-02",
    "A4-11"
   ],
   "level": "A1"
  },
  {
   "kp": "数乘矩阵的行列式",
   "ids": [
    "B1-05",
    "B2-04",
    "B2-13",
    "B6-02"
   ],
   "level": "B1"
  },
  {
   "kp": "数乘逆矩阵的行列式",
   "ids": [
    "B7-18"
   ],
   "level": "B7"
  },
  {
   "kp": "数列极限与对数",
   "ids": [
    "A3-05"
   ],
   "level": "A3"
  },
  {
   "kp": "数列极限的 ε-N 定义",
   "ids": [
    "A1-01"
   ],
   "level": "A1"
  },
  {
   "kp": "无界与发散",
   "ids": [
    "A4-12"
   ],
   "level": "A4"
  },
  {
   "kp": "无穷大量与无界变量",
   "ids": [
    "A1-21"
   ],
   "level": "A1"
  },
  {
   "kp": "无穷小与有界量",
   "ids": [
    "A2-07"
   ],
   "level": "A2"
  },
  {
   "kp": "无穷小的性质",
   "ids": [
    "A1-07",
    "A4-05"
   ],
   "level": "A1"
  },
  {
   "kp": "无穷小的比较",
   "ids": [
    "A4-10"
   ],
   "level": "A4"
  },
  {
   "kp": "无穷小的运算",
   "ids": [
    "A4-18",
    "A4-19"
   ],
   "level": "A4"
  },
  {
   "kp": "无穷小的阶",
   "ids": [
    "A1-12",
    "A5-15"
   ],
   "level": "A1"
  },
  {
   "kp": "最值定理",
   "ids": [
    "A4-16"
   ],
   "level": "A4"
  },
  {
   "kp": "最值定理的适用范围",
   "ids": [
    "A5-22"
   ],
   "level": "A5"
  },
  {
   "kp": "有理化",
   "ids": [
    "A2-05",
    "A2-15",
    "A3-14"
   ],
   "level": "A2"
  },
  {
   "kp": "有理式的极限",
   "ids": [
    "A2-01",
    "A2-11"
   ],
   "level": "A2"
  },
  {
   "kp": "有界与收敛",
   "ids": [
    "A4-02"
   ],
   "level": "A4"
  },
  {
   "kp": "未定式",
   "ids": [
    "A5-14"
   ],
   "level": "A5"
  },
  {
   "kp": "未定式与极限",
   "ids": [
    "A3-16"
   ],
   "level": "A3"
  },
  {
   "kp": "极值与最值",
   "ids": [
    "A6-18"
   ],
   "level": "A6"
  },
  {
   "kp": "极值的判定",
   "ids": [
    "A3-08"
   ],
   "level": "A3"
  },
  {
   "kp": "极值的必要条件",
   "ids": [
    "A1-19",
    "A4-20"
   ],
   "level": "A1"
  },
  {
   "kp": "极值的第二充分条件",
   "ids": [
    "A4-21",
    "A6-08"
   ],
   "level": "A4"
  },
  {
   "kp": "极限与连续",
   "ids": [
    "A4-17"
   ],
   "level": "A4"
  },
  {
   "kp": "极限的保序性",
   "ids": [
    "A5-06",
    "A6-25"
   ],
   "level": "A5"
  },
  {
   "kp": "极限的唯一性",
   "ids": [
    "A1-04"
   ],
   "level": "A1"
  },
  {
   "kp": "极限的四则运算",
   "ids": [
    "A5-03",
    "A5-11",
    "A6-02",
    "A6-19"
   ],
   "level": "A5"
  },
  {
   "kp": "泰勒公式",
   "ids": [
    "A3-23"
   ],
   "level": "A3"
  },
  {
   "kp": "泰勒展开",
   "ids": [
    "A3-12",
    "A3-13"
   ],
   "level": "A3"
  },
  {
   "kp": "泰勒展开/等价无穷小",
   "ids": [
    "A3-02"
   ],
   "level": "A3"
  },
  {
   "kp": "泰勒展开的阶数",
   "ids": [
    "A6-14"
   ],
   "level": "A6"
  },
  {
   "kp": "洛尔定理的条件",
   "ids": [
    "A1-17"
   ],
   "level": "A1"
  },
  {
   "kp": "洛必达法则",
   "ids": [
    "A3-15"
   ],
   "level": "A3"
  },
  {
   "kp": "洛必达法则的前提",
   "ids": [
    "A6-13"
   ],
   "level": "A6"
  },
  {
   "kp": "洛必达法则的失效",
   "ids": [
    "A5-17"
   ],
   "level": "A5"
  },
  {
   "kp": "洛必达法则的适用前提",
   "ids": [
    "A5-02"
   ],
   "level": "A5"
  },
  {
   "kp": "洛必达法则的适用条件",
   "ids": [
    "A3-04"
   ],
   "level": "A3"
  },
  {
   "kp": "海涅定理（数列与函数极限）",
   "ids": [
    "A1-11"
   ],
   "level": "A1"
  },
  {
   "kp": "消去律的条件",
   "ids": [
    "B4-23",
    "B7-11"
   ],
   "level": "B4"
  },
  {
   "kp": "渐近线",
   "ids": [
    "A3-20"
   ],
   "level": "A3"
  },
  {
   "kp": "满秩的含义",
   "ids": [
    "B5-20"
   ],
   "level": "B5"
  },
  {
   "kp": "由矩阵方程求逆",
   "ids": [
    "B3-15"
   ],
   "level": "B3"
  },
  {
   "kp": "矩阵乘法",
   "ids": [
    "B2-15",
    "B2-22"
   ],
   "level": "B2"
  },
  {
   "kp": "矩阵乘法不可交换",
   "ids": [
    "B7-03",
    "B7-14"
   ],
   "level": "B7"
  },
  {
   "kp": "矩阵乘法的不可交换性",
   "ids": [
    "B2-09"
   ],
   "level": "B2"
  },
  {
   "kp": "矩阵乘法的交换律",
   "ids": [
    "B4-06",
    "B6-19"
   ],
   "level": "B4"
  },
  {
   "kp": "矩阵乘法的分配律",
   "ids": [
    "B4-14"
   ],
   "level": "B4"
  },
  {
   "kp": "矩阵乘法的分配律与交换条件",
   "ids": [
    "B3-07"
   ],
   "level": "B3"
  },
  {
   "kp": "矩阵乘法的结合律",
   "ids": [
    "B4-05"
   ],
   "level": "B4"
  },
  {
   "kp": "矩阵乘积的幂",
   "ids": [
    "B7-25"
   ],
   "level": "B7"
  },
  {
   "kp": "矩阵乘积的秩",
   "ids": [
    "B3-10",
    "B7-10"
   ],
   "level": "B3"
  },
  {
   "kp": "矩阵和的行列式",
   "ids": [
    "B7-17"
   ],
   "level": "B7"
  },
  {
   "kp": "矩阵和的逆",
   "ids": [
    "B6-15"
   ],
   "level": "B6"
  },
  {
   "kp": "矩阵方程",
   "ids": [
    "B6-23"
   ],
   "level": "B6"
  },
  {
   "kp": "矩阵方程与因式",
   "ids": [
    "B7-15"
   ],
   "level": "B7"
  },
  {
   "kp": "矩阵的多项式",
   "ids": [
    "B3-22"
   ],
   "level": "B3"
  },
  {
   "kp": "矩阵的幂",
   "ids": [
    "B2-07",
    "B2-19",
    "B2-25"
   ],
   "level": "B2"
  },
  {
   "kp": "矩阵的平方公式",
   "ids": [
    "B4-15"
   ],
   "level": "B4"
  },
  {
   "kp": "矩阵的秩",
   "ids": [
    "B2-08",
    "B2-18",
    "B2-24",
    "B3-16",
    "B6-10"
   ],
   "level": "B2"
  },
  {
   "kp": "矩阵的秩与可逆",
   "ids": [
    "B1-10"
   ],
   "level": "B1"
  },
  {
   "kp": "矩阵的秩与行向量组",
   "ids": [
    "B1-23"
   ],
   "level": "B1"
  },
  {
   "kp": "矩阵的秩（范德蒙型）",
   "ids": [
    "B3-05"
   ],
   "level": "B3"
  },
  {
   "kp": "矩阵等价",
   "ids": [
    "B1-25",
    "B4-21"
   ],
   "level": "B1"
  },
  {
   "kp": "矩阵等价与行列式",
   "ids": [
    "B5-25"
   ],
   "level": "B5"
  },
  {
   "kp": "矩阵级数与逆",
   "ids": [
    "B7-09"
   ],
   "level": "B7"
  },
  {
   "kp": "秩为零",
   "ids": [
    "B5-19"
   ],
   "level": "B5"
  },
  {
   "kp": "秩的上界",
   "ids": [
    "B4-20",
    "B6-24"
   ],
   "level": "B4"
  },
  {
   "kp": "秩的定义",
   "ids": [
    "B5-08",
    "B7-22"
   ],
   "level": "B5"
  },
  {
   "kp": "秩的次可加性",
   "ids": [
    "B6-21"
   ],
   "level": "B6"
  },
  {
   "kp": "第一个重要极限",
   "ids": [
    "A2-03"
   ],
   "level": "A2"
  },
  {
   "kp": "等价无穷小",
   "ids": [
    "A2-04",
    "A2-14",
    "A2-16",
    "A2-17",
    "A3-11",
    "A5-12",
    "A6-17"
   ],
   "level": "A2"
  },
  {
   "kp": "等价无穷小 $e^x-1\\sim x$",
   "ids": [
    "A2-06"
   ],
   "level": "A2"
  },
  {
   "kp": "等价无穷小的使用范围",
   "ids": [
    "A5-08",
    "A6-03"
   ],
   "level": "A5"
  },
  {
   "kp": "线性方程组解的判定",
   "ids": [
    "B7-12"
   ],
   "level": "B7"
  },
  {
   "kp": "绝对值与连续",
   "ids": [
    "A4-23"
   ],
   "level": "A4"
  },
  {
   "kp": "绝对值的极限",
   "ids": [
    "A4-03"
   ],
   "level": "A4"
  },
  {
   "kp": "绝对值的极限（逆）",
   "ids": [
    "A4-04"
   ],
   "level": "A4"
  },
  {
   "kp": "罗尔定理的条件",
   "ids": [
    "A6-07"
   ],
   "level": "A6"
  },
  {
   "kp": "行列式与矩阵和",
   "ids": [
    "B7-24"
   ],
   "level": "B7"
  },
  {
   "kp": "行列式为零与秩",
   "ids": [
    "B7-06"
   ],
   "level": "B7"
  },
  {
   "kp": "行列式为零的充分条件",
   "ids": [
    "B4-04"
   ],
   "level": "B4"
  },
  {
   "kp": "行列式为零的判定",
   "ids": [
    "B1-06",
    "B1-12",
    "B5-02",
    "B5-12"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式为零的含义",
   "ids": [
    "B5-14"
   ],
   "level": "B5"
  },
  {
   "kp": "行列式按列展开",
   "ids": [
    "B1-11"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式的乘法性质",
   "ids": [
    "B1-04",
    "B1-13",
    "B4-03",
    "B4-19"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式的倍乘性质",
   "ids": [
    "B1-03",
    "B5-01",
    "B5-11"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式的加法",
   "ids": [
    "B4-02",
    "B6-01"
   ],
   "level": "B4"
  },
  {
   "kp": "行列式的单行可加性",
   "ids": [
    "B6-14"
   ],
   "level": "B6"
  },
  {
   "kp": "行列式的单行线性",
   "ids": [
    "B5-13"
   ],
   "level": "B5"
  },
  {
   "kp": "行列式的展开定理",
   "ids": [
    "B5-03"
   ],
   "level": "B5"
  },
  {
   "kp": "行列式的换行性质",
   "ids": [
    "B1-02",
    "B6-03"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式的符号",
   "ids": [
    "B3-20"
   ],
   "level": "B3"
  },
  {
   "kp": "行列式的行变换性质",
   "ids": [
    "B1-21"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式的转置",
   "ids": [
    "B6-11"
   ],
   "level": "B6"
  },
  {
   "kp": "行列式的转置性质",
   "ids": [
    "B1-01",
    "B4-11"
   ],
   "level": "B1"
  },
  {
   "kp": "行列式相等与矩阵相等",
   "ids": [
    "B6-22"
   ],
   "level": "B6"
  },
  {
   "kp": "行列式相等的含义",
   "ids": [
    "B5-04"
   ],
   "level": "B5"
  },
  {
   "kp": "解的个数判定",
   "ids": [
    "B7-20"
   ],
   "level": "B7"
  },
  {
   "kp": "转置",
   "ids": [
    "B2-16"
   ],
   "level": "B2"
  },
  {
   "kp": "转置与乘积",
   "ids": [
    "B5-05",
    "B6-05"
   ],
   "level": "B5"
  },
  {
   "kp": "转置与可逆",
   "ids": [
    "B4-16"
   ],
   "level": "B4"
  },
  {
   "kp": "转置与求逆的交换",
   "ids": [
    "B4-07"
   ],
   "level": "B4"
  },
  {
   "kp": "转置与秩",
   "ids": [
    "B4-24"
   ],
   "level": "B4"
  },
  {
   "kp": "转置与逆的组合",
   "ids": [
    "B3-25"
   ],
   "level": "B3"
  },
  {
   "kp": "转置的性质",
   "ids": [
    "B1-16",
    "B2-05"
   ],
   "level": "B1"
  },
  {
   "kp": "连续与可导",
   "ids": [
    "A4-09",
    "A5-05"
   ],
   "level": "A4"
  },
  {
   "kp": "连续函数的运算",
   "ids": [
    "A1-13"
   ],
   "level": "A1"
  },
  {
   "kp": "连续的定义",
   "ids": [
    "A4-13"
   ],
   "level": "A4"
  },
  {
   "kp": "逆矩阵与伴随矩阵",
   "ids": [
    "B7-21"
   ],
   "level": "B7"
  },
  {
   "kp": "逆矩阵与转置",
   "ids": [
    "B1-14"
   ],
   "level": "B1"
  },
  {
   "kp": "逆矩阵的唯一性",
   "ids": [
    "B5-06"
   ],
   "level": "B5"
  },
  {
   "kp": "逆矩阵的性质",
   "ids": [
    "B2-10"
   ],
   "level": "B2"
  },
  {
   "kp": "逆矩阵的行列式",
   "ids": [
    "B1-15"
   ],
   "level": "B1"
  },
  {
   "kp": "逆矩阵的运算",
   "ids": [
    "B3-13",
    "B3-14"
   ],
   "level": "B3"
  },
  {
   "kp": "递推数列的极限",
   "ids": [
    "A6-11"
   ],
   "level": "A6"
  },
  {
   "kp": "重要极限",
   "ids": [
    "A2-12",
    "A2-13"
   ],
   "level": "A2"
  },
  {
   "kp": "重要极限 $(1+1/x)^x$",
   "ids": [
    "A2-02"
   ],
   "level": "A2"
  },
  {
   "kp": "重要极限的变形",
   "ids": [
    "A3-01"
   ],
   "level": "A3"
  },
  {
   "kp": "链式法则",
   "ids": [
    "A2-19",
    "A2-24"
   ],
   "level": "A2"
  },
  {
   "kp": "闭区间上的最值",
   "ids": [
    "A3-22",
    "A5-21"
   ],
   "level": "A3"
  },
  {
   "kp": "闭区间上连续函数的性质",
   "ids": [
    "A4-06"
   ],
   "level": "A4"
  },
  {
   "kp": "间断点的分类",
   "ids": [
    "A1-10",
    "A1-14"
   ],
   "level": "A1"
  },
  {
   "kp": "隐函数在竖直切线处",
   "ids": [
    "A6-22"
   ],
   "level": "A6"
  },
  {
   "kp": "隐函数求导",
   "ids": [
    "A2-22",
    "A3-09",
    "A5-20",
    "A6-06"
   ],
   "level": "A2"
  },
  {
   "kp": "隐函数的二阶导数",
   "ids": [
    "A3-24"
   ],
   "level": "A3"
  },
  {
   "kp": "零因子",
   "ids": [
    "B6-17",
    "B7-04"
   ],
   "level": "B6"
  },
  {
   "kp": "零因子与行列式",
   "ids": [
    "B5-22"
   ],
   "level": "B5"
  },
  {
   "kp": "零因子的存在",
   "ids": [
    "B4-08"
   ],
   "level": "B4"
  },
  {
   "kp": "零行与可逆性",
   "ids": [
    "B5-15"
   ],
   "level": "B5"
  },
  {
   "kp": "驻点与极值",
   "ids": [
    "A4-08"
   ],
   "level": "A4"
  },
  {
   "kp": "高阶导数",
   "ids": [
    "A3-10",
    "A3-21",
    "A6-21"
   ],
   "level": "A3"
  },
  {
   "kp": "齐次线性方程组",
   "ids": [
    "B1-24"
   ],
   "level": "B1"
  }
 ]
};
