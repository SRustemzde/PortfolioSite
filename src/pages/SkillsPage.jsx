import React from 'react'
import Skills from '../components/Skills'
import './SkillsPage.css'

const SkillsPage = () => {
  return (
    <div className="skills-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Skills</h1>
          <p className="page-subtitle">Technical skills I possess and my areas of expertise</p>
        </div>
      </div>
      <Skills />
    </div>
  )
}

export default SkillsPage