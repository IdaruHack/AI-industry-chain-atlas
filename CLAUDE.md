# AI 全产业链生态图谱 2026

交互式 AI 产业链可视化 Web 应用。展示从能源电力到 AI 应用的 7 层产业全景，每层可展开为深度产业图谱（节点+边的关系图），点击节点查看详细的技术原理、产业格局和风险评估。

## 项目结构

```
index.html        — 首页：亮色主题、hero区、7层节点卡片、点击展开内联分析面板
app.js            — 首页渲染：层级卡片、节点按钮、筛选/搜索、分析面板(上下游+瓶颈)
detail.html       — 详情页：交互式产业图谱的容器页
detail.js         — 详情页逻辑：SVG节点/边渲染、缩放(无拖拽)、inspector面板
data.js           — 核心数据文件(~4180行)：7层产业数据 + 9个深挖图谱 + 别名映射
style.css         — 全部样式（亮色Gemini主题、~1900行）
```

**不再维护的文件：** `ai-industry-chain.html`（旧版单文件版，已被新设计替代）

## 技术栈

- **纯原生 HTML/CSS/JS**，无框架、无构建工具、无 npm
- **字体：** Google Fonts — Plus Jakarta Sans (headings) + JetBrains Mono (mono)
- **设计：** 亮色 SaaS 主题 (`#F8FAFC`底 + 白色卡片 + 蓝色 `#2563EB` 强调)
- **图谱：** 内联 SVG + CSS `transform: scale()` 实现缩放，`overflow: auto` 原生滚动
- **数据：** 通过 `window.AI_CHAIN_DATA` 全局对象共享

## 数据架构 — data.js

`data.js` 是整个项目的核心。它是一个 ~4180 行的 IIFE 自执行函数，定义了：

```js
window.AI_CHAIN_DATA = {
    LAYERS,            // 7层产业概览数据
    DETAIL_GRAPHS,     // 9个深挖图谱（节点+边）
    DETAIL_ALIASES,    // 首页节点key → 图谱key的映射
    layerColors        // {1:'#ff6b35', 2:'#ff9f1c', ... 7:'#ffd700'}
};
```

### LAYERS — 7层产业概览

每层结构：`{ id, color, title, en, tags[], overview, nodes[], upstream[], downstream[], bottleneck }`

每个 node：`{ key, icon, name, sub, badge }` — badge 为 'red'/'yellow'/'green' 表示瓶颈热度

### DETAIL_GRAPHS — 9个深挖图谱

| Key | 层级 | 节点数 | 描述 |
|-----|------|--------|------|
| `l1-power` | L1 能源与电力 | ~16 | 从铀矿/天然气/光伏到AI机架负载的完整电力链 |
| `l2-factory` | L2 数据中心 | ~16 | 从选址/土建/液冷/供电到GPU集群交付 |
| `l3-laser` | L3 光芯片 | ~17 | 从光源/波导/调制器/探测器到EML路线vs硅光路线 |
| `l3-optics` | L3 光模块 | ~15 | 从光通信定位/光模块BOM/封装到AI集群需求 |
| `l3-network` | L3 网络通信 | ~15 | 从InP/硅光/交换芯片到RDMA/NCCL/训练集群 |
| `l4-memory` | L4 存储与内存 | ~16 | 从DRAM/HBM/TSV/CoWoS到3D NAND/CXL/KV Cache |
| `l5-semi` | L5 半导体与芯片 | ~10 | 从硅晶圆/EUV/台积电到GPU/ASIC/EDA/Chiplet |
| `l6-cloud` | L6 云计算与AI平台 | ~15 | 从Hyperscaler/GPU云/推理引擎到MLOps/向量DB |
| `l7-model` | L7 大模型与应用 | ~16 | 从GPT-5.5/Claude/DeepSeek到Agent/多模态/治理 |

### 图谱节点数据结构

```js
{
  id: 'node-id',           // 唯一标识
  label: '节点名称',        // 显示名称
  kind: 'component',       // 类型: component/product/technology/protocol/software/system/demand/market/support/engineering/route/core/ecosystem/application/industry
  x: 100, y: 120,          // SVG中的位置坐标(数据坐标，非屏幕坐标)
  summary: '一句话描述',
  article: [                // 富文本文章（渲染为卡片）
    { title: '文章标题', body: '5-8句中文正文，包含技术细节和数据' }
  ],
  table: {                  // 对比表格（可选）
    title: '表格标题',
    headers: ['列1', '列2'],
    rows: [['值1', '值2'], ...]
  },
  flow: {                   // 流程图（可选）
    title: '流程图标题',
    steps: ['步骤1', '步骤2', ...]
  },
  tech: ['详细技术条目1', '条目2', ...],    // 每条一个完整句子
  upstream: ['上游依赖项1', ...],
  downstream: ['下游需求项1', ...],
  drivers: ['发展驱动因素1', ...],
  market: ['市场数据1', ...],
  companies: ['企业名(角色描述)', ...],
  risks: ['风险描述1', ...]
}
```

### 坐标系统

- 节点宽度 280px，最小高度 140px（CSS定义）
- X位置：Lane1≈100, Lane2≈560, Lane3≈1020, Lane4≈1480, End≈1940
- Y位置：从120开始，每节点间隔约290px
- 图谱总尺寸：width 2350-2700, height 1600-1800

### DETAIL_ALIASES — 别名映射

```js
const aliases = {
  'l1-nuclear': 'l1-power',     // L1所有节点→l1-power图谱
  'l2-liquid': 'l2-factory',    // L2所有节点→l2-factory图谱
  'l3-laser': 'l3-laser',       // 直接匹配自己的图谱
  'l4-hbm': 'l4-memory',        // L4所有节点→l4-memory图谱
  'l5-gpu': 'l5-semi',          // L5所有节点→l5-semi图谱
  // ... 等
};
```

如果节点key直接等于某个图谱key，则无需别名。别名只在节点key与图谱key不同时使用。

## 页面交互流程

### 首页 (index.html + app.js)

1. 页面加载 → `app.js` 读取 `window.AI_CHAIN_DATA` → 渲染7层卡片到 `#chainCanvas`
2. 每层卡片左侧显示层级元数据（编号、标题、标签），右侧显示节点按钮网格
3. 筛选项：全产业链 / 瓶颈热点（`badge='red'`）/ 已完成深挖（`hasDeepGraph()=true`）
4. 搜索：输入框输入 → 匹配层级标题/英文名/概述/节点名称/节点key
5. **点击节点** → 页面下方 `#analysisPanel` 展开：
   - 节点hero卡片（图标、名称、层级信息）
   - 如有深挖图谱 → "查看完整产业图谱" 按钮跳转 detail.html
   - 上下游供应链可视化（upstream←node→downstream）
   - 瓶颈分析卡片
6. 点击"收起"关闭分析面板

### 详情页 (detail.html + detail.js)

1. 通过 `?node=l4-hbm` URL参数接收节点key
2. 通过 `DETAIL_GRAPHS[key]` 或 `DETAIL_ALIASES[key]` 查找对应图谱
3. 如果图谱不存在 → `buildFallbackGraph()` 生成模板图谱(4节点+简单边)
4. 渲染：thesis卡片 + 图谱舞台(graph-stage) + 下方inspector面板
5. 图谱交互：Ctrl+滚轮缩放、+/-按钮缩放、适应屏幕、重置。**无拖拽**(已禁用)
6. 点击图谱节点 → 高亮该节点和关联边 → 右侧/below inspector显示详情
7. Inspector：kind标签、节点标题、摘要、article文章卡片、table表格、各info-section

### 关键函数

**app.js:**
- `hasDeepGraph(key)` — 检查 DETAIL_GRAPHS 或 DETAIL_ALIASES 中是否存在
- `detailHref(key)` — 生成 `detail.html?node=KEY` 链接
- `selectNode(key, el)` — 点击节点后展开分析面板
- `closeAnalysis()` — 关闭分析面板（暴露为 `window.closeAnalysis`）
- `render()` — 重新渲染所有层级（筛选/搜索变化时调用）

**detail.js:**
- `render()` — 渲染thesis卡片 + 图谱 + inspector
- `fitGraph()` — 根据视口宽度自动调整scale
- `applyTransform()` — 应用 `transform: scale()` 到graph-plane
- `selectNode(id)` — 选中图谱节点，高亮关联节点+边，更新inspector
- `renderRich(node)` — 渲染article/flow/table富文本内容
- `colorForKind(kind)` — 根据节点类型返回颜色
- `buildFallbackGraph(found)` — 为无深挖图谱的节点生成模板

## CSS设计系统

- **基础变量** (定义在 `:root`)：`--page-bg: #F8FAFC`, `--card-bg: #FFFFFF`, `--primary: #2563EB`, `--text-primary: #0F172A`, `--text-secondary: #64748B`, `--text-muted: #94A3B8`, `--border: #E2E8F0`
- **圆角层级**：`--radius-sm: 8px`, `--radius: 12px`, `--radius-lg: 16px`, `--radius-xl: 24px`, `--radius-2xl: 32px`
- **阴影层级**：`--shadow-sm > --shadow > --shadow-lg > --shadow-xl`
- **容器宽度**：统一 1500px max-width
- **响应式断点**：1024px（平板）、768px（手机）

## 修改指南

### 要添加新的深挖图谱节点（补充内容）：
**只修改 data.js** — 在对应图谱的 `nodes[]` 数组中添加节点对象，在 `edges[]` 中添加边。不要修改 detail.js/style.css。

### 要调整图谱节点位置：
修改 data.js 中对应节点的 `x` 和 `y` 坐标。注意节点间至少保持400px间距（x方向）和250px间距（y方向）。

### 要修改页面样式：
只修改 style.css。CSS类名需与 HTML/JS 中使用的保持一致。

### 要修复首页渲染bug：
检查 app.js 中 `render()` 函数、data.js 中 LAYERS 数据结构、style.css 中对应类名。

### 要修复详情页bug：
检查 detail.js 中 `render()`/`renderInspector()`/`bindGraph()`、style.css 中 `.graph-*`/`.inspector-*` 类。

### 不要再引入的数据：
- `data-l1.js`, `data-l2.js`, `data-l3.js`（旧拆分文件，已被合并到 data.js）
- `ai-industry-chain.html`（旧单文件版，已被 index.html + detail.html 替代）

## 常见问题

**Q: 页面打开后报错/空白？**
检查 data.js 是否有 JS 语法错误（缺少逗号、未闭合的括号、未定义变量如 PLACEHOLDER）。打开浏览器 Console (F12) 查看具体错误行号。

**Q: 点击节点后看不到深挖图谱？**
确认该节点的 key 在 DETAIL_GRAPHS 中有对应图谱，或在 DETAIL_ALIASES 中有映射。如果都没有，detail.js 会调用 `buildFallbackGraph()` 自动生成模板。

**Q: 图谱节点重叠？**
在 data.js 中增大节点的 x/y 坐标间距，或减小 CSS 中 `.graph-node` 的 width。

**Q: 文本太小/太大？**
调整 CSS 中对应元素的 `font-size`。图谱节点文字在 `.graph-node-title`(16px) 和 `.graph-node-summary`(12px)。