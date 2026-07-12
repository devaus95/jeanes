export interface ProblemSection {
  id: string;
  title: string;
  content: string;
}

export interface ProblemCodeExample {
  language: 'JavaScript' | 'Java' | 'C++' | 'Python';
  code: string;
}

export interface Problem {
  id: number;
  slug: string;
  title: string;
  difficulty: '简单' | '中等' | '困难';
  tags: string[];
  description: string;
  sampleInput: string;
  sampleOutput: string;
  content: string;
  sections: ProblemSection[];
  codeExamples?: ProblemCodeExample[];
}

export const practiceProblems: Problem[] = [
  {
    id: 1,
    slug: 'two-sum-ii',
    title: '两数之和 II - 输入有序数组',
    difficulty: '简单',
    tags: ['数组', '双指针', '哈希表'],
    description: '给定一个升序数组和一个目标值，找到和为目标值的两个元素下标。',
    sampleInput: 'numbers = [2,7,11,15], target = 9',
    sampleOutput: '[1, 2]',
    content: '输入一个升序数组和目标值，返回下标从 1 开始的两数索引。请保证每个输入只对应唯一答案。',
    sections: [
      {
        id: 'description',
        title: '题目描述',
        content: '给定一个升序整数数组和目标值，要求在 O(n) 时间复杂度内找到两个下标，使得它们对应的数字和为目标值。题目保证每组输入都存在唯一解。',
      },
      {
        id: 'approach',
        title: '解题思路',
        content: '使用双指针从两端向中间收缩。因为数组有序，若当前和大于目标值，则右指针左移；若当前和小于目标值，则左指针右移。这个思路比暴力枚举更高效。',
      },
      {
        id: 'edge-cases',
        title: '边界情况',
        content: '需要注意数组长度为 1、重复数字、以及目标值刚好等于首尾元素的情况。',
      },
    ],
    codeExamples: [
      {
        language: 'JavaScript',
        code: `function twoSum(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left += 1;
    else right -= 1;
  }
}`,
      },
      {
        language: 'Java',
        code: `class Solution {
  public int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;
    while (left < right) {
      int sum = numbers[left] + numbers[right];
      if (sum == target) return new int[]{left + 1, right + 1};
      if (sum < target) left++;
      else right--;
    }
    return new int[]{};
  }
}`,
      },
      {
        language: 'C++',
        code: `class Solution {
public:
  vector<int> twoSum(vector<int>& numbers, int target) {
    int left = 0, right = numbers.size() - 1;
    while (left < right) {
      int sum = numbers[left] + numbers[right];
      if (sum == target) return {left + 1, right + 1};
      if (sum < target) ++left;
      else --right;
    }
    return {};
  }
};`,
      },
      {
        language: 'Python',
        code: `def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        if total < target:
            left += 1
        else:
            right -= 1`,
      },
    ],
  },
  {
    id: 2,
    slug: 'unique-paths',
    title: '不同路径',
    difficulty: '中等',
    tags: ['动态规划', '网格'],
    description: '计算从左上角到右下角的不同路径数量，机器人只能向下或向右移动。',
    sampleInput: 'm = 3, n = 7',
    sampleOutput: '28',
    content: '给定一个 m x n 的网格，机器人只能向下或向右移动，求从左上角走到右下角的不同路径数量。',
    sections: [
      {
        id: 'description',
        title: '题目描述',
        content: '一个机器人位于网格左上角，目标是到达右下角。它每次只能向下或向右移动。请返回不同的路径数量。',
      },
      {
        id: 'approach',
        title: '解题思路',
        content: '使用动态规划，dp[i][j] 表示到达当前位置的路径数，转移方程为 dp[i][j] = dp[i - 1][j] + dp[i][j - 1]。',
      },
    ],
    codeExamples: [
      {
        language: 'JavaScript',
        code: `function uniquePaths(m, n) {
  const dp = Array.from({ length: m }, () => Array(n).fill(1));
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }
  return dp[m - 1][n - 1];
}`,
      },
      {
        language: 'Java',
        code: `class Solution {
  public int uniquePaths(int m, int n) {
    int[][] dp = new int[m][n];
    for (int i = 0; i < m; i++) dp[i][0] = 1;
    for (int j = 0; j < n; j++) dp[0][j] = 1;
    for (int i = 1; i < m; i++) {
      for (int j = 1; j < n; j++) {
        dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
      }
    }
    return dp[m - 1][n - 1];
  }
}`,
      },
      {
        language: 'C++',
        code: `class Solution {
public:
  int uniquePaths(int m, int n) {
    vector<vector<int>> dp(m, vector<int>(n, 1));
    for (int i = 1; i < m; ++i) {
      for (int j = 1; j < n; ++j) {
        dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
      }
    }
    return dp[m - 1][n - 1];
  }
};`,
      },
      {
        language: 'Python',
        code: `def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    return dp[m - 1][n - 1]`,
      },
    ],
  },
  {
    id: 3,
    slug: 'course-schedule',
    title: '课程表',
    difficulty: '困难',
    tags: ['图', '拓扑排序', '判断环'],
    description: '给定课程依赖关系，判断是否可以完成所有课程。',
    sampleInput: 'numCourses = 2, prerequisites = [[1,0]]',
    sampleOutput: 'true',
    content: '有 numCourses 门课程，prerequisites 表示先修关系。如果课程依赖形成环，则无法修完所有课程。',
    sections: [
      {
        id: 'description',
        title: '题目描述',
        content: '给定课程数量与先修关系，如果所有课程都能顺利修完，则返回 true，否则返回 false。',
      },
      {
        id: 'approach',
        title: '解题思路',
        content: '建立有向图并进行拓扑排序。若遍历过程中存在入度不为 0 的节点，则说明存在环，课程无法全部完成。',
      },
    ],
    codeExamples: [
      {
        language: 'JavaScript',
        code: `function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = Array(numCourses).fill(0);
  prerequisites.forEach(([a, b]) => {
    graph[b].push(a);
    indegree[a] += 1;
  });
  const queue = [];
  indegree.forEach((value, index) => value === 0 && queue.push(index));
  let count = 0;
  while (queue.length) {
    const node = queue.shift();
    count += 1;
    graph[node].forEach((next) => {
      indegree[next] -= 1;
      if (indegree[next] === 0) queue.push(next);
    });
  }
  return count === numCourses;
}`,
      },
      {
        language: 'Java',
        code: `class Solution {
  public boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] indegree = new int[numCourses];
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());
    for (int[] edge : prerequisites) {
      graph[edge[1]].add(edge[0]);
      indegree[edge[0]]++;
    }
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) queue.add(i);
    int count = 0;
    while (!queue.isEmpty()) {
      int node = queue.poll();
      count++;
      for (int next : graph[node]) {
        indegree[next]--;
        if (indegree[next] == 0) queue.add(next);
      }
    }
    return count == numCourses;
  }
}`,
      },
      {
        language: 'C++',
        code: `class Solution {
public:
  bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(numCourses);
    vector<int> indegree(numCourses, 0);
    for (const auto& edge : prerequisites) {
      graph[edge[1]].push_back(edge[0]);
      ++indegree[edge[0]];
    }
    queue<int> q;
    for (int i = 0; i < numCourses; ++i) if (indegree[i] == 0) q.push(i);
    int count = 0;
    while (!q.empty()) {
      int node = q.front(); q.pop();
      ++count;
      for (int next : graph[node]) {
        --indegree[next];
        if (indegree[next] == 0) q.push(next);
      }
    }
    return count == numCourses;
  }
};`,
      },
      {
        language: 'Python',
        code: `from collections import deque

def can_finish(num_courses, prerequisites):
    graph = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for a, b in prerequisites:
        graph[b].append(a)
        indegree[a] += 1
    queue = deque(i for i, v in enumerate(indegree) if v == 0)
    count = 0
    while queue:
        node = queue.popleft()
        count += 1
        for next_node in graph[node]:
            indegree[next_node] -= 1
            if indegree[next_node] == 0:
                queue.append(next_node)
    return count == num_courses`,
      },
    ],
  },
];
