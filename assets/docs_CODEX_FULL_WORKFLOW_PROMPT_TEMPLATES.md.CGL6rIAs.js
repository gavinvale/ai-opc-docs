import{_ as a,o as n,c as p,a2 as e}from"./chunks/framework.D0fbynBy.js";const u=JSON.parse('{"title":"提示词模板","description":"","frontmatter":{},"headers":[],"relativePath":"docs/CODEX_FULL_WORKFLOW_PROMPT_TEMPLATES.md","filePath":"docs/CODEX_FULL_WORKFLOW_PROMPT_TEMPLATES.md"}'),l={name:"docs/CODEX_FULL_WORKFLOW_PROMPT_TEMPLATES.md"};function i(t,s,c,o,d,h){return n(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="提示词模板" tabindex="-1">提示词模板 <a class="header-anchor" href="#提示词模板" aria-label="Permalink to &quot;提示词模板&quot;">​</a></h1><h2 id="新需求从零到一-完整流程" tabindex="-1">新需求从零到一：完整流程 <a class="header-anchor" href="#新需求从零到一-完整流程" aria-label="Permalink to &quot;新需求从零到一：完整流程&quot;">​</a></h2><h3 id="team-分批实施示例" tabindex="-1">Team 分批实施示例 <a class="header-anchor" href="#team-分批实施示例" aria-label="Permalink to &quot;Team 分批实施示例&quot;">​</a></h3><p>每次选一条，先核实上一步的确认和证据。两个角色分别在自己的项目中执行。</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-workflow team frontend 先讨论活动管理需求，暂不开发。</span></span>
<span class="line"><span>$opc-product-design 从前台报名页反推后台功能，列出推导依据和待确认项。</span></span>
<span class="line"><span>$opc-build frontend REQ-001 按已确认方案先做 UI，使用 Mock 并整理接口需求。</span></span>
<span class="line"><span>$opc-visual-qa 核对列表与详情的视觉和交互，注明模拟范围。</span></span>
<span class="line"><span>$opc-workflow team backend 核对活动管理需求和权限边界，先讨论。</span></span>
<span class="line"><span>$opc-handoff 设计详情契约，列明待双方确认的问题。</span></span>
<span class="line"><span>$opc-build backend 按确认的 v1 实现详情，在隔离环境测试并交接。</span></span>
<span class="line"><span>$opc-status 查看 REQ-001 已完成和待接入项。</span></span>
<span class="line"><span>$opc-build frontend 继续 REQ-001，仅对接详情 v1，回归列表。</span></span>
<span class="line"><span>$opc-acceptance 对照确认版本分别报告本批与整体结论。</span></span></code></pre></div><h3 id="按任务调用专业工具" tabindex="-1">按任务调用专业工具 <a class="header-anchor" href="#按任务调用专业工具" aria-label="Permalink to &quot;按任务调用专业工具&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-ui-design 准备两个预约页方向，优先使用会话可用的专业设计工具，保留现有组件。</span></span>
<span class="line"><span>$opc-doctor providers 核对项目工具与官方插件，区分安装、会话可见、已授权、可执行和受阻，列出职责与回退原因。对照指定的升级前快照列出待复测项。</span></span>
<span class="line"><span>$opc-test 用固定样例复测指定工具版本，检查输出兼容性、覆盖缺口、返工和成本，给出同条件下的调度建议。</span></span>
<span class="line"><span>$opc-handoff architecture 评审技术选型，列出决策记录与退出条件。</span></span>
<span class="line"><span>$opc-handoff database 评审数据迁移，列出兼容、演练与恢复条件。</span></span>
<span class="line"><span>$opc-status knowledge 查看项目知识索引，列出事实、路径、版本与冲突。</span></span>
<span class="line"><span>$opc-test review 独立审查最终差异，列出检查报告与独立意见。</span></span>
<span class="line"><span>$opc-delivery ci 核对当前版本流水线，列出运行编号、作业与缺口。</span></span>
<span class="line"><span>$opc-delivery monitor 复核上线观察窗口，列出阈值、实测和异常。</span></span>
<span class="line"><span>$opc-product-design feedback 复盘产品指标，列出假设、样本与下一轮需求。</span></span></code></pre></div><p>建议每个需求使用唯一编号和版本。需求内容由负责人填入以下方括号占位符。</p><h3 id="阶段-01-需求收集与审核" tabindex="-1">阶段 01：需求收集与审核 <a class="header-anchor" href="#阶段-01-需求收集与审核" aria-label="Permalink to &quot;阶段 01：需求收集与审核&quot;">​</a></h3><p><strong>准备资料：</strong> 需求背景、用户角色、现状、目标、业务规则、页面/流程稿、字段说明、限制和非目标。</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-requirement  （作用：审查需求范围、业务规则、字段权限和可验证验收标准）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求编号/版本：【例如 REQ-001 / v1】</span></span>
<span class="line"><span>需求名称：【填写】</span></span>
<span class="line"><span>背景与问题：【填写】</span></span>
<span class="line"><span>目标用户及角色：【填写】</span></span>
<span class="line"><span>当前行为：【填写】</span></span>
<span class="line"><span>期望行为：【填写】</span></span>
<span class="line"><span>功能范围（本次必须做）：【填写】</span></span>
<span class="line"><span>非目标（本次明确不做）：【填写】</span></span>
<span class="line"><span>业务规则：【逐条填写；未知标记待确认】</span></span>
<span class="line"><span>字段/数据要求：【字段名、类型、必填、校验、来源、展示规则】</span></span>
<span class="line"><span>权限要求：【角色、资源范围、允许/禁止的操作】</span></span>
<span class="line"><span>异常与边界：【填写】</span></span>
<span class="line"><span>依赖系统/API/第三方：【填写】</span></span>
<span class="line"><span>输入资料和交付格式：【填写】。按实际任务发现官方插件，优先复用项目工具，记录实际调用、证据与回退原因。</span></span>
<span class="line"><span>附件/设计稿/参考资料路径：【填写】</span></span>
<span class="line"><span>约束（时间、兼容、性能、安全等）：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请先审查需求，不要修改代码。</span></span>
<span class="line"><span>检查现有实现与资料，区分已证实事实、我的要求、你的假设和待确认问题。</span></span>
<span class="line"><span>输出：</span></span>
<span class="line"><span>1. 需求范围与非目标。</span></span>
<span class="line"><span>2. 用户角色、主流程、分支、异常和恢复路径。</span></span>
<span class="line"><span>3. 业务规则与字段规则清单。</span></span>
<span class="line"><span>4. 权限矩阵和数据边界。</span></span>
<span class="line"><span>5. 与现有功能的影响及兼容风险。</span></span>
<span class="line"><span>6. 可验证验收标准，逐项编号 AC-01、AC-02……</span></span>
<span class="line"><span>7. 建议的单元/API/集成/E2E/视觉测试场景。</span></span>
<span class="line"><span>8. 需要我决定的问题，附选项、影响和建议。</span></span>
<span class="line"><span>本轮只审核，不设计、不开发、不改文件。</span></span></code></pre></div><p><strong>负责人确认模板：</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我确认需求【编号/版本】。</span></span>
<span class="line"><span>确认范围：【填写】</span></span>
<span class="line"><span>确认业务规则：【填写】</span></span>
<span class="line"><span>确认字段/权限规则：【填写】</span></span>
<span class="line"><span>明确不做：【填写】</span></span>
<span class="line"><span>仍待确认：【填写；没有则填无】</span></span>
<span class="line"><span>请将以上作为本需求基线，进入产品与体验设计。不要自行扩大范围。</span></span></code></pre></div><h3 id="阶段-02-产品设计" tabindex="-1">阶段 02：产品设计 <a class="header-anchor" href="#阶段-02-产品设计" aria-label="Permalink to &quot;阶段 02：产品设计&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-product-design  （作用：制定产品方案、用户场景、功能优先级和信息架构）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>依据已确认需求【编号/版本】，项目现状资料：【路径/链接】。</span></span>
<span class="line"><span>目标用户：【填写】</span></span>
<span class="line"><span>主要任务：【填写】</span></span>
<span class="line"><span>业务目标/成功指标：【填写；没有则标记待定义】</span></span>
<span class="line"><span>现有产品限制：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请产出产品定位、用户场景、用户旅程、功能优先级、信息架构、页面/模块清单、关键数据和依赖。</span></span>
<span class="line"><span>标注每项设计如何对应需求及验收编号。</span></span>
<span class="line"><span>区分确认事实与建议，不修改代码，重大产品决策等待我确认。</span></span></code></pre></div><h3 id="阶段-03-ux-流程与交互设计" tabindex="-1">阶段 03：UX 流程与交互设计 <a class="header-anchor" href="#阶段-03-ux-流程与交互设计" aria-label="Permalink to &quot;阶段 03：UX 流程与交互设计&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-ux-design  （作用：设计用户流程、交互步骤、页面状态和异常恢复路径）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求基线：【编号/版本】</span></span>
<span class="line"><span>产品方案：【文件路径/版本】</span></span>
<span class="line"><span>目标用户与权限：【填写】</span></span>
<span class="line"><span>涉及页面/路由：【填写】</span></span>
<span class="line"><span>关键操作：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请设计完整任务流，覆盖进入、操作、确认、取消、成功、失败、部分成功、重试、返回和恢复。</span></span>
<span class="line"><span>逐页列出信息结构、操作步骤、字段行为、校验、反馈、加载/空/错误/禁用状态、键盘可达性和移动端行为。</span></span>
<span class="line"><span>将每条流程关联需求与验收编号。未知业务行为列为待确认，不要自行决定。</span></span>
<span class="line"><span>本轮只输出 UX 规格，不开发。</span></span></code></pre></div><h3 id="阶段-04-ui-视觉设计" tabindex="-1">阶段 04：UI 视觉设计 <a class="header-anchor" href="#阶段-04-ui-视觉设计" aria-label="Permalink to &quot;阶段 04：UI 视觉设计&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-ui-design  （作用：制定页面视觉规格、组件表现和响应式状态）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>项目类型：【全新项目 / 已有项目】</span></span>
<span class="line"><span>需求与 UX 版本：【填写】</span></span>
<span class="line"><span>参考 UI/截图/设计稿：【路径或链接】</span></span>
<span class="line"><span>品牌与视觉约束：【填写】</span></span>
<span class="line"><span>目标视口：【桌面尺寸、移动尺寸】</span></span>
<span class="line"><span>页面内容与真实字段：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请基于项目现有设计语言（如已有项目）或目标品牌（如新项目）产出页面视觉规格。</span></span>
<span class="line"><span>有参考稿时，说明哪些特征可以核实、哪些只是推断，以及保留、适配或舍弃的理由。范围内有其他页面时，用参考未覆盖的页面检查一致性。</span></span>
<span class="line"><span>需要品牌动效时，沿用已确认的视觉焦点，说明节奏、关键姿态和减弱动态时的替代方式。</span></span>
<span class="line"><span>覆盖布局、网格、字体、颜色、间距、密度、组件、图标、动效和响应式。</span></span>
<span class="line"><span>至少覆盖主流程以及 Loading、Empty、Error、Success、Disabled、Focus、权限不足等适用状态。</span></span>
<span class="line"><span>新项目如需确定视觉方向，先提出 2–3 个差异明确的方向，说明取舍并等待我选择。</span></span>
<span class="line"><span>本轮不改业务代码。</span></span></code></pre></div><h3 id="阶段-05-design-system-与组件映射" tabindex="-1">阶段 05：Design System 与组件映射 <a class="header-anchor" href="#阶段-05-design-system-与组件映射" aria-label="Permalink to &quot;阶段 05：Design System 与组件映射&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-design-system  （作用：检查设计令牌与公共组件，并建立页面组件映射）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>已确认 UI 方向/稿件：【路径/版本】</span></span>
<span class="line"><span>现有组件库/令牌/Storybook：【路径】</span></span>
<span class="line"><span>本次涉及页面：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>检查现有设计令牌和公共组件，输出：</span></span>
<span class="line"><span>1. 可直接复用的组件及证据。</span></span>
<span class="line"><span>2. 需要扩展的组件、状态和兼容影响。</span></span>
<span class="line"><span>3. 确实缺失、需要新增的组件。</span></span>
<span class="line"><span>4. 色彩、字体、间距、圆角、阴影、层级和断点映射。</span></span>
<span class="line"><span>5. 页面与组件对应表。</span></span>
<span class="line"><span>不要为了单个页面重复造公共组件；本轮只分析和提出规范，不修改文件。</span></span></code></pre></div><h3 id="阶段-06-设计评审与确认" tabindex="-1">阶段 06：设计评审与确认 <a class="header-anchor" href="#阶段-06-设计评审与确认" aria-label="Permalink to &quot;阶段 06：设计评审与确认&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-design-review  （作用：评审设计稿的需求覆盖、可用性、视觉一致性和风险）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>待评审设计：【文件/链接/版本】</span></span>
<span class="line"><span>需求基线：【编号/版本】</span></span>
<span class="line"><span>UX 规格：【路径/版本】</span></span>
<span class="line"><span>设计系统：【路径/版本】</span></span>
<span class="line"><span>目标视口与状态：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>按 P0/P1/P2 检查需求覆盖、信息层级、可读性、视觉一致性、响应式、无障碍、交互状态和异常恢复。</span></span>
<span class="line"><span>每个问题给出位置、证据、影响、修改建议和复核标准。</span></span>
<span class="line"><span>输出通过项、阻塞项、待确认项。不要直接改稿或开发。</span></span></code></pre></div><p>负责人确认：</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我确认采用设计版本：【版本/方向】。</span></span>
<span class="line"><span>确认页面范围：【填写】</span></span>
<span class="line"><span>确认关键交互和状态：【填写】</span></span>
<span class="line"><span>尚未确认项：【填写】</span></span>
<span class="line"><span>请以该版本作为开发设计基线；如开发发现与需求或技术约束冲突，先报告影响，不自行改变已确认的产品行为。</span></span></code></pre></div><h3 id="阶段-07-技术架构方案" tabindex="-1">阶段 07：技术架构方案 <a class="header-anchor" href="#阶段-07-技术架构方案" aria-label="Permalink to &quot;阶段 07：技术架构方案&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-handoff architecture  （作用：确定项目技术架构与工程规范）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求基线：【编号/版本】</span></span>
<span class="line"><span>产品/UX/UI 基线：【路径和版本】</span></span>
<span class="line"><span>项目情况：【从零新建 / 沿用已有架构 / 重大调整】</span></span>
<span class="line"><span>项目技术栈与约束：【填写或结合现有工程核实】</span></span>
<span class="line"><span>前后端仓库/服务：【填写】</span></span>
<span class="line"><span>数据存储与外部依赖：【填写】</span></span>
<span class="line"><span>职责分工：【前端负责人、后端负责人、其他】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请提出最小可行技术方案：</span></span>
<span class="line"><span>1. 前后端、服务、数据层边界。</span></span>
<span class="line"><span>2. 数据模型、迁移和兼容性。</span></span>
<span class="line"><span>3. API 与异步任务设计。</span></span>
<span class="line"><span>4. 权限、校验、幂等、并发和错误处理。</span></span>
<span class="line"><span>5. 日志、审计、可观测性。</span></span>
<span class="line"><span>6. 测试环境、测试数据和 E2E 方案。</span></span>
<span class="line"><span>7. 部署影响、回滚策略和风险。</span></span>
<span class="line"><span>说明技术选型、目录分工、依赖方向与工程规范。新项目等我确认架构后再初始化。已有工程复用现状，重大调整先评估影响、迁移与回退。</span></span>
<span class="line"><span>区分已有架构事实与建议。重大技术/数据决策列出选项和影响，等待我确认。</span></span></code></pre></div><h3 id="阶段-08-api-契约与前后端交接" tabindex="-1">阶段 08：API 契约与前后端交接 <a class="header-anchor" href="#阶段-08-api-契约与前后端交接" aria-label="Permalink to &quot;阶段 08：API 契约与前后端交接&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-handoff  （作用：整理技术架构、API 契约或前后端交接内容）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求编号/版本：【填写】</span></span>
<span class="line"><span>接口所属服务：【填写】</span></span>
<span class="line"><span>前端负责人/仓库：【填写】</span></span>
<span class="line"><span>后端负责人/仓库：【填写】</span></span>
<span class="line"><span>现有 API/OpenAPI/类型定义：【路径】</span></span>
<span class="line"><span>需要的业务操作：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请形成可供双方执行的 API 契约：</span></span>
<span class="line"><span>- Method、URL、用途。</span></span>
<span class="line"><span>- 请求字段：名称、类型、必填、默认值、校验。</span></span>
<span class="line"><span>- 响应结构和字段含义。</span></span>
<span class="line"><span>- 成功、业务错误、系统错误及 HTTP 状态。</span></span>
<span class="line"><span>- 身份认证、角色权限、数据范围。</span></span>
<span class="line"><span>- 分页、排序、筛选和批量语义。</span></span>
<span class="line"><span>- 幂等、并发、部分成功/失败、重试规则。</span></span>
<span class="line"><span>- 请求/响应示例和测试数据。</span></span>
<span class="line"><span>- Mock 约定、联调环境、责任人和版本。</span></span>
<span class="line"><span>列出不一致和待后端/前端确认项。未确认契约不得假称已联调。</span></span></code></pre></div><h3 id="阶段-09-开发方案确认与任务拆分" tabindex="-1">阶段 09：开发方案确认与任务拆分 <a class="header-anchor" href="#阶段-09-开发方案确认与任务拆分" aria-label="Permalink to &quot;阶段 09：开发方案确认与任务拆分&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-status  （作用：只读核对项目进度、变更证据、阻塞项和下一责任人）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请核对需求【编号/版本】的开发准入条件。</span></span>
<span class="line"><span>逐项核对需求、产品方案、UX、UI、Design System、设计评审、架构方案和 API 契约的版本与确认状态。</span></span>
<span class="line"><span>输出未决问题、责任人、依赖顺序、可并行任务、文件/模块所有者、测试数据所有者、E2E 用例所有者。</span></span>
<span class="line"><span>标明哪些工作已具备开发条件，哪些必须等待确认。不要修改代码。</span></span></code></pre></div><p>负责人确认：</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我确认以下基线可以用于开发：</span></span>
<span class="line"><span>需求：【编号/版本】</span></span>
<span class="line"><span>设计：【版本】</span></span>
<span class="line"><span>架构：【版本】</span></span>
<span class="line"><span>API 契约：【版本】</span></span>
<span class="line"><span>开发范围：【填写】</span></span>
<span class="line"><span>负责人和职责：【填写】</span></span>
<span class="line"><span>仍保留的风险/待办：【填写】</span></span>
<span class="line"><span>允许开始的任务：【填写】</span></span>
<span class="line"><span>请按以上边界拆分并实施；超出范围或改变契约时先交接确认。</span></span></code></pre></div><h3 id="阶段-10-开发实施" tabindex="-1">阶段 10：开发实施 <a class="header-anchor" href="#阶段-10-开发实施" aria-label="Permalink to &quot;阶段 10：开发实施&quot;">​</a></h3><p>先根据项目责任模式选择开发范围：</p><ul><li>Team 前端或后端：按 Team 协作指南 中对应负责人模板执行，严格限定本端仓库和写入范围。</li><li>OPC 单人统筹：按 OPC 一人全栈指南 拆分任务；只有本次确实需要跨层修改时才使用全栈开发。</li></ul><p>通用开发提示词：</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-build 【frontend / backend / fullstack】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求、设计、架构和 API 契约版本：【填写】</span></span>
<span class="line"><span>本次授权范围：【页面 / 服务 / 数据 / 模块】</span></span>
<span class="line"><span>允许修改目录 / 文件：【填写】</span></span>
<span class="line"><span>禁止修改范围：【填写】</span></span>
<span class="line"><span>环境、测试数据和启动命令：【填写】</span></span>
<span class="line"><span>验收编号：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请先检查 Git 状态、项目约定、相关代码和已有测试，再按已确认基线实施。</span></span>
<span class="line"><span>复用现有架构、组件、API 客户端和测试框架，不重复造轮子。</span></span>
<span class="line"><span>覆盖本次范围适用的 Loading、Empty、Error、Success、Disabled、Focus、权限不足和响应式状态。</span></span>
<span class="line"><span>同步编写或更新对应测试和项目内 E2E 用例，分别记录 Mock 与真实服务验证。</span></span>
<span class="line"><span>完成后检查 diff，运行相关 lint、typecheck、build 和测试，报告文件、命令、退出码、证据和未完成项。</span></span>
<span class="line"><span>超出授权范围或需要重大业务、视觉、技术、数据决策时先暂停并说明。</span></span>
<span class="line"><span>不要提交、推送、合并或部署，除非我另行明确授权。</span></span></code></pre></div><h3 id="阶段-11–16-分层自动化与-e2e" tabindex="-1">阶段 11–16：分层自动化与 E2E <a class="header-anchor" href="#阶段-11–16-分层自动化与-e2e" aria-label="Permalink to &quot;阶段 11–16：分层自动化与 E2E&quot;">​</a></h3><h4 id="_11-单元测试" tabindex="-1">11. 单元测试 <a class="header-anchor" href="#_11-单元测试" aria-label="Permalink to &quot;11. 单元测试&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test unit  （作用：运行或补充单元测试，验证独立业务逻辑）</span></span>
<span class="line"><span>需求/变更范围：【填写】</span></span>
<span class="line"><span>核心规则与边界：【填写】</span></span>
<span class="line"><span>请识别项目现有单元测试框架，补充或运行相关用例。</span></span>
<span class="line"><span>覆盖正常、边界、非法输入、权限/状态规则（适用时）。</span></span>
<span class="line"><span>实际运行命令并记录通过/失败/跳过数量、退出码、报告路径。不得只根据代码推断测试通过。</span></span></code></pre></div><h4 id="_12-组件测试" tabindex="-1">12. 组件测试 <a class="header-anchor" href="#_12-组件测试" aria-label="Permalink to &quot;12. 组件测试&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test component  （作用：运行或补充组件测试，验证渲染和交互状态）</span></span>
<span class="line"><span>组件/页面范围：【填写】</span></span>
<span class="line"><span>设计状态：【填写】</span></span>
<span class="line"><span>请复用项目组件测试体系，覆盖渲染、输入、交互、键盘、加载、空、错误、禁用和成功状态（适用时）。</span></span>
<span class="line"><span>报告实际命令、结果、缺失状态和证据。</span></span></code></pre></div><h4 id="_13-api-测试" tabindex="-1">13. API 测试 <a class="header-anchor" href="#_13-api-测试" aria-label="Permalink to &quot;13. API 测试&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test api  （作用：运行 API 测试，验证请求响应、校验和权限等契约）</span></span>
<span class="line"><span>API 契约版本：【填写】</span></span>
<span class="line"><span>接口与角色：【填写】</span></span>
<span class="line"><span>测试环境/数据：【填写】</span></span>
<span class="line"><span>请验证请求响应结构、字段校验、权限、数据边界、错误码、分页、幂等、并发和部分失败语义（适用时）。</span></span>
<span class="line"><span>使用隔离数据，不访问生产数据。列出每个接口的实际请求、预期、实际和证据；凭据不得写入报告。</span></span></code></pre></div><h4 id="_14-集成测试" tabindex="-1">14. 集成测试 <a class="header-anchor" href="#_14-集成测试" aria-label="Permalink to &quot;14. 集成测试&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test integration  （作用：运行集成测试，验证服务、数据库及依赖之间的协作）</span></span>
<span class="line"><span>集成范围：【前后端/服务/数据库/外部依赖】</span></span>
<span class="line"><span>环境与测试数据：【填写】</span></span>
<span class="line"><span>Mock 边界：【填写】</span></span>
<span class="line"><span>请验证真实组件/服务之间的集成。明确哪些使用 Mock、哪些连接真实隔离服务。</span></span>
<span class="line"><span>检查数据流、事务、异常传播、超时、重试和清理。报告实际执行结果和未覆盖项。</span></span></code></pre></div><h4 id="_15-e2e-能力检测与授权" tabindex="-1">15. E2E 能力检测与授权 <a class="header-anchor" href="#_15-e2e-能力检测与授权" aria-label="Permalink to &quot;15. E2E 能力检测与授权&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-e2e  （作用：检测或执行端到端测试，具体范围由后续说明确定）</span></span>
<span class="line"><span>请只检测当前项目的 E2E 能力：</span></span>
<span class="line"><span>项目类型、包管理器/锁文件、已有 Cypress/Playwright/WebdriverIO 等框架、</span></span>
<span class="line"><span>依赖版本、配置、用例、浏览器安装/启动状态、测试地址、服务和隔离数据。</span></span>
<span class="line"><span>优先复用已有体系。若缺依赖、浏览器或系统包，分别列出具体安装内容、文件改动、下载量/目标和命令，等待我授权。</span></span>
<span class="line"><span>本轮只检测，不安装、不修改配置。</span></span></code></pre></div><p>授权安装时使用：</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我授权在【项目路径】使用【包管理器】按现有锁文件安装/恢复【明确依赖】，</span></span>
<span class="line"><span>并仅下载【浏览器】。允许修改的文件：【填写】。</span></span>
<span class="line"><span>不授权系统级依赖、CI 或其他范围修改；如遇到这些需求请暂停并单独报告。</span></span>
<span class="line"><span>安装后验证版本、浏览器启动和一条隔离冒烟用例。</span></span></code></pre></div><h4 id="_16-e2e-场景与执行" tabindex="-1">16. E2E 场景与执行 <a class="header-anchor" href="#_16-e2e-场景与执行" aria-label="Permalink to &quot;16. E2E 场景与执行&quot;">​</a></h4><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-e2e 【功能名称 / smoke / regression / all】  （作用：执行指定功能或 smoke、regression、all 范围的端到端测试）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求编号与验收项：【填写】</span></span>
<span class="line"><span>测试环境 URL：【填写】</span></span>
<span class="line"><span>启动命令：【填写】</span></span>
<span class="line"><span>测试账号注入方式（不要直接粘贴密码）：【填写】</span></span>
<span class="line"><span>隔离租户/测试数据创建与清理方式：【填写】</span></span>
<span class="line"><span>测试角色：【填写】</span></span>
<span class="line"><span>要覆盖的用户旅程：【填写】</span></span>
<span class="line"><span>禁止触碰的数据/操作：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>先列出将命中的测试用例和浏览器项目，再执行。</span></span>
<span class="line"><span>覆盖正常路径、权限拒绝、异常、重试/恢复、刷新后的持久状态等适用场景。</span></span>
<span class="line"><span>使用真实浏览器和授权的隔离服务；Mock 必须明确标注。</span></span>
<span class="line"><span>报告实际命令、退出码、通过/失败/跳过/未执行数、失败截图/Trace/HTML 路径和缺失覆盖。</span></span></code></pre></div><h3 id="阶段-17–18-ui-视觉与-ux-交互验收" tabindex="-1">阶段 17–18：UI 视觉与 UX 交互验收 <a class="header-anchor" href="#阶段-17–18-ui-视觉与-ux-交互验收" aria-label="Permalink to &quot;阶段 17–18：UI 视觉与 UX 交互验收&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-visual-qa  （作用：使用真实浏览器对照设计稿检查视觉和交互表现）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>页面/路由：【填写】</span></span>
<span class="line"><span>已确认设计稿及版本：【路径/版本】</span></span>
<span class="line"><span>测试环境和启动命令：【填写】</span></span>
<span class="line"><span>视口：【桌面尺寸、移动尺寸、临界断点】</span></span>
<span class="line"><span>测试角色和数据：【填写】</span></span>
<span class="line"><span>重点状态：【Loading / Empty / Error / Success / Hover / Focus / Disabled / 其他】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请使用真实浏览器打开页面并实际截图。</span></span>
<span class="line"><span>有滚动联动、动态背景或多段转场时，复用同场景 E2E 记录，检查中途遮挡、文字对比和反向退出。缺少连续帧或录屏时注明未验区间。</span></span>
<span class="line"><span>对照确认稿检查布局、间距、字体、颜色、层级、溢出、响应式和组件一致性。</span></span>
<span class="line"><span>实际操作关键任务，检查键盘可达、反馈、取消、错误恢复和权限状态。</span></span>
<span class="line"><span>逐项记录预期、实际、截图路径、严重程度和复测条件。</span></span>
<span class="line"><span>视觉还原度与交互功能分别给出结论；没有真实检查的状态标为未验证。</span></span>
<span class="line"><span>本轮只验收/报告，不修复（如要修复请另行授权）。</span></span></code></pre></div><h3 id="阶段-19-缺陷修复" tabindex="-1">阶段 19：缺陷修复 <a class="header-anchor" href="#阶段-19-缺陷修复" aria-label="Permalink to &quot;阶段 19：缺陷修复&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-fix  （作用：复现缺陷、定位根因并实施最小必要修复）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>缺陷编号：【填写】</span></span>
<span class="line"><span>所属需求/验收项：【填写】</span></span>
<span class="line"><span>环境/版本/角色：【填写】</span></span>
<span class="line"><span>复现步骤：【逐步填写】</span></span>
<span class="line"><span>预期结果：【填写】</span></span>
<span class="line"><span>实际结果：【填写】</span></span>
<span class="line"><span>日志/截图/Trace：【路径】</span></span>
<span class="line"><span>影响范围和严重程度：【填写】</span></span>
<span class="line"><span>允许修改范围：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请先在相同环境复现，检查日志、Trace、代码和数据，确定根因。</span></span>
<span class="line"><span>区分产品缺陷、环境问题、测试数据问题和测试脚本问题。</span></span>
<span class="line"><span>只做最小必要修复，不顺手重构无关代码。</span></span>
<span class="line"><span>运行原失败用例、受影响 E2E、相关测试和必要视觉复测。</span></span>
<span class="line"><span>保留修复前后证据、实际命令、退出码及仍未解决问题。</span></span></code></pre></div><h3 id="阶段-20–21-e2e-回归与完整回归" tabindex="-1">阶段 20–21：E2E 回归与完整回归 <a class="header-anchor" href="#阶段-20–21-e2e-回归与完整回归" aria-label="Permalink to &quot;阶段 20–21：E2E 回归与完整回归&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-e2e regression  （作用：重跑受变更影响的端到端场景进行回归验证）</span></span>
<span class="line"><span>本次修复/变更：【填写】</span></span>
<span class="line"><span>原失败用例：【编号/路径】</span></span>
<span class="line"><span>影响模块：【填写】</span></span>
<span class="line"><span>请重跑原失败用例和受影响的端到端关键路径，并说明测试选择依据。</span></span>
<span class="line"><span>保留首次失败与修复后结果，不得覆盖首次报告。</span></span>
<span class="line"><span>报告未执行、跳过、重试和环境差异。</span></span></code></pre></div><p><strong>已部署服务的探索式测试</strong></p><p><strong>单个服务，指定模块</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境 https://admin.example.com 只测用户管理模块。</span></span>
<span class="line"><span>使用管理员只读会话，检查查询、筛选、分页和详情，列出未验证的操作。</span></span></code></pre></div><p><strong>前后台联合测试</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境前台 https://shop.example.com 和后台 https://admin.example.com 已发布，没有需求文档。</span></span>
<span class="line"><span>用已授权的买家和管理员只读会话，分别探索功能，核对同一笔订单的编号和状态。</span></span>
<span class="line"><span>分项目报告覆盖与缺陷，单列跨端结果、受阻场景和待确认规则。</span></span></code></pre></div><p><strong>前后台分别指定模块</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境前台 https://shop.example.com 只测我的订单和个人中心。</span></span>
<span class="line"><span>后台 https://admin.example.com 只测订单管理和用户管理。</span></span>
<span class="line"><span>核对同一订单、同一用户在两端的资料，仅使用已授权的只读会话。</span></span>
<span class="line"><span>分模块报告执行范围、未匹配项和跨端结果。</span></span></code></pre></div><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test all  （作用：运行项目适用的完整测试层并汇总实际结果）</span></span>
<span class="line"><span>本次交付范围：【填写】</span></span>
<span class="line"><span>需求/契约版本：【填写】</span></span>
<span class="line"><span>请实际运行当前项目所有适用测试层：单元、组件、API、集成、E2E、视觉及工程检查。</span></span>
<span class="line"><span>核实聚合命令真实覆盖，不要仅凭脚本名称推断。</span></span>
<span class="line"><span>逐项报告命令、环境、退出码、数量、失败证据、未执行原因和不适用依据。</span></span>
<span class="line"><span>任何必要检查失败、未执行或受阻时，整体状态不得标记为全部通过。</span></span></code></pre></div><h3 id="阶段-22-业务验收" tabindex="-1">阶段 22：业务验收 <a class="header-anchor" href="#阶段-22-业务验收" aria-label="Permalink to &quot;阶段 22：业务验收&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-acceptance  （作用：按已确认的验收标准逐项核验功能并形成结论）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>需求编号/版本：【填写】</span></span>
<span class="line"><span>验收负责人：【填写】</span></span>
<span class="line"><span>验收环境/版本：【填写】</span></span>
<span class="line"><span>需求与设计基线：【路径/版本】</span></span>
<span class="line"><span>API 契约：【路径/版本】</span></span>
<span class="line"><span>测试/E2E/视觉报告：【路径】</span></span>
<span class="line"><span>遗留缺陷：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请逐项对照已确认验收标准，输出：</span></span>
<span class="line"><span>验收编号、角色、前置条件、预期、实际、证据、状态（通过/失败/未验证/受阻/不适用）。</span></span>
<span class="line"><span>核对 Mock 与真实联调、权限、数据持久化、异常恢复、旧功能回归和已知缺陷。</span></span>
<span class="line"><span>不要推断人工验收已完成。列出需负责人决定的问题并等待我的最终确认。</span></span></code></pre></div><p>负责人确认：</p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我确认【项目/功能】【版本】业务验收【通过 / 有条件通过 / 不通过】。</span></span>
<span class="line"><span>确认范围：【验收编号】</span></span>
<span class="line"><span>接受的遗留问题及风险：【填写】</span></span>
<span class="line"><span>不接受项：【填写】</span></span>
<span class="line"><span>确认人/日期：【填写】</span></span>
<span class="line"><span>请按此结果整理交付报告；生产部署仍需单独授权。</span></span></code></pre></div><h3 id="阶段-23-最终交付" tabindex="-1">阶段 23：最终交付 <a class="header-anchor" href="#阶段-23-最终交付" aria-label="Permalink to &quot;阶段 23：最终交付&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-delivery  （作用：整理最终交付范围、变更、测试证据、风险和后续事项）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>项目/功能/版本：【填写】</span></span>
<span class="line"><span>需求基线：【填写】</span></span>
<span class="line"><span>代码提交/分支：【填写】</span></span>
<span class="line"><span>部署目标环境：【填写】</span></span>
<span class="line"><span>验收结论及确认来源：【填写】</span></span>
<span class="line"><span>测试与视觉报告：【路径】</span></span>
<span class="line"><span>遗留问题：【填写】</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请整理最终交付报告，包含：</span></span>
<span class="line"><span>1. 需求范围和完成功能。</span></span>
<span class="line"><span>2. 变更文件、提交/版本和 API 契约。</span></span>
<span class="line"><span>3. 数据库迁移及兼容影响。</span></span>
<span class="line"><span>4. 测试范围、真实命令、结果、证据和未执行项。</span></span>
<span class="line"><span>5. E2E、视觉、UX 和业务验收结论。</span></span>
<span class="line"><span>6. 已知缺陷、风险和后续任务。</span></span>
<span class="line"><span>7. 部署前置条件、步骤、监控和回滚方案。</span></span>
<span class="line"><span>8. 负责人、交接对象和待办。</span></span>
<span class="line"><span>不得把未验证内容写成通过，不得自行部署或发布。</span></span></code></pre></div><hr><h2 id="测试示例" tabindex="-1">测试示例 <a class="header-anchor" href="#测试示例" aria-label="Permalink to &quot;测试示例&quot;">​</a></h2><p><strong>已部署服务的探索式测试</strong></p><p><strong>单个服务，指定模块</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境 https://admin.example.com 只测用户管理模块。</span></span>
<span class="line"><span>使用管理员只读会话，检查查询、筛选、分页和详情，列出未验证的操作。</span></span></code></pre></div><p><strong>前后台联合测试</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境前台 https://shop.example.com 和后台 https://admin.example.com 已发布，没有需求文档。</span></span>
<span class="line"><span>用已授权的买家和管理员只读会话，分别探索功能，核对同一笔订单的编号和状态。</span></span>
<span class="line"><span>分项目报告覆盖与缺陷，单列跨端结果、受阻场景和待确认规则。</span></span></code></pre></div><p><strong>前后台分别指定模块</strong></p><div class="language-text vp-adaptive-theme"><button title="复制命令" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$opc-test explore</span></span>
<span class="line"><span>测试环境前台 https://shop.example.com 只测我的订单和个人中心。</span></span>
<span class="line"><span>后台 https://admin.example.com 只测订单管理和用户管理。</span></span>
<span class="line"><span>核对同一订单、同一用户在两端的资料，仅使用已授权的只读会话。</span></span>
<span class="line"><span>分模块报告执行范围、未匹配项和跨端结果。</span></span></code></pre></div>`,82)])])}const g=a(l,[["render",i]]);export{u as __pageData,g as default};
