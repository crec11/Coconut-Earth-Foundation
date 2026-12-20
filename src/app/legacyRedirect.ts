/** Old addresses that now live elsewhere. */
const renamedPaths: Record<string, string> = {
  '/overview': '/meet-the-team/',
};

/**
 * Returns the current address for an outdated one, or null if the address is current.
 * Handles hash routes (/#/dev/evidence), the old /dev preview pages and renamed pages.
 */
export function legacyRedirectPath(location: { pathname: string; hash: string }): string | null {
  const fromHash = location.hash.startsWith('#/');
  let path = fromHash ? location.hash.slice(1) : location.pathname;

  path = path.replace(/^\/dev(?=\/|$)/, '') || '/';
  const withoutSlash = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const renamed = renamedPaths[withoutSlash];

  if (!fromHash && !renamed && path === location.pathname) {
    return null;
  }

  // Pages are served from folders, so their addresses end in a slash.
  return renamed ?? (withoutSlash === '/' ? '/' : `${withoutSlash}/`);
}
