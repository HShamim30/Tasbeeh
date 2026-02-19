import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

function Home() {
  return (
    <>
      <SEO 
        title="Digital Tasbeeh - Free Online Dhikr Counter | Islamic Counter App"
        description="A beautiful digital tasbeeh experience. Free online dhikr counter for Muslims worldwide. Track your Subhanallah, Alhamdulillah, and Allahu Akbar counts easily."
        keywords="digital tasbeeh online, free tasbeeh counter, online dhikr counter, ramadan tasbeeh tracker, islamic counter app"
        canonical="https://digitaltasbeeh.com"
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>A Beautiful Digital Tasbeeh Experience</h1>
          <p className="hero-subtitle">
            Reconnect with your faith through mindful remembrance of Allah. Our free online dhikr counter 
            helps you maintain your daily tasbeeh practice with simplicity, focus, and spiritual intention.
          </p>
          <div className="hero-buttons">
            <Link to="/counter" className="btn btn-primary">
              Start Counting
            </Link>
            <a href="#features" className="btn btn-secondary">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Muslims Love Digital Tasbeeh</h2>
            <p>Designed with your spiritual journey in mind. Simple, respectful, and always free.</p>
          </div>

          <div className="features-grid">
            <article className="card feature-card">
              <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
              </svg>
              <h3>Simple & Distraction-Free</h3>
              <p>No ads, no clutter. Just you and your dhikr. Focus entirely on your remembrance of Allah without any interruptions.</p>
            </article>

            <article className="card feature-card">
              <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <h3>100% Free Forever</h3>
              <p>Our tasbeeh counter is completely free with no hidden charges, subscriptions, or premium features. Everyone deserves access to spiritual tools.</p>
            </article>

            <article className="card feature-card">
              <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3" />
                <path d="M17 3v6h6" />
              </svg>
              <h3>Ramadan Special Mode</h3>
              <p>Track your increased dhikr during the blessed month of Ramadan. Easily set goals for 33, 99, or 100 repetitions after each prayer.</p>
            </article>

            <article className="card feature-card">
              <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <circle cx="12" cy="20" r="1" />
              </svg>
              <h3>Works Offline</h3>
              <p>Your count is saved locally in your browser. No internet required once loaded. Perfect for maintaining dhikr anywhere, anytime.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-section">
        <div className="container">
          <div className="section-header">
            <h2>Designed for Your Spiritual Journey</h2>
            <p>We built Digital Tasbeeh with one purpose: to help you stay connected to Allah through consistent remembrance.</p>
          </div>

          <div className="why-grid">
            <div className="why-item">
              <div className="why-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <div className="why-content">
                <h3>Unwavering Focus</h3>
                <p>In a world full of distractions, our counter provides a clean, peaceful space for your dhikr. No notifications, no interruptions—just mindful counting that brings you closer to Allah.</p>
              </div>
            </div>

            <div className="why-item">
              <div className="why-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div className="why-content">
                <h3>Built with Ihsan</h3>
                <p>Every feature has been thoughtfully designed with the concept of Ihsan—striving for excellence. From the calming colors to the smooth animations, we aim to enhance your worship experience.</p>
              </div>
            </div>

            <div className="why-item">
              <div className="why-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div className="why-content">
                <h3>Complete Privacy</h3>
                <p>No account creation, no personal data collection, no tracking. Your worship is between you and Allah alone. We respect that sacred relationship completely.</p>
              </div>
            </div>

            <div className="why-item">
              <div className="why-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <div className="why-content">
                <h3>For Muslims Worldwide</h3>
                <p>Whether you are in Jakarta, Cairo, London, or New York—Digital Tasbeeh works beautifully on any device. Designed to serve the global Muslim community with proper Arabic text support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ramadan Section */}
      <section className="section ramadan-section">
        <div className="container">
          <div className="ramadan-content">
            <div className="ramadan-text">
              <h2>Perfect for Ramadan & Beyond</h2>
              <p>
                During the blessed month of Ramadan, many Muslims increase their dhikr and worship. 
                Digital Tasbeeh makes it easy to track your tasbih after each prayer and throughout the day.
              </p>
              <ul className="ramadan-features">
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Track 33x Subhanallah, Alhamdulillah, Allahu Akbar
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Set custom targets for extended dhikr sessions
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Progress saved automatically
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Beautiful dark mode for night prayers
                </li>
              </ul>
            </div>

            <div className="ramadan-card">
              <h3>Common Dhikr Targets</h3>
              <div className="dhikr-targets">
                <div className="dhikr-target">
                  <span>33</span>
                  <small>After Salah</small>
                </div>
                <div className="dhikr-target">
                  <span>99</span>
                  <small>Asma ul Husna</small>
                </div>
                <div className="dhikr-target">
                  <span>100</span>
                  <small>Morning/Evening</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Begin Your Dhikr Journey Today</h2>
          <p style={{ maxWidth: '600px', margin: '16px auto 32px' }}>
            Join thousands of Muslims who use Digital Tasbeeh to maintain their daily remembrance. 
            Start counting your blessings now.
          </p>
          <Link to="/counter" className="btn btn-primary">
            Open Tasbeeh Counter
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
