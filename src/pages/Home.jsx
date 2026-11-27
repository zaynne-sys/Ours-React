import { Link } from 'react-router-dom'
import Header from '../components/Header'

export default function Home() {
  return (
    <>
      {/* Fixed frosted-glass header for home page */}
      <Header active="home" isHome={true} />

      {/* Hero */}
      <section className="hero">
        <div className="hero-photo">
          <img src="/images/Intramuros/IMG_20260820_171048.jpg" alt="Us" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-text">
          <p className="hero-eyebrow">just the two of us</p>
          <h1 className="hero-title">
            Our little place<br /><em>on the internet.</em>
          </h1>
          <Link to="/content" className="hero-btn">See our memories →</Link>
        </div>
      </section>

      {/* Quote */}
      <section className="quote-section">
        <blockquote>
          &ldquo;Distance means so little when someone means so much.&rdquo;
        </blockquote>
      </section>

      {/* Photo Grid */}
      <section className="grid-section">
        <h2 className="section-title">Our Moments</h2>
        <p className="section-sub">A few of the moments we&apos;ve captured together.</p>

        <div className="photo-grid">
          <div className="grid-item tall">
            <img src="/images/First meet/IMG_20260819_184535.jpg" alt="First Meet" />
          </div>
          <div className="grid-item">
            <img src="/images/Light/IMG_20260820_210514.jpg" alt="Light" />
          </div>
          <div className="grid-item">
            <img src="/images/Intramuros/IMG_20260820_171048.jpg" alt="Intramuros" />
          </div>
          <div className="grid-item wide">
            <img src="/images/Intramuros/20260820_162956_667.jpg" alt="Intramuros wide" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Made with love, for you. 🌿</p>
      </footer>
    </>
  )
}
