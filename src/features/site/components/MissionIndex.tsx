import { Link } from 'react-router';
import { sectionPath, sections } from '../sectionList';

export function MissionIndex() {
  return (
    <section className="mission-index" aria-labelledby="mission-index-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Our mission</p>
          <h2 id="mission-index-title">One mission, clearly told.</h2>
        </div>
        <p className="section-intro">
          Explore Coconut Earth Foundation&apos;s purpose, approach, progress, and opportunities to
          help.
        </p>
      </div>
      <ol className="mission-index-grid">
        {sections.map((page, index) => (
          <li key={page.id}>
            <Link className="mission-index-card" to={sectionPath(page.id)}>
              <span className="mission-index-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mission-index-label">
                {page.label} <span aria-hidden="true">→</span>
              </span>
              <span className="mission-index-summary">{page.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
