import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import IconCard from '../components/IconCard.jsx'

export default function AboutTemple() {
  const navigate = useNavigate()
  
  return (
    <div>
      <PageHero 
        title="About Vitthal Rakhumai Mandir" 
        subtitle="A sacred place dedicated to Lord Vitthal and Goddess Rakhumai since 1989" 
        image="https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">Our Story</h2>
        <p>Vitthal Rakhumai Mandir was established in 1989 in RewaleWadi, TaleKante, Ratnagiri-415612. Since then, we have been serving as an active Hindu temple dedicated to Lord Vitthal and Goddess Rakhumai (Rukmini).</p>
        <p>Our temple serves as a center of spiritual, cultural, and community life in our locality. The temple provides devotional services, hosts festivals, and is managed actively by a committee that works to maintain temple activities and welfare. Many devotees have contributed their time, devotion, and resources to keep the temple running and serving the community.</p>
        <p style={{ marginTop: '16px', fontWeight: '500', color: 'var(--primary-strong)' }}>
          📍 Location: RewaleWadi, TaleKante, Ratnagiri-415612
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Special Things</h2>
        <div className="icon-grid">
          <IconCard 
            icon="🏛️"
            title="Old Style Building"
            description="Stone pillars, brass bells, and wall art in the old temple style."
            gradient="primary"
            clickable={true}
            onClick={() => navigate('/about/old-style-building')}
          />
          <IconCard 
            icon="🪔"
            title="Prayer Room"
            description="A quiet room where our main deity sits. Daily prayers happen here."
            gradient="secondary"
            clickable={true}
            onClick={() => navigate('/about/prayer-room')}
          />
          <IconCard 
            icon="🌿"
            title="Garden"
            description="Tulsi plants, flowers, and a pond that make the place peaceful."
            gradient="accent"
            clickable={true}
            onClick={() => navigate('/about/garden')}
          />
          <IconCard 
            icon="📜"
            title="Old Records"
            description="Old photos, books, and papers kept safe by the trust."
            gradient="success"
            clickable={true}
            onClick={() => navigate('/about/old-records')}
          />
        </div>
      </div>
    </div>
  )
}

