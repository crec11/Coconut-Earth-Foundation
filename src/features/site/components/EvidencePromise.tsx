import { Link } from 'react-router';
import { sectionPath } from '../sectionList';

const plannedTests = [
  { id: 'heat', label: 'Heat per kilogram' },
  { id: 'burn-time', label: 'Burn time' },
  { id: 'cooking-temperature', label: 'Cooking temperature' },
  { id: 'carbon-monoxide', label: 'Carbon monoxide' },
  { id: 'fine-particles', label: 'Fine particles (PM2.5)' },
  { id: 'greenhouse-gases', label: 'Greenhouse gases' },
];

export function EvidencePromise() {
  return (
    <section className="evidence-promise" aria-labelledby="evidence-promise-title">
      <div className="evidence-copy">
        <p className="eyebrow">Our commitment</p>
        <h2 id="evidence-promise-title">We would rather prove it than claim it.</h2>
        <p>
          The Foundation intends to have independent laboratories compare coconut-shell charcoal
          with ordinary hardwood charcoal under the same conditions, and to publish the results
          whether or not they are favourable.
        </p>
      </div>
      <div className="evidence-tests">
        <h3>What will be measured</h3>
        <ul>
          {plannedTests.map((test) => (
            <li key={test.id}>{test.label}</li>
          ))}
        </ul>
        <Link className="section-link" to={sectionPath('evidence')}>
          See what the evidence shows <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
