import { renderToString } from 'react-dom/server';

import App from './App';
import { getMeta } from './lib/meta';
import { homeMeta } from "./lib/homeMeta";
import { loadPage, pageFiles } from './routes';

export { getMeta, homeMeta, pageFiles };

/** Used at build time by scripts/prerender.mjs. */
export async function render(path: string) {
  await loadPage(path);
  return renderToString(<App ssrPath={path} />);
}
