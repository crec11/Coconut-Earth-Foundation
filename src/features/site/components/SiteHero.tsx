import roots480Avif from '../../../assets/coconut-earth-roots-480.avif';
import roots768Avif from '../../../assets/coconut-earth-roots-768.avif';
import roots1086Avif from '../../../assets/coconut-earth-roots-1086.avif';
import roots480 from '../../../assets/coconut-earth-roots-480.webp';
import roots768 from '../../../assets/coconut-earth-roots-768.webp';
import roots1086 from '../../../assets/coconut-earth-roots-1086.webp';
import rootsOriginal from '../../../assets/coconut-earth-roots-original.jpeg';
import { ButtonLink } from '../../../components/ui/ButtonLink';
import { sectionPath } from '../sectionList';

const imageSizes = '(max-width: 799px) calc(100vw - 2.75rem), 44vw';

export function SiteHero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-panel" data-theme="dark">
        <div className="hero-copy">
          <p className="eyebrow">A practical, self-funded mission</p>
          <h1 id="hero-title">
            Change begins at the <em>roots.</em>
          </h1>
          <p className="lead">Most charcoal starts as a tree. The future is coconut&nbsp;shells.</p>
          <p className="muted">
            We&apos;re working to turn discarded coconut shells into an alternative to hardwood
            charcoal, starting in Thailand. Protecting forests, exploring cleaner fuel and sharing
            what we learn.
          </p>
          <div className="button-group">
            <ButtonLink to={sectionPath('approach')}>Explore our approach</ButtonLink>
            <ButtonLink to={sectionPath('support')} variant="secondary">
              Ways to support
            </ButtonLink>
          </div>
          <p className="caption">
            Founded by Captain Britt Reynolds, a San Diego-born boat captain, and Skipper Eric James
            Leitzke.
          </p>
        </div>
        <figure className="hero-image">
          <picture>
            <source
              sizes={imageSizes}
              srcSet={`${roots480Avif} 480w, ${roots768Avif} 768w, ${roots1086Avif} 1086w`}
              type="image/avif"
            />
            <source
              sizes={imageSizes}
              srcSet={`${roots480} 480w, ${roots768} 768w, ${roots1086} 1086w`}
              type="image/webp"
            />
            <img
              alt="Illustration of a person in a straw hat meditating between two coconut palms, with coloured lights along the body and glowing golden roots joining the trees underground"
              fetchPriority="high"
              height={1448}
              src={rootsOriginal}
              width={1086}
            />
          </picture>
          <figcaption>Everything is connected.</figcaption>
        </figure>
      </div>
    </section>
  );
}
