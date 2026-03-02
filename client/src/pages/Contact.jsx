import PageHero from '../components/PageHero.jsx'
import IconCard from '../components/IconCard.jsx'
import Map from '../components/Map'



const contactChannels = [
  {
    icon: '📞',
    title: 'Call Us',
    detail: '+91 98980 11223',
    note: 'Daily • 6 AM – 9 PM'
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    detail: '+91 91234 56789',
    note: 'Quick replies for seva and events'
  },
  {
    icon: '✉️',
    title: 'Email',
    detail: 'support@sacredtemple.org',
    note: 'We answer within one working day'
  }
]

const visitInfo = [
  { label: 'Darshan Hours', value: '6:00 AM – 9:00 PM' },
  { label: 'Office Hours', value: '9:30 AM – 6:00 PM' },
  { label: 'Address', value: 'RewaleWadi, TaleKante, Ratnagiri-415612' }
]

const faqItems = [
  {
    question: 'Do I need to book for darshan?',
    answer: 'Walk-ins are welcome. For special pooja, please call us a day in advance.'
  },
  {
    question: 'How can I host a pooja or event?',
    answer: 'Share your date on call or WhatsApp. The priest team will guide you with the simple checklist.'
  },
  {
    question: 'Is parking available?',
    answer: 'Yes, the main gate has limited parking. Overflow parking is 200 meters away at the community lot.'
  },
  {
    question: 'Can I volunteer?',
    answer: 'Yes! Fill the volunteer form or email us. We love extra hands for annadan and cultural classes.'
  }
]

export default function Contact() {
  return (
    <div>
      <PageHero 
        title="Reach the Temple Team"
        subtitle="Call, chat, or drop a line. We reply with a smile."
        image="https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1800&auto=format&fit=crop"
      />

      <div className="card modern-card contact-highlight">
        <div>
          <h2>We are here for you</h2>
          <p>Have a question about pooja, donations, or events? Use any of the options below. We keep the language simple and the help human.</p>
        </div>
        <div className="contact-badges">
          <span className="chip">24x7 temple helpline</span>
          <span className="chip chip-success">Same-day responses</span>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Talk to Us</h2>
        <div className="contact-grid">
          {contactChannels.map(channel => (
            <div key={channel.title} className="contact-card">
              <div className="contact-icon">{channel.icon}</div>
              <div>
                <h3>{channel.title}</h3>
                <p className="contact-detail">{channel.detail}</p>
                <p className="muted">{channel.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card modern-card">
  <h2 className="section-heading">Find Us</h2>
  <Map />
</div>

      
      





    

      <div className="card modern-card support-card">
        <h3>Need quick help?</h3>
        <p>Call the helpline for emergencies like medical support, lost & found, or senior citizen assistance.</p>
        <div className="support-contact">
          <span>☎️</span>
          <div>
            <strong>+91 98980 11223</strong>
            <p className="muted">Always answered by a volunteer</p>
          </div>
        </div>
        <p className="muted" style={{ marginTop: '12px' }}>Prefer WhatsApp? Message us and we'll call you back.</p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Simple FAQ</h2>
        <div className="faq-list">
          {faqItems.map(item => (
            <div key={item.question} className="faq-item">
              <h4>{item.question}</h4>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card modern-card support-card">
        <h2>Still unsure?</h2>
        <p>Drop by the admin desk near the main gopuram. We love meeting devotees in person.</p>
      </div>
    </div>
  )
}
