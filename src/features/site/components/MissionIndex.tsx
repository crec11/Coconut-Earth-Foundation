import { Link } from 'react-router';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { sectionPath, sections } from '../sectionList';

export function MissionIndex() {
  return (
    <section className="container section" aria-labelledby="mission-index-title">
      <SectionHeading
        eyebrow="Our mission"
        id="mission-index-title"
        title="One mission, clearly told."
      >
        Explore Coconut Earth Foundation&apos;s purpose, approach, progress, and opportunities to
        help.
      </SectionHeading>
      <ul className="mission-index">
        {sections.map((page) => (
          <li key={page.id}>
            <Link className="mission-index-link" to={sectionPath(page.id)}>
              <span className="mission-index-label">{page.label}</span>
              <span className="muted">{page.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
