export interface ProductionInputs {
  facilities: number;
  tonnesPerDay: number;
  operatingDays: number;
  /** Incoming moisture, wet basis, as a percentage. */
  moisturePercent: number;
  /** Charcoal yield as a percentage of dry feed. */
  yieldPercent: number;
  calorificKcalPerKg: number;
}

export interface ProductionResults {
  wasteTonnes: number;
  waterTonnes: number;
  charcoalTonnes: number;
  otherProductsTonnes: number;
  grossEnergyMWh: number;
}

const kilojoulesPerKcal = 4.184;
const kilojoulesPerMWh = 3_600_000;

export const defaultProductionInputs: ProductionInputs = {
  facilities: 3,
  tonnesPerDay: 100,
  operatingDays: 300,
  moisturePercent: 15,
  yieldPercent: 30,
  calorificKcalPerKg: 6000,
};

/** Illustrative mass and energy balance, before processing losses and binder additions. */
export function calculateProduction(inputs: ProductionInputs): ProductionResults {
  const wasteTonnes = inputs.facilities * inputs.tonnesPerDay * inputs.operatingDays;
  const waterTonnes = wasteTonnes * (inputs.moisturePercent / 100);
  const dryTonnes = wasteTonnes - waterTonnes;
  const charcoalTonnes = dryTonnes * (inputs.yieldPercent / 100);
  const grossEnergyMWh =
    (charcoalTonnes * 1000 * inputs.calorificKcalPerKg * kilojoulesPerKcal) / kilojoulesPerMWh;

  return {
    wasteTonnes,
    waterTonnes,
    charcoalTonnes,
    otherProductsTonnes: dryTonnes - charcoalTonnes,
    grossEnergyMWh,
  };
}

/** Fixed locale so the pre-rendered HTML matches what the browser renders. */
export function formatNumber(value: number) {
  return Math.round(value).toLocaleString('en-US');
}
