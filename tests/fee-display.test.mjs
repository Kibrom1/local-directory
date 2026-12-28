import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeFee, feeBadge } from '../src/lib/fees.mjs';

const main = (plans) => describeFee({ type: 'flat_usd', period: 'monthly', plans }).main;

test('a span over plans keeps an open end open instead of turning it into a fixed range', () => {
  assert.equal(main([{ name: 'A', value: 100 }, { name: 'B', value: 150 }]), '$100-$150');
  assert.equal(main([{ name: 'A', min: 100 }, { name: 'B', value: 150 }]), 'from $100');
  assert.equal(main([{ name: 'A', value: 100 }, { name: 'B', max: 150 }]), 'up to $150');
  assert.equal(main([{ name: 'A', min: 100 }, { name: 'B', max: 150 }]), 'varies by plan');
});

test('a stale person-checked badge counts months from the person\'s check', () => {
  const b = feeBadge({ verification_method: 'human_compared', human_verified_date: '2026-01-01', last_verified_date: '2026-03-02' }, '2026-12-27', 180);
  assert.equal(b.text, 'Checked by a person 12 months ago');
});
