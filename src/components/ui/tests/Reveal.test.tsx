import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Reveal } from '../Reveal';

let notify: (entries: Partial<IntersectionObserverEntry>[]) => void;
let reducedMotion = false;

beforeEach(() => {
  reducedMotion = false;
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof notify) {
        notify = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function renderAtOffset(top: number) {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect);
  render(
    <Reveal>
      <a href="/">Content</a>
    </Reveal>,
  );
  return screen.getByText('Content').parentElement as HTMLElement;
}

describe('Reveal', () => {
  it('waits below the fold and shows once scrolled into view', () => {
    const wrapper = renderAtOffset(5000);
    expect(wrapper.dataset.reveal).toBe('waiting');

    act(() => notify([{ isIntersecting: true, boundingClientRect: { top: 400 } as DOMRect }]));
    expect(wrapper.dataset.reveal).toBe('shown');
  });

  it('shows at once when keyboard focus enters', () => {
    const wrapper = renderAtOffset(5000);
    act(() => screen.getByText('Content').focus());
    expect(wrapper.dataset.reveal).toBe('shown');
  });

  it('never hides content already on screen or when motion is reduced', () => {
    expect(renderAtOffset(100).dataset.reveal).toBeUndefined();
    cleanup();
    reducedMotion = true;
    expect(renderAtOffset(5000).dataset.reveal).toBeUndefined();
  });
});
