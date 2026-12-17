import { ArrowRight, ShieldCheck } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="badge">
          <ShieldCheck size={16} />
          Irish Visa Decision Tracker
        </div>

        <h1>
          Track Your Ireland Visa
          <span> Decision Easily.</span>
        </h1>

        <p>
          Check published Irish visa decisions using your
          application number. Find available approval and
          refusal information in one place.
        </p>

        <a href="#checker" className="hero-button">
          Check Your Status
          <ArrowRight size={18} />
        </a>

        <div className="hero-note">
          <ShieldCheck size={16} />
          Based on publicly available visa decision records
        </div>

      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="ireland-icon">🇮🇪</div>

          <h2>Ireland</h2>
          <p>Visa Decision Portal</p>

          <div className="visual-line"></div>

          <div className="visual-status">
            <span className="status-dot"></span>
            Decision Lookup
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;