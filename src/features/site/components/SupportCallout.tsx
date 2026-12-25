import { ButtonLink } from '../../../components/ui/ButtonLink';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { sectionPath } from '../sectionList';

export function SupportCallout() {
  return (
    <section className="support-callout section" aria-labelledby="support-callout-title">
      <div className="container">
        <SectionHeading eyebrow="Support" id="support-callout-title" title="Help test the idea.">
          Contributions could fund pilot work, independent testing, and reporting. Please review the
          safety, evidence, and contribution considerations before committing funds.
        </SectionHeading>
        <div className="button-group">
          <ButtonLink to={sectionPath('support')}>See the funding priorities</ButtonLink>
          <ButtonLink to={sectionPath('due-diligence')} variant="secondary">
            Review due diligence
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
