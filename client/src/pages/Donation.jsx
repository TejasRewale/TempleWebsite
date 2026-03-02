import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import IconCard from '../components/IconCard.jsx'
import { fetchDonationPublicSummary } from '../utils/api.js'

const DONOR_CHART_VISIBLE_KEY = 'donor_chart_visible'
const DONOR_CHART_SNAPSHOT_KEY = 'donor_chart_snapshot'
const DONOR_RECENT_LIST_KEY = 'donor_recent_list'

const simpleSteps = [
  { title: 'Pick an amount', detail: 'Decide how much you wish to offer today.' },
  { title: 'Choose a way to pay', detail: 'UPI, cards, or bank transfer-whatever is easy for you.' },
  { title: 'Fill your details', detail: 'Add your name and email so we can share a receipt.' },
  { title: 'Complete the payment', detail: 'Finish the payment and you are done!' }
]

function loadDonorChartVisibility() {
  try {
    return localStorage.getItem(DONOR_CHART_VISIBLE_KEY) !== '0'
  } catch {
    return true
  }
}

function loadDonorChartSnapshot() {
  try {
    const raw = localStorage.getItem(DONOR_CHART_SNAPSHOT_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    if (!parsed?.values || !Array.isArray(parsed.values)) return null
    return parsed
  } catch {
    return null
  }
}

function loadRecentDonors() {
  try {
    const raw = localStorage.getItem(DONOR_RECENT_LIST_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && Number(item.amount) > 0).slice(0, 8)
  } catch {
    return []
  }
}

function normalizeRecentDonors(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((item) => item && Number(item.amount) > 0)
    .map((item) => ({
      name: item.name || 'Devotee',
      email: item.email || '',
      amount: Number(item.amount) || 0,
      method: item.method || 'payment',
      createdAt: item.createdAt || new Date().toISOString(),
    }))
    .slice(0, 8)
}

export default function Donation() {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(loadDonorChartVisibility)
  const [chartData, setChartData] = useState(loadDonorChartSnapshot)
  const [recentDonors, setRecentDonors] = useState(loadRecentDonors)

  useEffect(() => {
    let mounted = true

    setIsVisible(loadDonorChartVisibility())
    setChartData(loadDonorChartSnapshot())
    setRecentDonors(loadRecentDonors())

    fetchDonationPublicSummary()
      .then((summary) => {
        if (!mounted) return
        if (summary?.chart?.values && Array.isArray(summary.chart.values)) {
          setChartData(summary.chart)
        }
        const normalized = normalizeRecentDonors(summary?.recentDonors)
        if (normalized.length > 0) setRecentDonors(normalized)
      })
      .catch(() => {})

    return () => {
      mounted = false
    }
  }, [])

  function handleDonateClick() {
    navigate('/donation/payment')
  }

  const chartMax = chartData?.values?.reduce((m, v) => Math.max(m, v.value), 1) || 1

  return (
    <div>
      <PageHero
        title="Support Our Temple"
        subtitle="Your kind help keeps daily pooja, meals, and seva running smoothly."
        image="https://images.unsplash.com/photo-1600298881974-6be1910a5087?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="card modern-card donation-simple-banner">
        <div>
          <h2>Make Your Donation</h2>
          <p>Click the button below to open the payment form. Enter your details, choose the amount, and submit. It takes less than a minute.</p>
        </div>
        <button className="btn" type="button" onClick={handleDonateClick}>Donate Now</button>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">How to Donate</h2>
        <div className="steps-grid">
          {simpleSteps.map(step => (
            <div key={step.title} className="step-card">
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Why Your Help Matters</h2>
        <div className="icon-grid">
          <IconCard
            icon="POOJA"
            title="Daily Pooja"
            description="Covers lamps, flowers, and prasadam every day."
            gradient="primary"
            clickable={true}
            onClick={() => navigate('/donation/daily-pooja')}
          />
          <IconCard
            icon="MEALS"
            title="Meals"
            description="Keeps the annadan kitchen serving hot food."
            gradient="secondary"
            clickable={true}
            onClick={() => navigate('/donation/meals')}
          />
          <IconCard
            icon="LEARN"
            title="Learning"
            description="Helps children attend free Sanskrit and music classes."
            gradient="accent"
            clickable={true}
            onClick={() => navigate('/donation/learning')}
          />
          <IconCard
            icon="CARE"
            title="Care"
            description="Supports medical camps and basic relief kits."
            gradient="success"
            clickable={true}
            onClick={() => navigate('/donation/care')}
          />
        </div>
      </div>

      <div className="card modern-card support-card">
        <h2>Need any help?</h2>
        <p>Call +91 98980 11223 or email donations@sacredtemple.org. We are happy to guide you.</p>
      </div>

      <div className="card modern-card">
        <h2 className="section-heading">Donations Overview</h2>
        {!isVisible || !chartData ? (
          <p className="muted">Donor chart is currently hidden.</p>
        ) : (
          <div className="donor-chart">
            <div className="donor-chart-header">
              <h3>Last 6 months</h3>
              <span>Total: Rs {Number(chartData.total || 0).toLocaleString()}</span>
            </div>
            <div className="donor-chart-grid">
              {chartData.values.map((item) => (
                <div key={item.key} className="donor-chart-item">
                  <div
                    className="donor-chart-bar"
                    style={{
                      height: `${Math.max(10, Math.round((item.value / Math.max(1, chartMax)) * 110))}px`
                    }}
                    title={`Rs ${Number(item.value || 0).toLocaleString()}`}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            {chartData.updatedAt && (
              <p className="muted" style={{ marginTop: '10px' }}>
                Updated: {new Date(chartData.updatedAt).toLocaleString()}
              </p>
            )}
          </div>
        )}

        <div style={{ marginTop: '18px' }}>
          <h3 style={{ marginBottom: '8px' }}>Recent Donors</h3>
          {recentDonors.length === 0 ? (
            <p className="muted" style={{ margin: 0 }}>No donor details available yet.</p>
          ) : (
            <div className="donor-list-compact">
              {recentDonors.map((donor, index) => (
                <div
                  key={`${donor.createdAt || 'date'}-${index}`}
                  className="simple-donor"
                  style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '10px', alignItems: 'center' }}
                >
                  <span>
                    {donor.name || 'Devotee'}
                    {donor.email ? (
                      <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {donor.email}
                      </span>
                    ) : null}
                  </span>
                  <strong>Rs {Number(donor.amount || 0).toLocaleString()}</strong>
                  <span style={{ fontSize: '0.8rem' }}>{new Date(donor.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}



