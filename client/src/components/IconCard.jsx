export default function IconCard({ icon, title, description, gradient = 'primary', onClick, clickable = false }) {
  const gradients = {
    primary: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
    secondary: 'linear-gradient(135deg, var(--secondary), var(--secondary-light))',
    accent: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
    success: 'linear-gradient(135deg, var(--primary-strong), var(--success))',
  }
  
  const gradientStyle = gradients[gradient] || gradients.primary
  
  return (
    <div 
      className={`icon-card ${clickable || onClick ? 'clickable' : ''}`}
      onClick={onClick}
      style={{ cursor: onClick || clickable ? 'pointer' : 'default' }}
    >
      <div 
        className="icon-circle" 
        style={{ background: gradientStyle }}
      >
        <span style={{ fontSize: '2rem' }}>{icon}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

