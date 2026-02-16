import '../styles/Showcase.css'

export default function Showcase() {
  const projects = [
    {
      id: 1,
      title: 'Photography Portfolio',
      category: 'Photography',
      image: 'https://images.pexels.com/photos/132988/pexels-photo-132988.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 2,
      title: 'Digital Design Showcase',
      category: 'Design',
      image: 'https://images.pexels.com/photos/373543/phone-app-apps-application-373543.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 3,
      title: 'Creative Motion Work',
      category: 'Animation',
      image: 'https://images.pexels.com/photos/355863/pexels-photo-355863.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 4,
      title: 'Brand Identity System',
      category: 'Branding',
      image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 5,
      title: 'UI/UX Design',
      category: 'Design',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 6,
      title: 'Product Launch',
      category: 'Marketing',
      image: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ]

  return (
    <section id="showcase" className="showcase">
      <div className="showcase-header">
        <h2 className="showcase-title">Featured Work</h2>
        <p className="showcase-subtitle">Explore amazing portfolios created by our community</p>
      </div>

      <div className="showcase-grid">
        {projects.map((project, idx) => (
          <div key={project.id} className="showcase-item" style={{animationDelay: `${idx * 0.1}s`}}>
            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-overlay">
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                  <button className="project-view">View Portfolio →</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
