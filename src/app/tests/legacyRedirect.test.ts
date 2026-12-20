import { describe, expect, it } from 'vitest';
import { legacyRedirectPath } from '../legacyRedirect';

describe('legacyRedirectPath', () => {
  it.each([
    ['/dev', '', '/'],
    ['/dev/', '', '/'],
    ['/dev/evidence', '', '/evidence/'],
    ['/dev/evidence/', '', '/evidence/'],
    ['/dev/overview', '', '/meet-the-team/'],
    ['/overview/', '', '/meet-the-team/'],
    ['/', '#/dev/support', '/support/'],
    ['/', '#/', '/'],
  ])('sends %s%s to %s', (pathname, hash, expected) => {
    expect(legacyRedirectPath({ pathname, hash })).toBe(expected);
  });

  it.each([
    ['/', ''],
    ['/evidence', ''],
    ['/meet-the-team/', ''],
    ['/meet-the-team/', '#eric-james-leitzke'],
    ['/developer', ''],
  ])('leaves the current address %s%s alone', (pathname, hash) => {
    expect(legacyRedirectPath({ pathname, hash })).toBeNull();
  });
});
