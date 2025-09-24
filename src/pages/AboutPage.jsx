import React from 'react'
import About from '../components/About'
import './AboutPage.css'

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">About Me</h1>
          <p className="page-subtitle">Get to know me better</p>
        </div>
      </div>
      <About />
    </div>
  )
}

export default AboutPage