import { useMemo, useState, useEffect } from 'react'
import { fetchEvents, fetchCommittee, fetchDonations, createEvent, updateEvent, deleteEvent, createCommitteeMember, updateCommitteeMember, deleteCommitteeMember, uploadImage, IMAGE_BASE } from '../utils/api.js'

const ADMIN_STORAGE_KEY = 'temple_admin_credentials'
const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'Tejas',
  name: 'Tejas',
  email: '',
  password: 'tejas@123',
}
const DONOR_CHART_VISIBLE_KEY = 'donor_chart_visible'
const DONOR_CHART_SNAPSHOT_KEY = 'donor_chart_snapshot'

function loadDonorChartVisibility() {
  try {
    return localStorage.getItem(DONOR_CHART_VISIBLE_KEY) === '1'
  } catch {
    return false
  }
}

export default function Admin() {
  const [showSignup, setShowSignup] = useState(false)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [sessionAdminPassword, setSessionAdminPassword] = useState('')
  const [authUser, setAuthUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('events')
  const [events, setEvents] = useState([])
  const [committee, setCommittee] = useState([])
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showDonorChart, setShowDonorChart] = useState(loadDonorChartVisibility)

  // Form states for events
  const [eventForm, setEventForm] = useState({
    title: '',
    summary: '',
    details: '',
    date: '',
    image: '',
    location: '',
  })
  const [editingEvent, setEditingEvent] = useState(null)

  // Form states for committee
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: '',
    focus: '',
    email: '',
    phone: '',
    photoUrl: '',
    termStart: '',
    termEnd: '',
  })
  const [editingMember, setEditingMember] = useState(null)

  useEffect(() => {
    // Default to login screen; signup is still available via toggle button
    setShowSignup(false)
    // Clear all form fields on mount to ensure empty fields
    setUsername('')
    setPassword('')
    setEmail('')
    setConfirmPassword('')
    setName('')
    setShowPassword(false)
    setShowConfirmPassword(false)

  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      loadData()
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (!isAuthenticated) return
    if (canViewTab(activeTab)) return
    const firstAllowed = ['events', 'committee', 'donors'].find(tab => canViewTab(tab))
    if (firstAllowed) setActiveTab(firstAllowed)
  }, [isAuthenticated, activeTab, authUser])

  function canDo() {
    return true
  }

  function canViewTab(tab) {
    return canDo(tab, 'view')
  }

  function buildDonorChartData(list) {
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

    const totals = new Map(months.map(m => [m.key, 0]))
    list.forEach((donation) => {
      const rawDate = donation?.createdAt || donation?.date
      const date = rawDate ? new Date(rawDate) : null
      if (!date || Number.isNaN(date.getTime())) return
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      if (!totals.has(key)) return
      const amt = Number(donation?.amount || 0)
      if (!Number.isFinite(amt)) return
      totals.set(key, totals.get(key) + amt)
    })

    const values = months.map(m => {
      const total = totals.get(m.key) || 0
      return { ...m, value: Math.round(total) }
    })
    const max = Math.max(1, ...values.map(v => v.value))
    const total = values.reduce((sum, v) => sum + v.value, 0)
    return { values, max, total }
  }

  const donorChartData = useMemo(() => buildDonorChartData(donations), [donations])

  useEffect(() => {
    try {
      localStorage.setItem(DONOR_CHART_VISIBLE_KEY, showDonorChart ? '1' : '0')
      if (showDonorChart) {
        const payload = {
          values: donorChartData.values,
          total: donorChartData.total,
          updatedAt: new Date().toISOString(),
        }
        localStorage.setItem(DONOR_CHART_SNAPSHOT_KEY, JSON.stringify(payload))
      } else {
        localStorage.removeItem(DONOR_CHART_SNAPSHOT_KEY)
      }
    } catch {
      // ignore storage errors
    }
  }, [showDonorChart, donorChartData])

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const storedCreds = getStoredCredentials()
      const adminPassword = storedCreds?.password || ''

      const [eventsData, committeeData, donationsData] = await Promise.all([
        fetchEvents().catch(err => {
          console.error('Error fetching events:', err)
          return []
        }),
        fetchCommittee().catch(err => {
          console.error('Error fetching committee:', err)
          return []
        }),
        fetchDonations(adminPassword).catch(err => {
          console.error('Error fetching donations:', err)
          return []
        }),
      ])
      setEvents(Array.isArray(eventsData) ? eventsData : [])
      setCommittee(Array.isArray(committeeData) ? committeeData : [])
      setDonations(Array.isArray(donationsData) ? donationsData : [])
      
      // Log for debugging
      console.log('Loaded data:', {
        events: eventsData?.length || 0,
        committee: committeeData?.length || 0,
        donations: donationsData?.length || 0
      })
    } catch (err) {
      console.error('Error loading data:', err)
      setError('Failed to load data: ' + (err.message || 'Unknown error'))
    } finally {
      setLoading(false)
    }
  }

  function getStoredCredentials() {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return sessionAdminPassword
          ? { username: 'admin', name: 'Admin', email: '', password: sessionAdminPassword }
          : DEFAULT_ADMIN_CREDENTIALS
      }
    }
    if (sessionAdminPassword) {
      return { username: 'admin', name: 'Admin', email: '', password: sessionAdminPassword }
    }
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(DEFAULT_ADMIN_CREDENTIALS))
    } catch {
      // ignore storage errors
    }
    return DEFAULT_ADMIN_CREDENTIALS
  }

  function handleSignup(e) {
    e.preventDefault()
    setError('')

    const trimmedUsername = username.trim()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    // Username validation
    if (!trimmedUsername) {
      setError('Username is required')
      return
    }
    if (trimmedUsername.length < 3) {
      setError('Username must be at least 3 characters long')
      return
    }
    if (trimmedUsername.length > 20) {
      setError('Username must be at most 20 characters long')
      return
    }
    const usernameRegex = /^[A-Za-z]+$/
    if (!usernameRegex.test(trimmedUsername)) {
      setError('Username can contain only letters (no numbers, spaces, or special characters)')
      return
    }

    // Name validation
    if (!trimmedName) {
      setError('Name is required')
      return
    }
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters long')
      return
    }
    if (trimmedName.length > 50) {
      setError('Name must be at most 50 characters long')
      return
    }
    const nameRegex = /^[A-Za-z\s]+$/
    if (!nameRegex.test(trimmedName)) {
      setError('Name can contain only letters and spaces (no numbers or special characters)')
      return
    }

    // Email validation
    if (!trimmedEmail) {
      setError('Email is required')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address')
      return
    }
    if (trimmedEmail.length > 100) {
      setError('Email must be at most 100 characters long')
      return
    }

    // Password validation
    if (!password) {
      setError('Password is required')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }
    if (password.length > 50) {
      setError('Password must be at most 50 characters long')
      return
    }
    const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
    if (!strongPasswordRegex.test(password)) {
      setError('Password must be 8+ characters and include at least one letter, one number, and one special character')
      return
    }

    // Confirm password validation
    if (!confirmPassword) {
      setError('Please confirm your password')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    // Store admin credentials
    const credentials = {
      username: trimmedUsername,
      name: trimmedName,
      email: email.trim(),
      password: password,
    }
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(credentials))
    setSuccess('Account created successfully! Please login.')
    setTimeout(() => {
      setShowSignup(false)
      setUsername('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setName('')
      setSuccess('')
    }, 1500)
  }

  function handleLogin(e) {
    e.preventDefault()
    setError('')

    const trimmedUsername = username.trim()

    const storedCreds = getStoredCredentials()
    
    if (!storedCreds) {
      if (!password) {
        setError('Password is required')
        return
      }
      // Fallback mode: allow direct login with admin password.
      // Protected API calls will validate this password on the server.
      setAuthUser({ type: 'main', name: 'Admin', role: 'Main Admin', username: 'admin', permissions: null })
      setSessionAdminPassword(password)
      setIsAuthenticated(true)
      setError('')
      setSuccess('Logged in with admin password mode')
      setTimeout(() => setSuccess(''), 2000)
      setPassword('')
      setUsername('')
      return
    }
    
    // Username validation
    if (!trimmedUsername) {
      setError('Username is required')
      return
    }
    if (trimmedUsername.length < 3) {
      setError('Username must be at least 3 characters long')
      return
    }
    const usernameRegex = /^[A-Za-z]+$/
    if (!usernameRegex.test(trimmedUsername)) {
      setError('Username can contain only letters (no numbers, spaces, or special characters)')
      return
    }
    
    // Password validation
    if (!password) {
      setError('Password is required')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }
    
    // Credentials check
    if (trimmedUsername !== storedCreds.username || password !== storedCreds.password) {
      setError('Incorrect username or password')
      return
    }
    
    setAuthUser({
      type: 'main',
      name: storedCreds.name || 'Admin',
      role: 'Main Admin',
      username: storedCreds.username || 'admin',
      permissions: null,
    })
    setSessionAdminPassword(storedCreds.password)
    setIsAuthenticated(true)
    setError('')
    setPassword('')
    setUsername('')
    setShowPassword(false)
  }

  function handleLogout() {
    setIsAuthenticated(false)
    setSessionAdminPassword('')
    setAuthUser(null)
    // Clear all form fields
    setPassword('')
    setUsername('')
    setEmail('')
    setConfirmPassword('')
    setName('')
    setShowPassword(false)
    setShowConfirmPassword(false)
    setError('')
    setSuccess('')
    // Force clear input fields by resetting the form state
    setTimeout(() => {
      setPassword('')
      setUsername('')
    }, 0)
  }

  function showMessage(msg, isError = false) {
    if (isError) {
      setError(msg)
      setSuccess('')
    } else {
      setSuccess(msg)
      setError('')
    }
    setTimeout(() => {
      setError('')
      setSuccess('')
    }, 3000)
  }

  // Basic client-side validation helpers to block numbers in text fields
  const validateTextField = (value, label, { required = true } = {}) => {
    const trimmed = (value || '').trim()
    if (!trimmed) {
      if (required) {
        setError(`${label} is required`)
        return false
      }
      return true
    }
    if (/\d/.test(trimmed)) {
      setError(`${label} cannot contain numbers`)
      return false
    }
    return true
  }

  const validateDigitField = (value, label, { required = false, min = 0, max = 0, exact = 0 } = {}) => {
    const trimmed = (value || '').trim()
    if (!trimmed) {
      if (required) {
        setError(`${label} is required`)
        return false
      }
      return true
    }
    if (!/^\d+$/.test(trimmed)) {
      setError(`${label} must contain numbers only`)
      return false
    }
    if (exact && trimmed.length !== exact) {
      setError(`${label} must be exactly ${exact} digits`)
      return false
    }
    if (min && trimmed.length < min) {
      setError(`${label} must be at least ${min} digits`)
      return false
    }
    if (max && trimmed.length > max) {
      setError(`${label} must be at most ${max} digits`)
      return false
    }
    return true
  }

  const validateEventFields = () => {
    if (!validateTextField(eventForm.title, 'Title')) return false
    if (!validateTextField(eventForm.summary, 'Summary')) return false
    if (!validateTextField(eventForm.details, 'Details', { required: false })) return false
    if (!validateTextField(eventForm.location, 'Location', { required: false })) return false
    if (!eventForm.date) {
      setError('Date is required')
      return false
    }
    return true
  }

  const validateCommitteeFields = () => {
    if (!validateTextField(memberForm.name, 'Name')) return false
    if (!validateTextField(memberForm.role, 'Role')) return false
    if (!validateTextField(memberForm.focus, 'Focus area', { required: false })) return false
    if (!validateDigitField(memberForm.phone, 'Phone', { required: false, min: 7, max: 15 })) return false
    if (!validateDigitField(memberForm.termStart, 'Term start', { required: false, exact: 4 })) return false
    if (!validateDigitField(memberForm.termEnd, 'Term end', { required: false, exact: 4 })) return false
    return true
  }

  const canCreateEvent = canDo('events', 'create')
  const canEditEvent = canDo('events', 'edit')
  const canDeleteEvent = canDo('events', 'delete')
  const canManageEventForm = canCreateEvent || canEditEvent

  const canCreateCommittee = canDo('committee', 'create')
  const canEditCommittee = canDo('committee', 'edit')
  const canDeleteCommittee = canDo('committee', 'delete')
  const canManageCommitteeForm = canCreateCommittee || canEditCommittee

  // Event handlers
  async function handleEventSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (editingEvent && !canEditEvent) {
      showMessage('Permission denied: cannot edit events', true)
      return
    }
    if (!editingEvent && !canCreateEvent) {
      showMessage('Permission denied: cannot create events', true)
      return
    }
    if (!validateEventFields()) return
    setLoading(true)
    const storedCreds = getStoredCredentials()
    if (!storedCreds || !storedCreds.password) {
      showMessage('Authentication error. Please login again.', true)
      setIsAuthenticated(false)
      return
    }
    const adminPassword = storedCreds.password
    try {
      if (editingEvent) {
        await updateEvent(editingEvent._id, eventForm, adminPassword)
        showMessage('Event updated successfully')
      } else {
        await createEvent(eventForm, adminPassword)
        showMessage('Event created successfully')
      }
      resetEventForm()
      loadData()
    } catch (err) {
      showMessage(err.message || 'Failed to save event', true)
    } finally {
      setLoading(false)
    }
  }

  async function handleEventDelete(id) {
    if (!canDeleteEvent) {
      showMessage('Permission denied: cannot delete events', true)
      return
    }
    if (!confirm('Are you sure you want to delete this event?')) return
    setLoading(true)
    const storedCreds = getStoredCredentials()
    if (!storedCreds || !storedCreds.password) {
      showMessage('Authentication error. Please login again.', true)
      setIsAuthenticated(false)
      return
    }
    const adminPassword = storedCreds.password
    try {
      await deleteEvent(id, adminPassword)
      showMessage('Event deleted successfully')
      loadData()
    } catch (err) {
      showMessage(err.message || 'Failed to delete event', true)
    } finally {
      setLoading(false)
    }
  }

  function startEditEvent(event) {
    if (!canEditEvent) {
      showMessage('Permission denied: cannot edit events', true)
      return
    }
    setEditingEvent(event)
    setEventForm({
      title: event.title || '',
      summary: event.summary || '',
      details: event.details || '',
      date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
      image: event.image || '',
      location: event.location || '',
    })
  }

  function resetEventForm() {
    setEventForm({
      title: '',
      summary: '',
      details: '',
      date: '',
      image: '',
      location: '',
    })
    setEditingEvent(null)
  }

  // Committee handlers
  async function handleMemberSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (editingMember && !canEditCommittee) {
      showMessage('Permission denied: cannot edit committee members', true)
      return
    }
    if (!editingMember && !canCreateCommittee) {
      showMessage('Permission denied: cannot create committee members', true)
      return
    }
    if (!validateCommitteeFields()) return
    setLoading(true)
    const storedCreds = getStoredCredentials()
    if (!storedCreds || !storedCreds.password) {
      showMessage('Authentication error. Please login again.', true)
      setIsAuthenticated(false)
      return
    }
    const adminPassword = storedCreds.password
    try {
      if (editingMember) {
        await updateCommitteeMember(editingMember._id, memberForm, adminPassword)
        showMessage('Committee member updated successfully')
      } else {
        await createCommitteeMember(memberForm, adminPassword)
        showMessage('Committee member added successfully')
      }
      resetMemberForm()
      loadData()
    } catch (err) {
      showMessage(err.message || 'Failed to save member', true)
    } finally {
      setLoading(false)
    }
  }

  async function handleMemberDelete(id) {
    if (!canDeleteCommittee) {
      showMessage('Permission denied: cannot delete committee members', true)
      return
    }
    if (!confirm('Are you sure you want to remove this committee member?')) return
    setLoading(true)
    const storedCreds = getStoredCredentials()
    if (!storedCreds || !storedCreds.password) {
      showMessage('Authentication error. Please login again.', true)
      setIsAuthenticated(false)
      return
    }
    const adminPassword = storedCreds.password
    try {
      await deleteCommitteeMember(id, adminPassword)
      showMessage('Committee member removed successfully')
      loadData()
    } catch (err) {
      showMessage(err.message || 'Failed to delete member', true)
    } finally {
      setLoading(false)
    }
  }

  function startEditMember(member) {
    if (!canEditCommittee) {
      showMessage('Permission denied: cannot edit committee members', true)
      return
    }
    setEditingMember(member)
    setMemberForm({
      name: member.name || '',
      role: member.role || '',
      focus: member.focus || '',
      email: member.email || '',
      phone: member.phone || '',
      photoUrl: member.photoUrl || '',
      termStart: member.termStart || '',
      termEnd: member.termEnd || '',
    })
  }

  function resetMemberForm() {
    setMemberForm({
      name: '',
      role: '',
      focus: '',
      email: '',
      phone: '',
      photoUrl: '',
      termStart: '',
      termEnd: '',
    })
    setEditingMember(null)
  }

  // Helper to resolve uploaded image URLs
  function resolveImageUrl(url) {
    if (!url) return ''
    if (url.startsWith('/uploads/')) {
      return `${IMAGE_BASE}${url}`
    }
    return url
  }

  // Image upload helpers
  async function handleEventImageChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)
    try {
      const result = await uploadImage(file)
      if (result?.url) {
        setEventForm(prev => ({ ...prev, image: result.url }))
        showMessage('Event image uploaded successfully')
      } else {
        showMessage('Failed to upload image', true)
      }
    } catch (err) {
      showMessage(err.message || 'Failed to upload image', true)
    } finally {
      setLoading(false)
    }
  }

  async function handleMemberPhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)
    try {
      const result = await uploadImage(file)
      if (result?.url) {
        setMemberForm(prev => ({ ...prev, photoUrl: result.url }))
        showMessage('Member photo uploaded successfully')
      } else {
        showMessage('Failed to upload photo', true)
      }
    } catch (err) {
      showMessage(err.message || 'Failed to upload photo', true)
    } finally {
      setLoading(false)
    }
  }

  // Auth UI
  if (!isAuthenticated) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: 'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(255, 237, 213, 0.7), transparent 55%), radial-gradient(ellipse 70% 60% at 80% 20%, rgba(255, 248, 220, 0.6), transparent 50%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255, 235, 205, 0.5), transparent 55%), #fff6eb',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(255, 248, 220, 0.4), transparent 60%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%'
        }}>
          {/* Form Section */}
          <div className="card modern-card" style={{ 
            maxWidth: '480px', 
            width: '100%',
            position: 'relative',
            zIndex: 1,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 12px 28px -4px rgba(194, 65, 12, 0.12)',
            border: '1px solid rgba(180, 120, 60, 0.2)',
            overflow: 'visible',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
          <div style={{ textAlign: 'center', marginBottom: showSignup ? '20px' : '30px' }}>
            <div style={{
              width: showSignup ? '48px' : '64px',
              height: showSignup ? '48px' : '64px',
              margin: '0 auto 12px',
              background: 'linear-gradient(135deg, #f97316, #ffa500)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: showSignup ? '24px' : '32px',
              boxShadow: '0 8px 20px rgba(249, 115, 22, 0.3)'
            }}>
              🏛️
            </div>
            <h1 style={{ 
              margin: 0, 
              fontSize: showSignup ? '24px' : '28px',
              fontWeight: '700',
              color: '#111827',
              letterSpacing: '-0.02em'
            }}>
              {showSignup ? 'Create Admin Account' : 'Admin Login'}
            </h1>
            <p style={{ 
              color: '#6b7280', 
              marginTop: '6px',
              fontSize: '0.9rem'
            }}>
              {showSignup 
                ? 'Create your admin account'
                : 'Enter your credentials to access admin panel'}
            </p>
          </div>
          
          {error && (
            <div style={{ 
              background: '#fee2e2', 
              color: '#b91c1c', 
              padding: '10px 12px', 
              borderRadius: '8px', 
              marginBottom: '12px',
              fontSize: '0.85rem'
            }}>
              {error}
            </div>
          )}
          
          {success && (
            <div style={{ 
              background: '#d1fae5', 
              color: '#065f46', 
              padding: '10px 12px', 
              borderRadius: '8px', 
              marginBottom: '12px',
              fontSize: '0.85rem'
            }}>
              {success}
            </div>
          )}

          {showSignup ? (
            <form onSubmit={handleSignup} autoComplete="off" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Username *</span>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  pattern="[A-Za-z]{3,20}"
                  title="Username must be 3-20 letters only (no numbers, spaces, or special characters)"
                  placeholder="Choose a username (3-20 letters)"
                  autoComplete="off"
                  name="signup-username"
                  id="signup-username"
                  minLength={3}
                  maxLength={20}
                    style={{ 
                      width: '100%', 
                      padding: '10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                  onFocus={e => e.target.style.borderColor = '#f97316'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Name *</span>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  pattern="[A-Za-z\s]{2,50}"
                  title="Name must be 2-50 characters with letters and spaces only (no numbers or special characters)"
                  placeholder="Your full name (2-50 characters)"
                  autoComplete="off"
                  name="signup-name"
                  id="signup-name"
                  minLength={2}
                  maxLength={50}
                    style={{ 
                      width: '100%', 
                      padding: '10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                  onFocus={e => e.target.style.borderColor = '#f97316'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Email *</span>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                  title="Please enter a valid email address"
                  placeholder="your@email.com"
                  autoComplete="off"
                  name="signup-email"
                  id="signup-email"
                  maxLength={100}
                    style={{ 
                      width: '100%', 
                      padding: '10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                  onFocus={e => e.target.style.borderColor = '#f97316'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Password *</span>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={8}
                    pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
                    title="At least 8 characters with letters, numbers and a special character"
                    placeholder="Strong password (letters, numbers, symbol)"
                    autoComplete="new-password"
                    name="signup-password"
                    id="signup-password"
                    style={{ 
                      width: '100%', 
                      padding: '10px 40px 10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6b7280',
                      fontSize: '18px'
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Confirm Password *</span>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    name="signup-confirm-password"
                    id="signup-confirm-password"
                    style={{ 
                      width: '100%', 
                      padding: '10px 40px 10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6b7280',
                      fontSize: '18px'
                    }}
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </label>
              <button 
                type="submit" 
                className="btn" 
                style={{ 
                  width: '100%', 
                  marginTop: '4px',
                  padding: '12px',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                  boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
              >
                Sign Up
              </button>
              <div style={{ textAlign: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e5e7eb' }}>
                <p style={{ margin: 0, color: '#6b7280', fontSize: '0.85rem' }}>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setShowSignup(false)
                      setShowPassword(false)
                      setShowConfirmPassword(false)
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#f97316',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}
                  >
                    Login
                  </button>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLogin} autoComplete="off" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.9rem' }}>Username *</span>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  pattern="[A-Za-z]{3,20}"
                  title="Username must be 3-20 letters only (no numbers, spaces, or special characters)"
                  placeholder="Enter your username (3-20 letters)"
                  autoComplete="off"
                  name="admin-username"
                  id="admin-username"
                  minLength={3}
                  maxLength={20}
                    style={{ 
                      width: '100%', 
                      padding: '10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                  onFocus={e => e.target.style.borderColor = '#f97316'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.9rem' }}>Password *</span>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={8}
                    pattern="(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
                    title="At least 8 characters with letters, numbers and a special character"
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    name="admin-password"
                    id="admin-password"
                    style={{ 
                      width: '100%', 
                      padding: '10px 40px 10px 14px', 
                      borderRadius: '8px', 
                      border: '2px solid #e5e7eb', 
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      backgroundColor: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6b7280',
                      fontSize: '18px'
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </label>
              <button 
                type="submit" 
                className="btn" 
                style={{ 
                  width: '100%', 
                  marginTop: '8px',
                  padding: '14px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                  boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
              >
                Login
              </button>
              <div style={{ textAlign: 'center', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #e5e7eb' }}>
                <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setShowSignup(true)
                      setShowPassword(false)
                      setShowConfirmPassword(false)
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#f97316',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </form>
          )}
          </div>
        </div>
      </div>
    )
  }

  // Admin Panel UI
  const storedCreds = getStoredCredentials()
  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div>
            <h1>🏛️ Temple Admin Panel</h1>
            <p>Welcome, {authUser?.name || storedCreds?.name || 'Admin'}{authUser?.role ? ` (${authUser.role})` : ''} • Manage events, committee members, and donors</p>
          </div>
          <button className="btn secondary" type="button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="admin-container">

        {error && (
          <div style={{ 
            background: '#fee2e2', 
            color: '#b91c1c', 
            padding: '12px', 
            borderRadius: '8px', 
            marginBottom: '20px' 
          }}>
            {error}
          </div>
        )}
        
        {success && (
          <div style={{ 
            background: '#d1fae5', 
            color: '#065f46', 
            padding: '12px', 
            borderRadius: '8px', 
            marginBottom: '20px' 
          }}>
            {success}
          </div>
        )}

        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '32px',
          background: '#fff',
          padding: '6px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e5e7eb'
        }}>
          {canViewTab('events') && (
            <button
              onClick={() => setActiveTab('events')}
              style={{
                padding: '14px 28px',
                border: 'none',
                background: activeTab === 'events' ? 'linear-gradient(135deg, #f97316, #ff8c00)' : 'transparent',
                color: activeTab === 'events' ? '#000000' : '#6b7280',
                cursor: 'pointer',
                borderRadius: '8px',
                fontWeight: activeTab === 'events' ? '600' : '500',
                fontSize: '1rem',
                transition: 'all 0.2s',
                boxShadow: activeTab === 'events' ? '0 4px 12px rgba(249, 115, 22, 0.3)' : 'none'
              }}
            >
              Events
            </button>
          )}
          {canViewTab('committee') && (
            <button
              onClick={() => setActiveTab('committee')}
              style={{
                padding: '14px 28px',
                border: 'none',
                background: activeTab === 'committee' ? 'linear-gradient(135deg, #f97316, #ff8c00)' : 'transparent',
                color: activeTab === 'committee' ? '#000000' : '#6b7280',
                cursor: 'pointer',
                borderRadius: '8px',
                fontWeight: activeTab === 'committee' ? '600' : '500',
                fontSize: '1rem',
                transition: 'all 0.2s',
                boxShadow: activeTab === 'committee' ? '0 4px 12px rgba(249, 115, 22, 0.3)' : 'none'
              }}
            >
              Committee
            </button>
          )}
          {canViewTab('donors') && (
            <button
              onClick={() => setActiveTab('donors')}
              style={{
                padding: '14px 28px',
                border: 'none',
                background: activeTab === 'donors' ? 'linear-gradient(135deg, #f97316, #ff8c00)' : 'transparent',
                color: activeTab === 'donors' ? '#000000' : '#6b7280',
                cursor: 'pointer',
                borderRadius: '8px',
                fontWeight: activeTab === 'donors' ? '600' : '500',
                fontSize: '1rem',
                transition: 'all 0.2s',
                boxShadow: activeTab === 'donors' ? '0 4px 12px rgba(249, 115, 22, 0.3)' : 'none'
              }}
            >
              Donors
            </button>
          )}
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            Loading...
          </div>
        )}

        {activeTab === 'events' && (
          <div style={{ display: 'grid', gridTemplateColumns: canManageEventForm ? '1fr 1fr' : '1fr', gap: '30px' }}>
            {canManageEventForm && (
            <div className="card modern-card" style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  {editingEvent ? '✏️ Edit Event' : '➕ Add New Event'}
                </h2>
                <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {editingEvent ? 'Update event details below' : 'Fill in the event information'}
                </p>
              </div>
              <form onSubmit={handleEventSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Title *</span>
                  <input
                    type="text"
                    value={eventForm.title}
                    onChange={e => setEventForm({ ...eventForm, title: e.target.value })}
                    required
                    pattern="^[^0-9]+$"
                    title="Numbers are not allowed in the title"
                    placeholder="Enter event title"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Summary *</span>
                  <textarea
                    value={eventForm.summary}
                    onChange={e => setEventForm({ ...eventForm, summary: e.target.value })}
                    required
                    rows="3"
                    placeholder="Brief description of the event"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'inherit',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Details</span>
                  <textarea
                    value={eventForm.details}
                    onChange={e => setEventForm({ ...eventForm, details: e.target.value })}
                    rows="4"
                    placeholder="Full event details (optional)"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'inherit',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Date *</span>
                  <input
                    type="date"
                    value={eventForm.date}
                    onChange={e => setEventForm({ ...eventForm, date: e.target.value })}
                    required
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Event Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleEventImageChange}
                    style={{
                      padding: '10px 8px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#6b7280' }}>
                    <span>{eventForm.image ? 'Current image:' : 'Preview:'}</span>
                    <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '120px', height: '72px', overflow: 'hidden', borderRadius: '8px', border: '1px solid #e5e7eb', background: '#f9fafb' }}>
                        <img
                          src={eventForm.image ? resolveImageUrl(eventForm.image) : 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400&auto=format&fit=crop'}
                          alt={eventForm.image ? 'Event preview' : 'Event placeholder'}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      {eventForm.image && <code style={{ wordBreak: 'break-all' }}>{resolveImageUrl(eventForm.image)}</code>}
                    </div>
                  </div>
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Location</span>
                  <input
                    type="text"
                    value={eventForm.location}
                    onChange={e => setEventForm({ ...eventForm, location: e.target.value })}
                    placeholder="Event location (optional)"
                    pattern="^[^0-9]+$"
                    title="Numbers are not allowed in the location"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button 
                    type="submit" 
                    className="btn" 
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: '14px 24px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                      color: '#000000',
                      fontWeight: '600',
                      fontSize: '1rem',
                      border: 'none',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)',
                      transition: 'all 0.2s',
                      opacity: loading ? 0.6 : 1
                    }}
                    onMouseEnter={e => !loading && (e.target.style.transform = 'translateY(-2px)')}
                    onMouseLeave={e => !loading && (e.target.style.transform = 'translateY(0)')}
                  >
                    {loading ? 'Saving...' : editingEvent ? 'Update Event' : 'Create Event'}
                  </button>
                  {editingEvent && (
                    <button 
                      type="button" 
                      onClick={resetEventForm}
                      style={{
                        padding: '14px 24px',
                        borderRadius: '10px',
                        background: '#6b7280',
                        color: '#fff',
                        fontWeight: '600',
                        fontSize: '1rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => e.target.style.background = '#4b5563'}
                      onMouseLeave={e => e.target.style.background = '#6b7280'}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
            )}

            <div className="card modern-card" style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  📋 Existing Events
                </h2>
                <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {events.length} {events.length === 1 ? 'event' : 'events'} total
                </p>
              </div>
              <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }}>
                {events.length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    color: '#6b7280'
                  }}>
                    <div style={{ marginBottom: '12px', borderRadius: '12px', overflow: 'hidden', maxWidth: '280px', margin: '0 auto 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                      <img
                        src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400&auto=format&fit=crop"
                        alt="Events"
                        style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <p style={{ margin: 0, fontSize: '1rem' }}>No events yet</p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>Create your first event using the form</p>
                  </div>
                ) : (
                  events.map(event => (
                    <div 
                      key={event._id} 
                      style={{ 
                        padding: '20px', 
                        border: '2px solid #e5e7eb', 
                        borderRadius: '12px', 
                        marginBottom: '12px',
                        background: '#fff',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#f97316'
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.1)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#e5e7eb'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem', fontWeight: '600', color: '#111827' }}>
                        {event.title}
                      </h3>
                      <p style={{ margin: '0 0 12px', color: '#6b7280', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        📅 {new Date(event.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                        {event.location && <span style={{ marginLeft: '12px' }}>📍 {event.location}</span>}
                      </p>
                      {event.summary && (
                        <p style={{ margin: '0 0 12px', color: '#4b5563', fontSize: '0.9rem', lineHeight: '1.5' }}>
                          {event.summary.length > 100 ? event.summary.substring(0, 100) + '...' : event.summary}
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '10px' }}>
                        {canEditEvent && (
                        <button
                          onClick={() => startEditEvent(event)}
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '0.9rem',
                            background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(249, 115, 22, 0.3)'
                          }}
                          onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
                          onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
                        >
                          ✏️ Edit
                        </button>
                        )}
                        {canDeleteEvent && (
                        <button
                          onClick={() => handleEventDelete(event._id)}
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '0.9rem',
                            background: '#dc2626',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)'
                          }}
                          onMouseEnter={e => {
                            e.target.style.background = '#b91c1c'
                            e.target.style.transform = 'translateY(-2px)'
                          }}
                          onMouseLeave={e => {
                            e.target.style.background = '#dc2626'
                            e.target.style.transform = 'translateY(0)'
                          }}
                        >
                          🗑️ Delete
                        </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'committee' && (
          <div style={{ display: 'grid', gridTemplateColumns: canManageCommitteeForm ? '1fr 1fr' : '1fr', gap: '30px' }}>
            {canManageCommitteeForm && (
            <div className="card modern-card" style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  {editingMember ? '✏️ Edit Member' : '➕ Add Committee Member'}
                </h2>
                <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {editingMember ? 'Update member details below' : 'Fill in the committee member information'}
                </p>
              </div>
              <form onSubmit={handleMemberSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Name *</span>
                  <input
                    type="text"
                    value={memberForm.name}
                    onChange={e => setMemberForm({ ...memberForm, name: e.target.value })}
                    required
                    pattern="^[^0-9]+$"
                    title="Numbers are not allowed in the name"
                    placeholder="Full name"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Role *</span>
                  <input
                    type="text"
                    value={memberForm.role}
                    onChange={e => setMemberForm({ ...memberForm, role: e.target.value })}
                    required
                    pattern="^[^0-9]+$"
                    title="Numbers are not allowed in the role"
                    placeholder="e.g., Chairperson, Secretary"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Focus Area</span>
                  <input
                    type="text"
                    value={memberForm.focus}
                    onChange={e => setMemberForm({ ...memberForm, focus: e.target.value })}
                    placeholder="e.g., Strategic Vision, Finance"
                    pattern="^[^0-9]+$"
                    title="Numbers are not allowed in the focus area"
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Email</span>
                    <input
                      type="email"
                      value={memberForm.email}
                      onChange={e => setMemberForm({ ...memberForm, email: e.target.value })}
                      placeholder="email@example.com"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                        background: '#fff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#f97316'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Phone</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="\d{7,15}"
                      title="Enter digits only (7-15 digits)"
                      value={memberForm.phone}
                      onChange={e => setMemberForm({ ...memberForm, phone: e.target.value })}
                      placeholder="Digits only, e.g., 9876543210"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                        background: '#fff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#f97316'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </label>
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Member Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleMemberPhotoChange}
                    style={{
                      padding: '10px 8px',
                      borderRadius: '10px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      outline: 'none',
                      background: '#fff'
                    }}
                    onFocus={e => e.target.style.borderColor = '#f97316'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#6b7280' }}>
                    <span>{memberForm.photoUrl ? 'Current photo:' : 'Preview:'}</span>
                    <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '80px', height: '80px', overflow: 'hidden', borderRadius: '999px', border: '1px solid #e5e7eb', background: '#f9fafb' }}>
                        <img
                          src={memberForm.photoUrl ? resolveImageUrl(memberForm.photoUrl) : 'https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=200&auto=format&fit=crop'}
                          alt={memberForm.photoUrl ? 'Member preview' : 'Member placeholder'}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      {memberForm.photoUrl && <code style={{ wordBreak: 'break-all' }}>{resolveImageUrl(memberForm.photoUrl)}</code>}
                    </div>
                  </div>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Term Start</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      pattern="\d{4}"
                      min="1900"
                      max="2100"
                      title="Enter a 4-digit year"
                      value={memberForm.termStart}
                      onChange={e => setMemberForm({ ...memberForm, termStart: e.target.value })}
                      placeholder="2024"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                        background: '#fff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#f97316'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontWeight: '600', color: '#374151', fontSize: '0.95rem' }}>Term End</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      pattern="\d{4}"
                      min="1900"
                      max="2100"
                      title="Enter a 4-digit year"
                      value={memberForm.termEnd}
                      onChange={e => setMemberForm({ ...memberForm, termEnd: e.target.value })}
                      placeholder="2026"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                        background: '#fff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#f97316'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </label>
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button 
                    type="submit" 
                    className="btn" 
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: '14px 24px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                      color: '#000000',
                      fontWeight: '600',
                      fontSize: '1rem',
                      border: 'none',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)',
                      transition: 'all 0.2s',
                      opacity: loading ? 0.6 : 1
                    }}
                    onMouseEnter={e => !loading && (e.target.style.transform = 'translateY(-2px)')}
                    onMouseLeave={e => !loading && (e.target.style.transform = 'translateY(0)')}
                  >
                    {loading ? 'Saving...' : editingMember ? 'Update Member' : 'Add Member'}
                  </button>
                  {editingMember && (
                    <button 
                      type="button" 
                      onClick={resetMemberForm}
                      style={{
                        padding: '14px 24px',
                        borderRadius: '10px',
                        background: '#6b7280',
                        color: '#fff',
                        fontWeight: '600',
                        fontSize: '1rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => e.target.style.background = '#4b5563'}
                      onMouseLeave={e => e.target.style.background = '#6b7280'}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
            )}

            <div className="card modern-card" style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  👥 Committee Members
                </h2>
                <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {committee.length} {committee.length === 1 ? 'member' : 'members'} total
                </p>
              </div>
              <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }}>
                {committee.length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    color: '#6b7280'
                  }}>
                    <div style={{ marginBottom: '12px', borderRadius: '12px', overflow: 'hidden', maxWidth: '280px', margin: '0 auto 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                      <img
                        src="https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=400&auto=format&fit=crop"
                        alt="Committee"
                        style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <p style={{ margin: 0, fontSize: '1rem' }}>No members yet</p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>Add your first committee member using the form</p>
                  </div>
                ) : (
                  committee.map(member => {
                    const rawPhoto = member.photo || member.photoUrl
                    const photo = resolveImageUrl(rawPhoto || '')
                    return (
                    <div 
                      key={member._id} 
                      style={{ 
                        padding: '20px', 
                        border: '2px solid #e5e7eb', 
                        borderRadius: '12px', 
                        marginBottom: '12px',
                        background: '#fff',
                        transition: 'all 0.2s',
                        display: 'grid',
                        gridTemplateColumns: 'auto 1fr',
                        gap: '16px',
                        alignItems: 'center'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#f97316'
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.1)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#e5e7eb'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        border: '2px solid #e5e7eb',
                        background: '#f3f4f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '600',
                        color: '#4b5563'
                      }}>
                        {photo ? (
                          <img
                            src={photo}
                            alt={member.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <span>{member.name?.charAt(0) || '?'}</span>
                        )}
                      </div>
                      <div>
                      <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem', fontWeight: '600', color: '#111827' }}>
                        {member.name}
                      </h3>
                      <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '0.95rem', fontWeight: '500' }}>
                        {member.role}
                      </p>
                      {member.focus && (
                        <p style={{ margin: '0 0 12px', color: '#4b5563', fontSize: '0.9rem' }}>
                          Focus: {member.focus}
                        </p>
                      )}
                      {(member.email || member.phone) && (
                        <div style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {member.email && (
                            <p style={{ margin: 0, color: '#6b7280', fontSize: '0.85rem' }}>
                              📧 {member.email}
                            </p>
                          )}
                          {member.phone && (
                            <p style={{ margin: 0, color: '#6b7280', fontSize: '0.85rem' }}>
                              📞 {member.phone}
                            </p>
                          )}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '10px' }}>
                        {canEditCommittee && (
                        <button
                          onClick={() => startEditMember(member)}
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '0.9rem',
                            background: 'linear-gradient(135deg, #f97316, #ff8c00)',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(249, 115, 22, 0.3)'
                          }}
                          onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
                          onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
                        >
                          ✏️ Edit
                        </button>
                        )}
                        {canDeleteCommittee && (
                        <button
                          onClick={() => handleMemberDelete(member._id)}
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '0.9rem',
                            background: '#dc2626',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)'
                          }}
                          onMouseEnter={e => {
                            e.target.style.background = '#b91c1c'
                            e.target.style.transform = 'translateY(-2px)'
                          }}
                          onMouseLeave={e => {
                            e.target.style.background = '#dc2626'
                            e.target.style.transform = 'translateY(0)'
                          }}
                        >
                          🗑️ Delete
                        </button>
                        )}
                      </div>
                      </div>
                    </div>
                  )})
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'donors' && (
          <div className="card modern-card" style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ 
                margin: 0, 
                fontSize: '24px',
                fontWeight: '700',
                color: '#111827',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                Donors
              </h2>
              <p style={{ margin: '8px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                {donations.length} {donations.length === 1 ? 'donation' : 'donations'} total
              </p>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              background: '#f9fafb',
              marginBottom: '20px'
            }}>
              <div>
                <p style={{ margin: 0, fontWeight: '600', color: '#111827' }}>Public donors chart</p>
                <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '0.85rem' }}>
                  Show the monthly donations chart on the public Donors page.
                </p>
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={showDonorChart}
                  onChange={e => setShowDonorChart(e.target.checked)}
                />
                <span style={{ fontWeight: '600', color: showDonorChart ? '#0f766e' : '#9ca3af' }}>
                  {showDonorChart ? 'Visible' : 'Hidden'}
                </span>
              </label>
            </div>

            <div style={{
              borderRadius: '14px',
              border: '1px solid #e5e7eb',
              padding: '16px',
              marginBottom: '24px',
              background: '#fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', color: '#111827' }}>Last 6 months</h3>
                <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                  Total: Rs {donorChartData.total.toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '10px', alignItems: 'end', minHeight: '140px' }}>
                {donorChartData.values.map(item => (
                  <div key={item.key} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        height: `${Math.max(10, Math.round((item.value / donorChartData.max) * 110))}px`,
                        borderRadius: '10px',
                        background: 'linear-gradient(180deg, #f97316, #fb923c)',
                        boxShadow: '0 6px 14px rgba(249, 115, 22, 0.25)'
                      }}
                      title={`Rs ${item.value.toLocaleString()}`}
                    />
                    <span style={{ display: 'block', marginTop: '6px', fontSize: '0.8rem', color: '#6b7280' }}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }}>
              {donations.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '40px 20px',
                  color: '#6b7280'
                }}>
                  <p style={{ margin: 0, fontSize: '1rem' }}>No donors yet</p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#9ca3af' }}>
                    Donation records will appear after successful payments
                  </p>
                </div>
              ) : (
                donations.map(donation => (
                  <div 
                    key={donation._id} 
                    style={{ 
                      padding: '20px', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '12px', 
                      marginBottom: '12px',
                      background: '#fff',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = '#f97316'
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.1)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '#e5e7eb'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem', fontWeight: '600', color: '#111827' }}>
                      {donation.name}
                    </h3>
                    <p style={{ margin: '0 0 10px', color: '#6b7280', fontSize: '0.9rem' }}>
                      {donation.email}
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <p style={{ margin: 0, color: '#111827', fontWeight: '600' }}>
                        Amount: {donation.amount}
                      </p>
                      <p style={{ margin: 0, color: '#4b5563', textTransform: 'uppercase' }}>
                        Method: {donation.method}
                      </p>
                      <p style={{ margin: 0, color: '#4b5563' }}>
                        Status: {donation.status || 'completed'}
                      </p>
                      <p style={{ margin: 0, color: '#6b7280', fontSize: '0.85rem' }}>
                        Date: {new Date(donation.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {donation.paymentId && (
                      <p style={{ margin: '10px 0 0', color: '#6b7280', fontSize: '0.85rem' }}>
                        Payment ID: {donation.paymentId}
                      </p>
                    )}
                    {donation.note && (
                      <p style={{ margin: '6px 0 0', color: '#6b7280', fontSize: '0.85rem' }}>
                        Note: {donation.note}
                      </p>
                    )}
                    {donation.upiApp && (
                      <p style={{ margin: '6px 0 0', color: '#6b7280', fontSize: '0.85rem' }}>
                        UPI App: {donation.upiApp}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
