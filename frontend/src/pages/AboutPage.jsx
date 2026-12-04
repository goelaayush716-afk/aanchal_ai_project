import { useEffect } from 'react';
import MagneticButton from '../components/MagneticButton';
import { ABOUT_VALUES } from '../data/products';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — Luvia';
  }, []);

  return (
    <>
      {/* ===== ABOUT HERO ===== */}
      <section
        className="about-hero section-pad"
        style={{ paddingTop: '140px', position: 'relative' }}
      >
        <div className="container">
          <p className="section-label reveal">Our Story</p>
          <h1 className="shimmer reveal">
            Crafted for the
            <br />
            Iconic Woman.
          </h1>
          <div className="gold-divider reveal" />
          <p
            className="reveal"
            style={{
              fontSize: '1.05rem',
              color: 'var(--champagne)',
              maxWidth: '600px',
              margin: '0 auto',
              letterSpacing: '1px',
              lineHeight: 1.8,
              fontFamily: 'var(--font-accent)',
              fontStyle: 'italic',
            }}
          >
            Timeless luxury crafted for modern elegance.
          </p>
        </div>
      </section>

      {/* ===== BRAND PHILOSOPHY ===== */}
      <section className="about-section section-pad" style={{ position: 'relative' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-image reveal-left">
              <img
                src="/images/craftsmanship-bag.png"
                alt="Artisan craftsmanship"
              />
            </div>
            <div className="about-text reveal-right">
              <p className="section-label">Brand Philosophy</p>
              <h2>
                Built on Purpose,
                <br />
                Driven by Craft
              </h2>
              <div className="gold-divider" />
              <p>
                Luvia was born from a singular belief: that what you carry defines
                how you move through the world. Every bag we create is a quiet
                declaration of intention — precision-engineered, hand-finished,
                and designed to endure.
              </p>
              <p>
                We don&apos;t follow trends. We craft legacies. Our materials are
                sourced from the finest tanneries in Italy. Our artisans carry
                generations of expertise in their hands. The result is a bag that
                doesn&apos;t just look extraordinary — it feels like it was made
                for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOUNDER VISION ===== */}
      <section
        className="about-section section-pad"
        style={{ background: 'var(--charcoal)', position: 'relative' }}
      >
        <div className="container">
          <div className="about-grid reverse">
            <div className="about-image reveal-right">
              <img src="/images/designer-handbag.png" alt="Founder's vision" />
            </div>
            <div className="about-text reveal-left">
              <p className="section-label">Founder&apos;s Vision</p>
              <h2>
                A Legacy of
                <br />
                Modern Elegance
              </h2>
              <div className="gold-divider" />
              <p>
                &quot;I wanted to create something that speaks without saying a
                word. A bag that, the moment you carry it, reminds you of who you
                are and who you&apos;re becoming.&quot;
              </p>
              <p
                style={{
                  fontStyle: 'italic',
                  color: 'var(--gold)',
                  marginTop: '8px',
                }}
              >
                — Aria Mehra, Founder &amp; Creative Director
              </p>
              <p style={{ marginTop: '20px' }}>
                With over two decades in luxury fashion, Aria&apos;s vision for
                Luvia bridges the gap between timeless European leather-making
                traditions and the modern woman&apos;s need for versatility. The
                brand competes with high-end brands like Michael Kors, Gucci, and
                Louis Vuitton — selling status, elegance, and confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COMMITMENT ===== */}
      <section className="about-section section-pad" style={{ position: 'relative' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-image reveal-left">
              <img src="/images/hero-bag.png" alt="Premium designer bags" />
            </div>
            <div className="about-text reveal-right">
              <p className="section-label">Our Commitment</p>
              <h2>
                Timeless Design,
                <br />
                Lasting Impact
              </h2>
              <div className="gold-divider" />
              <p>
                Every bag undergoes over 200 individual steps before it reaches
                your hands. From cutting the leather to the final polish, we
                refuse to compromise. Our hand-stitched and gold-plated
                constructions ensure that each piece is a true lifetime
                investment.
              </p>
              <p>
                We are committed to empowering confident women. When you carry
                Luvia, you carry with you the work of artisans, the quality of
                the finest materials, and the promise that luxury should never be
                fleeting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section
        className="about-section section-pad"
        style={{
          background: 'linear-gradient(180deg, var(--charcoal), #0d1a14)',
          position: 'relative',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label reveal">What Defines Us</p>
          <h2 className="section-title reveal">Our Values</h2>
          <div className="gold-divider reveal" />

          <div className="about-values">
            {ABOUT_VALUES.map((val) => (
              <div key={val.title} className="about-value reveal">
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND STATEMENT ===== */}
      <section
        className="vip-club section-pad"
        style={{ textAlign: 'center', position: 'relative' }}
      >
        <div className="container">
          <div className="vip-content reveal">
            <h2
              className="shimmer"
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                maxWidth: '700px',
                margin: '0 auto 24px',
              }}
            >
              Carry Confidence.
              <br />
              Luxury Redefined.
            </h2>
            <div className="gold-divider" />
            <p style={{ maxWidth: '500px', margin: '0 auto' }}>
              Designed for the extraordinary. Crafted for the iconic woman.
            </p>
            <br />
            <MagneticButton to="/#collection">
              Explore the Collection
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
