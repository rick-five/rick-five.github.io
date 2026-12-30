import type { DevLog } from '../types';

export const developmentLogs: DevLog[] = [
  {
    id: '2026-12-31-workbench-refactor',
    date: '2026-12-31',
    title: '将个人站重构为“个人开发工作台”',
    project: 'rick-five.github.io',
    tags: ['重构', '信息架构', '工作台'],
    summary: '把原有作品集页面重构为以项目推进、研究记录、开源协作和开发日志为核心的工作台结构。',
    details: [
      '保留魔法书视觉、书签交互与开合动画。',
      '将页面重组为工作台 / 项目工坊 / 研究实验 / 开源协作 / 开发日志。',
      '统一公开身份为 rick-five，清理真实姓名与敏感公开信息。',
      '将项目状态改为真实可维护的数据结构，区分已实现与规划项。',
    ],
    next: ['持续追加真实项目进度与实验记录。', '为项目详情补充可验证的里程碑与截图/文档链接（有实际材料时）。'],
  },
  {
    id: '2026-10-enterprise-agent-platform-kickoff',
    date: '2026-10-01',
    title: 'Enterprise Agent Platform 启动与后端骨架搭建',
    project: 'Enterprise Agent Platform',
    tags: ['Agent', 'FastAPI', 'LangGraph'],
    summary: '启动企业知识库与工具调用 Agent 后端平台，确定核心链路与模块边界。',
    details: [
      '确定核心链路：用户请求 → FastAPI → LangGraph → 模型推理 → Tool Calling → 工具执行 → 结果回传 → SSE 流式响应。',
      '规划后端 API 层、工作流层、工具层与流式响应层职责。',
      '将 RAG/存储/MCP/Docker/评估体系列为后续规划项，而非当前完成项。',
    ],
    next: ['完善工作流节点与异常回退。', '补齐工具调用可观测性与测试。'],
  },
  {
    id: '2025-11-minigu-pr-merged',
    date: '2025-11-12',
    title: 'miniGU PR #95 合入 pyapi 分支',
    project: 'TuGraph-family / miniGU',
    tags: ['开源', 'Rust', 'Python'],
    summary: '完成 miniGU Python 绑定/跨语言调用相关工作并合入 pyapi 分支。',
    details: [
      'PR #95：16 files changed，+2,646 / -158。',
      '经历 22 条 review discussions 并根据反馈迭代。',
      '合并时间：2025-11-12（pyapi 分支）。',
    ],
  },
  {
    id: '2025-07-mega-pr-merged',
    date: '2025-07-01',
    title: 'mega PR #1291 合入 main（Issue r2cn #1269）',
    project: 'gitmono-dev / mega',
    tags: ['开源', 'Rust', 'Testing'],
    summary: '为 mega 核心命令补充 Rust 测试示例，完成 Issue 并合并 PR。',
    details: [
      '认领 Issue r2cn #1269。',
      '为 fetch、lfs、merge 核心命令补充 Rust 测试示例。',
      '10 次 signed commits，+401 行，PR 合入 main（项目后续已归档）。',
    ],
  },
];
