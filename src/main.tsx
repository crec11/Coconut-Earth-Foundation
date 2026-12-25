import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { legacyRedirectPath } from './app/legacyRedirect';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { App } from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Old hash routes, /dev preview pages and renamed pages move to their current address.
const redirectPath = legacyRedirectPath(window.location);

if (redirectPath) {
  window.history.replaceState(null, '', redirectPath);
  // The pre-rendered markup belongs to a different page, so render from scratch.
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
} else if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, app);
} else {
  // The development server serves the template without pre-rendered markup.
  createRoot(rootElement).render(app);
}
