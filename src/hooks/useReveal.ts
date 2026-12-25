import { useEffect, useRef } from 'react';

/** Marks an element that starts below the fold as waiting, then as shown once it scrolls in. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      // Already on screen or scrolled past: hiding it now would flash.
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }

    const show = () => {
      element.dataset.reveal = 'shown';
      observer.disconnect();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also show it when a jump down the page skips past it.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) show();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    element.dataset.reveal = 'waiting';
    observer.observe(element);
    // Keyboard focus must never land on faded content.
    element.addEventListener('focusin', show, { once: true });

    return () => {
      observer.disconnect();
      element.removeEventListener('focusin', show);
      delete element.dataset.reveal;
    };
  }, []);

  return ref;
}
