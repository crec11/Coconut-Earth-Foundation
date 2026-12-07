import type { RouteObject } from 'react-router';
import { NotFoundPage } from '../features/not-found/NotFoundPage';
import { SectionPage } from '../features/site/SectionPage';
import { sections } from '../features/site/sectionList';
import { SiteHomePage } from '../features/site/SiteHomePage';
import { SiteLayout } from '../features/site/SiteLayout';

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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
