import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
const out = path.resolve(import.meta.dirname, '../dist/public'); const all = {};
for (const e of await readdir(out, { recursive: true, withFileTypes: true })) if (e.isFile() && /\.(js|css|html|xml|txt|webp)$/.test(e.name)) { const p = path.join(e.parentPath, e.name); all[path.relative(out, p)] = (await readFile(p)).toString('base64'); }
await writeFile(path.join(out, 'all-files.txt'), gzipSync(JSON.stringify(all)).toString('base64'));
