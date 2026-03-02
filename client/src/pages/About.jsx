import PageHero from '../components/PageHero.jsx'
import IconCard from '../components/IconCard.jsx'
import FeatureCard from '../components/FeatureCard.jsx'

export default function About() {
  return (
    <div>
      <PageHero 
        title="About Vitthal Rakhumai Mandir" 
        subtitle="A sacred place dedicated to Lord Vitthal and Goddess Rakhumai" 
        image="https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1800&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <div className="content-split">
          <div className="content-text">
            <h2>Our History</h2>
            <p>Vitthal Rakhumai Mandir was established in 1989 in RewaleWadi, TaleKante, Ratnagiri. For over 35 years, we have been serving as a center of spiritual, cultural, and community life in our locality.</p>
            <p>Our temple is dedicated to Lord Vitthal and Goddess Rakhumai (Rukmini), and has been a beacon of devotion and community service. The temple provides devotional services, hosts festivals, and actively works to maintain temple activities and welfare for the community.</p>
            <p style={{ marginTop: '16px', fontWeight: '500' }}>
              <strong>Location:</strong> RewaleWadi, TaleKante, Ratnagiri-415612
            </p>
          </div>
          <div className="content-image">
            <img 
              src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop" 
              alt="Temple Architecture" 
            />
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What We Do</h2>
        <div className="icon-grid">
          <IconCard 
            icon="🕉️" 
            title="Devotional Services" 
            description="Daily prayers, poojas, and spiritual services dedicated to Lord Vitthal and Goddess Rakhumai."
            gradient="primary"
          />
          <IconCard 
            icon="🎉" 
            title="Festivals & Events" 
            description="We host various festivals and cultural events throughout the year, bringing the community together."
            gradient="secondary"
          />
          <IconCard 
            icon="🤝" 
            title="Community Welfare" 
            description="Active committee management ensures temple activities and community welfare programs are maintained."
            gradient="accent"
          />
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What's Here</h2>
        <div className="feature-grid">
          <FeatureCard 
            icon="🏛️" 
            title="Main Shrine" 
            description="The main prayer area with our deity"
          />
          <FeatureCard 
            icon="📚" 
            title="Library" 
            description="Books about religion and spirituality"
          />
          <FeatureCard 
            icon="🍽️" 
            title="Community Hall" 
            description="Big hall for events and gatherings"
          />
          <FeatureCard 
            icon="🅿️" 
            title="Parking" 
            description="Parking space for visitors"
          />
        </div>
      </div>
    </div>
  )
}
