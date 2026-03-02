import PageHero from '../components/PageHero.jsx'

export default function TempleGarden() {
  return (
    <div>
      <PageHero 
        title="Temple Garden" 
        subtitle="Tulsi plants, flowers, and a pond that make the place peaceful" 
        image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About the Garden</h2>
        <p>
          Our temple garden is a serene oasis that surrounds the temple, creating a peaceful 
          and natural environment for devotees and visitors. The garden is carefully maintained 
          to provide a beautiful, tranquil space for meditation, reflection, and connection 
          with nature.
        </p>
        <p>
          The garden features traditional plants, flowers, and a peaceful pond, all designed 
          to enhance the spiritual atmosphere of the temple grounds.
        </p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Garden Features</h2>
        <div className="schedule-grid">
          <div className="schedule-card">
            <h3>🌿 Tulsi Plants</h3>
            <p>
              Sacred Tulsi (Holy Basil) plants are grown throughout the garden. Tulsi is 
              considered highly auspicious in our tradition and is used in daily worship. 
              The plants are carefully tended and used for aarti and prasadam.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Multiple varieties of Tulsi maintained year-round
            </p>
          </div>
          <div className="schedule-card">
            <h3>🌸 Flower Beds</h3>
            <p>
              Beautiful flower beds feature seasonal blooms including marigolds, roses, 
              jasmine, and other traditional flowers used in temple worship. The flowers 
              are harvested daily for decorating the deity and prayer room.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Seasonal rotation ensures flowers throughout the year
            </p>
          </div>
          <div className="schedule-card">
            <h3>💧 Peaceful Pond</h3>
            <p>
              A serene pond adds to the tranquility of the garden, with lotus plants and 
              water features that create a calming atmosphere. The pond is home to fish 
              and attracts birds, adding to the natural beauty.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Well-maintained water feature with aquatic plants
            </p>
          </div>
          <div className="schedule-card">
            <h3>🌳 Shade Trees</h3>
            <p>
              Mature trees provide shade and create a cool, comfortable environment for 
              visitors. The trees also attract birds and contribute to the peaceful 
              atmosphere of the garden.
            </p>
            <p className="muted" style={{ marginTop: '12px' }}>
              Native and traditional tree species
            </p>
          </div>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Garden Maintenance</h2>
        <p>
          Our garden is maintained by dedicated volunteers who work daily to keep it beautiful 
          and peaceful. The maintenance includes:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Daily watering and care of plants</li>
          <li>Regular pruning and trimming</li>
          <li>Seasonal planting and flower rotation</li>
          <li>Pond maintenance and cleaning</li>
          <li>Pathway maintenance</li>
          <li>Composting and organic gardening practices</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Spiritual Significance</h2>
        <p>
          The garden serves multiple spiritual purposes:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Provides a peaceful space for meditation and reflection</li>
          <li>Supplies fresh flowers and Tulsi for daily worship</li>
          <li>Creates a natural, calming environment</li>
          <li>Connects visitors with nature and the divine</li>
          <li>Offers a quiet space for personal prayer</li>
        </ul>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Visiting the Garden</h2>
        <p>
          The garden is open to all visitors during temple hours. It's a perfect place to:
        </p>
        <ul style={{ textAlign: 'left', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Take a peaceful walk</li>
          <li>Sit and meditate</li>
          <li>Enjoy the natural beauty</li>
          <li>Photograph the flowers and scenery</li>
          <li>Find a quiet spot for personal reflection</li>
        </ul>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Garden Hours:</strong> Same as temple hours (5:00 AM - 9:00 PM)</p>
          <p><strong>Best Time to Visit:</strong> Early morning or evening for the most peaceful experience</p>
          <p><strong>Note:</strong> Please respect the plants and maintain cleanliness</p>
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Volunteer Opportunities</h2>
        <p>
          We welcome volunteers who would like to help maintain the garden. If you have a 
          green thumb or simply enjoy gardening, your help would be greatly appreciated. 
          Contact the temple office to learn more about volunteer opportunities.
        </p>
        <div style={{ marginTop: '24px' }}>
          <p><strong>Contact:</strong> +91-XXXXXXXXXX</p>
          <p><strong>Email:</strong> info@sacredtemple.org</p>
        </div>
      </div>
    </div>
  )
}

