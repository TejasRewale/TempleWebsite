import { useEffect, useRef } from 'react'

const DEFAULT_BG = '/images/b1.jpg'

export default function PageHero({ title, subtitle, image }) {
  const heroImage = image || DEFAULT_BG
  const heroRef = useRef(null)
  
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * 0.5
        heroRef.current.style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <div className="page-hero">
      <div 
        ref={heroRef}
        className="page-hero-backdrop parallax-element"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(251, 191, 36, 0.85) 0%, rgba(249, 115, 22, 0.8) 100%), linear-gradient(120deg, rgba(220, 38, 38, 0.3), rgba(251, 191, 36, 0.4)), url(${heroImage})`,
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="page-hero-content">
          <h1 style={{ animation: 'fadeIn 1s ease' }}>{title}</h1>
          {subtitle && <p style={{ animation: 'fadeIn 1.2s ease' }}>{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}

