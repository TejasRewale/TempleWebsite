import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { fetchCommittee, getActiveTempleSlug, IMAGE_BASE } from '../utils/api.js'
import { FadeIn, SlideUp, ScaleIn, StaggerContainer } from '../components/AnimatedSection.jsx'

const focusAreas = [
  { title: 'Community Care', description: 'Scholarships, health camps, food drives across the neighborhood.', icon: '🤝' },
  { title: 'Temple Experience', description: 'Interactive darshan guidance, digital queue system, serene landscaping.', icon: '🏛️' },
  { title: 'Cultural Archives', description: 'Documenting oral histories, curating exhibits, and publishing journals.', icon: '📚' },
]

const milestones = [
  { year: '2021', detail: 'Digitized donation receipts and introduced volunteer portal.' },
  { year: '2022', detail: 'Renovated the cultural hall with hybrid AV capabilities.' },
  { year: '2023', detail: 'Launched weekly annadan program serving 500+ devotees.' },
  { year: '2024', detail: 'Opened women-led artisan collective for festival décor.' },
]

const touchpoints = [
  { title: 'Office Hours', value: 'Mon – Sat, 9 AM to 6 PM' },
  { title: 'Email', value: 'committee@sacredtemple.org' },
  { title: 'Helpline', value: '+91 99876 54321' },
]

export default function Committee() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

    async function loadData() {
      setLoading(true)

      try {
        let membersData = await fetchCommittee().catch(() => [])
        const hasMembers = Array.isArray(membersData) && membersData.length > 0
        const hasTempleSlug = Boolean(getActiveTempleSlug())

        // If temple context is not ready yet, retry briefly so first load is reliable.
        if (!hasMembers && !hasTempleSlug) {
          for (let i = 0; i < 5; i += 1) {
            await wait(250)
            if (!isMounted) return

            if (getActiveTempleSlug()) {
              membersData = await fetchCommittee().catch(() => [])
              break
            }
          }
        }

        if (isMounted) {
          setMembers(Array.isArray(membersData) ? membersData : [])
          setLoading(false)
        }
      } catch {
        if (isMounted) {
          setMembers([])
          setLoading(false)
        }
      }
    }

    loadData()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div>
      <FadeIn>
        <PageHero 
          title="Temple Committee" 
          subtitle="Managing Vitthal Rakhumai Mandir with devotion and service" 
          image="https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=1600&auto=format&fit=crop"
        />
      </FadeIn>

      <SlideUp delay={200}>
        <div className="card modern-card card-lift">
          <div className="intro-text">
            <h2>What We Do</h2>
            <p>The committee of Vitthal Rakhumai Mandir actively manages the temple to maintain devotional services, host festivals, and ensure the welfare of our community. We work together to preserve our spiritual traditions while serving devotees with dedication and care.</p>
          </div>
        </div>
      </SlideUp>

      <div className="card modern-card card-lift">
        <h2 className="section-heading">
          Our Leaders
          {!loading && members.length > 0 && (
            <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: 'var(--muted)' }}>
              ({members.length} {members.length === 1 ? 'member' : 'members'})
            </span>
          )}
        </h2>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
            <div className="loading-spinner" style={{ margin: '0 auto 16px' }}></div>
            <p>Loading committee members...</p>
          </div>
        ) : members.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>👥</div>
            <p style={{ margin: 0, fontSize: '1rem' }}>No committee members yet</p>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>Committee members will appear here once added</p>
          </div>
        ) : (
          <div className="committee-grid">
            {members.map((member, index) => {
              const term = member.term || (member.termStart && member.termEnd ? `${member.termStart} – ${member.termEnd}` : '')
              const rawPhoto = member.photo || member.photoUrl
              let photo = null
              if (rawPhoto) {
                if (rawPhoto.startsWith('/uploads/')) {
                  photo = `${IMAGE_BASE}${rawPhoto}`
                } else if (rawPhoto.startsWith('http://') || rawPhoto.startsWith('https://')) {
                  photo = rawPhoto
                } else {
                  photo = `${IMAGE_BASE}${rawPhoto.startsWith('/') ? '' : '/'}${rawPhoto}`
                }
              }
              return (
                <div 
                  key={member._id || member.name || index} 
                  className="member-card card-lift"
                >
                  <div className="member-photo">
                    {photo ? (
                      <img 
                        src={photo} 
                        alt={member.name || 'Member'} 
                        loading="lazy" 
                        className="lazy-image"
                        onLoad={(e) => {
                          e.target.classList.add('loaded')
                          e.target.style.display = 'block'
                          const fallback = e.target.parentElement.querySelector('.photo-fallback')
                          if (fallback) fallback.style.display = 'none'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none'
                          const fallback = e.target.parentElement.querySelector('.photo-fallback')
                          if (fallback) fallback.style.display = 'flex'
                        }}
                        style={{ display: 'none' }}
                      />
                    ) : null}
                    <div 
                      className="photo-fallback"
                      style={{
                        width: '100%',
                        height: '100%',
                        display: photo ? 'flex' : 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-accent)',
                        fontSize: '3rem',
                        fontWeight: '600',
                        color: 'var(--primary-strong)',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                      }}
                    >
                      <span>{member.name?.charAt(0)?.toUpperCase() || '?'}</span>
                    </div>
                  </div>
                  <div className="member-body">
                    <div className="member-meta">
                      <span className="member-role">{member.role || 'Member'}</span>
                      {term && <span className="member-term">{term}</span>}
                    </div>
                    <h3>{member.name || 'Unknown'}</h3>
                    {member.focus && <p>{member.focus}</p>}
                    {member.email && (
                      <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--muted)' }}>
                        📧 {member.email}
                      </p>
                    )}
                    {member.phone && (
                      <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--muted)' }}>
                        📞 {member.phone}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <SlideUp delay={600}>
        <div className="card modern-card dual-layout card-lift">
          <div>
            <h2 className="section-heading">What We Focus On</h2>
            <div className="focus-grid">
              {focusAreas.map(area => (
                <div key={area.title} className="focus-card">
                  <span className="focus-icon">{area.icon}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SlideUp>

      <FadeIn delay={800}>
        <div className="card modern-card card-lift">
          <h2 className="section-heading">Milestones</h2>
          <div className="timeline">
            {milestones.map((item, index) => (
              <div 
                key={item.year} 
                className="timeline-item"
                style={{
                  animation: `fadeIn 0.6s ease ${index * 0.15}s both`
                }}
              >
                <span className="timeline-year">{item.year}</span>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <SlideUp delay={1000}>
        <div className="card modern-card contact-card card-lift">
          <div>
            <h2 className="section-heading">Contact the Committee</h2>
            <p>We want to hear from you. Share your ideas or questions. We will reply within 2 days.</p>
          </div>
          <div className="contact-grid">
            {touchpoints.map(point => (
              <div key={point.title} className="contact-chip">
                <span>{point.title}</span>
                <strong>{point.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </SlideUp>
    </div>
  )
}
