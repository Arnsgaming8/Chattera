import '../styles/Stats.css'

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stat-item">
          <div className="stat-value">10K+</div>
          <div className="stat-text">Portfolios Created</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value">500M</div>
          <div className="stat-text">Total Views</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value">150+</div>
          <div className="stat-text">Countries</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value">4.9⭐</div>
          <div className="stat-text">User Rating</div>
        </div>
      </div>
    </section>
  )
}
