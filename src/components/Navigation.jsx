import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [imageError, setImageError] = useState(false)
  const location = useLocation()

  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'skills', label: 'Skills', path: '/skills' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'contact', label: 'Contact', path: '/contact' }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => {
    setIsMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const isActivePage = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname === path) return true
    return false
  }

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <Link to="/" onClick={handleNavClick}>
              <div className="logo-image">
                {!imageError && (
                  <img 
                    src="/assets/images/logo.png" 
                    alt="Suleyman Rustemzade" 
                    onError={handleImageError}
                  />
                )}
                <span className={`logo-text-fallback ${imageError ? 'show' : ''}`}>SR</span>
              </div>
              <span className="logo-full">Suleyman Rustemzade</span>
            </Link>
          </div>

          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`nav-link ${isActivePage(item.path) ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <Link
              to="/contact"
              className="nav-cta"
              onClick={handleNavClick}
            >
              Let's Work Together
            </Link>
            
            <button
              className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`nav-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>
    </>
  )
}

export default Navigation