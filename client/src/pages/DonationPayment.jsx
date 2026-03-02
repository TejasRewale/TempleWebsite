import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createDonation, createDonationOrder } from '../utils/api.js'

const DONOR_CHART_VISIBLE_KEY = 'donor_chart_visible'
const DONOR_CHART_SNAPSHOT_KEY = 'donor_chart_snapshot'
const DONOR_RECENT_LIST_KEY = 'donor_recent_list'

const termsList = [
  'You agree to share information entered on this page with the temple trust (owner of this page) and the payment partner.',
  'Donations are voluntary and non-refundable as per applicable laws.',
  'Demo mode: if gateway is not configured, payment is simulated for testing.',
  'Funds support daily pooja, meals, and community seva.'
]

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

function updateDonorChartSnapshot(amount) {
  try {
    const now = new Date()
    const months = []
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      months.push({
        key,
        label: d.toLocaleString('default', { month: 'short' }),
        value: 0,
      })
    }

    let existing = null
    const raw = localStorage.getItem(DONOR_CHART_SNAPSHOT_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.values && Array.isArray(parsed.values)) {
        existing = parsed
      }
    }

    const existingMap = new Map((existing?.values || []).map((v) => [v.key, Number(v.value || 0)]))
    const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    const normalizedAmount = Math.max(0, Number(amount) || 0)

    const values = months.map((m) => {
      const base = existingMap.get(m.key) || 0
      const increment = m.key === currentKey ? normalizedAmount : 0
      return { ...m, value: Math.round(base + increment) }
    })

    const total = values.reduce((sum, item) => sum + Number(item.value || 0), 0)
    localStorage.setItem(
      DONOR_CHART_SNAPSHOT_KEY,
      JSON.stringify({
        values,
        total,
        updatedAt: new Date().toISOString(),
      })
    )

    // Keep existing visibility choice; default to visible only when key does not exist yet.
    if (localStorage.getItem(DONOR_CHART_VISIBLE_KEY) == null) {
      localStorage.setItem(DONOR_CHART_VISIBLE_KEY, '1')
    }
  } catch {
    // ignore localStorage errors
  }
}

function appendRecentDonorEntry({ name, email, amount, method }) {
  try {
    const raw = localStorage.getItem(DONOR_RECENT_LIST_KEY)
    const existing = raw ? JSON.parse(raw) : []
    const list = Array.isArray(existing) ? existing : []
    list.unshift({
      name: name || 'Devotee',
      email: email || '',
      amount: Number(amount) || 0,
      method: method || 'payment',
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem(DONOR_RECENT_LIST_KEY, JSON.stringify(list.slice(0, 20)))
  } catch {
    // ignore localStorage errors
  }
}

export default function DonationPayment() {
  const navigate = useNavigate()
  const [donation, setDonation] = useState({ email: '', phone: '', amount: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [demoMethod, setDemoMethod] = useState('upi')
  const [demoData, setDemoData] = useState({
    upiId: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    bank: '',
    wallet: '',
  })
  const [demoError, setDemoError] = useState('')
  const paymentRef = useRef(null)

  useEffect(() => {
    paymentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  function handleFieldChange(field, value) {
    setDonation(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  function formatAmount(value) {
    const amt = Number(value)
    if (!value || Number.isNaN(amt) || !Number.isFinite(amt) || amt <= 0) return '0.00'
    return amt.toFixed(2)
  }

  function validate() {
    const trimmedEmail = donation.email.trim()
    if (!trimmedEmail) return 'Please enter your email address'
    if (trimmedEmail.length > 100) return 'Email must be at most 100 characters long'

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      return 'Please enter a valid email address (e.g., yourname@example.com)'
    }

    const trimmedPhone = donation.phone.trim()
    if (!trimmedPhone) return 'Please enter your phone number'
    const phoneDigits = trimmedPhone.replace(/\D/g, '')
    if (phoneDigits.length !== 10) {
      return 'Please enter a valid 10-digit phone number'
    }

    const amt = Number(donation.amount)
    if (!donation.amount || donation.amount.trim() === '') return 'Please enter the donation amount'
    if (isNaN(amt) || !isFinite(amt)) return 'Please enter a valid number for the amount'
    if (amt < 1) return 'Donation amount must be at least Rs 1'
    if (amt > 10000000) return 'Donation amount cannot exceed Rs 1,00,00,000'

    if (!Number.isInteger(amt) && amt % 1 !== 0) {
      const decimals = amt.toString().split('.')[1]
      if (decimals && decimals.length > 2) return 'Amount can have at most 2 decimal places'
    }

    return ''
  }

  async function completeDemoPayment(amount, name) {
    const recordMethod = demoMethod === 'upi' ? 'upi' : 'card'
    await createDonation({
      name,
      email: donation.email.trim(),
      amount,
      method: recordMethod,
      paymentId: `DEMO-${demoMethod.toUpperCase()}-${Date.now()}`,
      note: `Demo payment (${demoMethod})`,
    })
    updateDonorChartSnapshot(amount)
    appendRecentDonorEntry({ name, email: donation.email.trim(), amount, method: demoMethod })

    const params = new URLSearchParams({
      name,
      amount: String(amount),
      method: 'Demo',
    })
    navigate(`/donation/success?${params.toString()}`)
  }

  function handleDemoFieldChange(field, value) {
    setDemoData((prev) => ({ ...prev, [field]: value }))
    if (demoError) setDemoError('')
  }

  function validateDemoMethod() {
    if (demoMethod === 'upi') {
      const upi = demoData.upiId.trim()
      if (!upi) return 'Please enter UPI ID'
      if (!upi.includes('@')) return 'Please enter a valid UPI ID (example@bank)'
      return ''
    }
    if (demoMethod === 'card') {
      const cardNumber = demoData.cardNumber.replace(/\s/g, '')
      if (cardNumber.length < 12 || cardNumber.length > 19) return 'Please enter a valid card number'
      if (!demoData.cardName.trim()) return 'Please enter card holder name'
      if (!/^\d{2}\/\d{2}$/.test(demoData.cardExpiry.trim())) return 'Use expiry in MM/YY format'
      if (!/^\d{3,4}$/.test(demoData.cardCvv.trim())) return 'Enter valid CVV'
      return ''
    }
    if (demoMethod === 'netbanking') {
      if (!demoData.bank) return 'Please choose your bank'
      return ''
    }
    if (demoMethod === 'wallet') {
      if (!demoData.wallet) return 'Please choose a wallet'
      return ''
    }
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const msg = validate()
    if (msg) {
      setError(msg)
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const sdkLoaded = await loadRazorpayScript()
      if (!sdkLoaded || !window.Razorpay) {
        throw new Error('Razorpay SDK failed to load. Please check your internet and try again.')
      }

      const amount = Number(donation.amount)
      const name = 'Devotee'

      let orderResponse
      try {
        orderResponse = await createDonationOrder({
          amount,
          email: donation.email.trim(),
          phone: donation.phone.trim(),
          name,
        })
      } catch (orderError) {
        const msg = orderError?.message || ''
        if (msg.toLowerCase().includes('payment gateway is not configured')) {
          setSubmitting(false)
          setDemoMethod('upi')
          setDemoError('')
          setDemoModalOpen(true)
          return
        }
        throw orderError
      }

      const { keyId, order } = orderResponse || {}
      if (!order?.id) {
        throw new Error('Unable to initialize payment. Please try again.')
      }

      const razorpay = new window.Razorpay({
        key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Vitthal Rakhumai Temple',
        description: 'Donation',
        order_id: order.id,
        prefill: {
          name,
          email: donation.email.trim(),
          contact: donation.phone.trim(),
        },
        notes: {
          source: 'temple-donation-page',
        },
        theme: {
          color: '#ea580c',
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false)
          },
        },
        handler: async (response) => {
          try {
            const paymentMethod = response?.method === 'upi' ? 'upi' : 'card'
            await createDonation({
              name,
              email: donation.email.trim(),
              amount,
              method: paymentMethod,
              paymentId: response?.razorpay_payment_id || '',
              note: `Razorpay order ${order.id}`,
            })
            updateDonorChartSnapshot(amount)
            appendRecentDonorEntry({ name, email: donation.email.trim(), amount, method: paymentMethod })

            const params = new URLSearchParams({
              name,
              amount: String(amount),
              method: 'Razorpay',
            })
            navigate(`/donation/success?${params.toString()}`)
          } catch (saveError) {
            setError(saveError?.message || 'Payment captured but failed to save donation record.')
          } finally {
            setSubmitting(false)
          }
        },
      })

      razorpay.open()
    } catch (err) {
      setError(err?.message || 'Payment initialization failed. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="donation-checkout" ref={paymentRef}>
        <div className="donation-checkout-header">
          <div className="donation-brand">
            <div className="donation-logo" aria-hidden="true">
              <span>SG</span>
            </div>
            <div>
              <p className="donation-brand-title">Vitthal Rakhumai Temple</p>
              <p className="donation-brand-subtitle">Temple Trust</p>
            </div>
          </div>
        </div>

        <div className="donation-checkout-body">
          <div className="donation-left">
            <h1>Donation</h1>
            <div className="donation-rule" />
            <div className="donation-terms">
              <h3>Terms & Conditions:</h3>
              <p>{termsList[0]}</p>
              <p>{termsList[1]}</p>
              <p>{termsList[2]}</p>
              <p>{termsList[3]}</p>
            </div>
            <div className="donation-powered">
              <span>Powered by</span>
              <strong>Razorpay</strong>
            </div>
          </div>

          <div className="donation-right">
            <div className="donation-card">
              <div className="donation-card-header">
                <h2>Payment Details</h2>
                <div className="donation-rule small" />
              </div>

              {error && <div className="error-message">{error}</div>}

              <form className="donation-form" onSubmit={handleSubmit}>
                <label>
                  Amount
                  <div className="input-with-prefix">
                    <span>Rs</span>
                    <input
                      type="number"
                      min="1"
                      max="10000000"
                      step="0.01"
                      value={donation.amount}
                      onChange={e => handleFieldChange('amount', e.target.value)}
                      placeholder="Enter Amount"
                      required
                    />
                  </div>
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    value={donation.email}
                    onChange={e => handleFieldChange('email', e.target.value)}
                    placeholder=""
                    required
                    maxLength={100}
                  />
                </label>

                <label>
                  Phone
                  <input
                    type="tel"
                    value={donation.phone}
                    onChange={e => handleFieldChange('phone', e.target.value)}
                    placeholder=""
                    required
                    inputMode="numeric"
                    title="Please enter a 10-digit phone number"
                  />
                </label>

                <div className="donation-pay-row">
                  <div className="donation-badges">
                    <span>UPI</span>
                    <span>VISA</span>
                    <span>RuPay</span>
                    <span>Mastercard</span>
                  </div>
                  <button className="donation-pay" type="submit" disabled={submitting}>
                    {submitting ? 'Please wait...' : `Pay Rs ${formatAmount(donation.amount)}`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {demoModalOpen && (
        <div className="demo-checkout-overlay">
          <div className="demo-checkout-shell">
            <div className="demo-checkout-head">
              <span>Vitthal Rakhumai Temple - Demo Checkout</span>
              <button type="button" onClick={() => setDemoModalOpen(false)}>x</button>
            </div>
            <div className="demo-checkout-main">
              <div className="demo-checkout-summary">
                <div className="demo-summary-card">
                  <p>Price Summary</p>
                  <strong>Rs {formatAmount(donation.amount)}</strong>
                  <span>+ Fee</span>
                </div>
                <div className="demo-summary-user">Using as +91 {donation.phone}</div>
                <div className="demo-summary-offer">Offers on UPI, Card and Wallet</div>
              </div>

              <div className="demo-checkout-options">
                <div className="demo-method-list">
                  <button type="button" className={demoMethod === 'upi' ? 'active' : ''} onClick={() => setDemoMethod('upi')}>
                    <span>UPI</span>
                    <small>4 Offers</small>
                  </button>
                  <button type="button" className={demoMethod === 'card' ? 'active' : ''} onClick={() => setDemoMethod('card')}>
                    <span>Cards</span>
                    <small>2 Offers</small>
                  </button>
                  <button type="button" className={demoMethod === 'netbanking' ? 'active' : ''} onClick={() => setDemoMethod('netbanking')}>
                    <span>Netbanking</span>
                    <small>10+ Banks</small>
                  </button>
                  <button type="button" className={demoMethod === 'wallet' ? 'active' : ''} onClick={() => setDemoMethod('wallet')}>
                    <span>Wallet</span>
                    <small>Fast Checkout</small>
                  </button>
                </div>

                <div className="demo-method-panel">
                  <h3>Payment Options</h3>
                  {demoMethod === 'upi' && (
                    <div className="demo-panel-card">
                      <label>
                        UPI ID
                        <input
                          type="text"
                          value={demoData.upiId}
                          onChange={(e) => handleDemoFieldChange('upiId', e.target.value)}
                          placeholder="yourname@oksbi"
                        />
                      </label>
                      <p>or scan QR with any UPI app</p>
                    </div>
                  )}
                  {demoMethod === 'card' && (
                    <div className="demo-panel-card">
                      <label>
                        Card Number
                        <input
                          type="text"
                          value={demoData.cardNumber}
                          onChange={(e) => handleDemoFieldChange('cardNumber', e.target.value)}
                          placeholder="1234 5678 9012 3456"
                        />
                      </label>
                      <label>
                        Card Holder Name
                        <input
                          type="text"
                          value={demoData.cardName}
                          onChange={(e) => handleDemoFieldChange('cardName', e.target.value)}
                          placeholder="Name on card"
                        />
                      </label>
                      <div className="demo-inline-fields">
                        <label>
                          Expiry
                          <input
                            type="text"
                            value={demoData.cardExpiry}
                            onChange={(e) => handleDemoFieldChange('cardExpiry', e.target.value)}
                            placeholder="MM/YY"
                          />
                        </label>
                        <label>
                          CVV
                          <input
                            type="password"
                            value={demoData.cardCvv}
                            onChange={(e) => handleDemoFieldChange('cardCvv', e.target.value)}
                            placeholder="123"
                          />
                        </label>
                      </div>
                    </div>
                  )}
                  {demoMethod === 'netbanking' && (
                    <div className="demo-panel-card">
                      <label>
                        Select Bank
                        <select
                          value={demoData.bank}
                          onChange={(e) => handleDemoFieldChange('bank', e.target.value)}
                        >
                          <option value="">Choose bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                        </select>
                      </label>
                    </div>
                  )}
                  {demoMethod === 'wallet' && (
                    <div className="demo-panel-card">
                      <label>
                        Select Wallet
                        <select
                          value={demoData.wallet}
                          onChange={(e) => handleDemoFieldChange('wallet', e.target.value)}
                        >
                          <option value="">Choose wallet</option>
                          <option value="paytm">Paytm</option>
                          <option value="phonepe">PhonePe</option>
                          <option value="amazonpay">Amazon Pay</option>
                          <option value="mobikwik">MobiKwik</option>
                        </select>
                      </label>
                    </div>
                  )}

                  {demoError && <div className="error-message">{demoError}</div>}

                  <button
                    type="button"
                    className="donation-pay demo-final-pay"
                    onClick={async () => {
                      const validationError = validateDemoMethod()
                      if (validationError) {
                        setDemoError(validationError)
                        return
                      }
                      const amount = Number(donation.amount)
                      const name = 'Devotee'
                      setSubmitting(true)
                      try {
                        await completeDemoPayment(amount, name)
                      } catch (e) {
                        setError(e?.message || 'Demo payment failed')
                      } finally {
                        setSubmitting(false)
                        setDemoModalOpen(false)
                      }
                    }}
                    disabled={submitting}
                  >
                    {submitting ? 'Please wait...' : `Pay Rs ${formatAmount(donation.amount)} (Demo)`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
