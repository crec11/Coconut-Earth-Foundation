import { Link } from 'react-router';
import { sectionPath, sections } from '../sectionList';
import type { SectionId } from '../sectionList';

interface NextPageCardProps {
  description: string;
  pageId: SectionId;
}

export function NextPageCard({ description, pageId }: NextPageCardProps) {
  const label = sections.find((page) => page.id === pageId)?.label;

  return (
    <aside aria-label="Continue exploring" className="tab-navigation-card">
      <p className="eyebrow">Next: {label}</p>
      <p>{description}</p>
      <Link className="text-button next-page-link" to={sectionPath(pageId)}>
        Continue to {label} <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
