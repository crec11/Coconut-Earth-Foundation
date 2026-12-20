import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface TableScrollProps {
  /** Names the scroll area for screen readers; use the table's caption. */
  label: string;
  children: ReactNode;
}

/** Lets a wide table scroll sideways, by keyboard too, but is a tab stop only while it overflows. */
export function TableScroll({ children, label }: TableScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() =>
      setOverflows(element.scrollWidth > element.clientWidth),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="table-scroll"
      ref={ref}
      {...(overflows ? { role: 'region', 'aria-label': label, tabIndex: 0 } : {})}
    >
      {children}
    </div>
  );
}
