import SEO from '../components/SEO'

function About() {
  return (
    <>
      <SEO 
        title="About Digital Tasbeeh - Our Mission to Help Muslims with Dhikr"
        description="Learn about Digital Tasbeeh, a free online dhikr counter created to help Muslims worldwide maintain their daily remembrance of Allah with simplicity and focus."
        keywords="about digital tasbeeh, islamic dhikr app, muslim counter website, free tasbeeh"
        canonical="https://digitaltasbeeh.com/about"
      />

      <div className="about-page">
        <section className="hero">
          <div className="container">
            <h1>About Digital Tasbeeh</h1>
            <p className="hero-subtitle">
              A humble effort to help Muslims maintain their connection with Allah through consistent remembrance.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container about-content">
            <div className="about-section">
              <h2>Who We Are</h2>
              <p>
                Digital Tasbeeh was created by Muslims, for Muslims. We are a small team of believers who 
                recognized the need for a simple, distraction-free tool that helps our brothers and sisters 
                maintain their daily dhikr practice in an increasingly digital world.
              </p>
              <p>
                We understand that while technology can sometimes distance us from our spiritual practices, 
                it can also be harnessed to strengthen them. Our goal is to make the latter possible through 
                thoughtful, respectful design.
              </p>
            </div>

            <div className="about-section">
              <h2>Our Mission</h2>
              <p>
                Our mission is simple: to provide the global Muslim community with a free, beautiful, and 
                functional digital tasbeeh counter that respects both the sanctity of dhikr and the privacy 
                of the individual.
              </p>
              <p>
                We believe that the remembrance of Allah should be accessible to everyone, regardless of 
                their location, economic status, or technical expertise. A person doing dhikr on a bus in 
                Jakarta deserves the same quality tool as someone in a mosque in Madinah.
              </p>
            </div>

            <div className="about-section">
              <h2>Why We Built Digital Tasbeeh</h2>
              <p>
                The Prophet Muhammad (peace be upon him) encouraged constant remembrance of Allah. In a famous 
                hadith, he said: "The comparison of the one who remembers Allah and the one who does not remember 
                Allah is like that of the living and the dead." (Sahih Bukhari)
              </p>
              <p>
                We noticed that many existing digital counters were cluttered with ads, required unnecessary 
                account creation, or simply did not feel appropriate for an act of worship. We wanted to create 
                something different—something that felt as peaceful and focused as the dhikr itself.
              </p>
              <p>
                Digital Tasbeeh was born from this desire. We removed everything unnecessary and focused on 
                what matters: helping you count your blessings and maintain your spiritual practice.
              </p>
            </div>

            <div className="about-section">
              <h2>Designed With Simplicity & Ihsan</h2>
              <p>
                The concept of Ihsan—excellence in worship—guided our design process. The Prophet (peace be 
                upon him) described Ihsan as "worshipping Allah as if you see Him, and if you do not see Him, 
                then He sees you."
              </p>
              <p>
                We applied this principle to our work. Every color choice, every animation, every feature 
                (or deliberate lack thereof) was made with the intention of creating a tool worthy of 
                accompanying your worship. The calm green palette evokes the gardens of Paradise. The 
                smooth, gentle animations mirror the tranquility that dhikr should bring to the heart.
              </p>
              <p>
                We deliberately avoided flashy features, gamification elements, or social sharing buttons. 
                Your dhikr is between you and Allah—it needs no audience, no leaderboard, no badges.
              </p>
            </div>

            <div className="about-section">
              <h2>For Muslims Worldwide</h2>
              <p>
                The Ummah spans every continent and includes speakers of countless languages. While we have 
                started with English, we have ensured that Arabic text is displayed correctly with proper 
                right-to-left formatting and beautiful Arabic typography.
              </p>
              <p>
                Digital Tasbeeh works on any modern device—whether you are using an older smartphone or 
                the latest tablet. We have optimized our website to load quickly even on slower connections, 
                because we know that reliable internet is not a given everywhere in the world.
              </p>
              <p>
                Once loaded, the counter works offline, saving your progress locally. This means you can 
                use it during travel, in areas with poor connectivity, or simply when you prefer to disconnect.
              </p>
            </div>

            <div className="about-section">
              <h2>A Note of Gratitude</h2>
              <p>
                We are grateful to Allah for giving us the opportunity to create this tool, and we ask Him 
                to accept it as a form of sadaqah jariyah—ongoing charity. We pray that every count made 
                through Digital Tasbeeh brings the user closer to Allah and brings blessings to all involved 
                in its creation.
              </p>
              <p>
                If Digital Tasbeeh has helped you in any way, we ask only that you remember the creators in 
                your duas. And if you have any suggestions for improvement, we welcome your feedback—we are 
                always striving to serve the Ummah better.
              </p>
              <p style={{ marginTop: '24px', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
                May Allah accept your worship and grant you peace in this life and the next.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default About
