import PageHero from '../components/PageHero.jsx'

export default function LearningDonation() {
  return (
    <div>
      <PageHero 
        title="Learning & Education Donation" 
        subtitle="Support free Sanskrit and music classes for children" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Learning Programs</h2>
        <p>
          Education is one of the most powerful ways to preserve and pass on our cultural heritage. 
          Your donation helps us provide free classes in Sanskrit, classical music, and spiritual 
          education to children and youth in our community.
        </p>
        <p>
          These programs not only teach valuable skills but also instill values, discipline, and 
          a deep connection to our traditions. By supporting learning, you invest in the future 
          generation and help keep our culture alive.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Programs Supported</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>📚 Sanskrit Classes</h3>
            <p>Free Sanskrit language classes for children and adults, teaching the ancient language of our scriptures.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Students: 50+</p>
            <p className="muted">Monthly Cost: ₹15,000</p>
          </div>
          <div className="schedule-card">
            <h3>🎵 Music Classes</h3>
            <p>Classical music and bhajan classes teaching traditional instruments and devotional songs.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Students: 40+</p>
            <p className="muted">Monthly Cost: ₹20,000</p>
          </div>
          <div className="schedule-card">
            <h3>📖 Spiritual Education</h3>
            <p>Classes on scriptures, values, and spiritual practices for children and youth.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Students: 60+</p>
            <p className="muted">Monthly Cost: ₹12,000</p>
          </div>
          <div className="schedule-card">
            <h3>📝 Study Materials</h3>
            <p>Books, notebooks, instruments, and other learning materials provided free to students.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Monthly Cost: ₹8,000</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donation Options</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Support One Student</h3>
            <p>Sponsor education for one student for a month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹500</p>
          </div>
          <div className="schedule-card">
            <h3>Support One Class</h3>
            <p>Sponsor one program (Sanskrit, Music, or Spiritual) for a month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹12,000 - ₹20,000</p>
          </div>
          <div className="schedule-card">
            <h3>Study Materials</h3>
            <p>Provide books and materials for all students for a month.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹8,000</p>
          </div>
          <div className="schedule-card">
            <h3>Annual Program Support</h3>
            <p>Support all learning programs for an entire year.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹6,60,000</p>
          </div>
          <div className="schedule-card">
            <h3>Scholarship Fund</h3>
            <p>Contribute to scholarships for deserving students.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Any Amount</p>
          </div>
          <div className="schedule-card">
            <h3>Infrastructure Support</h3>
            <p>Help maintain classrooms, equipment, and facilities.</p>
            <p className="muted" style={{ marginTop: '12px' }}>Donation: ₹25,000+</p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Impact of Your Donation</h2>
        <p>
          Your contribution helps:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Provide free education to 150+ students</li>
          <li>Preserve Sanskrit language and classical music</li>
          <li>Teach values and spiritual wisdom to children</li>
          <li>Make quality education accessible to all</li>
          <li>Support dedicated teachers and volunteers</li>
          <li>Create future leaders rooted in tradition</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Class Schedule</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>Sanskrit Classes</h3>
            <p className="muted">Saturday & Sunday</p>
            <p className="muted">10:00 AM - 12:00 PM</p>
            <p>For children and adults</p>
          </div>
          <div className="schedule-card">
            <h3>Music Classes</h3>
            <p className="muted">Saturday & Sunday</p>
            <p className="muted">4:00 PM - 6:00 PM</p>
            <p>Classical and devotional music</p>
          </div>
          <div className="schedule-card">
            <h3>Spiritual Education</h3>
            <p className="muted">Sunday</p>
            <p className="muted">11:00 AM - 1:00 PM</p>
            <p>Scriptures and values</p>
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
        <h2>Ready to Support Learning Programs?</h2>
        <p>Your donation helps educate the next generation and preserve our rich cultural heritage. Every contribution makes a lasting impact on young minds.</p>
      </div>
    </div>
  )
}

