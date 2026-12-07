import type { RouteObject } from 'react-router';
import { DevHomePage } from '../features/dev/DevHomePage';
import { DevLayout } from '../features/dev/DevLayout';
import { devBasePath, devPages } from '../features/dev/devPages';
import { DevSectionPage } from '../features/dev/DevSectionPage';
import { HomePage } from '../features/home/HomePage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';

export const appRoutes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  {
    path: devBasePath,
    element: <DevLayout />,
    children: [
      { index: true, element: <DevHomePage /> },
      ...devPages.map((page) => ({
        path: page.id,
        element: <DevSectionPage pageId={page.id} />,
      })),
    ],
  },
  { path: '*', element: <NotFoundPage /> },
];
