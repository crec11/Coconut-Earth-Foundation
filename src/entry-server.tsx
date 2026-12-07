import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { appRoutes } from './app/routes';
import { siteUrl } from './app/seo';

export { buildHeadTags, buildRobotsTxt, buildSitemap, notFoundPage, sitePages } from './app/seo';

/** Renders one route to HTML for scripts/prerender.mjs. */
export async function render(path: string): Promise<string> {
  const handler = createStaticHandler(appRoutes);
  const context = await handler.query(new Request(new URL(path, siteUrl)));

  if (context instanceof Response) {
    throw new Error(`Pre-rendering ${path} returned a redirect instead of a page.`);
  }

  const router = createStaticRouter(handler.dataRoutes, context);

  return renderToString(
    <StrictMode>
      <StaticRouterProvider context={context} hydrate={false} router={router} />
    </StrictMode>,
  );
}
