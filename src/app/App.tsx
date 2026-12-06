import { createHashRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { appRoutes } from './routes';

// Hash routing keeps every route inside the single static index.html, which has no server rewrites.
const router = createHashRouter(appRoutes);

export function App() {
  return <RouterProvider router={router} />;
}
