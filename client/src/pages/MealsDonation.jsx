import PageHero from '../components/PageHero.jsx'

export default function MealsDonation() {
  return (
    <div>
      <PageHero 
        title="Meals Donation (Annadan)" 
        subtitle="Support the annadan kitchen serving hot food to devotees" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Meals Donation</h2>
        <p>
          Annadan, or the offering of food, is considered one of the highest forms of charity in our 
          tradition. Your donation helps maintain our temple kitchen, ensuring that hot, nutritious meals 
          are served to devotees, visitors, and those in need every day.
        </p>
        <p>
          "Annadanam Mahadanam" - Offering food is the greatest charity. By supporting our meals program, 
          you help feed hundreds of people daily, bringing nourishment and joy to many families.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What Your Donation Supports</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🍚 Daily Meals</h3>
            <p>Hot, nutritious meals served to devotees and visitors every day after aarti.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Cost per meal: ₹50</p>
            <p className="muted">Daily meals served: 200+</p>
          </div>
          <div className="schedule-card">
            <h3>🥘 Festival Meals</h3>
            <p>Special meal service during festivals, serving 500+ people on special occasions.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Cost per festival: ₹25,000</p>
          </div>
          <div className="schedule-card">
            <h3>👨‍🍳 Kitchen Operations</h3>
            <p>Maintenance of kitchen equipment, fuel, and supplies for daily cooking.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹30,000</p>
          </div>
          <div className="schedule-card">
            <h3>📦 Raw Materials</h3>
            <p>Purchase of rice, dal, vegetables, spices, and other cooking ingredients.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹40,000</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donation Options</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Feed One Person</h3>
            <p>Sponsor meals for one person for a day.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹50</p>
          </div>
          <div className="schedule-card">
            <h3>Feed a Family</h3>
            <p>Sponsor meals for a family of four for a day.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹200</p>
          </div>
          <div className="schedule-card">
            <h3>Daily Kitchen Support</h3>
            <p>Support one day of kitchen operations and meals.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹1,000</p>
          </div>
          <div className="schedule-card">
            <h3>Monthly Kitchen Support</h3>
            <p>Sponsor kitchen operations for an entire month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹30,000</p>
          </div>
          <div className="schedule-card">
            <h3>Festival Meal Sponsorship</h3>
            <p>Sponsor complete meals for a major festival day.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹25,000</p>
          </div>
          <div className="schedule-card">
            <h3>Annual Kitchen Support</h3>
            <p>Support the kitchen for an entire year.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹3,60,000</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Impact of Your Donation</h2>
        <p>
          Your contribution helps:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Feed hundreds of devotees daily</li>
          <li>Provide nutritious meals to families in need</li>
          <li>Maintain a clean and well-equipped kitchen</li>
          <li>Support our volunteer cooks and helpers</li>
          <li>Serve special meals during festivals</li>
          <li>Continue the sacred tradition of annadan</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Meal Service Schedule</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Daily Service</h3>
            <p className="muted">12:00 PM - 2:00 PM</p>
            <p>Hot meals served after midday aarti</p>
          </div>
          <div className="schedule-card">
            <h3>Sunday Service</h3>
            <p className="muted">12:00 PM - 3:00 PM</p>
            <p>Extended service with special items</p>
          </div>
          <div className="schedule-card">
            <h3>Festival Service</h3>
            <p className="muted">All Day</p>
            <p>Continuous service during major festivals</p>
          </div>
        </div>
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
        <h2>Ready to Support Meals Program?</h2>
        <p>Your donation helps feed hundreds of people every day. Every contribution, big or small, makes a difference in someone's life.</p>
      </div>
    </div>
  )
}

