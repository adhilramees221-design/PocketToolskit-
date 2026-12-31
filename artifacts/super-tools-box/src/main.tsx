import { createRoot } from 'react-dom/client';

import App from './App';
import { loadPage } from './routes';

import './index.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const path = window.location.pathname.slice(base.length) || '/';

// The page's text is already in the HTML. Load its code first, then switch it on,
// so that visitors do not see an empty page in between.
loadPage(path)
  .catch(() => {})
  .finally(() => createRoot(document.getElementById('root')!).render(<App />));
