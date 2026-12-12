import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const hash = createHash('sha256');
for (const folder of ['app', 'src']) {
  for (const file of readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => entry.parentPath + '/' + entry.name).sort()) {
    hash.update(file).update(readFileSync(file));
  }
}
for (const file of ['public/sw.js', 'public/pyodide-frame.js', 'next.config.ts', 'package.json', 'package-lock.json']) hash.update(readFileSync(file));
writeFileSync('public/aof-build-version.js', 'self.AOF_BUILD = ' + JSON.stringify(hash.digest('hex').slice(0, 16)) + ';\n');
