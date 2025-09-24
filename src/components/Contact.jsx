import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      alert('Your message has been sent successfully! I will get back to you as soon as possible.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      info: 'suleymanrustemzade00@gmail.com',
      link: 'mailto:suleymanrustemzade00@gmail.com'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      info: '+90 555 123 4567',
      link: 'tel:+905551234567'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      info: 'Isparta, Turkey',
      link: '#'
    }
  ]

  const socialLinks = [
    {
      icon: "fab fa-github",
      name: "GitHub",
      url: "https://github.com/SRustemzde",
    },
    {
      icon: "fab fa-linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/suleyman-rustemzade-b491682ba",
    },
    //    {
    //      icon: "fab fa-twitter",
    //      name: "Twitter",
    //      url: "https://twitter.com",
    //    },
    {
      icon: "fab fa-instagram",
      name: "Instagram",
      url: "https://instagram.com/rstemzde",
    },
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
          <div className="section-line"></div>
          <p className="section-subtitle">
            You can use the form below to contact me or reach me through my social media accounts
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="contact-items">
              {contactInfo.map((item, index) => (
                <a key={index} href={item.link} className="contact-item">
                  <div className="contact-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.info}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="social-links">
              <h4>Social Media</h4>
              <div className="social-grid">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h3>Send Message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 ByRustemzade. All rights reserved.</p>
          <p>Made with ❤️</p>
        </div>
      </footer>
    </section>
  )
}

export default Contact