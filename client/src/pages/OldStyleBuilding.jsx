import PageHero from '../components/PageHero.jsx'

export default function OldStyleBuilding() {
  return (
    <div>
      <PageHero 
        title="Old Style Building" 
        subtitle="Stone pillars, brass bells, and wall art in the old temple style" 
        image="https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About the Architecture</h2>
        <p>
          Our temple building is a beautiful blend of traditional and modern architectural styles. 
          The structure honors ancient temple design principles while incorporating contemporary 
          elements that ensure durability and functionality for today's needs.
        </p>
        <p>
          The architecture reflects the rich heritage of temple construction, with every detail 
          carefully planned to create a sacred and peaceful atmosphere for devotees.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Architectural Features</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🏛️ Stone Pillars</h3>
            <p>
              Magnificent stone pillars support the structure, each intricately carved with 
              traditional motifs, deities, and sacred symbols. These pillars are not just 
              structural elements but works of art that tell stories from our scriptures.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Each pillar is unique, featuring different carvings and designs
            </p>
          </div>
          <div className="schedule-card">
            <h3>🔔 Brass Bells</h3>
            <p>
              Beautiful brass bells hang throughout the temple, their melodious sounds creating 
              a divine atmosphere. The bells are rung during aarti and special ceremonies, 
              their vibrations believed to purify the environment.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Traditional handcrafted bells from skilled artisans
            </p>
          </div>
          <div className="schedule-card">
            <h3>🎨 Wall Art</h3>
            <p>
              The walls are adorned with exquisite paintings and carvings depicting scenes from 
              our scriptures, stories of deities, and spiritual teachings. These artworks serve 
              as both decoration and educational tools.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Hand-painted murals and stone carvings throughout
            </p>
          </div>
          <div className="schedule-card">
            <h3>🏺 Traditional Elements</h3>
            <p>
              The building incorporates traditional elements like domes, arches, and decorative 
              patterns that have been used in temple architecture for centuries, creating a 
              timeless and sacred space.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Authentic design elements from ancient temple traditions
            </p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Building History</h2>
        <p>
          The temple building was constructed in 1985, with the foundation stone laid by 
          respected community leaders. Over the years, the building has been maintained and 
          enhanced while preserving its original architectural character.
        </p>
        <p>
          The design was carefully planned to accommodate both traditional worship practices 
          and modern community needs, creating a space that honors the past while serving 
          the present.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Preservation Efforts</h2>
        <p>
          We are committed to preserving the architectural heritage of our temple:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Regular maintenance of stone carvings and pillars</li>
          <li>Restoration of traditional artwork and murals</li>
          <li>Preservation of original brass fixtures and bells</li>
          <li>Documentation of architectural details for future generations</li>
          <li>Training programs for traditional building techniques</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Visiting the Temple</h2>
        <p>
          Visitors are welcome to appreciate the architectural beauty of our temple. The 
          building is open during regular temple hours, and guided tours can be arranged 
          for groups interested in learning more about the architecture and history.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> info@sacredtemple.org</p>
          <p><strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Monday to Sunday)</p>
        </div>
      </div>
    </div>
  )
}

