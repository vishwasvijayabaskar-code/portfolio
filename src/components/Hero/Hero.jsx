import HeroTitle from './HeroTitle.jsx';
import './hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__inner container">
        <HeroTitle />
        <div className="hero__sub mono">
          <span className="hero__sub-bullet">●</span>
          <span>BUILDER · 16 · CARY NC</span>
        </div>
      </div>
    </section>
  );
}
