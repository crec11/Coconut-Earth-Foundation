import { useEffect, useRef } from 'react';

/**
 * Shifts an element by up to `distance` pixels either way as it crosses the screen. The element
 * needs that much spare height above and below inside a clipping parent.
 */
export function useParallax<T extends HTMLElement>(distance: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    const frame = element?.parentElement;
    if (
      !element ||
      !frame ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let request = 0;

    function update() {
      request = 0;
      const { height, top } = frame!.getBoundingClientRect();
      // -1 as the frame enters at the bottom of the screen, 1 as it leaves at the top.
      const progress = 1 - (2 * (top + height)) / (window.innerHeight + height);
      const offset = Math.max(-1, Math.min(1, progress)) * distance;
      element!.style.transform = `translateY(${offset.toFixed(1)}px)`;
    }

    function requestUpdate() {
      request ||= requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', requestUpdate, { passive: true });
        requestUpdate();
      } else {
        window.removeEventListener('scroll', requestUpdate);
      }
    });
    observer.observe(frame);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      cancelAnimationFrame(request);
      element.style.transform = '';
    };
  }, [distance]);

  return ref;
}
