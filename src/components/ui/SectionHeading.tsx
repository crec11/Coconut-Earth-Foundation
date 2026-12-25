import type { ReactNode } from 'react';

interface SectionHeadingProps {
  /** Description shown beside the headline, or below it on small screens. */
  children?: ReactNode;
  eyebrow?: string;
  /** Id of the heading, so the section can be named by it. */
  id: string;
  title: string;
}

export function SectionHeading({ children, eyebrow, id, title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id}>{title}</h2>
      </div>
      {children ? <p className="section-heading-intro">{children}</p> : null}
    </div>
  );
}
