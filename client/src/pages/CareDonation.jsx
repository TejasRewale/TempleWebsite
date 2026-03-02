import PageHero from '../components/PageHero.jsx'

export default function CareDonation() {
  return (
    <div>
      <PageHero 
        title="Care & Community Support Donation" 
        subtitle="Support medical camps and basic relief kits for those in need" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Care Programs</h2>
        <p>
          Serving the community is an integral part of temple work. Your donation helps us organize 
          medical camps, provide relief kits, and support those in need during difficult times.
        </p>
        <p>
          Through our care programs, we reach out to the community with health services, emergency 
          relief, and support for families facing hardships. Your contribution helps us make a real 
          difference in people's lives.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Programs Supported</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🏥 Medical Camps</h3>
            <p>Free health checkups, consultations, and basic medicines for community members.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Camps per year: 12+</p>
            <p className="muted">Cost per camp: ₹50,000</p>
          </div>
          <div className="schedule-card">
            <h3>📦 Relief Kits</h3>
            <p>Essential supplies including food, clothing, and basic necessities for families in need.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Kits distributed: 500+ annually</p>
            <p className="muted">Cost per kit: ₹500</p>
          </div>
          <div className="schedule-card">
            <h3>👴 Elderly Support</h3>
            <p>Special care programs, health checkups, and support for senior citizens.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Beneficiaries: 100+</p>
            <p className="muted">Monthly Cost: ₹15,000</p>
          </div>
          <div className="schedule-card">
            <h3>🚨 Emergency Relief</h3>
            <p>Immediate assistance during natural disasters, accidents, or emergencies.</p>
            <p className="muted" style={{ marginTop: '12px' }}>As needed basis</p>
            <p className="muted">Emergency Fund: ₹2,00,000</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donation Options</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>One Relief Kit</h3>
            <p>Sponsor one relief kit for a family in need.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹500</p>
          </div>
          <div className="schedule-card">
            <h3>Medical Camp Support</h3>
            <p>Sponsor one complete medical camp.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹50,000</p>
          </div>
          <div className="schedule-card">
            <h3>Monthly Elderly Support</h3>
            <p>Support elderly care programs for one month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹15,000</p>
          </div>
          <div className="schedule-card">
            <h3>Annual Medical Program</h3>
            <p>Support all medical camps for an entire year.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹6,00,000</p>
          </div>
          <div className="schedule-card">
            <h3>Emergency Relief Fund</h3>
            <p>Contribute to emergency relief fund for immediate assistance.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Any Amount</p>
          </div>
          <div className="schedule-card">
            <h3>General Care Fund</h3>
            <p>Support all care programs and community services.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Any Amount</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Impact of Your Donation</h2>
        <p>
          Your contribution helps:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Provide free medical care to hundreds of people</li>
          <li>Support families during emergencies</li>
          <li>Distribute essential relief kits to those in need</li>
          <li>Care for elderly community members</li>
          <li>Respond quickly to natural disasters</li>
          <li>Make healthcare accessible to all</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Relief Kit Contents</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Food Items</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Rice (5 kg)</li>
              <li>Dal (2 kg)</li>
              <li>Cooking oil</li>
              <li>Spices</li>
              <li>Tea/Sugar</li>
            </ul>
          </div>
          <div className="schedule-card">
            <h3>Essential Items</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Soap & detergent</li>
              <li>Basic medicines</li>
              <li>Clothing items</li>
              <li>Blankets (winter)</li>
              <li>Hygiene products</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Medical Camp Services</h2>
        <p>
          Our medical camps provide:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>General health checkups</li>
          <li>Blood pressure and sugar tests</li>
          <li>Basic medicines</li>
          <li>Doctor consultations</li>
          <li>Health awareness sessions</li>
          <li>Referrals for specialized care</li>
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
        <h2>Ready to Support Care Programs?</h2>
        <p>Your donation helps us serve the community with medical care, relief kits, and support for those in need. Every contribution brings hope and help to families.</p>
      </div>
    </div>
  )
}

