import { Link } from 'react-router';
import detail640Avif from '../../../assets/coconut-earth-roots-detail-640.avif';
import detail1086Avif from '../../../assets/coconut-earth-roots-detail-1086.avif';
import detail640 from '../../../assets/coconut-earth-roots-detail-640.webp';
import detail1086 from '../../../assets/coconut-earth-roots-detail-1086.webp';
import { useParallax } from '../../../hooks/useParallax';
import { sectionPath } from '../sectionList';

const imageSizes = '(max-width: 799px) 100vw, 55vw';

/** Full-width band that joins waste, forests and air, beside the roots of the hero artwork. */
export function RootsConnection() {
  // Keep in step with the spare height of .roots-image picture in Site.css.
  const imageRef = useParallax<HTMLElement>(16);

  return (
    <section className="roots" aria-labelledby="roots-title" data-theme="dark">
      <div className="roots-copy flow">
        <p className="eyebrow">Waste, forests and air</p>
        <h2 id="roots-title">Everything is connected.</h2>
        <p>
          Coconut shells are routinely thrown away while forests are cut down for fuel. How charcoal
          is made also affects the air people breathe.
        </p>
        <p>
          We are working to turn that waste into charcoal, starting in Thailand, and testing the
          results in the open so others can copy what works.
        </p>
        <Link className="text-link" to={sectionPath('clean-air')}>
          Read the clean air proposal
        </Link>
      </div>
      <div className="roots-image">
        <picture ref={imageRef}>
          <source
            sizes={imageSizes}
            srcSet={`${detail640Avif} 640w, ${detail1086Avif} 1086w`}
            type="image/avif"
          />
          {/* Decorative: the hero shows and describes the whole picture. */}
          <img
            alt=""
            height={648}
            loading="lazy"
            sizes={imageSizes}
            src={detail1086}
            srcSet={`${detail640} 640w, ${detail1086} 1086w`}
            width={1086}
          />
        </picture>
      </div>
    </section>
  );
}
