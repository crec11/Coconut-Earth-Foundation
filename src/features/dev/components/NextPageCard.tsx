import { Link } from 'react-router';
import { devPagePath, devPages } from '../devPages';
import type { DevPageId } from '../devPages';

interface NextPageCardProps {
  description: string;
  pageId: DevPageId;
}

export function NextPageCard({ description, pageId }: NextPageCardProps) {
  const label = devPages.find((page) => page.id === pageId)?.label;

  return (
    <aside aria-label="Continue exploring" className="tab-navigation-card">
      <p className="eyebrow">Next: {label}</p>
      <p>{description}</p>
      <Link className="text-button next-page-link" to={devPagePath(pageId)}>
        Continue to {label} <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
