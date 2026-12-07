import { useMemo } from 'react';
import Carousel from './Carousel';
import { practicalExperience } from '../data/experience';
import usePortfolioTheme from '../utils/usePortfolioTheme';
import {
  Reveal,
  SectionHeader,
  SectionTitle,
} from '../utils/motion-primitives';
import '../styles/components/experience.css';

export default function Experience() {
  const theme = usePortfolioTheme();

  const carouselItems = useMemo(() => {
    return practicalExperience.map((item) => (
      <article
        key={item.id}
        className="experience-carousel-card"
        aria-label={`${item.number} ${item.title}`}
      >
        <div className="experience-card-top">
          <span className="experience-number">{item.number}</span>
          {item.category && <span className="experience-badge">{item.category}</span>}
        </div>

        <div className="experience-content">
          <h3 className="experience-title">{item.title}</h3>
          <p className="experience-desc">{item.description}</p>
          <ul className="experience-highlights">
            {item.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </article>
    ));
  }, []);

  const themeStyles = useMemo(() => {
    return theme === 'dark'
      ? {
          '--carousel-frame': 'rgba(11, 15, 22, 0.75)',
          '--carousel-frame-edge': 'rgba(255, 255, 255, 0.08)',
          '--carousel-frame-highlight': 'rgba(255, 255, 255, 0.05)',
          '--carousel-tile': 'linear-gradient(180deg, rgba(19, 26, 38, 0.95) 0%, rgba(11, 15, 23, 0.98) 100%)',
          '--carousel-tile-edge': 'rgba(255, 255, 255, 0.08)',
          '--carousel-tile-highlight': 'rgba(77, 163, 255, 0.15)',
          '--carousel-tile-shadow': '0 12px 30px -10px rgba(0, 0, 0, 0.8)',
          '--carousel-ink': 'var(--text)',
          '--carousel-muted': 'var(--muted)',
        }
      : {
          '--carousel-frame': 'rgba(240, 244, 250, 0.85)',
          '--carousel-frame-edge': 'rgba(24, 24, 27, 0.08)',
          '--carousel-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f8fb 100%)',
          '--carousel-tile-edge': 'rgba(24, 24, 27, 0.08)',
          '--carousel-ink': 'var(--text)',
          '--carousel-muted': 'var(--muted)',
        };
  }, [theme]);

  return (
    <section
      id="experience"
      className="experience section-wrap"
      aria-labelledby="experience-heading"
    >
      <SectionHeader className="section-header">
        <SectionTitle num="05" kicker="practical experience" id="experience-heading">
          Learning by
          <br />
          <em>shipping.</em>
        </SectionTitle>
        <Reveal kind="lead" as="p" delay={0.08} className="muted">
          My experience so far is built through coursework, technical projects,
          labs, and the discipline of figuring out what happens when things do
          not work.
        </Reveal>
      </SectionHeader>

      <Reveal kind="card" className="experience-carousel-wrap" delay={0.12}>
        <div className="experience-carousel-stage">
          <Carousel
            items={carouselItems}
            baseWidth={680}
            aspectRatio={1.35}
            minCardHeight={440}
            effect="tilt"
            indicator="dots"
            frame={true}
            arrows={true}
            loop={false}
            autoplay={false}
            autoplayDelay={3000}
            pauseOnHover={false}
            theme={theme}
            style={themeStyles}
          />
        </div>
      </Reveal>
    </section>
  );
}
