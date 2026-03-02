import PageHero from '../components/PageHero.jsx'

export default function ShreeIdol() {
  return (
    <div>
      <PageHero 
        title="Lord Vitthal & Goddess Rakhumai" 
        subtitle="The divine deities of Vitthal Rakhumai Mandir" 
        image="https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card">
        <h2 className="section-heading">About the Deities</h2>
        <p>Vitthal Rakhumai Mandir is dedicated to Lord Vitthal and Goddess Rakhumai (Rukmini). These divine idols are the center of our temple's spiritual life. The idols are beautifully adorned with jewelry and silk clothes. The serene presence of Lord Vitthal and Goddess Rakhumai brings peace and blessings to all devotees who visit our temple.</p>
        <p>Every day, we perform rituals, bathe the deities with herbs, sandalwood, and flowers to keep them clean and pure. Devotees come from near and far to seek the blessings of Lord Vitthal and Goddess Rakhumai.</p>
      </div>

      <div className="card modern-card">
        <h3 className="section-heading">Devotional Practices</h3>
        <ul style={{ lineHeight: 1.8, marginBottom: 0 }}>
          <li><strong>Daily Pooja:</strong> Regular prayers and rituals are performed for Lord Vitthal and Goddess Rakhumai every day.</li>
          <li><strong>Festival Celebrations:</strong> Special celebrations during important festivals dedicated to the deities.</li>
          <li><strong>Abhishekam:</strong> Sacred bathing of the deities with holy water, milk, and other auspicious items.</li>
          <li><strong>Prasad Distribution:</strong> Blessed food offerings are distributed to devotees daily, made with devotion and purity.</li>
          <li><strong>Flower Decorations:</strong> Beautiful flowers like jasmine, lotus, and marigold adorn the deities, changing with seasons and festivals.</li>
        </ul>
      </div>
    </div>
  )
}

