import coconutCanopy from '../../../assets/coconut-canopy.jpg';

interface DevHeroProps {
  onSeePlan: () => void;
  onSupport: () => void;
}

export function DevHero({ onSeePlan, onSupport }: DevHeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-kicker">A practical, self-funded mission</p>
        <h1 className="hero-title-long" id="hero-title">
          Most charcoal starts as a tree.
          <br />
          <span>It could start with a coconut shell.</span>
        </h1>
        <p className="hero-description">
          Coconut shells are routinely thrown away while forests are cut down for fuel. We are
          working to turn that waste into cleaner charcoal, starting in Thailand, and testing the
          results in the open so others can copy what works.
        </p>
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={onSeePlan}>
            See the plan <span aria-hidden="true">→</span>
          </button>
          <button className="secondary-button" type="button" onClick={onSupport}>
            Ways to support
          </button>
        </div>
        <p className="hero-founders">
          Founded by Captain Britt Reynolds, a San Diego-born boat captain, and Skipper Eric James
          Leitzke.
        </p>
      </div>
      <div className="hero-image">
        <img
          src={coconutCanopy}
          alt="A dense canopy of coconut palms in a tropical forest"
          fetchPriority="high"
        />
        <span className="image-caption">A model beginning in Thailand</span>
      </div>
    </section>
  );
}
