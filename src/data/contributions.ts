import type { Contribution } from '../types';

export const contributions: Contribution[] = [
  {
    id: 'minigu-pr-95',
    repo: 'TuGraph-family / miniGU',
    repoUrl: 'https://github.com/TuGraph-family/miniGU',
    prUrl: 'https://github.com/TuGraph-family/miniGU/pull/95',
    prLabel: 'PR #95',
    status: '已合并',
    period: '2025.10 – 2025.11',
    mergedDate: '2025-11-12（合入 pyapi 分支）',
    stats: ['PR #95', '16 files changed', '+2,646 / -158', '22 review discussions'],
    summary: '参与 miniGU 核心 SDK 相关开发，补充 Python 绑定接口与 Rust/Python 跨语言调用封装。',
    background: 'miniGU 是 Rust 轻量级图数据库项目；该 PR 聚焦 Python 绑定与跨语言调用能力完善。',
    responsibilities: [
      '参与核心 SDK 相关开发。',
      '新增 Python 绑定接口与 Rust/Python 跨语言调用封装。',
      '围绕评审反馈迭代实现细节。',
    ],
    collaboration: [
      '与维护者在 PR 中进行了 22 条 review discussions。',
      '根据评审意见持续修正接口与实现。',
    ],
    outcome: [
      'PR 于 2025-11-12 合入 pyapi 分支。',
      '为 Python 侧调用 miniGU 能力提供了更直接的接口路径。',
    ],
    tags: ['Rust', 'Python Binding', 'SDK', 'Graph Database'],
  },
  {
    id: 'mega-pr-1291',
    repo: 'gitmono-dev / mega',
    repoUrl: 'https://github.com/gitmono-dev/mega',
    prUrl: 'https://github.com/gitmono-dev/mega/pull/1291',
    prLabel: 'PR #1291',
    issueLabel: 'Issue r2cn #1269',
    status: '已合并（项目已归档）',
    period: '2025.07',
    stats: ['PR #1291', 'Issue r2cn #1269', '10 signed commits', '+401 lines'],
    summary: '认领并完成 Issue r2cn #1269，为 fetch、lfs、merge 核心命令补充 Rust 测试示例并合入 main。',
    background: 'mega 是 Rust Monorepo 引擎项目；该任务目标是补充核心命令的 Rust 测试示例，提升可验证性。',
    responsibilities: [
      '认领 Issue r2cn #1269。',
      '为 fetch、lfs、merge 核心命令补充 Rust 测试示例。',
      '按签名提交流程完成 10 次 signed commits。',
    ],
    collaboration: [
      '按 Issue/PR 协作流程推进实现与评审。',
      '围绕核心命令行为补齐测试示例。',
    ],
    outcome: [
      'PR 合入 main 分支。',
      '为核心命令补充了可执行测试示例（+401 行）。',
      '项目目前已归档。',
    ],
    tags: ['Rust', 'Testing', 'Monorepo', 'CLI'],
  },
];
