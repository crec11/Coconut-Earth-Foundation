import { DevHero } from './components/DevHero';
import { EvidencePromise } from './components/EvidencePromise';
import { MissionIndex } from './components/MissionIndex';
import { MissionStats } from './components/MissionStats';
import { ModelComparison } from './components/ModelComparison';

export function DevHomePage() {
  return (
    <>
      <DevHero />
      <MissionStats />
      <ModelComparison />
      <EvidencePromise />
      <MissionIndex />
    </>
  );
}
