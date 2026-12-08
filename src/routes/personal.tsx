import { createFileRoute } from '@tanstack/react-router'
import { FacebookIcon, InstagramIcon, TwitterIcon } from '../components/BrandIcons'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { MusicPlayer } from '../components/MusicPlayer'

export const Route = createFileRoute('/personal')({
  component: Personal,
})

function Personal() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="personal-hero">
          <div className="shell">
            <div className="personal-hero-copy">
              <h1>Beyond the code</h1>
              <p className="personal-hero-summary">
                Away from distributed systems and AI agents, I mix melodic techno, produce
                electronic sets, and spend time in Karnataka&apos;s Western Ghats.
              </p>
            </div>
          </div>
        </section>

        <section className="editorial-band editorial-band-tinted">
          <div className="shell">
            <div className="editorial-band-header">
              <h2>The Beatlog</h2>
            </div>

            <div className="beatlog-stage">
              <MusicPlayer />

              <article className="beatlog-story">
                <p>
                  Picked up DJing as a creative outlet and completed coursework in DJing and
                  electronic music production at <strong>Resonance Studios</strong> in 2017.
                </p>
                <p>
                  Mentored by industry veterans <strong>DJ Shahil</strong> for DJing and{' '}
                  <strong>DJ Pawas Gupta</strong> for music production. Later collaborated with{' '}
                  <strong>Jaideep Shetty</strong> to form the duo <strong>The Beatlog</strong>.
                </p>

                <div className="beatlog-note">
                  <p>
                    Played multiple New Year&apos;s Eve sets in Shakaleshpur, focusing on melodic
                    techno and progressive house journeys.
                  </p>
                </div>

                <div className="beatlog-links" aria-label="The Beatlog social links">
                  <a
                    href="https://www.instagram.com/thebeatlog/"
                    target="_blank"
                    rel="noreferrer"
                    className="beatlog-social-item"
                  >
                    <InstagramIcon size={16} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://www.facebook.com/thebeatlog/"
                    target="_blank"
                    rel="noreferrer"
                    className="beatlog-social-item"
                  >
                    <FacebookIcon size={16} />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://twitter.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="beatlog-social-item"
                  >
                    <TwitterIcon size={16} />
                    <span>Twitter</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="editorial-band">
          <div className="shell">
            <div className="location-feature">
              <div className="location-media">
                <img
                  src="/images/western-ghats.jpg"
                  alt="Misty rainforest ridges of the Western Ghats near Sullia, Karnataka at twilight"
                />
              </div>

              <div className="location-copy">
                <h2>Based in Sullia, Karnataka</h2>
                <p>
                  Home is a quiet green valley on the coastal edge of Karnataka, surrounded by the
                  monsoon-fed ridges and deep forests of the Western Ghats.
                </p>
                <p className="location-coords">12.5644° N, 75.3871° E · India</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
