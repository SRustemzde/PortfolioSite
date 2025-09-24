import React, { useState } from 'react'
import './Projects.css'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Netflix Clone App',
      description: 'A modern Netflix clone application with authentication, movie browsing, and video streaming features.',
      category: 'web',
      technologies: ['React', 'JavaScript', 'CSS', 'API Integration'],
      image: 'netflix-clone.jpg',
      githubLink: 'https://github.com/SRustemzde/netflixcloneapp',
      liveLink: 'https://github.com/SRustemzde/netflixcloneapp',
      featured: true
    },
    {
      id: 2,
      title: 'To-Do List App',
      description: 'Interactive task management application built with vanilla JavaScript featuring add, edit, delete, and local storage functionality.',
      category: 'web',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
      image: 'todo-app.jpg',
      githubLink: 'https://github.com/SRustemzde/To-Do-List-App-with-JavaScript',
      liveLink: 'https://github.com/SRustemzde/To-Do-List-App-with-JavaScript',
      featured: true
    },
    {
      id: 3,
      title: 'Weather App',
      description: 'Real-time weather application with location-based forecasts and interactive user interface.',
      category: 'web',
      technologies: ['JavaScript', 'Weather API', 'HTML', 'CSS'],
      image: 'weather-app.jpg',
      githubLink: 'https://github.com/SRustemzde/Weather-App-with-JavaScript',
      liveLink: 'https://github.com/SRustemzde/Weather-App-with-JavaScript',
      featured: true
    },
    {
      id: 4,
      title: 'Recipe App',
      description: 'Recipe discovery application with search functionality, ingredient lists, and cooking instructions.',
      category: 'web',
      technologies: ['JavaScript', 'Recipe API', 'HTML', 'CSS'],
      image: 'recipe-app.jpg',
      githubLink: 'https://github.com/SRustemzde/Recipe-App-JS',
      liveLink: 'https://github.com/SRustemzde/Recipe-App-JS',
      featured: true
    }
  ]

  const filterCategories = [
    { key: 'all', label: 'All' },
    { key: 'web', label: 'Web' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'ai', label: 'AI/ML' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <div className="section-line"></div>
          <p className="section-subtitle">
            Recent projects and work I have developed
          </p>
        </div>

        <div className="filter-tabs">
          {filterCategories.map(category => (
            <button
              key={category.key}
              className={`filter-btn ${activeFilter === category.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image">
                <img src={`/assets/images/${project.image}`} alt={project.title} />
                <div className="image-placeholder" style={{display: 'none'}}>
                  <i className="fas fa-image"></i>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.githubLink} className="project-link" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-github"></i>
                    </a>
                    <a href={project.liveLink} className="project-link" target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  </div>
                </div>
                {project.featured && <div className="featured-badge">Featured</div>}
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p>You can visit my GitHub profile for more projects</p>
          <a href="https://github.com" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects