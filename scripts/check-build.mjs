import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const html = readFileSync('dist/index.html', 'utf8');
assert.match(html, /<h1[^>]*>Suraj Sahu/);
assert.doesNotMatch(html, /portfolio\.example\.com|cinematic|<canvas/i);
assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate section ID');
for (const [, href] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
  if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), 'Missing target ' + href);
  if (href.startsWith('/')) assert.ok(statSync(join('dist', href)).isFile(), 'Missing asset ' + href);
}

for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
  assert.match(tag, /\bwidth="[1-9]\d*"/, 'Missing image width');
  assert.match(tag, /\bheight="[1-9]\d*"/, 'Missing image height');
}

const scripts = readdirSync('dist/assets').filter(file => file.endsWith('.js'));
const bytes = scripts.reduce((total, file) => total + statSync(join('dist/assets', file)).size, 0);
assert.ok(bytes > 0 && bytes < 16000, 'Check the 16 KB JavaScript budget');
console.log('Static HTML, section links and assets verified. JavaScript: ' + bytes + ' bytes.');

const dialogs = new Set([...html.matchAll(/<dialog\b[^>]*\sid="([^"]+)"/g)].map(m => m[1]));
for (const [, id] of html.matchAll(/data-dialog="([^"]+)"/g)) {
  assert.ok(dialogs.has(id), 'Missing dialog ' + id);
}
for (const scene of ['dusk', 'day']) {
  for (const size of ['', '-mobile']) {
    const file = `dist/delhi-${scene}${size}.webp`;
    const bytes = statSync(file).size;
    assert.ok(bytes > 0 && bytes < (size ? 105000 : 170000), 'Check skyline file size: ' + file);
  }
}

for (const [scene, budget] of [['workspace', 85000], ['postbox', 130000]]) {
  const file = `delhi-${scene}.webp`;
  const tag = [...html.matchAll(/<img\b[^>]*>/g)].find(([img]) => img.includes(file));
  assert.ok(tag && tag[0].includes('loading="lazy"'), 'Load below-the-fold artwork lazily: ' + file);
  assert.ok(statSync(join('dist', file)).size < budget, 'Check illustration size: ' + file);
}
