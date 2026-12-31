/**
 * Runs after the two Vite builds. Writes one ready-made HTML file per page, with its
 * own text, title and description, so that content is visible before JavaScript loads.
 * Also writes 404.html and sitemap.xml from the same list of pages.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'dist/public');
const { render, getMeta, pageFiles, homeMeta } = await import(path.join(root, 'dist/server/entry-server.js'));

const template = await readFile(path.join(out, 'index.html'), 'utf-8');
const manifest = JSON.parse(await readFile(path.join(out, '.vite/manifest.json'), 'utf-8'));

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The page's own script files, so the browser can fetch them straight away. */
function scriptsFor(file) {
  const found = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry || found.has(chunk.file)) return;
    found.add(chunk.file);
    chunk.imports?.forEach(visit);
  };
  visit(`src/pages/${file}.tsx`);
  return [...found];
}

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`);
  return html.replace(pattern, () => value);
}

async function build(page, file) {
  const meta = getMeta(page);
  const title = escape(meta.title ?? homeMeta.title);
  const description = escape(meta.description ?? homeMeta.description);
  const body = await render(page);

  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const [attribute, name, value] of [
    ['name', 'description', description],
    ['name', 'robots', meta.index ? 'index, follow, max-image-preview:large' : 'noindex'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', meta.index ? meta.canonical : 'https://www.pockettoolskit.com/'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ]) {
    html = replaceOnce(
      html,
      new RegExp(`<meta ${attribute}="${name}" content="[^"]*">`),
      `<meta ${attribute}="${name}" content="${value}">`,
    );
  }
  const links = [
    ...(meta.index ? [`<link rel="canonical" href="${meta.canonical}">`] : []),
    ...scriptsFor(file).map((src) => `<link rel="modulepreload" crossorigin href="/${src}">`),
  ];
  html = replaceOnce(html, /<\/head>/, `  ${links.join('\n    ')}\n  </head>`);
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  return html;
}

const pages = Object.entries(pageFiles).filter(([page]) => page !== '/tools/view');

for (const [page, file] of pages) {
  const folder = path.join(out, page);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, 'index.html'), await build(page, file));
}
await writeFile(path.join(out, '404.html'), await build('/404', 'not-found'));

await writeFile(
  path.join(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map(([page]) => `  <url><loc>${getMeta(page).canonical}</loc></url>\n`).join('') +
    '</urlset>\n',
);
await rm(path.join(out, '.vite'), { recursive: true });
console.log(`Prerendered ${pages.length} pages, 404.html and sitemap.xml`);
