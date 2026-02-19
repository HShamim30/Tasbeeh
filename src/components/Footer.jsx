import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="logo" aria-label="Digital Tasbeeh Home">
              <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span>Digital Tasbeeh</span>
            </Link>
            <p>
              A simple, distraction-free digital tasbeeh counter designed to help Muslims 
              maintain their daily dhikr practice with ease and focus.
            </p>
          </div>

          <div className="footer-nav">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/counter">Tasbeeh Counter</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-info">
            <h3 className="footer-title">Features</h3>
            <ul className="footer-links">
              <li>Free Online Dhikr Counter</li>
              <li>Works Offline</li>
              <li>No Account Required</li>
              <li>Ramadan Special Mode</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Digital Tasbeeh. All rights reserved.</p>
          <p style={{ marginTop: '8px', fontSize: '0.75rem' }}>
            May Allah accept your worship and grant you peace.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
