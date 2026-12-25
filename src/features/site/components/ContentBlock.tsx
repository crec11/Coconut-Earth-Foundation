import type { ReactNode } from 'react';

interface ContentBlockProps {
  children: ReactNode;
  /** Id of the heading, so the section is named by it. */
  id: string;
  title: string;
}

/** A titled section of page content: heading stacked above the full-width content. */
export function ContentBlock({ children, id, title }: ContentBlockProps) {
  return (
    <section aria-labelledby={id} className="content-block">
      <h3 id={id}>{title}</h3>
      <div className="content-block-body flow">{children}</div>
    </section>
  );
}
