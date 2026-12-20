/**
 * Returns the address without its trailing slash, or null if it has none.
 *
 * GitHub Pages serves each page from a folder, so visitors land on /meet-the-team/, but the
 * pages are pre-rendered for /meet-the-team. The browser router must start on the same
 * address, or hydration keeps the pre-rendered "current page" menu highlight on that link
 * after the visitor moves to another page.
 */
export function pathWithoutTrailingSlash(pathname: string): string | null {
  const trimmed = pathname.replace(/\/+$/, '') || '/';

  return trimmed === pathname ? null : trimmed;
}
