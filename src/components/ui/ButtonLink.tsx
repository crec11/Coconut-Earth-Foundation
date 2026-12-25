import { Link } from 'react-router';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  children: ReactNode;
  to: string;
  /** One primary action per group; its colours follow the light or dark surface it sits on. */
  variant?: 'primary' | 'secondary';
}

/** A link to another page of the site, drawn as a button. */
export function ButtonLink({ children, to, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link className={`button button-${variant}`} to={to}>
      {children}
    </Link>
  );
}
