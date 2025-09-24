import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/cfDB2V8q-pU?autoplay=1&mute=1&loop=1&playlist=cfDB2V8q-pU&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Background Video"
        ></iframe>
        <div className="video-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="greeting">Hello, I'm</span>
            <span className="name">Suleyman Rustemzade</span>
          </h1>
          <p className="hero-subtitle">Full Stack Developer & UI/UX Designer</p>
          <p className="hero-description">
            "Genius is 1% talent and 99% hard work."~Albert
            Einstein
          </p>
          <div className="hero-buttons">
            <a href="/projects" className="btn btn-primary">
              View My Projects
            </a>
            <a href="/contact" className="btn btn-secondary">
              Contact
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow">
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </section>
  );
}

export default Hero