import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { getRouteSeo, normalizePath, notFoundSeo } from './siteSeo';
import './styles.css';
import './studio.css';
import './signatureCursor.css';

const root = document.getElementById('root')!;
const pathname = window.location.pathname;
const renderedRoute = getRouteSeo(pathname) ?? notFoundSeo;
const hasMatchingMarkup = root.dataset.route === normalizePath(renderedRoute.path);
const app = (
  <StrictMode>
    <App initialPathname={pathname} />
  </StrictMode>
);

if (hasMatchingMarkup) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
