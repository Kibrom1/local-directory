import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSiteEnv } from '../src/lib/env.mjs';

test('launch settings use the same default domain as the build', () => {
  assert.ok(!readSiteEnv({}).problems.some((p) => p.key === 'SITE_URL'));
  assert.ok(readSiteEnv({ SITE_URL: 'https://x.example' }).problems.some((p) => p.key === 'SITE_URL'));
});
