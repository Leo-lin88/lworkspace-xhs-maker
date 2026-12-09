const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { validate, buildHtml } = require('./build-content');

const root = path.resolve(__dirname, '..');
const sample = JSON.parse(fs.readFileSync(path.join(root, 'examples/content-project.sample.json'), 'utf8'));

test('sample content project validates', () => {
  assert.deepEqual(validate(sample), []);
});

test('rejects unknown theme and empty slides', () => {
  const invalid = structuredClone(sample);
  invalid.brand.theme = 'unknown';
  invalid.slides = [];
  assert.ok(validate(invalid).length >= 2);
});

test('renders text as escaped HTML using selected theme', () => {
  const fixture = structuredClone(sample);
  fixture.cover.title = '<script>alert(1)</script>';
  fixture.slides[0].blocks[0].text = '<img src=x onerror=alert(1)>';
  const html = buildHtml(fixture, root);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.match(html, /warm-copper/);
});
