import '../styles/Features.css'

export default function Features() {
  const features = [
    {
      icon: '🎨',
      title: 'Beautiful Templates',
      description: 'Choose from stunning, professionally-designed templates that make your work shine.'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance ensures your portfolio loads instantly from anywhere.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security keeps your work safe with 99.9% uptime guaranteed.'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Track visitor engagement and gain insights into how your work resonates.'
    },
    {
      icon: '🌐',
      title: 'SEO Optimized',
      description: 'Built-in SEO tools help your portfolio rank higher and reach more people.'
    },
    {
      icon: '🎯',
      title: 'Easy Customization',
      description: 'No coding required. Customize every detail with an intuitive drag-and-drop editor.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="features-header">
        <h2 className="features-title">Powerful Features</h2>
        <p className="features-subtitle">Everything you need to create an impressive online presence</p>
      </div>

      <div className="features-grid">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
            <div className="feature-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  )
}
