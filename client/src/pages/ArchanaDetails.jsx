import PageHero from '../components/PageHero.jsx'

export default function ArchanaDetails() {
  return (
    <div>
      <PageHero 
        title="Archana Seva" 
        subtitle="Personalized chanting of 108 names with your gothra and nakshatra" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Archana</h2>
        <p>
          Archana is a sacred ritual where the priest chants 108 names of the deity while offering flowers, 
          incense, and prayers on your behalf. This personalized seva connects you directly with the divine 
          through your family lineage (gothra) and birth star (nakshatra).
        </p>
        <p>
          This ancient practice is believed to bring blessings, remove obstacles, and fulfill wishes. 
          It is especially powerful when performed on auspicious days or during special occasions.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">How It Works</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Step 1: Booking</h3>
            <p>Contact the temple office or book online. Provide your name, gothra, nakshatra, and preferred date.</p>
          </div>
          <div className="schedule-card">
            <h3>Step 2: Preparation</h3>
            <p>The priest prepares the puja materials including flowers, fruits, camphor, and sacred items.</p>
          </div>
          <div className="schedule-card">
            <h3>Step 3: Performance</h3>
            <p>During the archana, 108 names are chanted while offerings are made to the deity on your behalf.</p>
          </div>
          <div className="schedule-card">
            <h3>Step 4: Prasadam</h3>
            <p>After completion, blessed prasadam is distributed to you and your family.</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Timings & Availability</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Daily Archana</h3>
            <p className="muted">8:00 AM - 12:00 PM</p>
            <p>Available every day after the morning aarti</p>
          </div>
          <div className="schedule-card">
            <h3>Special Archana</h3>
            <p className="muted">On Request</p>
            <p>For special occasions, festivals, or specific requirements</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donation Amount</h2>
        <p>
          The suggested donation for Archana Seva is ₹501. However, you may contribute according to your 
          capacity and devotion. All donations go towards temple maintenance and community service.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Booking Information</h2>
        <p>
          To book Archana Seva, please contact the temple office between 9 AM and 6 PM, or email us at 
          seva@sacredtemple.org with your preferred date and details. Advance booking is recommended, 
          especially during festivals and auspicious days.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> seva@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
        </div>
      </div>
    </div>
  )
}


