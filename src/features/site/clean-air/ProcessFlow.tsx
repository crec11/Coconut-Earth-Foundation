import { useId } from 'react';

const mainSteps = [
  {
    id: 'collect',
    title: 'Collect crop residue',
    detail: 'Sugarcane stalks and other surplus residue',
  },
  { id: 'clean', title: 'Clean and shred', detail: 'Remove soil, stones and metal' },
  { id: 'dry', title: 'Dry', detail: 'Using recovered heat' },
  { id: 'carbonize', title: 'Carbonize', detail: 'Sealed, low-oxygen reactor' },
  { id: 'cool', title: 'Cool', detail: 'Enclosed, to stop the charcoal igniting' },
  { id: 'press', title: 'Crush and press', detail: 'Briquettes, pellets or industrial fuel' },
  { id: 'test', title: 'Test and distribute', detail: 'Every batch checked before sale' },
];

/** The production line, with the gas-recovery and emissions loop beside it. */
export function ProcessFlow() {
  const titleId = useId();
  return (
    <figure aria-labelledby={titleId} className="flow-figure">
      <figcaption className="chart-title" id={titleId}>
        How a plant would work
      </figcaption>
      <div className="process-flow">
        <ol className="flow-main" aria-label="Production steps">
          {mainSteps.map((step) => (
            <li className="flow-box flow-box-main" key={step.id}>
              <span className="flow-box-title">{step.title}</span>
              <span className="flow-box-detail">{step.detail}</span>
            </li>
          ))}
        </ol>
        <span aria-hidden="true" className="flow-link flow-link-heat">
          ←
        </span>
        <span aria-hidden="true" className="flow-link flow-link-gas">
          →
        </span>
        <ul className="flow-side" aria-label="Gas recovery and emissions loop">
          <li className="flow-box flow-box-energy flow-side-heat">
            <span className="flow-box-title">Heat recovery</span>
            <span className="flow-box-detail">Heats the dryer</span>
          </li>
          <li className="flow-box flow-box-energy flow-side-gas">
            <span className="flow-box-title">Gas and vapour capture</span>
            <span className="flow-box-detail">From the reactor, burned for heat</span>
          </li>
          <li className="flow-box flow-box-emissions flow-side-emissions">
            <span className="flow-box-title">Emissions treatment</span>
            <span className="flow-box-detail">Oxidizer and filters</span>
          </li>
          <li className="flow-exhaust">Monitored exhaust</li>
        </ul>
      </div>
      <p className="chart-note">Concept only, not an engineering design.</p>
    </figure>
  );
}
