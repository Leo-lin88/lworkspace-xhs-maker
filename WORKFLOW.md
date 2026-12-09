# AI 创作的一致性，不是每张图都长一样

目标：定稿内容交给 AI 工具，持续制作一套“看得出是同一个人”的个人作品。稳定性来自系列品牌规则、表达口吻和视觉识别；单篇叙事、分页和组件可根据主题改变。

## 工作方式

1. 将内容规划为 `content-project.json`：系列、品牌、封面和逐页文本块。
2. 运行 `npm run build -- content-project.json output/story.html`。脚本校验必要字段并对所有文案做 HTML 转义，输出可编辑 HTML。
3. 运行 `npm run preview -- output/story.html` 打开默认浏览器；人工校对错字、事实、溢出与分页。
4. 确认后运行 `npm run export -- output/story.html output 1440` 导出 PNG。

Agent 负责理解内容、编排作品；结构化 JSON 是复用源稿；脚本负责确定性校验��渲染；人工预览负责审美和视觉质量。脚本不会自动判定视觉效果、字体是否符合品牌或分页是否适合发布。

## 一致性规则

- 经用户确认后固定系列名称、署名、主题色、字体和表达原则。
- 保持的是作者识别和内容气质，不强迫每篇使用同一布局。
- 一页一个主要观点；分页服务于叙事，不为凑页数重复内容。
- 未经授权不改写定稿中的事实、数字和结论。
- JSON 为源稿，HTML 可编辑，图片是交付结果。

## 安装和运行

要求 Node.js 18+ 与本机 Chrome/Chromium/Edge：

```bash
npm install
npm test
npm run build -- examples/content-project.sample.json output/story.html
npm run preview -- output/story.html
npm run export -- output/story.html output 1440
```

`puppeteer-core` 不下载浏览器。字体从 Google Fonts 加载，离线使用时渲染可能变化。导出以 1080×1440 CSS 像素渲染、2x 截图，预期 PNG 为 2160×2880 像素；最终应检查文件实际尺寸。

主题：`warm-copper`、`clean-minimal`、`ocean-blue`、`forest-green`、`editorial-red`、`ink-purple`。参见 `templates/tokens.css`、`presets/`、`config/brand.css`。
