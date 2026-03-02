import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { fetchEvents, IMAGE_BASE } from '../utils/api.js'
import { FadeIn, SlideUp } from '../components/AnimatedSection.jsx'

export default function Events() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all') // all, upcoming, past
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    let timeoutId
    
    async function loadEvents() {
      try {
        const fetchPromise = fetchEvents().catch(() => [])
        
        const timeoutPromise = new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error('Request timeout')), 8000)
        })
        
        const data = await Promise.race([fetchPromise, timeoutPromise])
        clearTimeout(timeoutId)
        
        if (isMounted) {
          const eventsData = Array.isArray(data) ? data : []
          setEvents(eventsData.map(event => ({
            ...event,
            id: event._id || event.id,
          })))
        }
      } catch (err) {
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
    if (!events || events.length === 0) return []
    return [...events].sort((a, b) => {
      const dateA = a.date ? new Date(a.date) : new Date(0)
      const dateB = b.date ? new Date(b.date) : new Date(0)
      return dateA - dateB
    })
  }, [events])

  const filtered = useMemo(() => {
    if (!sortedEvents || sortedEvents.length === 0) return []
    
    const now = new Date()
    let filtered = sortedEvents

    // Apply date filter
    if (filter === 'upcoming') {
      filtered = filtered.filter(e => {
        if (!e.date) return false
        const eventDate = new Date(e.date)
        return !isNaN(eventDate.getTime()) && eventDate >= now
      })
    } else if (filter === 'past') {
      filtered = filtered.filter(e => {
        if (!e.date) return false
        const eventDate = new Date(e.date)
        return !isNaN(eventDate.getTime()) && eventDate < now
      })
    }

    // Apply search query
    const q = query.trim().toLowerCase()
    if (q) {
      filtered = filtered.filter(e => {
        const title = e.title?.toLowerCase() || ''
        const summary = e.summary?.toLowerCase() || ''
        return title.includes(q) || summary.includes(q)
      })
    }

    return filtered
  }, [sortedEvents, query, filter])

  function formatDate(date) {
    try {
      return new Date(date).toLocaleDateString('en-US', { 
        weekday: 'long',
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
      })
    } catch {
      return date
    }
  }

  const upcomingCount = sortedEvents.filter(e => {
    if (!e.date) return false
    const eventDate = new Date(e.date)
    return !isNaN(eventDate.getTime()) && eventDate >= new Date()
  }).length
  
  const pastCount = sortedEvents.filter(e => {
    if (!e.date) return false
    const eventDate = new Date(e.date)
    return !isNaN(eventDate.getTime()) && eventDate < new Date()
  }).length

  return (
    <div>
      <FadeIn>
        <PageHero 
          title="Vitthal Rakhumai Mandir Events" 
          subtitle="Discover all our upcoming festivals and celebrations" 
          image="https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1800&auto=format&fit=crop"
        />
      </FadeIn>

      <SlideUp delay={200}>
        <div className="card modern-card card-lift">
          <div className="search" role="search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events by name or description..."
              aria-label="Search events"
            />
          </div>

          <div className="filter-tabs">
            <button 
              className={`filter-tab ripple ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Events ({sortedEvents.length})
            </button>
            <button 
              className={`filter-tab ripple ${filter === 'upcoming' ? 'active' : ''}`}
              onClick={() => setFilter('upcoming')}
            >
              Upcoming ({upcomingCount})
            </button>
            <button 
              className={`filter-tab ripple ${filter === 'past' ? 'active' : ''}`}
              onClick={() => setFilter('past')}
            >
              Past Events ({pastCount})
            </button>
          </div>
        </div>
      </SlideUp>

      <SlideUp delay={400}>
        <div className="card modern-card card-lift">
          <h2 className="section-heading">
            {filter === 'upcoming' ? 'Upcoming Events' : 
             filter === 'past' ? 'Past Events' : 
             'All Events'}
            {!loading && filtered.length > 0 && (
              <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: 'var(--muted)' }}>
                ({filtered.length} {filtered.length === 1 ? 'event' : 'events'})
              </span>
            )}
          </h2>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
              <div className="loading-spinner" style={{ margin: '0 auto 16px' }}></div>
              <p>Loading events...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>📅</div>
              <p style={{ margin: 0, fontSize: '1rem' }}>
                {query ? `No events match "${query}"` : events.length === 0 
                  ? 'No events yet' 
                  : `No ${filter === 'all' ? '' : filter} events available`}
              </p>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>
                {events.length === 0 
                  ? 'Events will appear here once added' 
                  : 'Try changing your filter or search'}
              </p>
              {query && (
                <button className="btn secondary" onClick={() => setQuery('')} style={{ marginTop: '1rem' }}>
                  Clear Search
                </button>
              )}
              {filter !== 'all' && (
                <button className="btn secondary" onClick={() => setFilter('all')} style={{ marginTop: '1rem', marginLeft: '0.5rem' }}>
                  Show All Events
                </button>
              )}
            </div>
          ) : (
            <div className="grid events-grid">
              {filtered.map((e, index) => {
                const isPast = e.date ? new Date(e.date) < new Date() : false
                let imageUrl = null
                if (e.image) {
                  if (e.image.startsWith('/uploads/')) {
                    imageUrl = `${IMAGE_BASE}${e.image}`
                  } else if (e.image.startsWith('http://') || e.image.startsWith('https://')) {
                    imageUrl = e.image
                  } else {
                    imageUrl = `${IMAGE_BASE}/${e.image.replace(/^\//, '')}`
                  }
                }
                return (
                  <div
                    key={e.id || e._id || index}
                    className={`card modern-card event-card card-lift ${isPast ? 'past-event' : ''}`}
                  >
                    <div
                      className="event-image"
                      style={{
                        backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
                        backgroundColor: imageUrl ? undefined : 'var(--bg-accent)',
                        backgroundSize: imageUrl ? 'cover' : undefined,
                        backgroundPosition: imageUrl ? 'center' : undefined,
                      }}
                    >
                      {!imageUrl && <span className="event-image-placeholder">Event Image</span>}
                      {isPast && <div className="past-badge">Past Event</div>}
                    </div>
                    <div className="event-content">
                      <h3>{e.title || 'Untitled Event'}</h3>
                      {e.date && (
                        <p className="event-date">
                          📅 {formatDate(e.date)}
                        </p>
                      )}
                      {(e.summary || e.details) && (
                        <p className="event-summary">{e.summary || (typeof e.details === 'string' ? e.details : '')}</p>
                      )}
                      {e.location && (
                        <p className="event-location">📍 {e.location}</p>
                      )}
                      <Link className="btn ripple" to={`/events/${e.id}`}>
                        {isPast ? 'View Details' : 'Learn More'}
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </SlideUp>
    </div>
  )
}

