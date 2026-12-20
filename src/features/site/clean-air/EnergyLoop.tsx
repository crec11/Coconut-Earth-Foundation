import { useId } from 'react';

/** Closed loop: reactor gases are burned, and their heat goes back to drying and the reactor. */
export function EnergyLoop() {
  const titleId = useId();
  return (
    <figure aria-labelledby={titleId} className="flow-figure">
      <figcaption className="chart-title" id={titleId}>
        Proposed closed-loop energy system
      </figcaption>
      <div className="energy-loop">
        <div className="flow-box flow-box-main loop-dryer">
          <span className="flow-box-title">Dryer</span>
          <span className="flow-box-detail">Removes moisture</span>
        </div>
        <span className="loop-link loop-link-heat">
          <span aria-hidden="true">←</span> <span>Heat</span>
        </span>
        <div className="flow-box flow-box-energy loop-exchanger">
          <span className="flow-box-title">Heat exchanger</span>
          <span className="flow-box-detail">Sends heat to the dryer and reactor</span>
        </div>

        <span aria-hidden="true" className="loop-arrow loop-arrow-dryer">
          ↓
        </span>
        <span aria-hidden="true" className="loop-arrow loop-arrow-exchanger">
          ↑
        </span>

        <div className="flow-box flow-box-main loop-reactor">
          <span className="flow-box-title">Reactor</span>
          <span className="flow-box-detail">Carbonizes the residue</span>
        </div>
        <span className="loop-link loop-link-gas">
          <span>Gas</span> <span aria-hidden="true">→</span>
        </span>
        <div className="flow-box flow-box-energy loop-oxidizer">
          <span className="flow-box-title">Thermal oxidizer</span>
          <span className="flow-box-detail">Burns the gases</span>
        </div>

        <span aria-hidden="true" className="loop-arrow loop-arrow-reactor">
          ↓
        </span>
        <span aria-hidden="true" className="loop-arrow loop-arrow-oxidizer">
          ↓
        </span>

        <div className="flow-box flow-box-main loop-charcoal">
          <span className="flow-box-title">Charcoal</span>
          <span className="flow-box-detail">Cooled and pressed</span>
        </div>
        <div className="flow-box flow-box-emissions loop-exhaust">
          <span className="flow-box-title">Exhaust treatment</span>
          <span className="flow-box-detail">Filters and monitoring</span>
        </div>
      </div>
      <p className="chart-note">
        Concept only. Gas routing and exhaust treatment must be engineered for the chosen equipment.
      </p>
    </figure>
  );
}
