import type { ReactNode } from 'react';

interface PageIntroProps {
  /** Notes shown below the lead. */
  children?: ReactNode;
  /** Leave out where it would only repeat the page's name. */
  eyebrow?: string;
  lead: string;
  title: string;
}

/** Opens a page below its H1: a headline, then the lead in line with the content column. */
export function PageIntro({ children, eyebrow, lead, title }: PageIntroProps) {
  return (
    <div className="page-intro">
      <div className="page-intro-heading">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      <div className="page-intro-body flow">
        <p className="lead">{lead}</p>
        {children}
      </div>
    </div>
  );
}
