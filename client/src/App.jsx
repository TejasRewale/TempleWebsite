import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { fetchTemples, getActiveTempleSlug, setActiveTempleSlug } from './utils/api.js'
import { SITE_NAME } from './constants.js'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [temples, setTemples] = useState([])
  const [activeTemple, setActiveTemple] = useState(null)

  // Header name: use your temple name (SITE_NAME). Replace "Default Temple" with SITE_NAME.
  const headerName = useMemo(() => {
    if (!activeTemple || !temples.length) return SITE_NAME
    const t = temples.find((temple) => temple.slug === activeTemple)
    const name = t ? t.name : ''
    return (name === 'Default Temple' || !name) ? SITE_NAME : name
  }, [activeTemple, temples])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      
      setScrollProgress(scrollPercent)
      setScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let mounted = true
    fetchTemples(false)
      .then((data) => {
        if (!mounted) return
        const list = Array.isArray(data) ? data : []
        setTemples(list)
        
        if (list.length > 0) {
          const storedSlug = getActiveTempleSlug()
          let found = list.find((t) => t.slug === storedSlug)
          if (!found) found = list[0]
          if (found) {
            setActiveTemple(found.slug)
            setActiveTempleSlug(found.slug)
          }
        }
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (activeTemple && temples.length > 0) {
      const found = temples.find((t) => t.slug === activeTemple)
      if (found) {
        setActiveTempleSlug(found.slug)
      } else {
        const firstTemple = temples[0]
        setActiveTemple(firstTemple.slug)
        setActiveTempleSlug(firstTemple.slug)
      }
    }
  }, [activeTemple, temples])

  // Close mobile menu when clicking outside or on a link
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && !e.target.closest('.nav') && !e.target.closest('.mobile-menu')) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [mobileMenuOpen])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const location = useLocation()
  const isSuperAdmin = location.pathname === '/super-admin'

  return (
    <div className="app">
      {!isSuperAdmin && (
        <div className="scroll-indicator" style={{ width: `${scrollProgress}%` }} />
      )}
      {!isSuperAdmin && (
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav">
          <div className="brand">
            <img 
              src="/images/b1.jpg" 
              alt="Temple Emblem" 
              style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '12px',
                objectFit: 'cover',
                boxShadow: '0 12px 18px rgba(15,23,42,0.25)',
                border: '2px solid rgba(255,255,255,0.8)'
              }} 
            />
            <span>{headerName}</span>
          </div>

          {/* Temple Switcher (multi-website) */}
          {temples.length > 1 && activeTemple && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <select
                value={activeTemple}
                onChange={(e) => setActiveTemple(e.target.value)}
                style={{
                  padding: '10px 12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(251,191,36,0.35)',
                  background: 'rgba(18,7,3,0.75)',
                  color: 'rgba(229,231,235,0.95)',
                  minWidth: '200px',
                }}
              >
                {temples.map((t) => (
                  <option key={t._id} value={t.slug} style={{ color: '#111' }}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          {/* Desktop Navigation */}
          <div className="links desktop-links">
            <NavLink to="/donation">Donation</NavLink>
            <NavLink to="/events">Events</NavLink>
            <div className="nav-dropdown">
              <button className="drop-trigger" type="button">
                About ▾
              </button>
              <div className="dropdown-menu">
                <span className="dropdown-menu-label">About</span>
                <NavLink to="/about/temple" data-icon="🛕">About the Temple</NavLink>
                <NavLink to="/about/shree-idol" data-icon="🙏">Shree Idol</NavLink>
                <NavLink to="/about/pooja-details" data-icon="🪔">Pooja Details</NavLink>
                <NavLink to="/about/temple-schedule" data-icon="🕒">Temple Schedule</NavLink>
                <NavLink to="/committee" data-icon="👥">Committee</NavLink>
              </div>
            </div>
            <NavLink to="/contact">Contact</NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            type="button"
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </nav>

        {/* Mobile Menu */}
          <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            <NavLink to="/donation" onClick={closeMobileMenu}>Donation</NavLink>
            <NavLink to="/events" onClick={closeMobileMenu}>Events</NavLink>
            <div className="mobile-dropdown">
              <button 
                className="mobile-drop-trigger" 
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  const dropdown = e.currentTarget.nextElementSibling
                  dropdown?.classList.toggle('open')
                }}
              >
                About ▾
              </button>
              <div className="mobile-dropdown-menu">
                <span className="dropdown-menu-label">About</span>
                <NavLink to="/about/temple" data-icon="🛕" onClick={closeMobileMenu}>About the Temple</NavLink>
                <NavLink to="/about/shree-idol" data-icon="🙏" onClick={closeMobileMenu}>Shree Idol</NavLink>
                <NavLink to="/about/pooja-details" data-icon="🪔" onClick={closeMobileMenu}>Pooja Details</NavLink>
                <NavLink to="/about/temple-schedule" data-icon="🕒" onClick={closeMobileMenu}>Temple Schedule</NavLink>
                <NavLink to="/committee" data-icon="👥" onClick={closeMobileMenu}>Committee</NavLink>
              </div>
            </div>
            <NavLink to="/contact" onClick={closeMobileMenu}>Contact</NavLink>
          </div>
        </div>
      </header>
      )}
      <main className={isSuperAdmin ? 'content content-super-admin' : 'content'}>
        <Outlet />
      </main>
      {!isSuperAdmin && (
        <footer className="site-footer">
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span>© {new Date().getFullYear()} {SITE_NAME}, TaleKante</span>
          </div>
        </footer>
      )}
    </div>
  )
}



