import { Link } from 'react-router';
import { Reveal } from '../../../components/ui/Reveal';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { StatGrid } from '../../../components/ui/StatGrid';
import type { Stat } from '../../../components/ui/StatGrid';
import { sectionPath } from '../sectionList';

const missionStats: readonly Stat[] = [
  {
    id: 'global-production',
    value: '54',
    unit: 'M',
    description:
      'tonnes of charcoal produced worldwide in 2019, up from 36 million tonnes in 1995.',
    source: 'FAO',
  },
  {
    id: 'germany-imports',
    value: '70',
    unit: '%+',
    description:
      'of the charcoal sold in Germany is imported, mainly from Poland, Ukraine, Nigeria and Paraguay.',
    source: 'WWF Germany, 2018',
  },
  {
    id: 'chaco-clearance',
    value: '30',
    unit: ' a day',
    description:
      "football pitches' worth of Paraguay's Chaco forest estimated to be cleared daily to supply Europe with charcoal.",
    source: 'Earthsight, Choice Cuts, 2017 estimate',
  },
  {
    id: 'coconut-supply',
    qualifier: 'About',
    value: '60',
    unit: 'M',
    description:
      'tonnes of coconuts grown worldwide each year, leaving hard shells that are often discarded.',
    source: 'Statista, 2019',
  },
];

export function MissionStats() {
  return (
    <section className="container section" aria-labelledby="mission-stats-title">
      <Reveal>
        <SectionHeading
          eyebrow="Why this matters"
          id="mission-stats-title"
          title="Charcoal is costing the world its forests."
        >
          Demand for charcoal keeps growing, and much of it is made from trees cut with little
          record of where they came from.
        </SectionHeading>
        <StatGrid stats={missionStats} />
        <p className="section-action">
          <Link className="text-link" to={sectionPath('why-it-matters')}>
            Read why it matters
          </Link>
        </p>
      </Reveal>
    </section>
  );
}
