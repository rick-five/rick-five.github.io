# 任务：构建「THE GRIMOIRE」暗黑像素风开发者个人网站（GitHub Pages）

请检查当前仓库结构，在此仓库中从零实现（或基于现有代码重构）一个名为 **THE GRIMOIRE** 的暗黑 16-bit 像素风互动式个人网站，定位为 2027 届后端 / AI Agent Backend 工程师作品集，并确保可直接通过 GitHub Pages（`https://rick-five.github.io/`）构建与部署。

## 一、技术栈与工程约束
1. 若仓库为空，使用 **Vite + React + TypeScript**（尽量少装第三方依赖，零后端）；若仓库已有框架，优先沿用并说明。
2. 路由必须使用 **`HashRouter`**（`#/`、`#/projects`、`#/archives`、`#/about`、`#/contact`），确保 GitHub Pages 直接刷新任何子路由不会出现 404。
3. **关键架构原则**：将“像素视觉外壳”与“真实网页正文”彻底分离。桌面木纹、书皮边框、金属护角、纹章、书签用 CSS / 内联像素风 SVG / 像素 PNG 渲染；所有正文、项目描述、PR 链接、技术标签必须是**真实可选中复制的 HTML DOM 文本**，禁止把文字做进图片。
4. 集中数据管理：所有个人信息、项目、开源 PR、技能统一写在 `src/data/portfolio.ts` 中，方便后续维护。
5. 新增 `.github/workflows/deploy.yml`（使用 `actions/checkout@v4`、`actions/setup-node@v4`、`actions/upload-pages-artifact@v3`、`actions/deploy-pages@v4`），push 到 `main` 分支后自动构建 `./dist` 并部署。

## 二、视觉设计与配色规范（严格遵守）
- 风格：克制、精致、暗黑的 **16-bit Pixel Art** 魔法书美学，**不是**紫蓝霓虹赛博朋克，**不是**普通 SaaS 模板，**不是**夸张奇幻游戏宣传页。
- 严格配色变量（写入 `src/styles/tokens.css`）：
  - 背景黑：`#080808`
  - 深木色：`#17110F`
  - 皮革黑：`#211719`
  - 书页暗炭色：`#1A1416`
  - 书页细线边框：`#2A2022`
  - 暗红：`#591C20`
  - 纹章红：`#B52E32`
  - 高亮红：`#E04444`
  - 古铜金：`#98745A`
  - 文字白：`#E5D8CE`
- 像素感要求：所有像素图形设置 `image-rendering: pixelated; image-rendering: crisp-edges;`，使用阶梯状/直角边框（无大圆角、无高斯模糊、无大面积柔光发光、无多余魔法粒子）。
- 桌面背景：纯洁极简的深黑木质纹理桌面（CSS/SVG 生成水平像素木纹），**不要**蜡烛、羽毛笔、药水瓶、晶体等任何多余道具，留出充足负空间。
- 字体：标题、书签与状态标签使用像素字体（如 `Silkscreen` / `Press Start 2P`，并通过回退栈保证中文可读）；正文描述使用清晰的等宽/无衬线字体，确保招聘方长时间阅读不费眼。

## 三、核心视觉元素与交互要求
1. **魔法书外壳（`GrimoireBook.tsx`）**：
   - 合上状态（首页 `#/`）：居中放置一本黑色皮革封面魔法书（`#211719`），略微倾斜（如 `rotate(-2.5deg)`），四角有暗红金属护角（像素 SVG），左侧书脊有 3 条古铜金与暗红横向装饰线，封面中央绘制一个**原创对称几何纹章（红色像素线条，隐约融入字母 `A`）**，禁止使用五角星、骷髅或复杂魔法阵。
   - 封面下或书内可克制展示副标题：`A Digital Grimoire — Code, Knowledge & Creation.` 与作者名 `Miao Tianfeng`。
2. **右侧五条阶梯式书签导航（`Bookmarks.tsx`）**：
   - 从魔法书右侧伸出五条不同长度、阶梯式排列的暗红像素书签，文字严格为：
     - `INDEX`（`#/`，合上封面）
     - `PROJECTS`（`#/projects`）
     - `ARCHIVES`（`#/archives`）
     - `ABOUT`（`#/about`）
     - `CONTACT`（`#/contact`）
   - 悬停（hover）与当前激活（active）交互：对应书签明显向右滑出（`translateX(14px)`），背景切为 `#B52E32` 并带 `#E04444` 高亮边缘，使用 `steps(3, end)` 的利落像素感过渡。
3. **翻页与开合交互**：
   - 点击非 `INDEX` 书签时，书本平滑过渡为**双页展开状态**（`perspective: 1200px` + 轻量 `rotateY`/宽度/透明度过渡，时长控制在 `300–400ms` 内，不要拖沓，并尊重 `prefers-reduced-motion`）。
   - 点击 `INDEX` 时，书本合上恢复封面状态。
   - 支持键盘 `Esc` 返回首页、`1–5` 快捷键切换路由。
4. **响应式适配**：
   - 桌面端（`>= 900px`）：完整展示桌面 + 合上/展开双页魔法书 + 右侧五条书签。
   - 移动端（`< 900px`）：自动切换为顶部紧凑五标签像素导航 + 单列暗黑书页卡片，保证无横向溢出、文字清晰可点。

## 四、5 个页面的真实内容（严格按以下事实填写，严禁编造）
### 真实性铁律
- **禁止**虚构实习经历、证书、奖项、GPA、生产部署、真实用户量、商业客户或未经验证的性能指标。
- **禁止**将 `Enterprise Agent Platform` 写成 `PRODUCTION` 或已上线，必须标注为 **`IN PROGRESS`**（持续建设中）。
- **禁止**编造个人项目的 GitHub 仓库链接（如未提供，先留 `null` 或显示 `Repository Coming Soon` 禁用态按钮）。
- **禁止**捏造虚假的 GitHub 贡献热力图数据：热力图优先支持从 `public/contributions.json` 读取真实数据，若文件不存在则优雅显示提示与 GitHub 链接（不要随机生成假 commit 数）。

### 1. `INDEX`（`#/`）— 封面
- 合上的黑红魔法书 + 五条阶梯书签 + 极简底部提示（如 `SELECT A BOOKMARK TO OPEN`）。

### 2. `PROJECTS`（`#/projects`）— 项目经历
采用现代简洁的左右双页排版：左页展示项目卡片，右页展示**选中项目的简约像素风架构示意图（内联 SVG）与技术标签**（点击左侧不同项目可切换右页架构图）。

- **项目 1：Enterprise Agent Platform · 企业知识库与工具调用 Agent 后端平台**
  - 时间：`2026.10 – 至今`
  - 状态标签：**`IN PROGRESS`**
  - 技术标签：`Python`、`FastAPI`、`LangGraph`、`Tool Calling`、`SSE`
  - 核心链路（在右页 SVG 架构图中直观画出）：
    `用户请求 → FastAPI → LangGraph → 模型推理 → Tool Calling → 工具执行 → 结果回传 → SSE 流式响应`
  - 核心模块描述：
    - 后端 API 层：基于 FastAPI 搭建异步 REST 服务，Pydantic 参数校验与结构化响应，统一错误处理。
    - Agent 工作流：LangGraph 管理 State 状态结构、Node 节点与条件路由 Edge，支撑多步骤任务流转与异常回退。
    - Tool Calling：工具注册、参数校验、执行与结果回传，支持异常捕获、超时控制、失败重试与高风险操作人工确认。
    - SSE 流式响应：实时推送执行状态与增量事件，处理任务异常与客户端断连。
  - 后续迭代（单独用弱化样式标注为 `PLANNED`）：RAG 文档检索、PostgreSQL + pgvector、Redis、MCP 工具协议、Docker、评估体系。

- **项目 2：分布式文件传输系统**
  - 时间：`个人系统开发项目`（不要编造起止日期）
  - 状态标签：**`COMPLETED`**（不要写 PRODUCTION）
  - 技术标签：`C++`、`Linux`、`TCP/IP`、`Multithreading`、`Thread Pool`
  - 描述：
    - 基于 TCP 的自定义应用层协议，支持大文件分片、分片合并、断点续传与完整性校验。
    - 基于任务队列与线程池构建多线程并发传输模型，实现多节点发现、状态监测与错误重试机制。
    - 针对 TCP 收发缓冲区与发送窗口进行参数调优，大文件传输速率提升约 **40%**（不要自行补充未核实的吞吐量、文件大小或并发数）。

### 3. `ARCHIVES`（`#/archives`）— 开源社区贡献
左页展示两张 GitHub 风格但融入暗黑魔法书视觉语言的贡献记录卡（必须带真实可点击外链）：
- **TuGraph-family / miniGU**
  - 类型：Rust 轻量级图数据库 · 开源贡献者
  - 时间：`2025.10 – 2025.11` | 合并日期：`2025.11.12`（合入 `pyapi` 分支）
  - 状态标签：**`MERGED`**
  - 统计：`PR #95 · 16 files · +2,646 / -158 · 22 review discussions`
  - 说明：参与核心 SDK 开发，新增 Python 绑定接口与 Rust/Python 跨语言调用封装。
  - 链接：`https://github.com/TuGraph-family/miniGU/pull/95`
- **gitmono-dev / mega**
  - 类型：Rust Monorepo 引擎 · 开源贡献者
  - 时间：`2025.07`
  - 状态标签：**`MERGED · ARCHIVED`**
  - 统计：`PR #1291 · Issue r2cn #1269 · 10 signed commits · +401`
  - 说明：认领并完成 Issue `r2cn #1269`，为 `fetch`、`lfs`、`merge` 核心命令补充 Rust 测试示例并合入 `main` 分支，项目目前已归档。
  - 链接：`https://github.com/gitmono-dev/mega/pull/1291`

右页：暗黑红阶像素贡献热力图组件（色阶 `#211719` → `#591C20` → `#B52E32` → `#E04444`），预留 `public/contributions.json` 读取逻辑 + 一个可选的 Node/Python 拉取脚本（以及未配置数据时的诚实占位视图和 GitHub 主页链接）。

### 4. `ABOUT`（`#/about`）— 个人与技能
- **基本信息**：苗田丰（Miao Tianfeng），2027 届校招 / 实习，定位：`AI Agent Backend Engineer | Backend / C++ / Rust`
- **教育背景**：河北地质大学 · 计算机科学与技术（本科），`2023.09 – 2027.06`；主修课程：数据结构、算法设计、计算机网络、操作系统、数据库原理。
- **专业技能（简洁分类，无进度条、无星级、无百分比）**：
  - 编程语言：`Python`、`C++`、`Rust`
  - 后端开发：`FastAPI`、`REST API`、`Pydantic`、`异步编程`、`SSE`
  - Agent 开发：`LangGraph`、`Agent Workflow`、`Tool Calling`
  - 系统基础：`Linux`、`TCP/IP`、`Socket`、`多线程`、`线程池`、`SQL`、`MySQL`、`Git`、`CMake`
- 若 `public/resume.pdf` 存在，提供清晰克制的 `DOWNLOAD RESUME` 像素按钮。

### 5. `CONTACT`（`#/contact`）— 联系方式
- 电话：`19832118622`（带一键复制按钮）
- 邮箱：`z123x345@163.com`（`mailto:` 链接 + 一键复制按钮）
- GitHub：`https://github.com/rick-five`（外链）
- 复制成功时用轻量像素风 Toast 提示 `COPIED`。

## 五、交付与自检要求
完成代码后请执行 `npm run build` 确保零 TypeScript / 打包错误，检查：
1. 所有 5 条书签路由可正常跳转、刷新不 404。
2. 桌面端与移动端（390px 宽）均无布局溢出、文字重叠或无法点击的元素。
3. 文本均可正常选中复制，所有外链带有 `target="_blank" rel="noopener noreferrer"`。
4. 最后给我一份简短说明：新增/修改了哪些文件、本地预览命令、以及如何放入 `public/resume.pdf` 与更新真实贡献热力图数据。