export interface AlgorithmSection {
  id: string;
  title: string;
  content: string;
  isTable?: boolean;
}

export interface AlgorithmArticle {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  pubDate: string;
  sections: AlgorithmSection[];
  /** 关联的题库题目 slug 列表 */
  relatedProblems: string[];
}

export const algorithmArticles: AlgorithmArticle[] = [
  {
    slug: 'complexity-analysis-guide',
    title: '复杂度分析与算法选型指南',
    description: '通过复杂度判断和算法选型策略，帮助你快速选出回溯、DP、贪心等正确解法。',
    tags: ['算法', '复杂度', '编程'],
    pubDate: '2026-07-11',
    relatedProblems: ['two-sum-ii', 'unique-paths', 'course-schedule'],
    sections: [
      {
        id: 'overview',
        title: '核心概念',
        content: '**时间复杂度**：算法执行时间随输入规模增长的趋势，用大 O 表示法。\n\n**为什么重要**：选错算法 → 超时。先算复杂度，再写代码，是最高效的策略。',
      },
      {
        id: 'time-complexity',
        title: '时间复杂度速查表',
        content: '以下数据基于"1 秒内能跑完"的经验值（C++ 标准，JS 打 3~5 折）：\n\n| 复杂度 | n 上限 | 典型算法 | 示例问题 |\n|--------|--------|---------|----------|\n| O(n!) | n ≤ 10 | 全排列回溯 | N 皇后 |\n| O(2ⁿ) | n ≤ 25 | 子集枚举 | 背包 DFS |\n| O(n³) | n ≤ 500 | Floyd、矩阵乘法 | 全源最短路 |\n| O(n²) | n ≤ 10⁴ | 二维 DP | 编辑距离、网格路径 |\n| O(n·√n) | n ≤ 10⁵ | 分块 | 区间查询 |\n| O(n log n) | n ≤ 10⁶ | 排序、贪心 | 合并区间 |\n| O(n) | n ≤ 10⁷ | 线性扫描 | 最大子数组 |\n| O(log n) | n 任意 | 二分查找 | 搜索插入位置 |',
      },
      {
        id: 'space-complexity',
        title: '空间复杂度要点',
        content: '| 复杂度 | 典型场景 |\n|--------|----------|\n| O(1) | 原地操作，几个变量 |\n| O(n) | 一维 DP 数组 |\n| O(n²) | 二维 DP 矩阵 |\n| O(V + E) | 图的邻接表 |\n\nJS 中注意：递归深度也是空间消耗，V8 默认栈约 1 万层。',
      },
      {
        id: 'reverse-algorithm',
        title: '从数据范围反推算法',
        content: '拿到题目先看 n 的范围，倒推该用什么算法：\n\n- n ≤ 10~15 → O(n!) 或 O(2ⁿ) → 回溯、全排列\n- n ≤ 25~30 → O(2ⁿ) → 状态压缩 DP、子集枚举\n- n ≤ 100 → O(n³) → Floyd、区间 DP\n- n ≤ 10³ → O(n²) → 二维 DP、简单图遍历\n- n ≤ 10⁴ → O(n²) 勉强 / O(n log n) → DP、排序\n- n ≤ 10⁵ → O(n log n) → 排序、贪心、堆\n- n ≤ 10⁶~10⁷ → O(n) → 线性扫描、前缀和\n- n ≤ 10⁹ → O(log n) 或 O(1) → 二分、数学公式\n\n**口诀**：n 多大决定了你能写几层循环。',
      },
      {
        id: 'backtrack-vs-dp',
        title: '回溯 vs DP：如何选择',
        content: '这是最容易踩坑的地方。核心判断标准：\n\n**回溯适用场景**\n- 求所有方案（所有路径、所有组合、所有排列）\n- n 很小（通常 ≤ 20~30）\n- 需要输出具体方案内容\n\n**DP 适用场景**\n- 求最优值（最少、最多、最小、最大）\n- 求方案数（不需要列出具体方案）\n- 有重叠子问题（同一个状态被反复计算）\n- n 较大（≥ 50）\n\n**判断流程**\n- 列出所有方案 → 回溯（前提 n 很小）\n- 求最少/最多/最优值：n ≤ 20 → 回溯也可以（但 DP 更优）；n ≥ 50 → 必须 DP\n- 求方案数：不需要列出 → DP；需要列出 → 回溯（n 必须小）\n\n**从回溯到 DP 的思维转换**\n\n回溯是"一条路走到黑"，DP 是"逐层推进，复用结果"。\n\n回溯视角（纵向）：start → 选择1 → 选择2 → ... → end（每条路径独立计算）\n\nDP 视角（横向）：第1层全算完 → 第2层全算完 → ... → 最后一层（每层只算一次）\n\n**自问法**：到当前状态时，"怎么来的"还重要吗？\n- 重要 → 回溯（需要记录路径）\n- 不重要（只关心最优值）→ DP',
      },
    ],
  },
];
