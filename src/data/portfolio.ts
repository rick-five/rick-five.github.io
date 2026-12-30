export type ProjectStatus = 'IN PROGRESS' | 'COMPLETED' | 'PLANNED';

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  period: string;
  status: ProjectStatus;
  tags: string[];
  summary: string[];
  planned?: string[];
  architecture: 'agent-platform' | 'file-transfer';
};

export type ArchiveItem = {
  id: string;
  repo: string;
  repoType: string;
  period: string;
  mergedDate?: string;
  status: string;
  statusTone: 'merged' | 'archived';
  stats: string;
  description: string;
  url: string;
};

export const profile = {
  nameZh: '苗田丰',
  nameEn: 'Miao Tianfeng',
  title: 'A Digital Grimoire — Code, Knowledge & Creation.',
  roleLine: 'AI Agent Backend Engineer | Backend / C++ / Rust',
  cohort: '2027 届校招 / 实习',
  education: {
    school: '河北地质大学',
    major: '计算机科学与技术（本科）',
    period: '2023.09 – 2027.06',
    courses: ['数据结构', '算法设计', '计算机网络', '操作系统', '数据库原理'],
  },
  phone: '19832118622',
  email: 'z123x345@163.com',
  github: 'https://github.com/rick-five',
  githubLabel: 'github.com/rick-five',
  resumePath: '/resume.pdf',
} as const;

export const projects: Project[] = [
  {
    id: 'enterprise-agent-platform',
    name: 'Enterprise Agent Platform',
    subtitle: '企业知识库与工具调用 Agent 后端平台',
    period: '2026.10 – 至今',
    status: 'IN PROGRESS',
    tags: ['Python', 'FastAPI', 'LangGraph', 'Tool Calling', 'SSE'],
    summary: [
      '后端 API 层：基于 FastAPI 搭建异步 REST 服务，Pydantic 参数校验与结构化响应，统一错误处理。',
      'Agent 工作流：LangGraph 管理 State 状态结构、Node 节点与条件路由 Edge，支撑多步骤任务流转与异常回退。',
      'Tool Calling：工具注册、参数校验、执行与结果回传，支持异常捕获、超时控制、失败重试与高风险操作人工确认。',
      'SSE 流式响应：实时推送执行状态与增量事件，处理任务异常与客户端断连。',
    ],
    planned: ['RAG 文档检索', 'PostgreSQL + pgvector', 'Redis', 'MCP 工具协议', 'Docker', '评估体系'],
    architecture: 'agent-platform',
  },
  {
    id: 'distributed-file-transfer',
    name: '分布式文件传输系统',
    subtitle: '个人系统开发项目',
    period: '个人系统开发项目',
    status: 'COMPLETED',
    tags: ['C++', 'Linux', 'TCP/IP', 'Multithreading', 'Thread Pool'],
    summary: [
      '基于 TCP 的自定义应用层协议，支持大文件分片、分片合并、断点续传与完整性校验。',
      '基于任务队列与线程池构建多线程并发传输模型，实现多节点发现、状态监测与错误重试机制。',
      '针对 TCP 收发缓冲区与发送窗口进行参数调优，大文件传输速率提升约 40%。',
    ],
    architecture: 'file-transfer',
  },
];

export const archives: ArchiveItem[] = [
  {
    id: 'minigu',
    repo: 'TuGraph-family / miniGU',
    repoType: 'Rust 轻量级图数据库 · 开源贡献者',
    period: '2025.10 – 2025.11',
    mergedDate: '2025.11.12（合入 pyapi 分支）',
    status: 'MERGED',
    statusTone: 'merged',
    stats: 'PR #95 · 16 files · +2,646 / -158 · 22 review discussions',
    description: '参与核心 SDK 开发，新增 Python 绑定接口与 Rust/Python 跨语言调用封装。',
    url: 'https://github.com/TuGraph-family/miniGU/pull/95',
  },
  {
    id: 'mega',
    repo: 'gitmono-dev / mega',
    repoType: 'Rust Monorepo 引擎 · 开源贡献者',
    period: '2025.07',
    status: 'MERGED · ARCHIVED',
    statusTone: 'archived',
    stats: 'PR #1291 · Issue r2cn #1269 · 10 signed commits · +401',
    description: '认领并完成 Issue r2cn #1269，为 fetch、lfs、merge 核心命令补充 Rust 测试示例并合入 main 分支，项目目前已归档。',
    url: 'https://github.com/gitmono-dev/mega/pull/1291',
  },
];

export const skillGroups = [
  {
    label: '编程语言',
    items: ['Python', 'C++', 'Rust'],
  },
  {
    label: '后端开发',
    items: ['FastAPI', 'REST API', 'Pydantic', '异步编程', 'SSE'],
  },
  {
    label: 'Agent 开发',
    items: ['LangGraph', 'Agent Workflow', 'Tool Calling'],
  },
  {
    label: '系统基础',
    items: ['Linux', 'TCP/IP', 'Socket', '多线程', '线程池', 'SQL', 'MySQL', 'Git', 'CMake'],
  },
] as const;
