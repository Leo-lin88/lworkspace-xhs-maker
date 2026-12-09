# lworkspace-xhs-maker

一个面向个人创作者的社交媒体图文制作工具包。定稿内容提交后，由 Agent 先组织结构化作品稿，再按稳定的品牌视觉、模板和分镜规则生成封面与内容页，并用本地 Chromium 导出 PNG。

核心目标不是让每篇文章都套一模一样的模板，而是让一系列作品持续保持：

- 相近的字体、配色、间距和视觉识别；
- 可按主题变化的叙事、步骤、对比、经验和结论版式；
- 一致的署名、表达口吻和信息密度；
- 可复用、可审阅、可再编辑的作品源稿。

适用于 Claude、Codex 等支持本地工具和 Agent Skill 的环境，也可以作为纯粹的 HTML/CSS 渲染工具使用。

## 当前工作流

```text
定稿内容
  -> Agent 读取作品系列和个人风格档案
  -> 生成 content-project.json
  -> build-content.js 校验并转义文本
  -> 生成可编辑 HTML
  -> 浏览器预览和人工修订
  -> Puppeteer / Chromium 导出 PNG
```

JSON 是作品的结构化源稿，HTML 是可编辑的渲染稿，PNG 是最终交付物。不要把内容直接拼接成未经审核的 HTML。

## 快速开始

### 前置要求

- Node.js 18+
- Chrome、Chromium 或 Microsoft Edge
- Claude、Codex 等可读取本项目 SKILL.md 的 Agent 环境

### 安装

```bash
npm install
```

### 用示例生成作品

```bash
npm run build -- examples/content-project.sample.json output/story.html
npm run preview -- output/story.html
npm run export -- output/story.html output 1440
```

直接运行原生脚本也可以：

```bash
node scripts/build-content.js examples/content-project.sample.json output/story.html
node scripts/export-slice.js output/story.html output 1440
```

导出结果默认位于指定的输出目录，封面和内容切片通常为小红书常用的竖版画布。

## 作品结构

示例作品稿：[`examples/content-project.sample.json`](examples/content-project.sample.json)

Schema：[`schemas/content-project.schema.json`](schemas/content-project.schema.json)

作品稿包含：

- `series`：系列名称、署名、表达口吻；
- `brand`：固定主题、品牌备注；
- `cover`：引导语、标题、副标题；
- `slides`：逐页标题、引导语和文本块。

支持的文本块：`paragraph`、`highlight`、`list`、`steps`、`quote`。

## 视觉系统

- [`templates/tokens.css`](templates/tokens.css)：颜色、字体和布局变量；
- [`presets/`](presets)：6 套预设主题；
- [`templates/base.html`](templates/base.html)：基础页面与组件样式；
- [`templates/components.html`](templates/components.html)：可复用组件片段；
- [`config/brand.css`](config/brand.css)：个人品牌覆盖配置；
- [`preset-preview.html`](preset-preview.html)：主题预览；
- [`visual-library.html`](visual-library.html)：组件视觉参考。

同一系列应稳定使用品牌 token 和署名；版式和组件可因主题变化，不要求每篇完全复用相同分页。

## Agent 用法

把仓库目录交给支持 Agent Skill 的工具后，可直接提供定稿文字，例如：

```text
帮我制作图文：下面是定好的文章内容……
系列名称是“AI工具实测”，署名是“你的署名”，使用 warm-copper 主题。
```

Agent 应遵循 [`SKILL.md`](SKILL.md) 中的流程：先保留定稿事实，再生成结构化作品稿、校验、预览和导出。

完整流程说明见 [`WORKFLOW.md`](WORKFLOW.md)。

## 验证和局限

至少在合并前检查：

- 示例作品稿能通过字段校验；
- HTML 文本经过转义，没有注入未经审核的标签；
- 浏览器预览中没有文字溢出或字体缺失；
- 图片切片没有切断核心段落；
- 封面和内容页的尺寸、署名、主题保持一致。

当前导出依赖本机 Chrome/Edge/Chromium 路径；脚本没有替代浏览器渲染。网络字体加载失败时，渲染效果可能和预览不同。

## 仓库结构

```text
lworkspace-xhs-maker/
├── SKILL.md                       Agent 工作流
├── WORKFLOW.md                    完整制作流程
├── schemas/                       作品稿 JSON Schema
├── examples/                      示例作品稿
├── scripts/build-content.js       结构化作品生成和校验
├── scripts/export-cover.js        封面导出
├── scripts/export-slice.js        内容分页和切片导出
├── presets/                       6 套视觉主题
├── templates/                     页面、组件和设计 token
├── config/brand.css               个性化品牌覆盖
└── output/                        生成产物目录（通常不提交）
```
