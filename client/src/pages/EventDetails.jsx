import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchEvent } from '../utils/api.js'

export default function EventDetails() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    async function loadEvent() {
      try {
        const data = await fetchEvent(id)
        if (isMounted) {
          setEvent(data)
          setError('')
        }
      } catch (err) {
        if (isMounted) {
          setError('Event not found')
          setEvent(null)
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    loadEvent()
    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="card modern-card">
        <h2>Loading event...</h2>
        <p>Please wait while we fetch the details.</p>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="card modern-card">
        <h2>Event not found</h2>
        <p>We could not find the event you were looking for.</p>
        <Link className="btn" to="/events">Back to Events</Link>
      </div>
    )
  }

  const heroImage = event.image || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1600&auto=format&fit=crop'
  const dateText = event.date
  return (
    <div>
      {/* Event Hero Image */}
      <div style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        marginBottom: '2rem',
        borderRadius: '8px',
        position: 'relative'
      }}>
        <div style={{
          background: 'rgba(0,0,0,0.6)',
          padding: '2rem',
          borderRadius: '8px',
          backdropFilter: 'blur(2px)'
        }}>
          <h1 style={{ margin: '0 0 1rem 0', fontSize: '2.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>{event.title}</h1>
          <p style={{ fontSize: '1.2rem', margin: 0, textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
            📅 {new Date(dateText).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Event Details */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>Event Details</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{event.details || event.summary}</p>
        
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary), var(--accent))', 
          color: '#fff', 
          padding: '1.5rem', 
          borderRadius: '16px', 
          marginTop: '1.5rem',
          textAlign: 'center',
          boxShadow: '0 20px 45px rgba(0,0,0,0.12)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>Join Us!</h3>
          <p style={{ margin: 0 }}>All devotees and community members are welcome to participate in this sacred event.</p>
        </div>
      </div>

      {/* Event Schedule */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>Event Schedule</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '1rem', 
            background: 'var(--surface)', 
            borderRadius: '16px',
            borderLeft: '4px solid var(--primary)'
          }}>
            <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🌅</div>
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>Morning Puja</h4>
              <p style={{ margin: 0, color: 'var(--muted)' }}>6:00 AM - 8:00 AM</p>
            </div>
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '1rem', 
            background: 'var(--surface)', 
            borderRadius: '16px',
            borderLeft: '4px solid var(--accent)'
          }}>
            <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🌞</div>
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>Main Ceremony</h4>
              <p style={{ margin: 0, color: 'var(--muted)' }}>10:00 AM - 12:00 PM</p>
            </div>
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '1rem', 
            background: 'var(--surface)', 
            borderRadius: '16px',
            borderLeft: '4px solid var(--secondary)'
          }}>
            <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🌙</div>
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>Evening Aarti</h4>
              <p style={{ margin: 0, color: 'var(--muted)' }}>6:00 PM - 7:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <Link className="btn" to="/">← Back to Events</Link>
      </div>
    </div>
  )
}


