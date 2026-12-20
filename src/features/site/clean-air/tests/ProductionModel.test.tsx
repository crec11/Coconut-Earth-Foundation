import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProductionModel } from '../ProductionModel';
import { calculateProduction, defaultProductionInputs } from '../productionModel';

afterEach(cleanup);

describe('calculateProduction', () => {
  it('balances the example of three plants taking 100 tonnes a day', () => {
    const results = calculateProduction(defaultProductionInputs);

    expect(results.wasteTonnes).toBe(90_000);
    expect(results.waterTonnes).toBe(13_500);
    expect(results.wasteTonnes - results.waterTonnes).toBe(76_500);
    expect(results.charcoalTonnes).toBeCloseTo(22_950);
    expect(results.otherProductsTonnes).toBeCloseTo(53_550);
    expect(Math.round(results.grossEnergyMWh)).toBe(160_038);
    expect(results.waterTonnes + results.charcoalTonnes + results.otherProductsTonnes).toBeCloseTo(
      results.wasteTonnes,
    );
  });
});

describe('ProductionModel', () => {
  it('gives every slider a spoken value with its unit, up to its limits', () => {
    render(<ProductionModel />);
    const spoken = () =>
      screen.getAllByRole('slider').map((slider) => slider.getAttribute('aria-valuetext'));

    expect(spoken()).toEqual(['3 plants', '100 tonnes', '300 days', '15%', '30%', '6,000 kcal/kg']);
    screen
      .getAllByRole<HTMLInputElement>('slider')
      .forEach((slider) => fireEvent.change(slider, { target: { value: slider.max } }));
    expect(spoken()).toEqual([
      '10 plants',
      '300 tonnes',
      '350 days',
      '40%',
      '40%',
      '7,500 kcal/kg',
    ]);
  });

  it('announces the result once, after the slider settles', () => {
    vi.useFakeTimers();
    try {
      render(<ProductionModel />);
      const slider = screen.getByLabelText('Number of plants');
      const status = document.querySelector('[role="status"]');

      fireEvent.change(slider, { target: { value: '4' } });
      fireEvent.change(slider, { target: { value: '6' } });
      expect(status?.textContent).toBe('');
      act(() => vi.advanceTimersByTime(1000));
      expect(status?.textContent).toContain('45,900 tonnes of dry charcoal');
    } finally {
      vi.useRealTimers();
    }
  });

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
