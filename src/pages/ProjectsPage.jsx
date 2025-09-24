import React from 'react'
import Projects from '../components/Projects'
import './ProjectsPage.css'

const ProjectsPage = () => {
  return (
    <div className="projects-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Projects</h1>
          <p className="page-subtitle">Projects and works I have developed</p>
        </div>
      </div>
      <Projects />
    </div>
  )
}

export default ProjectsPage