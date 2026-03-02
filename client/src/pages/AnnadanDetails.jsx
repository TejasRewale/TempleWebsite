import PageHero from '../components/PageHero.jsx'

export default function AnnadanDetails() {
  return (
    <div>
      <PageHero 
        title="Annadan (Meal Service)" 
        subtitle="Sponsor prasadam and meals for devotees on special days" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Annadan</h2>
        <p>
          Annadan, or the act of offering food, is considered one of the highest forms of seva (service) 
          in our tradition. By sponsoring meals for devotees, you participate in a sacred practice that 
          nourishes both body and soul.
        </p>
        <p>
          "Annadanam Mahadanam" - Offering food is the greatest charity. This seva brings immense spiritual 
          merit and blessings to you and your family while serving the community.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Types of Annadan</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Daily Prasadam</h3>
            <p>Sponsor prasadam distribution after daily aarti. Includes fruits, sweets, and blessed food items.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested Donation: ₹1,001</p>
          </div>
          <div className="schedule-card">
            <h3>Full Meal Service</h3>
            <p>Sponsor complete meals for devotees on special days, festivals, or auspicious occasions.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested Donation: ₹5,001</p>
          </div>
          <div className="schedule-card">
            <h3>Festival Annadan</h3>
            <p>Special meal service during major festivals like Diwali, Navratri, or temple anniversaries.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested Donation: ₹10,001</p>
          </div>
          <div className="schedule-card">
            <h3>Monthly Annadan</h3>
            <p>Regular monthly sponsorship for continuous service to devotees throughout the month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Suggested Donation: ₹25,001</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What's Included</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Prasadam Items</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Fresh fruits</li>
              <li>Traditional sweets (laddoo, peda)</li>
              <li>Dry fruits</li>
              <li>Blessed food items</li>
            </ul>
          </div>
          <div className="schedule-card">
            <h3>Full Meal Items</h3>
            <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <li>Rice and dal</li>
              <li>Vegetable curry</li>
              <li>Roti/chapati</li>
              <li>Pickle and salad</li>
              <li>Sweets</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Benefits of Annadan</h2>
        <p>
          By sponsoring Annadan, you receive:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Spiritual merit and blessings</li>
          <li>Peace and prosperity for your family</li>
          <li>Recognition in temple records</li>
          <li>Special prayers offered on your behalf</li>
          <li>The joy of serving the community</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Booking Information</h2>
        <p>
          To sponsor Annadan, please contact the temple office at least 3 days in advance. You can specify 
          your preferred date, type of annadan, and any special requests. The temple will handle all 
          arrangements including preparation, serving, and cleanup.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> seva@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
          <p><strong>Advance Booking:</strong> Minimum 3 days before the event</p>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Payment Options</h2>
        <p>
          You can make your donation through:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Cash at the temple office</li>
          <li>Online payment through our donation portal</li>
          <li>Bank transfer (details available at the office)</li>
          <li>UPI/QR code payment</li>
        </ul>
      </div>
    </div>
  )
}


