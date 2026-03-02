import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import IconCard from '../components/IconCard.jsx'

export default function PoojaDetails() {
  const navigate = useNavigate()
  
  const poojaSchedule = [
    { title: 'Suprabhat Seva', time: '5:30 AM', description: 'Morning awakening ritual with Vedic chants and lamps.' },
    { title: 'Alankara & Archana', time: '8:00 AM', description: 'Decorating the deity followed by personalized archana.' },
    { title: 'Madhyana Aarti', time: '12:00 PM', description: 'Midday aarti with percussion ensemble and conch.' },
    { title: 'Shej Aarti', time: '8:00 PM', description: 'Night aarti and resting ceremony before temple closes.' }
  ]

  return (
    <div>
      <PageHero 
        title="Pooja Details" 
        subtitle="Daily rituals, seva offerings, and booking information" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">Daily Seva</h2>
        <div className="icon-grid">
          <IconCard 
            icon="🪔"
            title="Archana"
            description="Personalized chanting of 108 names with your gothra and nakshatra."
            gradient="primary"
            clickable={true}
            onClick={() => navigate('/pooja/archana')}
          />
          <IconCard 
            icon="🍚"
            title="Annadan"
            description="Sponsor prasadam and meals for devotees on special days."
            gradient="secondary"
            clickable={true}
            onClick={() => navigate('/pooja/annadan')}
          />
          <IconCard 
            icon="🎶"
            title="Bhajan Seva"
            description="Offer devotional music sessions during evening aarti."
            gradient="accent"
            clickable={true}
            onClick={() => navigate('/pooja/bhajan-seva')}
          />
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Pooja Timings</h2>
        <div className="schedule-grid">
          {poojaSchedule.map(item => (
            <div key={item.title} className="schedule-card">
              <h3>{item.title}</h3>
              <p className="muted">{item.time}</p>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">How to Book</h2>
        <p>It is best to book ahead for special poojas like Satyanarayan puja, Rudrabhishek, and Navagraha shanti. Call the temple office between 9 AM and 6 PM or email seva@sacredtemple.org with your date and details.</p>
      </div>
    </div>
  )
}

