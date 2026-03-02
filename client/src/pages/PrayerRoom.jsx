import PageHero from '../components/PageHero.jsx'

export default function PrayerRoom() {
  return (
    <div>
      <PageHero 
        title="Prayer Room" 
        subtitle="A quiet room where our main deity sits. Daily prayers happen here" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About the Prayer Room</h2>
        <p>
          The prayer room is the heart of our temple, where the main deity resides and where 
          all daily prayers and ceremonies take place. This sacred space is designed to create 
          an atmosphere of peace, devotion, and spiritual connection.
        </p>
        <p>
          The room faces east to catch the morning sun, symbolizing the beginning of each day 
          with divine blessings. It is a place where devotees can come to pray, meditate, and 
          find inner peace.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Features of the Prayer Room</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🪔 Main Deity</h3>
            <p>
              The main deity is beautifully adorned and sits in the center of the prayer room, 
              surrounded by offerings of flowers, lamps, and incense. The deity is the focal 
              point of all worship and prayers.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Daily decorations and offerings maintain the sacred atmosphere
            </p>
          </div>
          <div className="schedule-card">
            <h3>🕯️ Lighting</h3>
            <p>
              The room is illuminated with traditional oil lamps and modern lighting that creates 
              a warm, peaceful ambiance. The lamps are lit during all aarti ceremonies and 
              special occasions.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Combination of traditional and modern lighting for optimal atmosphere
            </p>
          </div>
          <div className="schedule-card">
            <h3>🌺 Decorations</h3>
            <p>
              Fresh flowers, garlands, and decorative items adorn the prayer room daily. 
              Volunteers work tirelessly to keep the space beautiful and welcoming for all 
              devotees.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Daily flower arrangements and seasonal decorations
            </p>
          </div>
          <div className="schedule-card">
            <h3>🧘 Seating Area</h3>
            <p>
              Comfortable seating is arranged for devotees to sit and pray or meditate. The 
              layout allows everyone to have a clear view of the deity while maintaining 
              a peaceful, contemplative atmosphere.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Accommodates both individual prayer and group ceremonies
            </p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Daily Activities</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Morning Prayer</h3>
            <p className="muted">5:30 AM</p>
            <p>Suprabhat Seva - Morning awakening ritual with Vedic chants</p>
          </div>
          <div className="schedule-card">
            <h3>Midday Aarti</h3>
            <p className="muted">12:00 PM</p>
            <p>Madhyana Aarti with percussion ensemble and conch</p>
          </div>
          <div className="schedule-card">
            <h3>Evening Aarti</h3>
            <p className="muted">8:00 PM</p>
            <p>Shej Aarti - Night aarti and resting ceremony</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Visiting the Prayer Room</h2>
        <p>
          The prayer room is open to all devotees during temple hours. Visitors are welcome 
          to come for personal prayer, meditation, or to participate in daily ceremonies. 
          We ask that visitors maintain silence and respect the sacred nature of the space.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Opening Hours:</strong> 5:00 AM - 9:00 PM (Daily)</p>
          <p><strong>Best Times to Visit:</strong> During morning and evening aarti</p>
          <p><strong>Dress Code:</strong> Modest attire preferred</p>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Etiquette</h2>
        <p>
          When visiting the prayer room, please observe these guidelines:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Remove shoes before entering</li>
          <li>Maintain silence and respect for others praying</li>
          <li>Turn off or silence mobile phones</li>
          <li>Follow the guidance of temple volunteers</li>
          <li>Do not touch the deity or offerings without permission</li>
          <li>Take photos only if permitted and without flash</li>
        </ul>
      </div>
    </div>
  )
}

