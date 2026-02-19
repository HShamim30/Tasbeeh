import SEO from '../components/SEO'

function Privacy() {
  return (
    <>
      <SEO 
        title="Privacy Policy - Digital Tasbeeh | Your Privacy Matters"
        description="Digital Tasbeeh privacy policy. We do not collect personal data, require login, or track users. Your worship remains private between you and Allah."
        keywords="digital tasbeeh privacy, islamic app privacy, tasbeeh counter privacy policy"
        canonical="https://digitaltasbeeh.com/privacy"
      />

      <section className="privacy-page">
        <div className="container privacy-content">
          <h1>Privacy Policy</h1>
          
          <p>
            At Digital Tasbeeh, we believe that your worship is a private matter between you and Allah. 
            This principle guides every decision we make about your data. In short: we do not collect it.
          </p>

          <h2>No Account Required</h2>
          <p>
            Digital Tasbeeh does not require you to create an account, sign in, or provide any personal 
            information. You can use all features of our tasbeeh counter without telling us who you are. 
            Your identity remains your own.
          </p>

          <h2>No Personal Data Collection</h2>
          <p>
            We do not collect, store, or process any personal data. This includes:
          </p>
          <ul>
            <li>Names or usernames</li>
            <li>Email addresses</li>
            <li>Phone numbers</li>
            <li>Location data</li>
            <li>Device identifiers</li>
            <li>IP addresses (we do not log them)</li>
          </ul>

          <h2>No Tracking or Analytics</h2>
          <p>
            We do not use third-party analytics services like Google Analytics. We do not track your 
            behavior, monitor your sessions, or analyze your usage patterns. We do not use cookies 
            for tracking purposes.
          </p>

          <h2>Local Browser Storage Only</h2>
          <p>
            To save your counter progress and preferences (such as dark mode setting), we use your 
            browser's local storage. This data:
          </p>
          <ul>
            <li>Stays on your device only</li>
            <li>Is never transmitted to our servers</li>
            <li>Is never shared with third parties</li>
            <li>Can be deleted at any time by clearing your browser data</li>
          </ul>

          <h2>No Third-Party Sharing</h2>
          <p>
            Since we do not collect any data, we have nothing to share with third parties. We do not 
            sell, rent, or trade any information because we simply do not have any.
          </p>

          <h2>No Advertisements</h2>
          <p>
            Digital Tasbeeh does not display advertisements. This means we have no advertising partners 
            who might want to track you or collect your data.
          </p>

          <h2>External Fonts</h2>
          <p>
            We use Google Fonts to display beautiful typography. When you load our website, your browser 
            may make a request to Google's font servers. Google's privacy policy applies to this request. 
            This is the only external service our website connects to.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            If we ever change our privacy practices (which we do not anticipate), we will update this 
            page. Our commitment to your privacy is fundamental to our mission.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about our privacy practices, you may reach out to us. However, 
            rest assured that our approach is simple: we do not want your data, and we do not take it.
          </p>

          <p style={{ marginTop: '32px', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
            Last updated: February 2026
          </p>
        </div>
      </section>
    </>
  )
}

export default Privacy
