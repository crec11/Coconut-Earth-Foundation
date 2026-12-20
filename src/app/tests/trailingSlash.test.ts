import { describe, expect, it } from 'vitest';
import { pathWithoutTrailingSlash } from '../trailingSlash';

describe('pathWithoutTrailingSlash', () => {
  it.each([
    ['/meet-the-team/', '/meet-the-team'],
    ['/clean-air-research//', '/clean-air-research'],
    ['//', '/'],
  ])('trims %s to %s', (pathname, expected) => {
    expect(pathWithoutTrailingSlash(pathname)).toBe(expected);
  });

  it.each([['/'], ['/meet-the-team'], ['/clean-air-research']])('leaves %s alone', (pathname) => {
    expect(pathWithoutTrailingSlash(pathname)).toBeNull();
  });
});
