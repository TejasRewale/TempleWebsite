import PageHero from '../components/PageHero.jsx'

export default function BhajanSevaDetails() {
  return (
    <div>
      <PageHero 
        title="Bhajan Seva" 
        subtitle="Offer devotional music sessions during evening aarti" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Bhajan Seva</h2>
        <p>
          Bhajan Seva is a beautiful way to offer devotion through music and song. During this seva, 
          devotional songs (bhajans) are sung in praise of the deity, creating an atmosphere of 
          spiritual elevation and divine connection.
        </p>
        <p>
          Music has always been an integral part of temple worship. Bhajan Seva allows you to 
          participate in this sacred tradition, either by performing yourself or sponsoring a 
          professional bhajan group to perform on your behalf.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Types of Bhajan Seva</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Evening Aarti Bhajan</h3>
            <p>Devotional songs during the evening aarti (8:00 PM). This is the most popular time for bhajan seva.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Duration: 30-45 minutes</p>
            <p className="muted">Suggested Donation: ₹2,001</p>
          </div>
          <div className="schedule-card">
            <h3>Morning Bhajan</h3>
            <p>Spiritual songs during morning aarti (5:30 AM) to start the day with divine vibrations.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Duration: 20-30 minutes</p>
            <p className="muted">Suggested Donation: ₹1,501</p>
          </div>
          <div className="schedule-card">
            <h3>Special Festival Bhajan</h3>
            <p>Extended bhajan sessions during major festivals with multiple singers and instruments.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Duration: 1-2 hours</p>
            <p className="muted">Suggested Donation: ₹5,001</p>
          </div>
          <div className="schedule-card">
            <h3>Personal Performance</h3>
            <p>If you or your group can perform, you may offer bhajan seva directly. Prior approval required.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Contact office for details</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What's Included</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Professional Group</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Experienced bhajan singers</li>
              <li>Traditional instruments (harmonium, tabla, cymbals)</li>
              <li>Classical and devotional songs</li>
              <li>Sound system setup</li>
            </ul>
          </div>
          <div className="schedule-card">
            <h3>Your Participation</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Recognition during the seva</li>
              <li>Special prayers offered</li>
              <li>Prasadam distribution</li>
              <li>Certificate of seva (on request)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Popular Bhajans</h2>
        <p>
          Our bhajan groups perform traditional and modern devotional songs including:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Classical bhajans by saints and poets</li>
          <li>Devotional songs in various languages</li>
          <li>Mantras and stotrams set to music</li>
          <li>Festival-specific songs</li>
          <li>Kirtans and aarti songs</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Benefits of Bhajan Seva</h2>
        <p>
          By offering Bhajan Seva, you receive:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Spiritual upliftment through devotional music</li>
          <li>Blessings for you and your family</li>
          <li>Peace and harmony in your life</li>
          <li>The joy of serving devotees through music</li>
          <li>Recognition in temple records</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Timings & Availability</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Evening Aarti</h3>
            <p className="muted">8:00 PM</p>
            <p>Most popular time for bhajan seva</p>
          </div>
          <div className="schedule-card">
            <h3>Morning Aarti</h3>
            <p className="muted">5:30 AM</p>
            <p>Available on special request</p>
          </div>
          <div className="schedule-card">
            <h3>Festival Days</h3>
            <p className="muted">As per schedule</p>
            <p>Extended sessions during major festivals</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Booking Information</h2>
        <p>
          To book Bhajan Seva, please contact the temple office at least 5 days in advance. You can 
          specify your preferred date, time, and any special requests. If you wish to perform yourself, 
          please discuss with the office for approval and scheduling.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> seva@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
          <p><strong>Advance Booking:</strong> Minimum 5 days before the event</p>
        </div>
      </div>
    </div>
  )
}


