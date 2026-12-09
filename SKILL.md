---
name: lworkspace-xhs-maker
description: 将定稿内容制作成具有稳定个人品牌识别、版式可因内容变化的系列社交媒体图文作品。触发词：做图文、出图、内容排版、系列内容、轮播图。
version: 2.1.0
---

# 个人内容作品 Skill

目标：用户提供定稿后，制作视觉上属于同一作者或系列、内容结构不僵化的作品。固定品牌 token、字体、署名和经用户确认的表达风格；根据每篇内容的叙事选择布局。不要把“风格一致”误解为每篇使用完全相同的卡片顺序。

## 运行条件与安装

本 Skill 需要 Agent 能读取项目文件并执行本地 Node 命令。项目要求 Node.js 18+ 和本机 Chrome、Chromium 或 Edge。

```bash
git clone https://github.com/Leo-lin88/lworkspace-xhs-maker.git
cd lworkspace-xhs-maker
npm install
```

先读取 `WORKFLOW.md`、`schemas/content-project.schema.json` 和 `examples/content-project.sample.json`。若调用环境不能执行命令或不能读取工作目录，不要声称已生成 HTML/PNG；给出用户可手工运行的命令。

## 制作流程

1. 接收定稿内容。确认系列名、署名、主题等必要信息；不擅自改变用户确认过的结论、事实和数字。只有用户授权时才润色。
2. 阅读已有 `series-profile.md`（若存在）。长期风格档案必须经用户确认；不要根据单篇内��擅自写入长期偏好。
3. 按内容逻辑规划封面及分页：问题、结论、证据、步骤、比较、经验、行动等。每页围绕一个重点，删掉重复凑数的内容。
4. 生成符合 Schema 的 `content-project.json`。支持的 block 仅为 `paragraph`、`highlight`、`list`、`steps`、`quote`。所有文案作为纯文本交给渲染脚本，禁止把未经审核的 AI 文本直接拼进 HTML。
5. 生成 HTML：
   ```bash
   npm run build -- content-project.json output/story.html
   ```
   校验失败时修复 JSON，不得跳过错误。
6. 预览：
   ```bash
   npm run preview -- output/story.html
   ```
   检查事实、错字、文字溢出、页面密度、字体和分页边界。预览工具只尝试打开默认浏览器，不会自动判断视觉质量。
7. 用户确认后导出：
   ```bash
   npm run export -- output/story.html output 1440
   ```
8. 仅报告实际存在的 JSON、HTML 和图片文件及准确路径。若导出命令未成功执行，不得称 PNG 已生成。

## 个人风格档案

如用户确认建立 `series-profile.md`，记录目标读者、内容立场、表达口吻、署名、禁用表达及视觉主题。品牌 CSS 覆盖放在 `config/brand.css`。修改长期规则前先征得用户同意。

## 质量门槛

- 系列识��、主题与署名一致；单篇版式允许变化。
- 不擅改事实、数字和定稿结论；需编辑时标明改写并请求确认。
- 浏览器预览和图像检查由用户/Agent实际完成；不以模型自评代替。
- 如实报告环境、字体、网络或 Chromium 导出失败。
- 内容源稿 JSON、可编辑 HTML 与 PNG 各有用途；不要只保留扁平图片。
