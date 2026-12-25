import { Link } from 'react-router';
import { Reveal } from '../../../components/ui/Reveal';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { sectionPath } from '../sectionList';

interface ModelStep {
  id: string;
  title: string;
  detail: string;
}

interface ModelRow {
  id: string;
  label: string;
  status: string;
  steps: ModelStep[];
}

const modelRows: ModelRow[] = [
  {
    id: 'today',
    label: 'Common practice today',
    status: 'Current',
    steps: [
      { id: 'felled', title: 'A tree is felled', detail: 'Often with no record of where it grew.' },
      {
        id: 'earth-kiln',
        title: 'Burned in an open earth kiln',
        detail: 'Smoke vents straight into the air.',
      },
      {
        id: 'untraced',
        title: 'Sold with little traceability',
        detail: 'Buyers rarely know the source.',
      },
    ],
  },
  {
    id: 'proposed',
    label: 'The model we are building',
    status: 'Proposed',
    steps: [
      {
        id: 'collected',
        title: 'Discarded shells are collected',
        detail: 'Weighed, paid for and recorded locally.',
      },
      {
        id: 'retort',
        title: 'Carbonized in a sealed retort',
        detail: 'Designed to capture process gases for reuse.',
      },
      {
        id: 'traceable',
        title: 'Traceable fuel',
        detail: 'Sourcing and test results published.',
      },
    ],
  },
];

export function ModelComparison() {
  return (
    <section className="container section" aria-labelledby="model-comparison-title">
      <Reveal>
        <SectionHeading
          eyebrow="The idea"
          id="model-comparison-title"
          title="From felled trees to recovered shells."
        >
          The aim is to keep trees standing by making charcoal from a waste stream instead.
        </SectionHeading>
        <div className="comparison">
          {modelRows.map((row) => (
            <article
              className={
                row.id === 'proposed' ? 'comparison-column card-sage' : 'comparison-column'
              }
              key={row.id}
            >
              <header className="comparison-header">
                <h3>{row.label}</h3>
                <span className="status">{row.status}</span>
              </header>
              <ol className="comparison-steps">
                {row.steps.map((step) => (
                  <li key={step.id}>
                    <p className="comparison-step-title">{step.title}</p>
                    <p className="muted">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="section-action flow">
          <p className="caption">
            The proposed model is a design, not yet an operating process. The eco-factory in
            Thailand is being built and is not yet producing charcoal.
          </p>
          <Link className="text-link" to={sectionPath('approach')}>
            Read how the model would work
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
