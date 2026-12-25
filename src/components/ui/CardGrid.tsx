import type { ReactNode } from 'react';

interface CardGridProps {
  /** Pass Card elements with the matching `as`. */
  as?: 'div' | 'ul';
  children: ReactNode;
  /** Columns on a wide screen; fewer are used as space runs out. */
  columns: 2 | 3 | 4;
}

export function CardGrid({ as: Element = 'div', children, columns }: CardGridProps) {
  return (
    <Element className="card-grid" data-columns={columns}>
      {children}
    </Element>
  );
}

interface CardProps {
  as?: 'article' | 'li';
  children: ReactNode;
  headingLevel?: 'h3' | 'h4';
  /** Plain-text state, such as "Under construction". */
  status?: string;
  /** Position in a real sequence, such as "01". */
  step?: string;
  title?: string;
  tone?: 'neutral' | 'sage';
}

export function Card({
  as: Element = 'article',
  children,
  headingLevel: Heading = 'h3',
  status,
  step,
  title,
  tone = 'neutral',
}: CardProps) {
  return (
    <Element className={tone === 'sage' ? 'card card-sage' : 'card'}>
      {step ? <p className="card-step">{step}</p> : null}
      {status ? <span className="status">{status}</span> : null}
      {title ? <Heading>{title}</Heading> : null}
      {children}
    </Element>
  );
}
