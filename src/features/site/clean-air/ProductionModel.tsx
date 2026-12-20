import { useId, useState } from 'react';
import { calculateProduction, defaultProductionInputs, formatNumber } from './productionModel';
import type { ProductionInputs } from './productionModel';

interface SliderSpec {
  key: keyof ProductionInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
}

const sliders: readonly SliderSpec[] = [
  {
    key: 'facilities',
    label: 'Number of plants',
    min: 1,
    max: 10,
    step: 1,
    format: (value) => String(value),
  },
  {
    key: 'tonnesPerDay',
    label: 'Residue received per plant per day',
    min: 20,
    max: 300,
    step: 10,
    format: (value) => `${value} tonnes`,
  },
  {
    key: 'operatingDays',
    label: 'Operating days per year',
    min: 200,
    max: 350,
    step: 10,
    format: (value) => String(value),
  },
  {
    key: 'moisturePercent',
    label: 'Moisture in incoming residue',
    min: 5,
    max: 40,
    step: 1,
    format: (value) => `${value}%`,
  },
  {
    key: 'yieldPercent',
    label: 'Charcoal yield (dry basis)',
    min: 20,
    max: 40,
    step: 1,
    format: (value) => `${value}%`,
  },
  {
    key: 'calorificKcalPerKg',
    label: 'Charcoal heating value',
    min: 4500,
    max: 7500,
    step: 100,
    format: (value) => `${formatNumber(value)} kcal/kg`,
  },
];

export function ProductionModel() {
  const [inputs, setInputs] = useState<ProductionInputs>(defaultProductionInputs);
  const idPrefix = useId();
  const results = calculateProduction(inputs);

  const balance = [
    {
      id: 'charcoal',
      label: 'Dry charcoal',
      tonnes: results.charcoalTonnes,
      className: 'balance-charcoal',
    },
    {
      id: 'water',
      label: 'Water driven off in drying',
      tonnes: results.waterTonnes,
      className: 'balance-water',
    },
    {
      id: 'other',
      label: 'Gases, vapours and oils',
      tonnes: results.otherProductsTonnes,
      className: 'balance-other',
    },
  ];

  const stats = [
    {
      id: 'waste',
      label: 'Crop residue collected',
      value: results.wasteTonnes,
      unit: 'tonnes/year',
    },
    {
      id: 'charcoal',
      label: 'Dry charcoal produced',
      value: results.charcoalTonnes,
      unit: 'tonnes/year',
    },
    {
      id: 'water',
      label: 'Water removed in drying',
      value: results.waterTonnes,
      unit: 'tonnes/year',
    },
    {
      id: 'energy',
      label: 'Heat energy in the charcoal',
      value: results.grossEnergyMWh,
      unit: 'MWh/year',
    },
  ];

  return (
    <div className="production-model">
      <div className="model-controls">
        {sliders.map((slider) => {
          const inputId = `${idPrefix}-${slider.key}`;
          const value = inputs[slider.key];
          return (
            <div className="model-control" key={slider.key}>
              <div className="model-control-label">
                <label htmlFor={inputId}>{slider.label}</label>
                <output htmlFor={inputId}>{slider.format(value)}</output>
              </div>
              <input
                id={inputId}
                max={slider.max}
                min={slider.min}
                onChange={(event) =>
                  setInputs((current) => ({
                    ...current,
                    [slider.key]: Number(event.target.value),
                  }))
                }
                step={slider.step}
                type="range"
                value={value}
              />
            </div>
          );
        })}
        <button
          className="text-button model-reset"
          disabled={Object.entries(defaultProductionInputs).every(
            ([key, value]) => inputs[key as keyof ProductionInputs] === value,
          )}
          onClick={() => setInputs(defaultProductionInputs)}
          type="button"
        >
          Reset to example
        </button>
      </div>

      <div className="model-results" aria-live="polite">
        <dl className="model-stats">
          {stats.map((stat) => (
            <div className="model-stat" key={stat.id}>
              <dt>{stat.label}</dt>
              <dd>
                <span className="model-stat-value">{formatNumber(stat.value)}</span>{' '}
                <span className="model-stat-unit">{stat.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="model-balance">
          <p className="model-balance-title">Where each year&apos;s residue goes</p>
          <div aria-hidden="true" className="balance-bar">
            {balance.map((part) => (
              <span
                className={`balance-segment ${part.className}`}
                key={part.id}
                style={{ flexGrow: part.tonnes }}
                title={`${part.label}: ${formatNumber(part.tonnes)} t`}
              />
            ))}
          </div>
          <ul className="chart-legend">
            {balance.map((part) => (
              <li key={part.id}>
                <span aria-hidden="true" className={`legend-swatch ${part.className}`} />
                <span className="legend-label">{part.label}</span>
                <span className="legend-value">{formatNumber(part.tonnes)} t</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
