import { useState } from 'react'
import '../styles/Header.css'

export default function Header({ scrollY }) {
  const [isOpen, setIsOpen] = useState(false)

  const isScrolled = scrollY > 10

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text">Elevate</span>
        </div>

        <nav className={`nav ${isOpen ? 'open' : ''}`}>
          <a href="#features" className="nav-link">Features</a>
          <a href="#showcase" className="nav-link">Showcase</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
          <button className="nav-cta">Get Started</button>
        </nav>

        <button
          className={`menu-toggle ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
