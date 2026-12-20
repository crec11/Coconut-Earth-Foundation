import { Link } from 'react-router';
import coconutCanopy from '../../../assets/coconut-canopy.jpg';
import coconutCanopy640 from '../../../assets/coconut-canopy-640.webp';
import coconutCanopy800 from '../../../assets/coconut-canopy-800.webp';
import coconutCanopy1000 from '../../../assets/coconut-canopy-1000.webp';
import { sectionPath } from '../sectionList';

export function SiteHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-kicker">A practical, self-funded mission</p>
        <h1 className="hero-title-long" id="hero-title">
          Most charcoal starts as a tree.
          <br />
          <span>The future is coconut shells.</span>
        </h1>
        <p className="hero-description">
          Coconut shells are routinely thrown away while forests are cut down for fuel. We are
          working to turn that waste into cleaner charcoal, starting in Thailand, and testing the
          results in the open so others can copy what works.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" to={sectionPath('approach')}>
            See the plan <span aria-hidden="true">→</span>
          </Link>
          <Link className="secondary-button" to={sectionPath('support')}>
            Ways to support
          </Link>
        </div>
        <p className="hero-founders">
          Founded by Captain Britt Reynolds, a San Diego-born boat captain, and Skipper Eric James
          Leitzke.
        </p>
      </div>
      <div className="hero-image">
        <img
          src={coconutCanopy}
          srcSet={`${coconutCanopy640} 640w, ${coconutCanopy800} 800w, ${coconutCanopy1000} 1000w`}
          sizes="(max-width: 640px) calc(100vw - 1.5rem), 48vw"
          width={1000}
          height={750}
          alt="A dense canopy of coconut palms in a tropical forest"
          fetchPriority="high"
        />
        <span className="image-caption">A model beginning in Thailand</span>
      </div>
    </section>
  );
}
