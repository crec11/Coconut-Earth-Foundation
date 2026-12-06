import { Navigate } from 'react-router';
import type { RouteObject } from 'react-router';
import { DevPage } from '../features/dev/DevPage';
import { HomePage } from '../features/home/HomePage';

export const appRoutes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/dev', element: <DevPage /> },
  { path: '*', element: <Navigate replace to="/" /> },
];
