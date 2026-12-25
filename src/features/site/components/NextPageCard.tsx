import { ButtonLink } from '../../../components/ui/ButtonLink';
import { sectionPath, sections } from '../sectionList';
import type { SectionId } from '../sectionList';

interface NextPageCardProps {
  description: string;
  pageId: SectionId;
}

export function NextPageCard({ description, pageId }: NextPageCardProps) {
  const label = sections.find((page) => page.id === pageId)?.label;

  return (
    <aside aria-label="Continue exploring" className="next-page">
      <div className="flow">
        <p className="eyebrow">Next: {label}</p>
        <p>{description}</p>
      </div>
      <ButtonLink to={sectionPath(pageId)} variant="secondary">
        Continue to {label}
      </ButtonLink>
    </aside>
  );
}
