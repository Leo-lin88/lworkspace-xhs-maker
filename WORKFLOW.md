# AI 创作的一致性，不是每张图都长一样

这个项目的目标是：内容定稿后，让 AI 工具帮助你持续制作一套“看得出是同一个人”的个人内容作品。稳定性来自可复用的品牌规则、表达口吻和作品结构；每篇内容仍可按主题调整叙事和版式。

## 工作方式

1. 将定稿内容整理为 `content-project.json`：系列定位、品牌主题、封面和逐页内容块。
2. 用 `node scripts/build-content.js content-project.json output/story.html` 校验字段并生成可编辑 HTML。输入只允许结构化文本块，不接受 AI 任意拼接 HTML。
3. 在浏览器中检查生成稿，必要时编辑 HTML 或调整 JSON。
4. 使用 `node scripts/export-slice.js output/story.html output 1440` 导出 PNG 切片。

这是一个可被 Claude、Codex 等 Agent 调用的 Skill + 本地渲染工具：Agent负责理解定稿、形成结构化作品稿；脚本负责字段校验、HTML 转义和稳定渲染。浏览器渲染结果仍需人工校对，特别是文字溢出、字体缺失和断页。

## 一致性规则

- 系列名称、署名、字体和主题色保持稳定；默认主题从 `presets/` 选择。
- 统一的是视觉识别和表达原则，不是每篇文章的页面布局。
- 内容结构依主题变化：叙事、步骤、比较、经验复盘等；分页由作者/Agent预览确认。
- 作品稿是可读的 JSON，生成后的 HTML 可继续编辑；PNG 是交付产物，不作为唯一源文件。

## 安装和运行

要求 Node.js 18+、Chrome/Chromium；安装依赖：

```bash
npm install
node scripts/build-content.js examples/content-project.sample.json output/story.html
node scripts/export-slice.js output/story.html output 1440
```

单独验证 JSON：

```bash
node scripts/build-content.js examples/content-project.sample.json /tmp/story.html
```

主题可用：`warm-copper`、`clean-minimal`、`ocean-blue`、`forest-green`、`editorial-red`、`ink-purple`。更多视觉规范见 `templates/tokens.css`、`presets/` 和 `templates/base.html`。
