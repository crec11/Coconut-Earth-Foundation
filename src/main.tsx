import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Older links used hash routes such as /#/dev/overview; move them to the real address.
const legacyHashPath = window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : null;

if (legacyHashPath) {
  window.history.replaceState(null, '', legacyHashPath);
  // The pre-rendered markup belongs to a different page, so render from scratch.
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
} else if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, app);
} else {
  // The development server serves the template without pre-rendered markup.
  createRoot(rootElement).render(app);
}
