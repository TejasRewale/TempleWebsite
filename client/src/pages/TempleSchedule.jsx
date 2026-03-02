import PageHero from '../components/PageHero.jsx'

const WEEKLY_ACTIVITIES = [
  { day: 'Monday', events: ['Ganapati Atharvashirsha Pathan', 'Youth meditation class (6 PM)'] },
  { day: 'Wednesday', events: ['Sahasranama Archana', 'Classical music satsang (7 PM)'] },
  { day: 'Friday', events: ['Lakshmi Pooja', 'Women’s bhajan mandali'] },
  { day: 'Sunday', events: ['Community annadan (12 PM)', 'Spiritual discourse (5 PM)'] }
]

const GENERAL_TIMINGS = [
  { label: 'Temple Opens', value: '5:00 AM' },
  { label: 'Morning Darshan', value: '5:30 AM – 1:00 PM' },
  { label: 'Temple Break', value: '1:00 PM – 4:00 PM' },
  { label: 'Evening Darshan', value: '4:00 PM – 9:00 PM' },
  { label: 'Office Hours', value: '9:00 AM – 6:00 PM' }
]

export default function TempleSchedule() {
  return (
    <div>
      <PageHero 
        title="Temple Schedule" 
        subtitle="When the temple is open and what happens each week" 
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">Daily Timings</h2>
        <div className="schedule-grid">
          {GENERAL_TIMINGS.map(item => (
            <div key={item.label} className="schedule-card">
              <h3>{item.label}</h3>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Weekly Activities</h2>
        <div className="weekly-grid">
          {WEEKLY_ACTIVITIES.map(block => (
            <div key={block.day} className="weekly-card">
              <h3>{block.day}</h3>
              <ul>
                {block.events.map(event => (
                  <li key={event}>{event}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Festival Times</h2>
        <p>During big festivals, the temple stays open longer. We make special lines for older people. Check the Events page or the notice board at the temple for updates.</p>
      </div>
    </div>
  )
}

