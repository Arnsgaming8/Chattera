import '../styles/Testimonials.css'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Anderson',
      role: 'Photographer',
      text: 'Elevate transformed how I present my work. The platform is intuitive and beautiful.',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Creative Director',
      text: 'Finally, a portfolio platform that matches my creative vision. Highly recommended!',
      rating: 5
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Graphic Designer',
      text: 'The customization options are endless. My portfolio has never looked better.',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-header">
        <h2 className="testimonials-title">What People Say</h2>
        <p className="testimonials-subtitle">Trusted by creators and professionals worldwide</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, idx) => (
          <div key={testimonial.id} className="testimonial-card" style={{animationDelay: `${idx * 0.15}s`}}>
            <div className="testimonial-stars">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="star">⭐</span>
              ))}
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">{testimonial.name.charAt(0)}</div>
              <div className="author-info">
                <p className="author-name">{testimonial.name}</p>
                <p className="author-role">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
