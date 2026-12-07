import { PanelIntro } from '../components/PanelIntro';
import { NextPageCard } from '../components/NextPageCard';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';

const labResults = [
  { id: 'calorific', test: 'Gross calorific value', result: '33.05 MJ/kg (about 7,900 kcal/kg)' },
  { id: 'fixed-carbon', test: 'Fixed carbon', result: '83.12%' },
  { id: 'volatiles', test: 'Volatile matter', result: '14.90%' },
  { id: 'ash', test: 'Ash', result: '1.98%' },
  { id: 'moisture', test: 'Total moisture', result: '5.05%' },
  { id: 'sulfur', test: 'Total sulfur', result: '0.02%' },
];

const charcoalComparison = [
  {
    id: 'coconut',
    material: 'Coconut shell',
    kiln: 'Portable steel kiln',
    fixedCarbon: '83.0%',
    ash: '1.5%',
    calorific: '30.1 MJ/kg',
  },
  {
    id: 'oak',
    material: 'Oak',
    kiln: 'Portable steel kiln',
    fixedCarbon: '81.1%',
    ash: '2.1%',
    calorific: '32.5 MJ/kg',
  },
  {
    id: 'wallaba',
    material: 'Wallaba (tropical hardwood)',
    kiln: 'Earth pit',
    fixedCarbon: '77.1%',
    ash: '1.3%',
    calorific: '35.6 MJ/kg',
  },
  {
    id: 'mixed-fines',
    material: 'Mixed tropical hardwood fines',
    kiln: 'Earth pit',
    fixedCarbon: '68.6%',
    ash: '8.9%',
    calorific: 'Not reported',
  },
];

const researchFindings = [
  {
    id: 'heating',
    text: 'Recent studies report coconut-shell charcoal heating values between about 24 and 37 MJ/kg, depending on the material and how it was carbonized.',
  },
  {
    id: 'co-korea',
    text: 'A 2020 Korean study measured 433 ppm of carbon monoxide from one coconut-shell charcoal sample against 615 ppm from a mixed-hardwood sample, although a bamboo charcoal sample performed better than both.',
  },
  {
    id: 'briquettes',
    text: 'Rice straw and coconut shell briquettes tested in Indonesia emitted far less nitrogen oxides and carbon monoxide than national limits allow.',
  },
  {
    id: 'particles',
    text: 'A 2020 study in Ghana burned raw and charred coconut husks and shells and measured fine particles (PM2.5) and carbon monoxide above the WHO 24-hour air quality guideline. Coconut-based fuel still produces smoke and needs ventilation.',
  },
];

const unproven = [
  {
    id: 'hotter',
    text: 'That coconut-shell charcoal burns hotter than hardwood charcoal. Published heating values for coconut-shell charcoal, about 24 to 37 MJ/kg, overlap with those of good hardwood charcoal, so it depends on the product.',
  },
  {
    id: 'emissions',
    text: 'That it gives off less smoke and carbon monoxide than wood charcoal. One study found less carbon monoxide than from mixed hardwood, but bamboo charcoal did better than both, and the Ghana study measured fine particles above WHO guidelines.',
  },
  {
    id: 'factory',
    text: 'That the Thailand factory runs cleanly. It is still under construction, and its gas recovery and emissions will be tested independently once it is running.',
  },
];

const plannedTests = [
  { id: 'calorific', test: 'Calorific value', shows: 'Energy contained per kilogram' },
  { id: 'quality', test: 'Fixed carbon, ash and moisture', shows: 'Fuel quality and consistency' },
  { id: 'temperature', test: 'Cooking temperature', shows: 'Real cooking heat' },
  { id: 'duration', test: 'Burn duration', shows: 'How long usable heat lasts' },
  { id: 'co', test: 'Carbon monoxide', shows: 'Harmful combustion gases' },
  { id: 'pm', test: 'Fine particles (PM2.5)', shows: 'Fine-particle pollution' },
  { id: 'ghg', test: 'Carbon dioxide and methane', shows: 'Greenhouse-gas emissions' },
  { id: 'task', test: 'Fuel per standard cooking task', shows: 'Real fuel efficiency and savings' },
];

const sources: readonly Source[] = [
  { id: 'sgs', text: 'SGS-CSTC Standards Technical Services, test report MNE181387TJ (June 2018)' },
  { id: 'fao', text: 'FAO, Industrial charcoal making: charcoal quality and typical analyses' },
  {
    id: 'korea',
    text: 'Journal of the Korean Wood Science and Technology (2020), fuel properties and air pollutants of charcoal',
  },
  {
    id: 'yerizam',
    text: 'Yerizam et al. (2014), NOx and CO emissions of rice straw, coconut shell and bio-briquette combustion',
  },
  {
    id: 'ghana',
    text: 'Energies (2020), coconut wastes as a bioresource for sustainable energy in Ghana',
  },
  {
    id: 'malaysia',
    text: 'Sains Malaysiana (2021), coconut-shell charcoal production in a downdraft reactor',
  },
  {
    id: 'kenya',
    text: 'Kenya Forest Service, KEFRI and FAO, charcoal production technologies in Kenya',
  },
  { id: 'thai-standards', text: 'Thailand industrial air emission standards' },
];

export function EvidenceSection() {
  return (
    <>
      <PanelIntro
        eyebrow="The evidence"
        title="What the research shows, and what still needs proving."
      >
        The Foundation intends to rely on measured results rather than marketing claims. This page
        sets out what independent tests and published studies show so far, and where the gaps are.
      </PanelIntro>

      <section className="content-block" aria-labelledby="lab-results-title">
        <h3 id="lab-results-title">An independent laboratory test</h3>
        <p>
          In 2018, SGS tested a sample of coconut-shell charcoal using ASTM methods. The results
          show a dense, high-carbon fuel with very little ash or sulfur.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>SGS results for one coconut-shell charcoal sample (dry basis)</caption>
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {labResults.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.test}</th>
                  <td>{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The sample was supplied by a charcoal-machinery manufacturer, and SGS notes that results
          apply only to the sample tested. It is not a test of the Foundation&apos;s own fuel.
        </p>
      </section>

      <section className="content-block" aria-labelledby="comparison-title">
        <h3 id="comparison-title">How coconut compares with wood charcoal</h3>
        <p>
          FAO data show that well-made coconut-shell charcoal is comparable to good hardwood
          charcoal. It is not automatically better, which is why like-for-like testing matters.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Typical charcoal analyses reported by FAO</caption>
            <thead>
              <tr>
                <th scope="col">Material</th>
                <th scope="col">Kiln</th>
                <th scope="col">Fixed carbon</th>
                <th scope="col">Ash</th>
                <th scope="col">Calorific value</th>
              </tr>
            </thead>
            <tbody>
              {charcoalComparison.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.material}</th>
                  <td>{row.kiln}</td>
                  <td>{row.fixedCarbon}</td>
                  <td>{row.ash}</td>
                  <td>{row.calorific}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-block" aria-labelledby="research-title">
        <h3 id="research-title">What published research suggests</h3>
        <ul className="plain-list">
          {researchFindings.map((finding) => (
            <li key={finding.id}>{finding.text}</li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="unproven-title">
        <h3 id="unproven-title">What has not been shown yet</h3>
        <p>The Foundation does not claim the following until independent testing supports it:</p>
        <ul className="plain-list">
          {unproven.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="smoke-title">
        <h3 id="smoke-title">Where the smoke goes</h3>
        <p>
          Charcoal burns with little smoke because most of the smoke is released when it is made.
          Traditional earth kilns vent those gases straight into the air. Retort kilns capture the
          gases and burn them to heat the process, which is cleaner and more efficient. The Thailand
          factory is being designed around this principle.
        </p>
        <p>
          A credible comparison has to measure emissions in three places: during manufacture, during
          cooking or heating, and across the whole lifecycle, including collection and transport.
          The factory will also need to meet Thailand&apos;s industrial limits; for biomass-fuelled
          heat sources these include 320 mg/Nm³ of particulate matter, 60 ppm of sulfur dioxide and
          200 ppm of nitrogen oxides.
        </p>
      </section>

      <section className="content-block" aria-labelledby="testing-title">
        <h3 id="testing-title">Planned independent testing</h3>
        <p>
          The Foundation intends to compare its coconut-shell charcoal with commercial hardwood lump
          charcoal and briquettes, using the same equipment, airflow and cooking loads for every
          sample, and to publish the results.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <caption>Proposed test program</caption>
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">What it shows</th>
              </tr>
            </thead>
            <tbody>
              {plannedTests.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.test}</th>
                  <td>{row.shows}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SourceList sources={sources} />

      <NextPageCard
        description="Meet the founders, Captain Britt Reynolds and Skipper Eric James Leitzke, and read the Foundation's initial objective."
        pageId="meet-the-team"
      />
    </>
  );
}
