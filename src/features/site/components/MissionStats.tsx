import { Link } from 'react-router';
import { sectionPath } from '../sectionList';

const missionStats = [
  {
    id: 'global-production',
    value: '54M tonnes',
    description: 'of charcoal produced worldwide in 2019, up from 36 million tonnes in 1995.',
    source: 'FAO',
  },
  {
    id: 'germany-imports',
    value: '70%+',
    description:
      'of the charcoal sold in Germany is imported, mainly from Poland, Ukraine, Nigeria and Paraguay.',
    source: 'WWF Germany, 2018',
  },
  {
    id: 'chaco-clearance',
    value: '30 a day',
    description:
      "football pitches' worth of Paraguay's Chaco forest estimated to be cleared daily to supply Europe with charcoal.",
    source: 'Earthsight, Choice Cuts, 2017 estimate',
  },
  {
    id: 'coconut-supply',
    value: '~60M tonnes',
    description:
      'of coconuts grown worldwide each year, leaving hard shells that are often discarded.',
    source: 'Statista, 2019',
  },
];

export function MissionStats() {
  return (
    <section className="mission-stats" aria-labelledby="mission-stats-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Why this matters</p>
          <h2 id="mission-stats-title">Charcoal is costing the world its forests.</h2>
        </div>
        <p className="section-intro">
          Demand for charcoal keeps growing, and much of it is made from trees cut with little
          record of where they came from.
        </p>
      </div>
      <ul className="stat-grid">
        {missionStats.map((stat) => (
          <li className="stat-card" key={stat.id}>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-description">{stat.description}</p>
            <p className="stat-source">Source: {stat.source}</p>
          </li>
        ))}
      </ul>
      <Link className="section-link" to={sectionPath('why-it-matters')}>
        Read why it matters <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
