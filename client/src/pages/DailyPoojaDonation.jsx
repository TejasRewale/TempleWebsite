import PageHero from '../components/PageHero.jsx'

export default function DailyPoojaDonation() {
  return (
    <div>
      <PageHero 
        title="Daily Pooja Donation" 
        subtitle="Support daily rituals, lamps, flowers, and prasadam" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Daily Pooja Support</h2>
        <p>
          Daily Pooja is the heart of temple worship. Your donation helps maintain the sacred rituals 
          that happen every day, ensuring that devotees can experience the divine presence through 
          beautiful ceremonies, fragrant flowers, glowing lamps, and blessed prasadam.
        </p>
        <p>
          By supporting daily pooja, you become part of a tradition that has been carried forward for 
          generations. Your contribution ensures that these sacred practices continue uninterrupted, 
          bringing peace and blessings to all who visit the temple.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What Your Donation Covers</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🪔 Lamps & Oil</h3>
            <p>Daily supply of oil, ghee, and wicks for all aarti ceremonies throughout the day.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹5,000</p>
          </div>
          <div className="schedule-card">
            <h3>🌺 Flowers & Decorations</h3>
            <p>Fresh flowers, garlands, and decorative items for daily deity worship and special occasions.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹8,000</p>
          </div>
          <div className="schedule-card">
            <h3>🍎 Prasadam Items</h3>
            <p>Fruits, sweets, dry fruits, and other blessed food items distributed to devotees.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹10,000</p>
          </div>
          <div className="schedule-card">
            <h3>🕯️ Incense & Camphor</h3>
            <p>High-quality incense sticks, camphor, and other ritual materials for daily ceremonies.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹3,000</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donation Options</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>One-Time Donation</h3>
            <p>Make a single contribution to support daily pooja expenses.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested: ₹501 - ₹10,001</p>
          </div>
          <div className="schedule-card">
            <h3>Monthly Sponsorship</h3>
            <p>Commit to monthly support for continuous pooja expenses.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested: ₹1,001 - ₹5,001/month</p>
          </div>
          <div className="schedule-card">
            <h3>Annual Sponsorship</h3>
            <p>Support daily pooja for an entire year with one contribution.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested: ₹10,001 - ₹50,001</p>
          </div>
          <div className="schedule-card">
            <h3>Special Day Sponsorship</h3>
            <p>Sponsor pooja expenses for a specific day or festival.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested: ₹2,001 - ₹10,001</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Benefits of Supporting Daily Pooja</h2>
        <p>
          Your donation helps maintain:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Continuous daily worship without interruption</li>
          <li>Beautiful and meaningful ceremonies for all devotees</li>
          <li>High-quality materials that honor the divine</li>
          <li>Blessed prasadam distribution to visitors</li>
          <li>Preservation of sacred traditions</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">How to Donate</h2>
        <p>
          You can make your donation through:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Online payment through our donation portal</li>
          <li>Bank transfer (details available on donation page)</li>
          <li>Cash or cheque at the temple office</li>
          <li>UPI/QR code payment</li>
        </ul>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> donations@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
        </div>
      </div>

      <div className="card modern-card support-card">
        <h2>Ready to Support Daily Pooja?</h2>
        <p>Your contribution, no matter the amount, helps keep the sacred flame burning. Every donation is deeply appreciated and used with care.</p>
      </div>
    </div>
  )
}

