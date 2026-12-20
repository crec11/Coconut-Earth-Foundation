import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';
import { advisors, founders } from '../founders';

export function MeetTheTeamSection() {
  return (
    <>
      <SectionIntro
        eyebrow="Meet the team"
        lead="Captain Britt Reynolds and Skipper Eric James Leitzke founded Coconut Earth Foundation to reduce pressure on forests by recovering discarded coconut shells, testing soil and tree-restoration approaches, and sharing evidence that communities and businesses can adapt."
        title="The founders behind Coconut Earth Foundation."
      >
        <p className="purpose-copy">
          <strong>Initial objective.</strong> The Foundation intends to test a responsible,
          measurable model in Thailand and publish lessons that could inform local adaptation
          elsewhere.
        </p>
      </SectionIntro>
      <div className="founder-grid">
        {founders.map((founder) => (
          <article
            aria-labelledby={`${founder.id}-name`}
            className="founder-card"
            id={founder.id}
            key={founder.id}
          >
            <img
              alt={founder.photoAlt}
              height={founder.photoHeight}
              loading="lazy"
              src={founder.photo}
              width={founder.photoWidth}
            />
            <div className="founder-copy">
              <p className="eyebrow">{founder.role}</p>
              <h3 id={`${founder.id}-name`}>{founder.displayName}</h3>
              <p>{founder.bio}</p>
            </div>
          </article>
        ))}
      </div>
      <section aria-labelledby="advisors-title" className="advisors">
        <h3 className="team-subheading" id="advisors-title">
          Advisors and contributors
        </h3>
        {advisors.map((advisor) => (
          <article
            aria-labelledby={`${advisor.id}-name`}
            className="advisor-card"
            id={advisor.id}
            key={advisor.id}
          >
            <figure className="advisor-photo">
              <img
                alt={advisor.photoAlt}
                height={advisor.photoHeight}
                loading="lazy"
                src={advisor.photo}
                width={advisor.photoWidth}
              />
              {'photoCredit' in advisor ? <figcaption>{advisor.photoCredit}</figcaption> : null}
            </figure>
            <div className="advisor-copy">
              <p className="eyebrow">{advisor.role}</p>
              <h4 id={`${advisor.id}-name`}>{advisor.name}</h4>
              {advisor.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
      <p className="founder-note">
        The mission is currently self-funded. Subject to approved budgets, the majority of incoming
        support is intended to advance program work.
      </p>
      <NextPageCard
        description="The next section explains the three stages of the proposed model, beginning with local shell recovery in Thailand."
        pageId="approach"
      />
    </>
  );
}
