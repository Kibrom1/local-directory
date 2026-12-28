import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { brokenParentConfigs } from '../scripts/preflight.mjs';

test('preflight reports a parent tsconfig whose extends cannot resolve', () => {
  const top = fs.mkdtempSync(path.join(os.tmpdir(), 'preflight-'));
  const root = path.join(top, 'project');
  fs.mkdirSync(root);
  fs.writeFileSync(path.join(top, 'tsconfig.json'), '{ "extends": "no-such-package/base" }');
  assert.deepEqual(brokenParentConfigs(root).map((b) => b.extends), ['no-such-package/base']);
  fs.writeFileSync(path.join(top, 'tsconfig.json'), '{ "compilerOptions": {} }');
  assert.deepEqual(brokenParentConfigs(root), []);
  fs.rmSync(top, { recursive: true, force: true });
});
