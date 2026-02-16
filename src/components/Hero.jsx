import '../styles/Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="glow-orb glow-orb-1"></div>
        <div className="glow-orb glow-orb-2"></div>
        <div className="glow-orb glow-orb-3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            The Future of <span className="highlight">Digital Excellence</span>
          </h1>
          <p className="hero-subtitle">
            Create stunning portfolios, showcase your work, and connect with opportunities. Built for modern creators and professionals.
          </p>
          <div className="hero-ctas">
            <button className="cta-primary">Start Building</button>
            <button className="cta-secondary">Watch Demo</button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="card-mockup">
            <div className="card-header"></div>
            <div className="card-content">
              <div className="card-line"></div>
              <div className="card-line"></div>
              <div className="card-line short"></div>
            </div>
          </div>
          <div className="card-mockup card-2">
            <div className="card-header"></div>
            <div className="card-content">
              <div className="card-line"></div>
              <div className="card-line"></div>
            </div>
          </div>
          <div className="card-mockup card-3">
            <div className="card-header"></div>
            <div className="card-content">
              <div className="card-line"></div>
              <div className="card-line"></div>
              <div className="card-line"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-number">10K+</span>
          <span className="stat-label">Active Users</span>
        </div>
        <div className="stat">
          <span className="stat-number">500M+</span>
          <span className="stat-label">Views Generated</span>
        </div>
        <div className="stat">
          <span className="stat-number">99.9%</span>
          <span className="stat-label">Uptime</span>
        </div>
      </div>
    </section>
  )
}
