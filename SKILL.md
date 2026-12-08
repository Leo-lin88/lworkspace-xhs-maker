---
name: lworkspace-xhs-maker
description: 将定稿内容转化为具有稳定个人品牌识别、但版式可因内容调整的社交媒体图文作品。触发词：做图文、出图、内容排版、系列内容、轮播图。
version: 2.0.0
---

# 个人内容作品 Skill

目标：用户提供定稿后，制作一套视觉上属于同一作者/系列、内容结构不僵化的作品。**一致性不是每张卡片都套同一个模板**：固定品牌 token、字体、署名和表达语气；根据文章逻辑选择分页和组件。

## 流程

1. 检查仓库文件与 Node.js/Chrome 环境；缺少依赖时先说明，不要假装已导出。
2. 读取 `WORKFLOW.md`、`schemas/content-project.schema.json` 和 `examples/content-project.sample.json`。
3. 接收定稿内容。缺少系列名、署名或视觉主题时，只询问必需信息；不擅自改写用户已经确认的正文。允许用户授权润色。
4. 提炼内容结构（问题/结论/证据/步骤/经验/行动），将长文拆成叙事清楚的封面和内容页。每页围绕一个主观点，避免为了凑页数重复内容。
5. 生成符合 schema 的 `content-project.json`。仅使用支持的 block：`paragraph`、`highlight`、`list`、`steps`、`quote`。所有文字当作纯文本交给脚本转义，禁止把未经审核的 AI 文本插入原始 HTML。
6. 运行：
   ```bash
   node scripts/build-content.js content-project.json output/story.html
   ```
   脚本校验结构并生成可编辑 HTML。遇到校验错误先修 JSON，不能跳过验证。
7. 使用浏览器预览 HTML，检查错字、事实、文字溢出、页面密度和切片边界。需要修改时回到 JSON 重新生成；保留原始定稿与生成稿的区别。
8. 用户确认后运行：
   ```bash
   node scripts/export-slice.js output/story.html output 1440
   ```
   只将实际存在的导出图片作为完成产物报告；若没有运行导出，不得声称已生成图片。

## 个人风格档案

将系列长期规则放在项目的 `config/brand.css` 和 `series-profile.md`（由用户确认后建立）：目标读者、内容立场、表达口吻、署名、禁用表达、主题和字体。不要仅凭一次文章推断为用户长期偏好；改变长期风格前先征求同意。

## 质量门槛

- 视觉主题、署名和系列识别一致；单篇版式允许变化。
- 文案未擅自改变事实、数字和用户定稿结论。
- 一页一个重点，分页不切断关键段落；不凭模型自评替代浏览器预览。
- 所有脚本错误如实报告。Chrome/字体/网络缺失时说明降级原因。
- 输出包括 JSON 源稿、HTML 可编辑稿和导出图片；文件路径准确。
