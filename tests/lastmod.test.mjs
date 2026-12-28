import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastModByPath } from '../src/lib/lastmod.mjs';

test('lastmod is the newest checked date behind a page, and absent when there is none', () => {
  const company = { path: '/company/a/', company: { last_verified_date: '2026-01-01' }, fees: [{ last_verified_date: '2026-03-01' }] };
  const m = lastModByPath({ companyPages: [company], cityPages: [{ path: '/city/x/', companies: [company] }, { path: '/city/y/', companies: [] }], guidePages: [], feeRows: [{ last_verified_date: '2026-02-01' }], indexable: [{ path: '/fees/', type: 'fee-comparison' }, { path: '/about/', type: 'static' }] });
  assert.equal(m.get('/company/a/'), '2026-03-01');
  assert.equal(m.get('/city/x/'), '2026-03-01');
  assert.equal(m.get('/fees/'), '2026-02-01');
  assert.ok(!m.has('/city/y/') && !m.has('/about/'));
});
