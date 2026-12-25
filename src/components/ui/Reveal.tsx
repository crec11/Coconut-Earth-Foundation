import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

/** Fades content in as it scrolls into view. Without JavaScript the content is simply there. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref}>{children}</div>;
}
