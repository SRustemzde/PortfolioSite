import React from 'react'
import './About.css'

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Hello! I'm Süleyman, a passionate Full Stack Developer and UI/UX Designer. 
              I love bringing together creativity and functionality in the world of technology.
            </p>
            
            <p className="about-description">
              Using modern web technologies, I develop visually impressive and performant web applications 
              that prioritize user experience. I aim to learn new things and improve myself with every project.
            </p>
            
            <div className="about-stats">
              <div className="stat">
                <h3>50+</h3>
                <p>Completed Projects</p>
              </div>
              <div className="stat">
                <h3>3+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h3>25+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
            
            <div className="about-interests">
              <h3>My Interests</h3>
              <div className="interests-grid">
                <div className="interest-item">
                  <i className="fas fa-code"></i>
                  <span>Web Development</span>
                </div>
                <div className="interest-item">
                  <i className="fas fa-mobile-alt"></i>
                  <span>Mobile App</span>
                </div>
                <div className="interest-item">
                  <i className="fas fa-paint-brush"></i>
                  <span>UI/UX Design</span>
                </div>
                <div className="interest-item">
                  <i className="fas fa-database"></i>
                  <span>Database</span>
                </div>
                <div className="interest-item">
                  <i className="fas fa-headset"></i>
                  <span>Help Desk Specialist</span>
                </div>
                <div className="interest-item">
                  <i className="fas fa-shield-alt"></i>
                  <span>Cybersecurity</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-container">
              <div className="image-placeholder">
                <i className="fas fa-user"></i>
              </div>
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About