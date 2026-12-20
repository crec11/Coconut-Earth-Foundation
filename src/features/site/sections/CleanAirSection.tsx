import { BarChart } from '../clean-air/BarChart';
import type { BarDatum } from '../clean-air/BarChart';
import '../clean-air/CleanAir.css';
import { EnergyLoop } from '../clean-air/EnergyLoop';
import { ProcessFlow } from '../clean-air/ProcessFlow';
import { ProductionModel } from '../clean-air/ProductionModel';
import { TemperatureProfile } from '../clean-air/TemperatureProfile';
import { Disclosure } from '../components/Disclosure';
import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';

const objectives = [
  { id: 'burning', text: 'Reduce open-field burning of crop residues after harvest.' },
  { id: 'air', text: 'Reduce the fine-particle pollution (PM2.5) that burning adds to the air.' },
  {
    id: 'income',
    text: 'Pay farmers for surplus residues, so collection pays better than burning.',
  },
  { id: 'trees', text: 'Turn the residues into charcoal products that do not come from trees.' },
  { id: 'jobs', text: 'Create jobs in rural collection centres and processing plants.' },
];

const materials = [
  { id: 'cane-stalks', material: 'Sugarcane stalk residue', source: 'Harvested sugarcane fields' },
  { id: 'cane-leaves', material: 'Sugarcane leaves and tops', source: 'Left after harvest' },
  { id: 'bagasse', material: 'Sugarcane bagasse', source: 'Sugar mills' },
  { id: 'coconut', material: 'Coconut shells', source: 'Coconut processors and communities' },
  { id: 'corn', material: 'Corn stalks and cobs', source: 'Harvested cornfields' },
  { id: 'rice', material: 'Rice husks and straw', source: 'Rice farms and mills' },
  { id: 'cassava', material: 'Cassava stalks', source: 'Farming communities' },
];

const heatingValues: readonly BarDatum[] = [
  {
    id: 'coconut',
    label: 'Coconut shell (reference)',
    value: 33.1,
    display: '33.1 MJ/kg · 7,899 kcal',
    reference: true,
  },
  { id: 'bagasse', label: 'Sugarcane bagasse', value: 27.9, display: '27.9 MJ/kg · 6,668 kcal' },
  { id: 'straw', label: 'Sugarcane straw', value: 25.4, display: '25.4 MJ/kg · 6,070 kcal' },
  { id: 'cassava', label: 'Cassava stalks', value: 24.7, display: '24.7 MJ/kg · 5,903 kcal' },
  { id: 'tops', label: 'Sugarcane tops', value: 22.8, display: '22.8 MJ/kg · 5,449 kcal' },
  { id: 'leaves', label: 'Sugarcane leaves', value: 21.9, display: '21.9 MJ/kg · 5,233 kcal' },
  { id: 'rice', label: 'Rice husks', value: 21.0, display: '21.0 MJ/kg · 5,019 kcal' },
];

const charcoalYields: readonly BarDatum[] = [
  { id: 'bagasse', label: 'Sugarcane bagasse', value: 26, display: '26.0%' },
  { id: 'mixture', label: 'Treated mixture', value: 31.3, display: '31.3%' },
  { id: 'straw', label: 'Sugarcane straw', value: 36.8, display: '36.8%' },
];

const pilotSamples = [
  { id: 'a', sample: 'A', material: 'Bottom sugarcane stalks left in the field' },
  { id: 'b', sample: 'B', material: 'Sugarcane leaves and tops' },
  { id: 'c', sample: 'C', material: 'Sugarcane bagasse' },
  { id: 'd', sample: 'D', material: 'Mixed sugarcane harvest residue' },
  { id: 'e', sample: 'E', material: 'Coconut shells (control sample)' },
  { id: 'f', sample: 'F', material: '25% sugarcane charcoal, 75% coconut charcoal' },
  { id: 'g', sample: 'G', material: '50% sugarcane charcoal, 50% coconut charcoal' },
  { id: 'h', sample: 'H', material: '75% sugarcane charcoal, 25% coconut charcoal' },
];

const trialTemperatures = [400, 450, 500, 550, 600, 650, 700];

const processSteps = [
  {
    id: 'collect',
    text: 'Collect: bale surplus stalks, leaves and tops, weigh them on arrival and store them under cover. Collection must leave the roots that regrow next season (ratoons) undamaged.',
  },
  {
    id: 'clean',
    text: 'Clean and shred: screen out soil and stones, remove metal, and shred the stalks to an even size. Soil left in the feed ends up as ash in the charcoal.',
  },
  {
    id: 'dry',
    text: 'Dry: bring moisture down to about 10–12%, ideally using heat recovered from the carbonization stage.',
  },
  {
    id: 'carbonize',
    text: 'Carbonize: heat the residue in a sealed, low-oxygen reactor (slow pyrolysis), so that it turns to charcoal instead of burning away.',
  },
  {
    id: 'recover',
    text: 'Recover gases: burn the gases and vapours given off to heat the reactor and dryer, instead of venting them as smoke.',
  },
  {
    id: 'cool',
    text: 'Cool: cool the hot charcoal in enclosed chambers, as it can catch fire on contact with air.',
  },
  {
    id: 'finish',
    text: 'Finish: crush, screen and press the charcoal into briquettes or pellets, then test each batch.',
  },
];

const carbonizationConditions = [
  { id: 'temperature', parameter: 'Final temperature', value: '450–600°C (first trials at 500°C)' },
  { id: 'heating', parameter: 'Heating rate', value: '5–20°C per minute' },
  { id: 'residence', parameter: 'Time in the hot zone', value: '30–120 minutes' },
  { id: 'moisture', parameter: 'Feed moisture', value: '8–15%' },
  { id: 'yield', parameter: 'Expected charcoal yield', value: '25–35% of dry feed' },
];

const emissionControls = [
  {
    id: 'cyclone',
    text: 'Cyclone separators to remove larger particles and charcoal dust.',
  },
  {
    id: 'oxidizer',
    text: 'A thermal oxidizer or secondary combustion chamber to burn off carbon monoxide, smoke and organic vapours, with the heat reused.',
  },
  {
    id: 'baghouse',
    text: 'Fabric (baghouse) filters to capture fine particles, including PM2.5.',
  },
  {
    id: 'scrubber',
    text: 'Wet scrubbers where needed, with the scrubber water treated before reuse or disposal.',
  },
  {
    id: 'monitoring',
    text: 'Continuous emissions monitoring, checked by independent stack tests.',
  },
];

const phases = [
  {
    number: '01',
    title: 'Research',
    description:
      'Map residue supply by province, test local residues in an accredited laboratory, and consult government agencies.',
  },
  {
    number: '02',
    title: 'Pilot',
    description:
      'Run collection and processing in one farming region and measure the environmental, farming and financial results.',
  },
  {
    number: '03',
    title: 'Regional',
    description:
      'If the pilot succeeds, widen the collection network and add more controlled plants.',
  },
  {
    number: '04',
    title: 'National',
    description:
      'Build a coordinated recovery network with government agencies, farming communities and partners.',
  },
];

const partners = [
  {
    id: 'mnre',
    agency: 'Ministry of Natural Resources and Environment',
    role: 'Environmental policy',
  },
  {
    id: 'pcd',
    agency: 'Pollution Control Department',
    role: 'PM2.5 data and emissions monitoring',
  },
  {
    id: 'moac',
    agency: 'Ministry of Agriculture and Cooperatives',
    role: 'Farmer participation',
  },
  {
    id: 'ocsb',
    agency: 'Office of the Cane and Sugar Board',
    role: 'Sugarcane statistics and industry partners',
  },
  {
    id: 'doae',
    agency: 'Department of Agricultural Extension',
    role: 'Regional collection programs',
  },
  {
    id: 'diw',
    agency: 'Department of Industrial Works',
    role: 'Factory licensing and emissions compliance',
  },
  {
    id: 'tgo',
    agency: 'Thailand Greenhouse Gas Management Organization',
    role: 'Carbon accounting',
  },
  { id: 'boi', agency: 'Board of Investment', role: 'Investment incentives' },
  { id: 'energy', agency: 'Ministry of Energy', role: 'Energy recovery research' },
];

const measures = [
  { id: 'tonnes', text: 'Tonnes of crop residue collected.' },
  { id: 'burning', text: 'Open-field burning avoided, estimated from the residue collected.' },
  { id: 'farmers', text: 'Farmers taking part, and the income paid to them.' },
  { id: 'jobs', text: 'Jobs created.' },
  { id: 'charcoal', text: 'Charcoal produced, and the wood charcoal it could replace.' },
  {
    id: 'emissions',
    text: 'Air pollutant and greenhouse-gas reductions, counted only once independently verified.',
  },
];

const unproven = [
  {
    id: 'stalks',
    text: 'How good charcoal from the bottom stalks left in the field would be. The published studies tested bagasse, straw, leaves and tops, not these stalks.',
  },
  {
    id: 'ash',
    text: 'That ash can be kept low enough. A 2026 study found 19% ash in bagasse charcoal, too high for Thai cooking-charcoal standards.',
  },
  {
    id: 'net-emissions',
    text: 'That the whole system, including collection, transport and processing, cuts emissions compared with burning in the field.',
  },
  {
    id: 'soil',
    text: 'How much residue can be removed without harming soil health or the next harvest.',
  },
];

const sources: readonly Source[] = [
  {
    id: 'cep-2022',
    text: 'Chemical Engineering and Processing – Process Intensification (2022), biochar production from sugarcane biomass using slow pyrolysis',
  },
  {
    id: 'iea',
    text: 'IEA Bioenergy Task 34, biomass carbonization research in Thailand',
  },
  {
    id: 'acs-2020',
    text: 'ACS Omega (2020), properties of sugarcane harvest residue components',
  },
  {
    id: 'bagasse-2026',
    text: 'Study of sugarcane bagasse charcoal against Thai charcoal standards (2026)',
  },
  {
    id: 'brazil-1999',
    text: 'Studies of the Brazilian sugarcane bagasse carbonisation process and products properties (1999)',
  },
  { id: 'fao', text: 'FAO, Carbonisation processes and modern carbonising retort systems' },
  {
    id: 'epa',
    text: 'US EPA, Compilation of Air Pollutant Emission Factors (AP-42), charcoal manufacturing',
  },
];

export function CleanAirSection() {
  return (
    <div className="clean-air-charts">
      <SectionIntro
        eyebrow="A proposed third program"
        lead="After each harvest, Thai farmers burn large quantities of sugarcane leaves, stalks and other crop residues, adding to the country's seasonal PM2.5 pollution. The Foundation proposes to collect these residues and turn them into charcoal in controlled plants, and to offer the program to the Government of Thailand as part of the solution."
        title="Recovering crop waste instead of burning it."
      >
        <p className="callout-note">
          This is a preliminary proposal. It has not been agreed with the Thai government, and its
          figures still need independent research, feasibility studies and regulatory approval.
        </p>
      </SectionIntro>

      <section className="content-block" aria-labelledby="clean-air-goals-title">
        <h3 id="clean-air-goals-title">What the program aims to do</h3>
        <p>
          The program would sit alongside the Foundation&apos;s coconut-shell recovery and
          tree-planting work. Together they would protect existing forests, plant new trees and cut
          the burning that pollutes Thailand&apos;s air.
        </p>
        <ul className="plain-list">
          {objectives.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="clean-air-materials-title">
        <h3 id="clean-air-materials-title">Residues to study</h3>
        <p>
          Only surplus residue would be collected: material that can be removed without harming soil
          fertility, erosion protection or the next crop.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Candidate crop residues</caption>
            <thead>
              <tr>
                <th scope="col">Residue</th>
                <th scope="col">Where it comes from</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.material}</th>
                  <td>{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-block" aria-labelledby="clean-air-research-title">
        <h3 id="clean-air-research-title">What published research shows</h3>
        <p>
          Studies, some carried out in Thailand, have turned sugarcane and other crop residues into
          charcoal with a useful heating value, roughly two-thirds to four-fifths that of the
          coconut-shell reference sample.
        </p>
        <BarChart
          data={heatingValues}
          max={35}
          note="Heating value of the finished charcoal, dry basis. Results come from separate studies using different methods, not a side-by-side test. The main drawback reported for sugarcane charcoal is high ash, not low heat."
          title="Reported heating values of charcoal made from crop residues"
        />
        <BarChart
          data={charcoalYields}
          max={40}
          note="Slow pyrolysis at 450°C, as a share of dry feed, from one 2022 study."
          title="Charcoal yield from sugarcane residues"
        />
      </section>

      <Disclosure summary="From field to charcoal">
        <p>
          Unlike open burning, controlled carbonization heats the residue with little oxygen. Most
          of it becomes charcoal, and the gases it gives off can be burned to heat the process.
        </p>
        <ProcessFlow />
        <ol className="plain-list">
          {processSteps.map((step) => (
            <li key={step.id}>{step.text}</li>
          ))}
        </ol>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Proposed pilot carbonization conditions</caption>
            <thead>
              <tr>
                <th scope="col">Setting</th>
                <th scope="col">Range to test</th>
              </tr>
            </thead>
            <tbody>
              {carbonizationConditions.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.parameter}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          These are ranges for pilot trials, not settings certified for the Foundation&apos;s
          equipment. Continuous rotary kilns and screw-fed reactors look best suited to fibrous,
          irregular residue like sugarcane.
        </p>
        <TemperatureProfile />
      </Disclosure>

      <Disclosure summary="Keeping the smoke out of the air">
        <p>
          The aim is to cut air pollution, not move it from the fields to a factory chimney. Each
          plant would include:
        </p>
        <ul className="plain-list">
          {emissionControls.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
        <p>
          A 1999 study of bagasse carbonization found the recovered gases and vapours held more
          energy than the process needed, so a plant could largely heat itself. It would still need
          electricity and start-up fuel. Plants would also have to meet Thailand&apos;s industrial
          emission limits.
        </p>
        <EnergyLoop />
      </Disclosure>

      <section className="content-block" aria-labelledby="clean-air-model-title">
        <h3 id="clean-air-model-title">What a network of plants could produce</h3>
        <p>
          Move the sliders to see how much residue a group of plants could take in, and how much
          charcoal it could make. The starting example is three plants each receiving 100 tonnes a
          day.
        </p>
        <ProductionModel />
        <p className="table-note">
          An illustration, not a forecast. It leaves out processing losses, binder and moisture in
          the finished product, and the heat figure is not the same as electricity that could be
          generated.
        </p>
      </section>

      <section className="content-block" aria-labelledby="clean-air-pilot-title">
        <h3 id="clean-air-pilot-title">The proposed pilot study</h3>
        <p>
          Before building at scale, the Foundation would have an accredited laboratory carbonize
          real Thai residues side by side, with coconut shell as the control, and compare yield,
          heating value, fixed carbon, ash, emissions and cost.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Samples to test</caption>
            <thead>
              <tr>
                <th scope="col">Sample</th>
                <th scope="col">Material</th>
              </tr>
            </thead>
            <tbody>
              {pilotSamples.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.sample}</th>
                  <td>{row.material}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="trial-heading">Each residue would be carbonized at seven temperatures:</p>
        <ul className="trial-temperatures" aria-label="Trial temperatures">
          {trialTemperatures.map((temperature) => (
            <li key={temperature}>{temperature}°C</li>
          ))}
        </ul>
        <p className="table-note">
          Blends F to H would be mixed after carbonization and tested separately.
        </p>
      </section>

      <section className="content-block" aria-labelledby="clean-air-phases-title">
        <h3 id="clean-air-phases-title">How the program would grow</h3>
        <p>Each phase would begin only once the one before it has shown results.</p>
        <div className="step-grid step-grid-four">
          {phases.map((phase) => (
            <article className="step-card" key={phase.number}>
              <p className="step-number">{phase.number}</p>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-block" aria-labelledby="clean-air-government-title">
        <h3 id="clean-air-government-title">Working with the Thai government</h3>
        <p>
          The Foundation would welcome cooperation on residue and burning data, access to farming
          cooperatives, permits, plant locations, farmer payments, research funding and independent
          monitoring. Agencies it plans to approach include:
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Potential government partners</caption>
            <thead>
              <tr>
                <th scope="col">Agency</th>
                <th scope="col">Possible role</th>
              </tr>
            </thead>
            <tbody>
              {partners.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.agency}</th>
                  <td>{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-block" aria-labelledby="clean-air-measures-title">
        <h3 id="clean-air-measures-title">What would be measured</h3>
        <ul className="plain-list">
          {measures.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="clean-air-unproven-title">
        <h3 id="clean-air-unproven-title">What still needs proving</h3>
        <ul className="plain-list">
          {unproven.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </section>

      <SourceList sources={sources} />

      <NextPageCard
        description="The impact section outlines proposed measures and the verification needed to support future claims."
        pageId="impact"
      />
    </div>
  );
}
