import { useNavigate, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function DonationSuccess() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  
  const name = searchParams.get('name') || 'Devotee'
  const amount = searchParams.get('amount') || '0'
  const method = searchParams.get('method') || 'payment'

  return (
    <div>
      <PageHero 
        title="Thank You!"
        subtitle="Your donation helps us serve the community"
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card success-message">
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <p>Thank you, <strong>{name}</strong>, for your generous donation of <strong>₹{amount}</strong>.</p>
        <p>Your support helps us keep the temple running and serve the community. We will send a receipt to your email shortly.</p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">What Happens Next?</h2>
        <div className="steps-grid">
          <div className="step-card">
            <h3>Receipt</h3>
            <p>You will receive an email receipt within 24 hours.</p>
          </div>
          <div className="step-card">
            <h3>Tax Benefits</h3>
            <p>Your donation is eligible for 80G tax deduction.</p>
          </div>
          <div className="step-card">
            <h3>Updates</h3>
            <p>We will keep you informed about how your donation is being used.</p>
          </div>
        </div>
      </div>

      <div className="card modern-card support-card">
        <h2>Need Help?</h2>
        <p>If you have any questions about your donation, call +91 98980 11223 or email donations@sacredtemple.org</p>
        <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => navigate('/donation')}>Donate Again</button>
          <button className="btn secondary" onClick={() => navigate('/')}>Go to Home</button>
        </div>
      </div>
    </div>
  )
}

