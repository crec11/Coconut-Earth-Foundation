import { BarChart } from '../clean-air/BarChart';
import type { BarDatum } from '../clean-air/BarChart';
import '../clean-air/CleanAir.css';
import { EnergyLoop } from '../clean-air/EnergyLoop';
import { ProcessFlow } from '../clean-air/ProcessFlow';
import { ProductionModel } from '../clean-air/ProductionModel';
import { BulletList, SimpleTable } from '../clean-air/SimpleTable';
import { TemperatureProfile } from '../clean-air/TemperatureProfile';
import { Disclosure } from '../components/Disclosure';
import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';

const qualityComparison = [
  ['Heating value', '7,000–8,000 kcal/kg', '5,000–7,000 kcal/kg'],
  ['Fixed carbon', '75–90%', '55–80%'],
  ['Ash', '1–4%', '5–20%'],
  ['Density', 'High', 'Generally lower'],
  ['Burn time', 'Long', 'Generally shorter'],
  ['Supply in Thailand', 'High', 'Very high'],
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

const studyA = [
  ['Bagasse charcoal heating value', '6,668 kcal/kg'],
  ['Straw charcoal heating value', '6,070 kcal/kg'],
  ['Elemental carbon across samples', '64.91–80.93%'],
  ['Straw charcoal yield (dry basis)', '36.8%'],
];

const studyB = [
  ['Cassava rhizomes', '25.5 MJ/kg (6,095 kcal/kg)'],
  ['Cassava stalks', '24.7 MJ/kg (5,903 kcal/kg)'],
  ['Sawdust', '24.4 MJ/kg (5,831 kcal/kg)'],
  ['Sugarcane tops', '22.8 MJ/kg (5,449 kcal/kg)'],
  ['Sugarcane leaves', '21.9 MJ/kg (5,233 kcal/kg)'],
  ['Rice husks', '21.0 MJ/kg (5,019 kcal/kg)'],
  ['Eucalyptus bark', '20.0 MJ/kg (4,780 kcal/kg)'],
];

const studyC = [
  ['Sugarcane tops', '3,896 kcal/kg', '7.8%'],
  ['Secondary stalks', '3,585 kcal/kg', '6.9%'],
  ['Sugarcane leaves', '3,848 kcal/kg', '6.7%'],
];

const studyD = [
  ['Heating value', '5,838–5,905 kcal/kg'],
  ['Ash', '18.7–19.4%'],
  ['Moisture', '8–9%'],
];

const collectionSteps = [
  'Mechanical collection of discarded stalks, leaves and tops.',
  'Baling or compacting to cut transport costs.',
  'Weighing and recording every delivery.',
  'Covered regional storage.',
  'Payment to participating farmers.',
];

const preparationEquipment = [
  ['Mechanical screen', 'Removes soil and stones'],
  ['Magnetic separator', 'Removes metal'],
  ['Industrial shredder', 'Cuts stalks to size'],
  ['Vibrating screen', 'Separates oversized pieces and fines'],
  ['Enclosed conveyor', 'Moves material and contains dust'],
  ['Feed hopper', 'Keeps the reactor fed evenly'],
];

const dryingTargets = [
  ['Incoming moisture', 'Variable'],
  ['Target before carbonization', '8–15%'],
  ['Preferred first target', '10–12%'],
  ['Drying heat', 'Recovered process heat'],
  ['Backup heat', 'Approved auxiliary fuel'],
];

const productStreams = [
  'Solid charcoal.',
  'Condensable vapours: oils, tars and watery condensates.',
  'Non-condensable gases that can be burned.',
];

const carbonizationConditions = [
  ['Final temperature', '450–600°C'],
  ['First trial temperature', '500°C'],
  ['Heating rate', '5–20°C per minute'],
  ['Time in the hot zone', '30–120 minutes'],
  ['Atmosphere', 'Low oxygen'],
  ['Feed moisture', '8–15%'],
  ['Expected charcoal yield', '25–35% of dry feed'],
];

const reactorOptions = [
  ['Continuous rotary kiln', 'Very promising for mixed, variable residue'],
  ['Screw (auger) reactor', 'Promising for evenly shredded stalks'],
  ['Vertical retort', 'Possible once the residue is densified and flow-tested'],
  ['Batch retort', 'Suitable for early pilot research'],
  ['Traditional charcoal kiln', 'Not recommended'],
];

const recoveredSubstances = [
  ['Carbon monoxide', 'Burned as process fuel'],
  ['Hydrogen and methane', 'Part of the recovered fuel gas'],
  ['Organic vapours', 'Burned for heat'],
  ['Oils and tars', 'Recovered as fuel or specialist processing'],
  ['Hot exhaust gases', 'Indirect drying of the residue'],
  ['Heat from finished charcoal', 'Heat recovery'],
  ['Watery condensates', 'Treatment and possible recovery'],
];

const emissionControls = [
  'Cyclone separators remove larger particles and charcoal dust.',
  'A thermal oxidizer (secondary combustion chamber) burns off carbon monoxide, smoke and organic vapours, with the heat reused.',
  'Fabric (baghouse) filters capture fine particles, including PM2.5.',
  'Wet scrubbers, where needed, remove soluble pollutants; their water is treated.',
  'Continuous emissions monitoring, checked by independent stack tests.',
];

const emissionDesign = [
  ['Oxidizer temperature', 'About 850–1,100°C'],
  ['Time in the oxidizer', 'About 1–2 seconds'],
  ['Fabric filter particle removal', 'Potentially above 99%'],
  ['Exhaust temperature', 'Conditioned to the filter limits'],
  ['Gas leaks', 'Enclosed handling and controlled pressure'],
  ['Monitoring', 'Continuous, plus independent stack tests'],
];

const pollutants = [
  ['PM2.5', 'Lung and heart health'],
  ['PM10', 'Airborne particles'],
  ['Carbon monoxide (CO)', 'Toxic gas'],
  ['Volatile organic compounds (VOCs)', 'Air pollution and ozone'],
  ['Nitrogen oxides (NOx)', 'Smog and breathing problems'],
  ['Sulfur dioxide (SO₂)', 'Breathing problems'],
  ['Methane (CH₄)', 'Greenhouse gas'],
  ['Carbon dioxide (CO₂)', 'Greenhouse-gas accounting'],
  ['Polycyclic aromatic hydrocarbons (PAHs)', 'Hazardous organic pollutants'],
];

const productForms = [
  'Industrial charcoal briquettes.',
  'Compressed charcoal pellets.',
  'Charcoal granules.',
  'Pulverized carbon fuel.',
  'Blended coconut-shell and sugarcane charcoal.',
];

const performanceTargets = [
  ['Heating value', '5,500–7,000 kcal/kg (23–29.3 MJ/kg)'],
  ['Fixed carbon', '60–80%'],
  ['Ash', '5–20%'],
  ['Moisture', 'Below 8%'],
  ['Volatile matter', '10–25%'],
  ['Charcoal yield', '25–35%'],
];

const applications = [
  ['Industrial process heat', 'Promising'],
  ['Industrial biomass boilers', 'Depends on ash and combustion tests'],
  ['Cement production', "Depends on each plant's fuel specification"],
  ['Commercial charcoal briquettes', 'Promising'],
  ['Metallurgical reducing agent', 'Needs extensive further testing'],
  ['Activated carbon', 'A further research opportunity'],
  ['Agricultural biochar', 'Needs separate environmental and safety certification'],
];

const charcoalYields: readonly BarDatum[] = [
  { id: 'bagasse', label: 'Sugarcane bagasse', value: 26, display: '26.0%' },
  { id: 'mixture', label: 'Treated mixture', value: 31.3, display: '31.3%' },
  { id: 'straw', label: 'Sugarcane straw', value: 36.8, display: '36.8%' },
];

const circularEconomy = [
  ['Crop stalks', 'Charcoal'],
  ['Charcoal fines', 'Pressed into briquettes'],
  ['Combustible gases', 'Process heat'],
  ['Organic vapours', 'Energy recovery or separation'],
  ['Surplus heat', 'Drying the residue'],
  ['Cooling water', 'Recirculated'],
  ['Organic condensates', 'Specialist recovery or treatment'],
  ['Mineral residues', 'Industrial or farm uses, after testing'],
  ['Contaminated wastewater', 'Treated, then reused or disposed of under permit'],
];

const pilotSamples = [
  ['A', 'Bottom sugarcane stalks left in the field'],
  ['B', 'Sugarcane leaves and tops'],
  ['C', 'Sugarcane bagasse'],
  ['D', 'Mixed sugarcane harvest residue'],
  ['E', 'Coconut shells (control sample)'],
  ['F', '25% sugarcane charcoal, 75% coconut charcoal'],
  ['G', '50% sugarcane charcoal, 50% coconut charcoal'],
  ['H', '75% sugarcane charcoal, 25% coconut charcoal'],
];

const trialTemperatures = [400, 450, 500, 550, 600, 650, 700];

const pilotTests = [
  ['Gross calorific value', 'Energy content'],
  ['Fixed carbon', 'Charcoal quality'],
  ['Ash', 'Mineral contamination'],
  ['Volatile matter', 'How it burns'],
  ['Moisture', 'Finished product quality'],
  ['Sulfur and heavy metals', 'Contaminants'],
  ['Carbon monoxide', 'Combustion hazards'],
  ['PM2.5', 'Air pollution'],
  ['Charcoal yield', 'Commercial feasibility'],
  ['Burn time', 'Fuel performance'],
  ['Life-cycle emissions', 'Overall environmental benefit'],
];

const emissionsComparison = [
  'Traditional open-field burning.',
  'Controlled industrial carbonization.',
  'Transporting and processing the residue.',
  'Burning the finished charcoal.',
  'The conventional fuels the charcoal could replace.',
];

const conclusionBenefits = [
  'Less crop burning and PM2.5 pollution.',
  'Less dependence on charcoal from forests.',
  'Extra income for Thai farmers.',
  'Rural industry and jobs.',
  'Better use of renewable farm resources.',
  'Greater environmental accountability.',
];

const sources: readonly Source[] = [
  {
    id: 'cep-2022',
    text: 'Biochar production from sugarcane biomass using slow pyrolysis. Chemical Engineering and Processing – Process Intensification (2022)',
    href: 'https://doi.org/10.1016/j.cep.2022.109054',
  },
  {
    id: 'iea',
    text: 'Biomass fast pyrolysis in Thailand. IEA Bioenergy Task 34, PyNe newsletter 38',
    href: 'https://newtask34.ieabioenergy.com/wp-content/uploads/sites/18/2016/10/Pyne-Newsletter-38-FINAL.pdf',
  },
  {
    id: 'acs-2020',
    text: 'Sugarcane harvest residue components. ACS Omega (2020)',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7161045/',
  },
  {
    id: 'bagasse-2026',
    text: 'Sugarcane bagasse charcoal against Thai charcoal standards (2026)',
    href: 'https://www.sciencedirect.com/science/article/pii/S266601642600143X',
  },
  {
    id: 'brazil-1999',
    text: 'Studies of the Brazilian sugarcane bagasse carbonisation process and products properties. Biomass and Bioenergy (1999)',
    href: 'https://doi.org/10.1016/S0961-9534(99)00042-2',
  },
  {
    id: 'fao-processes',
    text: 'FAO, Carbonisation processes',
    href: 'https://www.fao.org/4/X5328e/x5328e05.htm',
  },
  {
    id: 'fao-retorts',
    text: 'FAO, Modern carbonising retort systems',
    href: 'https://www.fao.org/4/X5555E/x5555e04.htm',
  },
  {
    id: 'fao-products',
    text: 'FAO, Wood carbonisation and the products it yields',
    href: 'https://www.fao.org/4/x5555e/x5555e03.htm',
  },
  {
    id: 'epa',
    text: 'US EPA, Compilation of Air Pollutant Emission Factors (AP-42)',
    href: 'https://www.epa.gov/system/files/documents/2024-04/ap42_4thed_orig.pdf',
  },
];

export function CleanAirResearchSection() {
  return (
    <div className="clean-air-charts">
      <SectionIntro
        eyebrow="Evidence and technical process"
        lead="Published studies, some carried out in Thailand, show that sugarcane and other crop residues can be turned into charcoal with real energy value. This page sets out those results, how a plant would turn residue into industrial charcoal, and how it would keep its emissions under control."
        title="How crop waste becomes charcoal."
      />

      <section className="content-block" aria-labelledby="research-comparison-title">
        <h3 id="research-comparison-title">Sugarcane charcoal compared with coconut shell</h3>
        <SimpleTable
          caption="Indicative charcoal quality"
          columns={['Property', 'Coconut-shell charcoal', 'Sugarcane charcoal']}
          rows={qualityComparison}
        />
        <p className="table-note">
          Indicative ranges, not laboratory results. Residue that carries soil makes charcoal with
          much more ash.
        </p>
      </section>

      <section className="content-block" aria-labelledby="research-studies-title">
        <h3 id="research-studies-title">What published research shows</h3>
        <p>
          Charcoal from sugarcane residues reached about 66–84% of the heating value of the
          Foundation&apos;s coconut-shell reference sample.
        </p>
        <BarChart
          data={heatingValues}
          max={35}
          note="Heating value of the finished charcoal, dry basis. Results come from separate studies using different methods, not a side-by-side test."
          title="Reported heating values of charcoal made from crop residues"
        />
      </section>

      <Disclosure summary="The four studies">
        <article className="study">
          <h4>Study A: sugarcane slow pyrolysis (2022)</h4>
          <p>
            Published in <em>Chemical Engineering and Processing</em>. Researchers carbonized
            sugarcane bagasse and straw and assessed them as alternative fuels.
          </p>
          <SimpleTable caption="Study A results" columns={['Measure', 'Result']} rows={studyA} />
          <p className="table-note">Elemental carbon is not the same measure as fixed carbon.</p>
        </article>
        <article className="study">
          <h4>Study B: crop residues in Thailand (IEA Bioenergy)</h4>
          <p>
            Thai researchers tested several local residues. These heating values are for the char
            left over from fast pyrolysis, a process run mainly to make bio-oil, so a slow charcoal
            process could give different results.
          </p>
          <SimpleTable
            caption="Study B char heating values"
            columns={['Residue', 'Char heating value']}
            rows={studyB}
          />
        </article>
        <article className="study">
          <h4>Study C: sugarcane harvest residue (2020)</h4>
          <p>
            Published in <em>ACS Omega</em>. These are the raw residues before carbonization, on a
            dry basis. Secondary stalks are not necessarily the same as the stubble left in the
            ground.
          </p>
          <SimpleTable
            caption="Study C raw residue"
            columns={['Residue', 'Heating value', 'Ash']}
            rows={studyC}
          />
        </article>
        <article className="study">
          <h4>Study D: bagasse charcoal against Thai standards (2026)</h4>
          <p>
            This study found ash too high for cooking and grilling charcoal under Thai standards,
            which is why the Foundation will test its own product.
          </p>
          <SimpleTable caption="Study D results" columns={['Measure', 'Result']} rows={studyD} />
        </article>
      </Disclosure>

      <section className="content-block" aria-labelledby="research-process-title">
        <h3 id="research-process-title">From field to charcoal</h3>
        <p>
          Unlike open burning, controlled carbonization heats the residue with little oxygen. Most
          of it becomes charcoal, and the gases it gives off are captured and burned to heat the
          process. What sets the Foundation&apos;s plants apart is combining carbonization,
          by-product recovery, heat recycling and emissions treatment in one process.
        </p>
        <ProcessFlow />
      </section>

      <Disclosure summary="Stages 1 to 3: collect, clean and dry">
        <p>
          <strong>Collection.</strong> Agreements with farmers, cooperatives and sugar mills would
          cover:
        </p>
        <BulletList items={collectionSteps} />
        <p>
          Sugarcane regrows from its roots (ratooning), so collection must leave the productive
          roots and stalk bases undamaged.
        </p>
        <p>
          <strong>Cleaning.</strong> Soil, sand and stones must come out first, because
          carbonization concentrates them in the charcoal as ash. Dry cleaning is preferred, to save
          water and drying energy. Shredding to roughly 10–50 mm will be tested, depending on the
          reactor.
        </p>
        <SimpleTable
          caption="Preparation equipment"
          columns={['Equipment', 'Purpose']}
          rows={preparationEquipment}
        />
        <p>
          <strong>Drying.</strong> Residue moisture varies with weather and storage, and wet feed
          wastes energy. Heat recovered from carbonization would run the dryers.
        </p>
        <SimpleTable
          caption="Drying targets"
          columns={['Setting', 'Target']}
          rows={dryingTargets}
        />
      </Disclosure>

      <Disclosure summary="Stage 4: carbonization">
        <p>
          The recommended technology is slow pyrolysis in a continuous, enclosed reactor. It
          produces three streams:
        </p>
        <BulletList items={productStreams} />
        <SimpleTable
          caption="Pilot carbonization conditions"
          columns={['Setting', 'Range to test']}
          rows={carbonizationConditions}
        />
        <p>
          Research on bagasse found 475–500°C suitable for fuel charcoal, with yields of 23–28%.
          Higher temperatures raise fixed carbon but lower the yield.
        </p>
        <TemperatureProfile />
      </Disclosure>

      <Disclosure summary="Stage 5: choosing the reactor">
        <SimpleTable
          caption="Reactor options for sugarcane residue"
          columns={['Technology', 'Suitability']}
          rows={reactorOptions}
        />
        <p>
          Continuous rotary kilns and screw-fed reactors are the priority, because sugarcane residue
          is fibrous, irregular and less dense than coconut shell.
        </p>
      </Disclosure>

      <section className="content-block" aria-labelledby="research-energy-title">
        <h3 id="research-energy-title">Gas recovery and energy recycling</h3>
        <p>
          The gases and vapours given off during carbonization hold a lot of energy. Capturing them
          is one of the most important features of the Foundation&apos;s plant design.
        </p>
        <SimpleTable
          caption="What can be recovered"
          columns={['Substance', 'Use']}
          rows={recoveredSubstances}
        />
        <EnergyLoop />
        <p>
          A study of bagasse carbonization found the recovered gases and condensates held 1.6–1.8
          times the heat the process needed, so a plant could largely heat itself. It would still
          need electricity and start-up energy, and surplus heat could go to crop drying, hot water
          or electricity.
        </p>
      </section>

      <section className="content-block" aria-labelledby="research-emissions-title">
        <h3 id="research-emissions-title">Emissions control</h3>
        <p>
          The aim is to cut air pollution, not move it from the fields to a factory chimney, so
          emissions control is built into the process.
        </p>
        <BulletList items={emissionControls} />
        <SimpleTable
          caption="Emissions-control design"
          columns={['Setting', 'Typical value']}
          rows={emissionDesign}
        />
        <SimpleTable
          caption="Pollutants to monitor"
          columns={['Pollutant', 'Concern']}
          rows={pollutants}
        />
        <p>
          US EPA guidance names secondary combustion and fabric filters as effective controls for
          charcoal making, and notes that continuous production is easier to control than batch
          production. The Foundation intends to publish its independently verified emissions
          results.
        </p>
      </section>

      <section className="content-block" aria-labelledby="research-finishing-title">
        <h3 id="research-finishing-title">Cooling and finishing</h3>
        <p>
          Fresh charcoal is hot enough to catch fire in air, so it is cooled in enclosed chambers,
          with temperature monitoring, carbon monoxide detectors, fire protection and automatic
          shutdown. Sugarcane charcoal is lighter and more crumbly than coconut-shell charcoal, so
          it would be crushed, screened, mixed with a binder where needed and pressed into:
        </p>
        <BulletList items={productForms} />
        <p>Fines from production would go into briquettes instead of being thrown away.</p>
      </section>

      <section className="content-block" aria-labelledby="research-performance-title">
        <h3 id="research-performance-title">Expected charcoal performance</h3>
        <SimpleTable
          caption="Preliminary targets for sugarcane charcoal"
          columns={['Property', 'Target']}
          rows={performanceTargets}
        />
        <p>
          The main challenge is ash, not heating value. Sugarcane contains silica, potassium and
          other minerals that can cause slagging, fouling and corrosion in some boilers, so tests
          will also cover ash melting temperature, chlorine, alkali metals and sulfur.
        </p>
        <SimpleTable
          caption="Industrial uses"
          columns={['Use', 'Suitability']}
          rows={applications}
        />
      </section>

      <section className="content-block" aria-labelledby="research-model-title">
        <h3 id="research-model-title">What a network of plants could produce</h3>
        <BarChart
          data={charcoalYields}
          max={40}
          note="Slow pyrolysis at 450°C, as a share of dry feed, from Study A. The model below uses 30% as a conservative starting point."
          title="Charcoal yield from sugarcane residues"
        />
        <p className="model-lead">
          Move the sliders to see how much residue a group of plants could take in, and how much
          charcoal it could make. The starting example is three plants each receiving 100 tonnes a
          day.
        </p>
        <ProductionModel />
        <p className="table-note">
          An illustration, not a forecast. It leaves out processing losses, binder and moisture in
          the finished product, and the heat figure is not the same as electricity.
        </p>
      </section>

      <section className="content-block" aria-labelledby="research-circular-title">
        <h3 id="research-circular-title">Using every by-product</h3>
        <p>
          The Foundation aims to recover as much material and energy as possible, which would set
          its plants apart from ordinary charcoal factories.
        </p>
        <SimpleTable
          caption="By-products and how they are used"
          columns={['By-product', 'Use']}
          rows={circularEconomy}
        />
      </section>

      <section className="content-block" aria-labelledby="research-pilot-title">
        <h3 id="research-pilot-title">The proposed pilot study</h3>
        <p>
          Before building at scale, an accredited laboratory would carbonize real Thai residues side
          by side, with coconut shell as the control.
        </p>
        <SimpleTable
          caption="Samples to test"
          columns={['Sample', 'Material']}
          rows={pilotSamples}
        />
        <p className="trial-heading">Each residue would be carbonized at seven temperatures:</p>
        <ul aria-label="Trial temperatures" className="chip-list">
          {trialTemperatures.map((temperature) => (
            <li key={temperature}>{temperature}°C</li>
          ))}
        </ul>
        <p className="table-note">Blends F to H would be mixed after carbonization.</p>
        <SimpleTable
          caption="Laboratory tests"
          columns={['Test', 'What it shows']}
          rows={pilotTests}
        />
        <p>
          The pilot would also compare total emissions, and find how much residue can be removed
          without harming soil or future harvests. The emissions comparison would cover:
        </p>
        <BulletList items={emissionsComparison} ordered />
      </section>

      <section className="content-block" aria-labelledby="research-conclusion-title">
        <h3 id="research-conclusion-title">Conclusion for the government proposal</h3>
        <p>
          Published research shows sugarcane residues can be turned into charcoal worth about
          5,200–6,700 kcal/kg, while recovering much of the process energy. The Foundation proposes
          a network of controlled carbonization plants across Thailand that gives farmers a paid
          alternative to burning, and could bring:
        </p>
        <BulletList items={conclusionBenefits} />
        <p className="callout-note">
          This is an agricultural waste and clean-air program that also makes valuable products, not
          simply a charcoal factory.
        </p>
        <p>
          The next engineering study will measure charcoal from the bottom stalks themselves, which
          the published studies did not test, and confirm Thailand&apos;s industrial emission limits
          for the plants.
        </p>
      </section>

      <SourceList sources={sources} />

      <NextPageCard
        description="The impact section outlines proposed measures and the verification needed to support future claims."
        pageId="impact"
      />
    </div>
  );
}
