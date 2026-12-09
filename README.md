# lworkspace-xhs-maker

一个面向个人创作者的社交媒体图文制作工具包。定稿内容交给 Claude、Codex 等 Agent 后，由 Agent 组织结构化作品稿，再按系列品牌规则生成封面与内容页，最后通过本地 Chromium 导出图片。

核心目标是让一系列作品**看得出属于同一个人，但不必每篇长得一样**：品牌色、字体、署名和表达口吻保持稳定；每篇的叙事和版式根据内容调整。

## 工作流

```text
定稿内容 -> Agent 组织结构 -> content-project.json -> 校验并生成可编辑 HTML
          -> 浏览器预览与人工修订 -> Chromium 导出 PNG
```

JSON 是可复用源稿，HTML 是渲染和编辑稿，PNG 是交付物。Agent 负责理解内容与编排；脚本负责字段检查、文本转义和渲染。

## 快速开始

### 要求

- Node.js 18+
- Chrome、Chromium 或 Microsoft Edge
- Claude、Codex 等可读取 `SKILL.md`、执行本地命令的 Agent 环境（不使用 Agent 时也可手工准备 JSON）

### 安装并生成示例

```bash
npm install
npm run build -- examples/content-project.sample.json output/story.html
npm run preview -- output/story.html
npm run export -- output/story.html output 1440
```

也可分别调用：

```bash
node scripts/build-content.js examples/content-project.sample.json output/story.html
node scripts/export-slice.js output/story.html output 1440
```

`npm run preview` 会调用操作系统默认浏览器打开 HTML。导出需要本机安装 Chrome/Chromium/Edge；`puppeteer-core` 不会自动下载浏览器。

## 作品稿与系列风格

- Schema：[`schemas/content-project.schema.json`](schemas/content-project.schema.json)
- 示例：[`examples/content-project.sample.json`](examples/content-project.sample.json)
- 完整工作流：[`WORKFLOW.md`](WORKFLOW.md)
- Agent 指令：[`SKILL.md`](SKILL.md)

作品稿包含系列署名和口吻、主题、封面及逐页内容。支持 `paragraph`、`highlight`、`list`、`steps`、`quote` 文本块。对长期风格的调整应由创作者确认，不应从一篇内容推断永久偏好。

六套预设位于 [`presets/`](presets/)，设计变量位于 [`templates/tokens.css`](templates/tokens.css)，个人覆盖配置位于 `config/brand.css`。固定视觉识别不等于固定布局；应按主题选择内容结构并人工预览。

## 图片尺寸

导出脚本以 **1080 × 1440 CSS 像素**渲染，并使用 `deviceScaleFactor: 2` 截图；正常情况下 PNG 为 **2160 × 2880 像素**（2x）。封面脚本同样以 1080 × 1440 CSS 像素、2x 输出。实际结果请以导出文件属性为准。

## 检查

运行结构和渲染单元测试：

```bash
npm test
```

测试不启动浏览器，不验证字体加载、真实图片尺寸、页面溢出或分页视觉质量。导出后请打开图片检查：内容是否被截断、文字是否溢出、分页是否自然、主题和署名是否一致。字体从 Google Fonts 加载；离线或网络受限时外观可能不同。

## 目录

```text
lworkspace-xhs-maker/
├── SKILL.md
├── WORKFLOW.md
├── schemas/
├── examples/
├── scripts/build-content.js
├── scripts/open-preview.js
├── scripts/export-slice.js
├── scripts/export-cover.js
├── presets/
├── templates/
└── config/brand.css
```
