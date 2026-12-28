import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pageTitle, TITLE_MAX } from '../src/lib/brand.mjs';
import { loadGuides } from '../src/lib/guides.mjs';
import { allGuideReadiness } from '../src/lib/guide-readiness.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('page title: site name only while the whole title fits', () => {
  assert.equal(pageTitle('About', 'Guide'), 'About | Guide');
  const long = 'x'.repeat(TITLE_MAX - 4);
  assert.equal(pageTitle(long, 'Guide'), long);
  assert.equal(pageTitle('Guide home', 'Guide'), 'Guide home');
});

test('guide readiness counts loader problems as blockers', () => {
  const loaded = {
    guides: [{ file: 'content/guides/a.md', slug: 'a', title: 'A', description: 'd', type: 'guide', keywords: [], last_verified: '2026-01-01', status: 'draft', body: '## A\ntext', sources: [{ title: 's', url: 'https://example.com/', captured: '2026-01-01' }] }],
    warnings: ['content/guides/a.md: body must not contain an H1'], errors: []
  };
  const [r] = allGuideReadiness(loaded, { today: '2026-02-01', builtPaths: new Set(), guideSlugs: new Set(['a']), publishedGuideSlugs: new Set() });
  assert.ok(r.blockers.includes('body must not contain an H1'));
  assert.equal(r.ready, false);
});

test('the real guides load without structure problems', () => {
  const g = loadGuides(path.join(root, 'content', 'guides'));
  assert.deepEqual([...g.errors, ...g.warnings], []);
});
