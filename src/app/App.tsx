import { useEffect, useState } from 'react';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { appRoutes } from './routes';
import { findSitePage } from './seo';

export function App() {
  // Created on mount so any legacy hash address has already been rewritten in main.tsx.
  const [router] = useState(() => createBrowserRouter(appRoutes));

  useEffect(() => {
    document.title = findSitePage(router.state.location.pathname).title;

    return router.subscribe((state) => {
      document.title = findSitePage(state.location.pathname).title;
    });
  }, [router]);

  return <RouterProvider router={router} />;
}
