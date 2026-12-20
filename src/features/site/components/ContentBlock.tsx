import type { ReactNode } from 'react';

interface ContentBlockProps {
  children: ReactNode;
  /** Id of the heading, so the section is named by it. */
  id: string;
  title: string;
}

/** A titled section of page content, separated from the one above by a rule. */
export function ContentBlock({ children, id, title }: ContentBlockProps) {
  return (
    <section aria-labelledby={id} className="content-block">
      <h3 id={id}>{title}</h3>
      {children}
    </section>
  );
}
