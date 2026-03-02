import { useEffect, useState } from 'react'
import { createTemple, deleteTemple, fetchTemples, updateTemple } from '../utils/api.js'

const SUPER_ADMIN_STORAGE_KEY = 'super_admin_credentials'

export default function SuperAdmin() {
  const [showSignup, setShowSignup] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [temples, setTemples] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({
    name: '',
    slug: '',
    location: '',
    logoUrl: '',
    isActive: true,
  })

  useEffect(() => {
    const stored = localStorage.getItem(SUPER_ADMIN_STORAGE_KEY)
    setShowSignup(!stored)
  }, [])

  function getStoredCredentials() {
    const raw = localStorage.getItem(SUPER_ADMIN_STORAGE_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return null
    }
  }

  async function load(includeInactive = true) {
    setLoading(true)
    setError('')
    try {
      const data = await fetchTemples(includeInactive)
      setTemples(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e.message || 'Failed to load temples')
    } finally {
      setLoading(false)
    }
  }

  function handleSignup(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const trimmedUsername = username.trim()
    if (!trimmedUsername) return setError('Username is required')
    if (trimmedUsername.length < 3) return setError('Username must be at least 3 characters')
    if (!/^[A-Za-z]+$/.test(trimmedUsername)) return setError('Username can contain only letters')
    if (!password) return setError('Password is required')
    if (password.length < 8) return setError('Password must be at least 8 characters')
    if (password !== confirmPassword) return setError('Passwords do not match')

    localStorage.setItem(
      SUPER_ADMIN_STORAGE_KEY,
      JSON.stringify({ username: trimmedUsername, password })
    )
    setSuccess('Super admin account created. Please login.')
    setShowSignup(false)
    setPassword('')
    setConfirmPassword('')
  }

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const creds = getStoredCredentials()
    if (!creds) {
      setError('No super admin account found. Please sign up first.')
      setShowSignup(true)
      return
    }
    if (username.trim() !== creds.username || password !== creds.password) {
      setError('Incorrect username or password')
      return
    }

    setIsAuthenticated(true)
    setUsername('')
    setPassword('')
    await load(true)
  }

  function handleLogout() {
    setIsAuthenticated(false)
    setTemples([])
    setError('')
    setSuccess('')
    setUsername('')
    setPassword('')
    setConfirmPassword('')
  }

  async function onCreate(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        location: form.location,
        logoUrl: form.logoUrl,
        isActive: form.isActive,
        theme: {
          primaryOrange: '#f97316',
          primaryYellow: '#fbbf24',
          primaryRed: '#ef4444',
        },
      }
      await createTemple(payload)
      setSuccess('Temple created')
      setForm({ name: '', slug: '', location: '', logoUrl: '', isActive: true })
      await load(true)
    } catch (e2) {
      setError(e2.message || 'Failed to create temple')
    } finally {
      setLoading(false)
    }
  }

  async function toggleActive(t) {
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      await updateTemple(t._id, { isActive: !t.isActive })
      setSuccess('Updated')
      await load(true)
    } catch (e) {
      setError(e.message || 'Failed to update')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(t) {
    if (!confirm(`Delete temple "${t.name}"?`)) return
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      await deleteTemple(t._id)
      setSuccess('Deleted')
      await load(true)
    } catch (e) {
      setError(e.message || 'Failed to delete')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          padding: '0',
          background: 'linear-gradient(135deg, #fff8f0 0%, #fffdf8 100%)',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div className="card modern-card card-lift" style={{ maxWidth: '480px', width: '100%' }}>
          <h2 className="section-heading">{showSignup ? 'Super Admin Sign Up' : 'Super Admin Login'}</h2>
          <p className="muted">
            Create super admin account once, then login to add/manage temples.
          </p>

          <form className="form" style={{ marginTop: '12px' }} onSubmit={showSignup ? handleSignup : handleLogin}>
            <label>
              <span>Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Letters only"
                required
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                required
              />
            </label>
            {showSignup && (
              <label>
                <span>Confirm Password</span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  required
                />
              </label>
            )}

            <button className="btn" type="submit" disabled={loading}>
              {showSignup ? 'Create Account' : 'Login'}
            </button>
            <button
              className="btn secondary"
              type="button"
              onClick={() => {
                setShowSignup(!showSignup)
                setError('')
                setSuccess('')
              }}
            >
              {showSignup ? 'Have account? Login' : 'No account? Sign Up'}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}
          {success && (
            <div className="empty-state" style={{ borderStyle: 'solid', marginTop: '12px' }}>
              {success}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="admin-shell">
      {/* Header – same style as Admin header but for Super Admin */}
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div>
            <h1>🏛️ Super Admin Panel</h1>
            <p>Manage temples and multi-website settings</p>
          </div>
          <button className="btn secondary" type="button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="admin-container">
        {error && <div className="error-message">{error}</div>}
        {success && (
          <div className="empty-state" style={{ borderStyle: 'solid', marginTop: '12px' }}>
            {success}
          </div>
        )}

        <div className="admin-two-col">
          {/* Left: Add Temple (like Admin form card) */}
          <div
            className="card modern-card"
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb',
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                ➕ Add Temple
              </h2>
              <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                Fill in the temple information
              </p>
            </div>

            <form
              onSubmit={onCreate}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Name *</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="Temple name"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Slug *</span>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="e.g. vitthal-rakhumai"
                    required
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Location</span>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="City / Area (optional)"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Logo URL</span>
                  <input
                    value={form.logoUrl}
                    onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                    placeholder="https://..."
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                  />
                </label>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#374151', fontWeight: '600' }}>
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  style={{ width: '18px', height: '18px' }}
                />
                Active
              </label>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '12px 18px',
                  fontSize: '0.95rem',
                  background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                  color: '#000000',
                  fontWeight: '700',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 10px rgba(249, 115, 22, 0.25)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                {loading ? 'Saving...' : 'Create Temple'}
              </button>
            </form>
          </div>

          {/* Right: Existing Temples (like Admin list card) */}
          <div
            className="card modern-card"
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb',
            }}
          >
            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  🏛️ Existing Temples
                </h2>
                <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {temples.length} {temples.length === 1 ? 'temple' : 'temples'} total
                </p>
              </div>

              <button
                type="button"
                onClick={() => load(true)}
                disabled={loading}
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: '#6b7280',
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#4b5563')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#6b7280')}
              >
                Refresh
              </button>
            </div>

            {loading && <div className="loading-spinner" style={{ margin: '12px auto' }} />}

            <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }}>
              {!temples.length && !loading ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
                  <p style={{ margin: 0, fontSize: '1rem' }}>No temples yet</p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>
                    Create your first temple using the form
                  </p>
                </div>
              ) : (
                temples.map((t) => (
                  <div
                    key={t._id}
                    style={{
                      padding: '20px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      marginBottom: '12px',
                      background: '#fff',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#f97316'
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e5e7eb'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>
                          {t.name}
                        </h3>
                        <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
                          <span style={{ fontWeight: 600 }}>slug:</span> {t.slug}
                        </p>
                        {t.location && (
                          <p style={{ margin: '6px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                            📍 {t.location}
                          </p>
                        )}
                      </div>

                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 12px',
                          borderRadius: '999px',
                          fontSize: '0.85rem',
                          fontWeight: '700',
                          background: t.isActive ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                          color: t.isActive ? '#166534' : '#991b1b',
                          border: `1px solid ${t.isActive ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => toggleActive(t)}
                        disabled={loading}
                        style={{
                          padding: '10px 14px',
                          fontSize: '0.9rem',
                          background: '#6b7280',
                          color: '#fff',
                          fontWeight: '700',
                          border: 'none',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = '#4b5563')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = '#6b7280')}
                      >
                        {t.isActive ? 'Disable' : 'Enable'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(t)}
                        disabled={loading}
                        style={{
                          padding: '10px 14px',
                          fontSize: '0.9rem',
                          background: '#dc2626',
                          color: '#fff',
                          fontWeight: '700',
                          border: 'none',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#b91c1c'
                          e.currentTarget.style.transform = 'translateY(-2px)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = '#dc2626'
                          e.currentTarget.style.transform = 'translateY(0)'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
