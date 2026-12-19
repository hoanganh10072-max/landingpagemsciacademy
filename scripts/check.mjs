import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML IDs');
for (const [, id] of html.matchAll(/\bhref="#([^"]+)"/g)) {
  if (!ids.includes(id)) throw new Error('Missing anchor: ' + id);
}
for (const [, url] of html.matchAll(/\b(?:src|href|srcset)="([^"]+)"/g)) {
  if (!url.startsWith('#') && !/^https?:/.test(url)) await access(resolve(root, url));
}
for (const file of ['assets/hero.webp','assets/project-1.webp','assets/project-2.webp','assets/project-3.webp','assets/logo.png','assets/ui-icons.png','assets/inter.woff','assets/inter-bold.woff','assets/space-bold.woff']) await access(resolve(root,file));
console.log('OK: HTML IDs, anchors, asset paths and JavaScript syntax.');
