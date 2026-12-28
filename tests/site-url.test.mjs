import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSiteEnv } from '../src/lib/env.mjs';

test('launch settings use the same default domain as the build', () => {
  assert.ok(!readSiteEnv({}).problems.some((p) => p.key === 'SITE_URL'));
  assert.ok(readSiteEnv({ SITE_URL: 'https://x.example' }).problems.some((p) => p.key === 'SITE_URL'));
});

test('launch:check does not claim the terms gate removes pages while it is off', async () => {
  const { spawnSync } = await import('node:child_process');
  const fs = await import('node:fs');
  const quality = JSON.parse(fs.readFileSync(new URL('../src/lib/quality.json', import.meta.url), 'utf8'));
  const out = spawnSync('node', ['scripts/launch-check.mjs'], { cwd: new URL('..', import.meta.url), encoding: 'utf8' }).stdout;
  assert.equal(/The terms gate keeps/.test(out), quality.requireReviewedTermsForIndex && /terms-of-service review/.test(out));
});
