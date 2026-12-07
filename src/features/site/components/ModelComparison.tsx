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
        detail: 'Process gases captured for reuse, subject to testing.',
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
    <section className="model-comparison" aria-labelledby="model-comparison-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The idea</p>
          <h2 id="model-comparison-title">From felled trees to recovered shells.</h2>
        </div>
        <p className="section-intro">
          The aim is to keep trees standing by making charcoal from a waste stream instead.
        </p>
      </div>
      <div className="model-rows">
        {modelRows.map((row) => (
          <article className={`model-row model-row-${row.id}`} key={row.id}>
            <header className="model-row-header">
              <h3>{row.label}</h3>
              <span className="model-status">{row.status}</span>
            </header>
            <ol className="model-steps">
              {row.steps.map((step) => (
                <li className="model-step" key={step.id}>
                  <p className="model-step-title">{step.title}</p>
                  <p className="model-step-detail">{step.detail}</p>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
