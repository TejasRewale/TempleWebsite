import PageHero from '../components/PageHero.jsx'

export default function OldRecords() {
  return (
    <div>
      <PageHero 
        title="Old Records" 
        subtitle="Old photos, books, and papers kept safe by the trust" 
        image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About Our Archives</h2>
        <p>
          Our temple maintains a valuable collection of historical records, photographs, books, 
          and documents that preserve the rich history of the temple and the community. These 
          archives serve as a connection to our past and a resource for future generations.
        </p>
        <p>
          The records are carefully preserved and organized, documenting the temple's journey 
          from its founding in 1985 to the present day.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Collection Highlights</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>📸 Historical Photographs</h3>
            <p>
              A collection of photographs documenting the temple's construction, early ceremonies, 
              festivals, and community events. These images capture important moments in the 
              temple's history and the lives of devotees.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Dating back to the temple's founding in 1985
            </p>
          </div>
          <div className="schedule-card">
            <h3>📚 Religious Books</h3>
            <p>
              A library of religious texts, scriptures, and spiritual books collected over the 
              years. These include ancient texts, commentaries, and modern spiritual literature 
              that serve as resources for learning and study.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Includes rare and out-of-print editions
            </p>
          </div>
          <div className="schedule-card">
            <h3>📜 Documents & Records</h3>
            <p>
              Important documents including founding papers, meeting minutes, financial records, 
              and correspondence that document the temple's administration and development over 
              the decades.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Carefully cataloged and preserved
            </p>
          </div>
          <div className="schedule-card">
            <h3>🎭 Cultural Artifacts</h3>
            <p>
              Items of cultural and historical significance including old festival decorations, 
              traditional items used in ceremonies, and artifacts that tell the story of our 
              community's traditions and practices.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Preserved for educational and cultural purposes
            </p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Preservation Efforts</h2>
        <p>
          We take great care to preserve these historical records:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Climate-controlled storage for delicate items</li>
          <li>Digital archiving of photographs and documents</li>
          <li>Regular restoration of damaged materials</li>
          <li>Professional cataloging and organization</li>
          <li>Protection from pests, moisture, and light damage</li>
          <li>Backup copies of important documents</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Access to Records</h2>
        <p>
          The archives are available for research and viewing by appointment. We welcome:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Historical researchers and scholars</li>
          <li>Community members researching family history</li>
          <li>Students working on projects</li>
          <li>Anyone interested in learning about temple history</li>
        </ul>
        <p style={{ marginTop: '16px' }}>
          Please contact the temple office in advance to schedule a visit to the archives.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Digital Archive Project</h2>
        <p>
          We are currently working on digitizing our historical records to make them more 
          accessible and ensure their preservation for future generations. This project 
          includes:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Scanning photographs and documents</li>
          <li>Creating searchable databases</li>
          <li>Online access to selected materials</li>
          <li>Backup storage in multiple locations</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donations Welcome</h2>
        <p>
          We welcome donations of historical materials related to the temple or community. 
          If you have old photographs, documents, or other items that might be of historical 
          value, please consider donating them to our archives.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> archives@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
          <p><strong>Appointment Required:</strong> Yes, please call in advance</p>
        </div>
      </div>
    </div>
  )
}

