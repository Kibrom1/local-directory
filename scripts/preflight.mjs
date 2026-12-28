// Stops a build that would fail with "Tsconfig not found": a tsconfig.json in a folder above this project whose "extends"
// package cannot be resolved from there is picked up by the bundler and breaks it with no hint about which file it is.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export function brokenParentConfigs(root) {
  const found = [];
  for (let dir = path.dirname(root); dir !== path.dirname(dir); dir = path.dirname(dir)) {
    const file = path.join(dir, 'tsconfig.json');
    let ext;
    try { ext = JSON.parse(fs.readFileSync(file, 'utf8')).extends; } catch { continue; } // missing or not plain JSON
    if (typeof ext !== 'string' || ext.startsWith('.') || path.isAbsolute(ext)) continue;
    const require = createRequire(file);
    try { require.resolve(ext); } catch { try { require.resolve(`${ext}.json`); } catch { found.push({ file, extends: ext }); } }
  }
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const bad = brokenParentConfigs(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
  for (const b of bad) console.error(`preflight FAILED: ${b.file} extends "${b.extends}", which does not resolve from there. It is outside this project and would break the build. Move or rename it.`);
  if (bad.length) process.exit(1);
}
