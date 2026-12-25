import type { RouteObject } from 'react-router';
import { NotFoundPage } from '../features/not-found/NotFoundPage';
import { SectionPage } from '../features/site/SectionPage';
import { sections } from '../features/site/sectionList';
import { SiteHomePage } from '../features/site/SiteHomePage';
import { SiteLayout } from '../features/site/SiteLayout';

/** Every shared component on one page. Development only, so it is never built, linked or indexed. */
const showcaseRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: 'style-showcase',
        lazy: async () => ({
          Component: (await import('../features/style-showcase/StyleShowcasePage'))
            .StyleShowcasePage,
        }),
      },
    ]
  : [];

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      { index: true, element: <SiteHomePage /> },
      ...sections.map((section) => ({
        path: section.id,
        element: <SectionPage sectionId={section.id} />,
      })),
      ...showcaseRoutes,
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
