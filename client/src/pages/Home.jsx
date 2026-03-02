import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState, useRef } from 'react'
import PageHero from '../components/PageHero.jsx'
import { fetchEvents } from '../utils/api.js'
import { FadeIn, SlideUp, ScaleIn, StaggerContainer } from '../components/AnimatedSection.jsx'
import { SITE_NAME } from '../constants.js'

export default function Home() {
  const navigate = useNavigate()
  const heroBackdrop = 'https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1800&auto=format&fit=crop'
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    let timeoutId
    
    async function loadEvents() {
      try {
        const fetchPromise = fetchEvents()
        const timeoutPromise = new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error('Request timeout')), 8000)
        })
        
        const data = await Promise.race([fetchPromise, timeoutPromise])
        clearTimeout(timeoutId)
        
        if (isMounted) {
          if (Array.isArray(data)) {
            setEvents(data)
          } else {
            setEvents([])
          }
        }
      } catch (error) {
        clearTimeout(timeoutId)
        if (isMounted) {
          setEvents([])
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    
    loadEvents()
    return () => {
      isMounted = false
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  const sortedEvents = useMemo(() => {
    return [...events].sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [events])

  const majorEvents = useMemo(() => {
    const now = new Date()
    return sortedEvents
      .filter(e => new Date(e.date) >= now)
      .slice(0, 4)
  }, [sortedEvents])


  function formatDate(date) {
    try {
      return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    } catch {
      return date
    }
  }

  return (
    <div>
      <FadeIn>
        <PageHero 
          title={`Welcome to ${SITE_NAME}`}
          subtitle="Dedicated to Lord Vitthal and Goddess Rakhumai since 1989" 
          image={heroBackdrop}
        />
      </FadeIn>

      <SlideUp delay={200}>
        <div className="card modern-card welcome-intro card-lift">
          <div className="intro-text">
            <h2>Welcome to {SITE_NAME}</h2>
            <p>Vitthal Rakhumai Mandir in TaleKante is an active Hindu temple dedicated to Lord Vitthal and Goddess Rakhumai (Rukmini). Since 1989, we have been serving as a center of spiritual, cultural, and community life in our locality. The temple provides devotional services, hosts festivals, and is managed actively by a committee that works to maintain temple activities and welfare.</p>
            <p style={{ marginTop: '16px', fontWeight: '500', color: 'var(--primary-strong)' }}>
              📍 Located at RewaleWadi, TaleKante, Ratnagiri-415612
            </p>
          </div>
        </div>
      </SlideUp>

      {!loading && majorEvents.length > 0 && (
        <FadeIn delay={400}>
          <section className="major-events">
            <div className="section-heading">
              <div>
                <p>What's Coming</p>
                <h2>Upcoming Events</h2>
              </div>
              <Link to="/events" className="btn secondary">See All Events</Link>
            </div>
            <StaggerContainer className="major-grid" staggerDelay={150}>
              {majorEvents.map((event, index) => (
                <article key={event.id} className="major-card card-lift">
                  <div className="major-image" style={{ backgroundImage: event.image ? `url(${event.image})` : undefined }}>
                    {!event.image ? <span>No Image</span> : null}
                    <div className="major-pill">{formatDate(event.date)}</div>
                  </div>
                  <div className="major-body">
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <div className="major-actions">
                      <button className="btn secondary ripple" onClick={() => navigate(`/events/${event.id}`)}>View Details</button>
                    </div>
                  </div>
                </article>
              ))}
            </StaggerContainer>
          </section>
        </FadeIn>
      )}
    </div>
  )
}


