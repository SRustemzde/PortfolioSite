import React from 'react'
import Contact from '../components/Contact'
import './ContactPage.css'

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Contact</h1>
          <p className="page-subtitle">Get in touch with me, let's develop great projects together</p>
        </div>
      </div>
      <Contact />
    </div>
  )
}

export default ContactPage