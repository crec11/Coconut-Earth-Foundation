import { useId } from 'react';

const stages = [
  {
    id: 'drying',
    label: 'Drying',
    range: '25–150°C',
    title: 'Moisture removal',
    detail: 'Water evaporates from the residue.',
    start: 0,
    end: 18,
  },
  {
    id: 'heating',
    label: 'Heating',
    range: '150–250°C',
    title: 'Early breakdown',
    detail: 'The plant material begins to break down.',
    start: 18,
    end: 38,
  },
  {
    id: 'pyrolysis',
    label: 'Pyrolysis',
    range: '250–400°C',
    title: 'Main carbonization',
    detail: 'Most of the gases and vapours are given off, to be captured and burned for heat.',
    start: 38,
    end: 70,
  },
  {
    id: 'finishing',
    label: 'Finishing',
    range: '400–600°C',
    title: 'Charcoal finishing',
    detail: 'Remaining volatiles are driven off, raising the share of fixed carbon.',
    start: 70,
    end: 100,
  },
];

const maxTemperature = 600;
const gridTemperatures = [600, 500, 400, 300, 200, 100, 0];

/** Illustrative temperature over time, as [time %, °C]. */
const profile: readonly [number, number][] = [
  [0, 25],
  [8, 50],
  [14, 92],
  [20, 112],
  [27, 140],
  [36, 210],
  [46, 315],
  [56, 400],
  [70, 500],
  [100, 500],
];

function toY(temperature: number) {
  return 100 - (temperature / maxTemperature) * 100;
}

/** Smooth curve through the points (Catmull-Rom converted to cubic Béziers). */
function smoothPath(points: readonly [number, number][]) {
  const scaled = points.map(([x, t]) => [x, toY(t)] as const);
  let path = `M ${scaled[0][0]} ${scaled[0][1]}`;
  for (let i = 0; i < scaled.length - 1; i += 1) {
    const p0 = scaled[Math.max(i - 1, 0)];
    const p1 = scaled[i];
    const p2 = scaled[i + 1];
    const p3 = scaled[Math.min(i + 2, scaled.length - 1)];
    // The flat finishing stage stays flat rather than overshooting.
    const tension = p1[1] === p2[1] ? 0 : 1 / 6;
    const c1 = [p1[0] + (p2[0] - p0[0]) * tension, p1[1] + (p2[1] - p0[1]) * tension];
    // Arrive level at the start of the plateau, so the curve meets it without a kink.
    const c2 =
      p2[1] === p3[1] && p1[1] !== p2[1]
        ? [p2[0] - (p2[0] - p1[0]) / 2, p2[1]]
        : [p2[0] - (p3[0] - p1[0]) * tension, p2[1] - (p3[1] - p1[1]) * tension];
    path += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return path;
}

export function TemperatureProfile() {
  const titleId = useId();
  return (
    <figure aria-labelledby={titleId} className="temperature-figure">
      <figcaption className="chart-title" id={titleId}>
        Carbonization temperature profile
      </figcaption>
      <div className="temperature-chart" aria-hidden="true">
        <div className="temperature-axis">
          {gridTemperatures.map((temperature) => (
            <span key={temperature} style={{ top: `${toY(temperature)}%` }}>
              {temperature}°
            </span>
          ))}
        </div>
        <div className="temperature-plot">
          <svg preserveAspectRatio="none" viewBox="0 0 100 100">
            {stages.map((stage) => (
              <rect
                className={`temperature-band temperature-band-${stage.id}`}
                height="100"
                key={stage.id}
                width={stage.end - stage.start}
                x={stage.start}
                y="0"
              />
            ))}
            {gridTemperatures.map((temperature) => (
              <line
                className="temperature-grid"
                key={temperature}
                vectorEffect="non-scaling-stroke"
                x1="0"
                x2="100"
                y1={toY(temperature)}
                y2={toY(temperature)}
              />
            ))}
            <path
              className="temperature-line"
              d={smoothPath(profile)}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="temperature-peak" style={{ top: `${toY(500)}%` }}>
            500°C
          </span>
        </div>
        <div className="temperature-stages">
          {stages.map((stage) => (
            <span key={stage.id} style={{ width: `${stage.end - stage.start}%` }}>
              {stage.label}
            </span>
          ))}
        </div>
      </div>
      <ol className="stage-legend">
        {stages.map((stage) => (
          <li key={stage.id}>
            <span aria-hidden="true" className={`stage-swatch temperature-band-${stage.id}`} />
            <span>
              <strong>
                {stage.label}, {stage.range}: {stage.title}.
              </strong>{' '}
              {stage.detail}
            </span>
          </li>
        ))}
      </ol>
      <p className="chart-note">
        Illustrative profile for a first trial at 500°C. Real times depend on the reactor and the
        residue.
      </p>
    </figure>
  );
}
