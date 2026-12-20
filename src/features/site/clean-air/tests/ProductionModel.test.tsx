import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ProductionModel } from '../ProductionModel';
import { calculateProduction, defaultProductionInputs } from '../productionModel';

afterEach(cleanup);

describe('calculateProduction', () => {
  it('balances the example of three plants taking 100 tonnes a day', () => {
    const results = calculateProduction(defaultProductionInputs);

    expect(results.wasteTonnes).toBe(90_000);
    expect(results.waterTonnes).toBe(13_500);
    expect(results.charcoalTonnes).toBeCloseTo(22_950);
    expect(results.otherProductsTonnes).toBeCloseTo(53_550);
    expect(Math.round(results.grossEnergyMWh)).toBe(160_038);
    expect(results.waterTonnes + results.charcoalTonnes + results.otherProductsTonnes).toBeCloseTo(
      results.wasteTonnes,
    );
  });
});

describe('ProductionModel', () => {
  it('shows the example results and updates when a slider moves', () => {
    render(<ProductionModel />);

    expect(screen.getByText('22,950')).toBeDefined();
    const reset = screen.getByRole('button', { name: 'Reset to example' });
    expect(reset.hasAttribute('disabled')).toBe(true);

    fireEvent.change(screen.getByLabelText('Number of plants'), { target: { value: '6' } });

    expect(screen.getByText('45,900')).toBeDefined();
    expect(screen.getByText('180,000')).toBeDefined();
    expect(reset.hasAttribute('disabled')).toBe(false);

    fireEvent.click(reset);
    expect(screen.getByText('22,950')).toBeDefined();
  });
});
