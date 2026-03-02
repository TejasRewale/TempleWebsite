import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero.jsx'

const DONOR_CHART_VISIBLE_KEY = 'donor_chart_visible'
const DONOR_CHART_SNAPSHOT_KEY = 'donor_chart_snapshot'

function loadDonorChartVisibility() {
  try {
    return localStorage.getItem(DONOR_CHART_VISIBLE_KEY) === '1'
  } catch {
    return false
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

export default function Donors() {
  const [isVisible, setIsVisible] = useState(loadDonorChartVisibility)
  const [chartData, setChartData] = useState(loadDonorChartSnapshot)

  useEffect(() => {
    setIsVisible(loadDonorChartVisibility())
    setChartData(loadDonorChartSnapshot())
  }, [])

  return (
    <div>
      <PageHero
        title="Our Donors"
        subtitle="Thank you for supporting daily pooja, annadan, and seva."
        image="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop"
      />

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
                      height: `${Math.max(10, Math.round((item.value / Math.max(1, chartData.values.reduce((m, v) => Math.max(m, v.value), 1))) * 110))}px`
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
      </div>
    </div>
  )
}
