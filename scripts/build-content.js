#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const THEMES = new Set(['warm-copper', 'clean-minimal', 'ocean-blue', 'forest-green', 'editorial-red', 'ink-purple']);
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

function validate(data) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['root must be an object'];
  if (data.schemaVersion !== '1.0') errors.push('schemaVersion must be "1.0"');
  if (!data.series?.name?.trim() || !data.series?.author?.trim()) errors.push('series.name and series.author are required');
  if (!THEMES.has(data.brand?.theme)) errors.push(`brand.theme must be one of: ${[...THEMES].join(', ')}`);
  if (!data.cover?.title?.trim()) errors.push('cover.title is required');
  if (!Array.isArray(data.slides) || data.slides.length === 0) errors.push('slides must contain at least one slide');
  for (const [i, slide] of (data.slides || []).entries()) {
    if (!slide?.title?.trim()) errors.push(`slides[${i}].title is required`);
    if (!Array.isArray(slide?.blocks) || slide.blocks.length === 0) errors.push(`slides[${i}].blocks must not be empty`);
    for (const [j, block] of (slide.blocks || []).entries()) {
      if (!['paragraph', 'highlight', 'list', 'steps', 'quote'].includes(block?.type)) errors.push(`slides[${i}].blocks[${j}].type is unsupported`);
      if (['paragraph', 'highlight', 'quote'].includes(block?.type) && typeof block.text !== 'string') errors.push(`slides[${i}].blocks[${j}].text must be a string`);
      if (['list', 'steps'].includes(block?.type) && (!Array.isArray(block.items) || block.items.some(item => typeof item !== 'string'))) errors.push(`slides[${i}].blocks[${j}].items must be an array of strings`);
    }
  }
  return errors;
}

function renderBlock(block) {
  switch (block.type) {
    case 'paragraph': return `<div class="card"><div class="card-body">${esc(block.text)}</div></div>`;
    case 'highlight': return `<div class="hl-block">${esc(block.text)}</div>`;
    case 'quote': return `<div class="quote-block"><div class="q-divider"></div><div class="q-text">${esc(block.text)}</div>${block.author ? `<div class="q-author">${esc(block.author)}</div>` : ''}<div class="q-divider"></div></div>`;
    case 'list': return `<div class="card"><div class="card-body"><ul>${block.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></div></div>`;
    case 'steps': return `<div class="steps">${block.items.map((item, i) => `<div class="step"><div class="step-num">${i + 1}</div><div class="step-desc">${esc(item)}</div></div>`).join('')}</div>`;
    default: throw new Error(`Unsupported block type: ${block.type}`);
  }
}

function buildHtml(data, root) {
  const base = fs.readFileSync(path.join(root, 'templates/base.html'), 'utf8');
  const inlineCss = [...base.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map(match => match[1]).join('\n');
  const tokens = fs.readFileSync(path.join(root, 'templates/tokens.css'), 'utf8');
  const theme = fs.readFileSync(path.join(root, 'presets', `${data.brand.theme}.css`), 'utf8');
  const pages = data.slides.map((slide, i) => `<article class="section"><p class="pretitle">${esc(slide.eyebrow || `第 ${i + 1} 页`)}</p><h2>${esc(slide.title)}</h2>${slide.blocks.map(renderBlock).join('\n')}</article>`).join('\n<hr class="page-break">\n');
  const footer = `<div class="footer">${esc(data.series.author)} · ${esc(data.series.name)}</div>`;
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(data.cover.title)}</title><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;600;700&display=swap" rel="stylesheet"><style>${tokens}\n${theme}\n${inlineCss}\nbody{width:1080px}.container{width:1080px}.cover-title{font-family:var(--font-display);font-size:64px;font-weight:700;line-height:1.25;color:var(--text);margin:18px 0}.cover-subtitle{font-size:28px;color:var(--muted);max-width:850px}.pretitle{font-size:24px;color:var(--accent);letter-spacing:2px}.card-body ul{padding-left:1.3em}</style></head><body><main class="container"><header class="header"><div class="pretitle">${esc(data.cover.eyebrow || data.series.name)}</div><h1 class="cover-title">${esc(data.cover.title)}</h1><p class="cover-subtitle">${esc(data.cover.subtitle || '')}</p></header><hr class="page-break">${pages}${footer}</main></body></html>`;
}

function main() {
  const [, , inputArg, outputArg] = process.argv;
  if (!inputArg || !outputArg) {
    console.error('Usage: node scripts/build-content.js <content.json> <output.html>');
    process.exitCode = 2;
    return;
  }
  const root = path.resolve(__dirname, '..');
  const input = path.resolve(inputArg);
  const output = path.resolve(outputArg);
  const data = JSON.parse(fs.readFileSync(input, 'utf8'));
  const errors = validate(data);
  if (errors.length) {
    console.error(`Invalid content project:\n- ${errors.join('\n- ')}`);
    process.exitCode = 1;
    return;
  }
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, buildHtml(data, root), 'utf8');
  console.log(`Built ${output}`);
  console.log(`Theme: ${data.brand.theme}; slides: ${data.slides.length}`);
  console.log(`Export slices with: node scripts/export-slice.js "${output}" "${path.dirname(output)}" 1440`);
}

if (require.main === module) main();
module.exports = { validate, buildHtml };
