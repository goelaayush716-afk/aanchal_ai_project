import { useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchCollectionProducts,
  fetchTestimonials,
  subscribeVip,
} from '../api/client';
import MagneticButton from '../components/MagneticButton';
import QuickViewModal from '../components/QuickViewModal';
import SafeImage from '../components/SafeImage';
import TiltCard from '../components/TiltCard';
import {
  COLLECTION_PRODUCTS,
  CRAFT_FEATURES,
  PACKAGING_FEATURES,
  TESTIMONIALS,
  VIP_PERKS,
} from '../data/products';

export default function HomePage() {
  const heroBgRef = useRef(null);
  const [collectionProducts, setCollectionProducts] = useState(COLLECTION_PRODUCTS);
  const [testimonials, setTestimonials] = useState(TESTIMONIALS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [vipEmail, setVipEmail] = useState('');
  const [vipMessage, setVipMessage] = useState('');
  const [vipError, setVipError] = useState(false);
  const [vipSubmitting, setVipSubmitting] = useState(false);
  const [countdown, setCountdown] = useState({
    days: '30',
    hours: '00',
    mins: '00',
    secs: '00',
  });

  useEffect(() => {
    document.title = 'Luvia — Luxury Designer Bags';

    let active = true;
    fetchCollectionProducts()
      .then((data) => {
        if (active && Array.isArray(data?.products) && data.products.length > 0) {
          setCollectionProducts(data.products);
        }
      })
      .catch(() => {});

    fetchTestimonials()
      .then((data) => {
        if (
          active &&
          Array.isArray(data?.testimonials) &&
          data.testimonials.length > 0
        ) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Hero parallax
  useEffect(() => {
    const onScroll = () => {
      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `scale(1.1) translateY(${
          window.scrollY * 0.15
        }px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Randomized floating particles
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, index) => {
        const size = `${2 + Math.random() * 3}px`;
        return {
          id: index,
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 8}s`,
          animationDuration: `${6 + Math.random() * 6}s`,
          size,
        };
      }),
    []
  );

  // Testimonial auto-slider
  useEffect(() => {
    if (testimonials.length === 0) return undefined;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // 30-day drop countdown timer
  useEffect(() => {
    const dropDate = new Date();
    dropDate.setDate(dropDate.getDate() + 30);

    const updateCountdown = () => {
      const diff = dropDate.getTime() - Date.now();
      if (diff <= 0) {
        setCountdown({ days: '00', hours: '00', mins: '00', secs: '00' });
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setCountdown({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        mins: String(m).padStart(2, '0'),
        secs: String(s).padStart(2, '0'),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleShopNowClick = (e) => {
    e.preventDefault();
    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleVipSubmit = async (e) => {
    e.preventDefault();
    const trimmed = vipEmail.trim();
    if (!trimmed) return;

    setVipSubmitting(true);
    setVipMessage('');
    setVipError(false);
    try {
      const data = await subscribeVip(trimmed);
      setVipMessage(
        data?.message || 'Welcome to the Inner Circle. Carry Confidence.'
      );
      setVipEmail('');
    } catch (err) {
      setVipError(true);
      setVipMessage(err.message || 'Unable to subscribe right now.');
    } finally {
      setVipSubmitting(false);
    }
  };

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero" id="hero" style={{ position: 'relative' }}>
        <div className="hero-bg">
          <img
            ref={heroBgRef}
            src="/images/hero-bag.png"
            alt="Premium designer leather handbag"
            id="heroBg"
          />
        </div>
        <div className="hero-particles" id="heroParticles">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: p.left,
                animationDelay: p.animationDelay,
                animationDuration: p.animationDuration,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
        </div>
        <div className="hero-spotlight" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-label">✦ Signature Collection 2026</p>
          <h1 className="text-reveal">
            <span className="line">
              <span className="line-inner">The Art of</span>
            </span>
            <span className="line">
              <span className="line-inner">Luxury.</span>
            </span>
          </h1>
          <p className="hero-subtitle">Discover the Signature Collection 2026</p>
          <MagneticButton href="#collection" onClick={handleShopNowClick}>
            🛍 Shop Now
          </MagneticButton>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ===== SIGNATURE COLLECTION ===== */}
      <section
        className="collection section-pad"
        id="collection"
        style={{ position: 'relative' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label reveal">The Collection</p>
          <h2 className="section-title reveal">Signature Collection</h2>
          <div className="gold-divider reveal" />
          <p className="section-subtitle reveal">
            Each piece tells a story of meticulous craftsmanship, premium
            materials, and timeless design.
          </p>

          <div className="collection-grid">
            {collectionProducts.map((item) => (
              <TiltCard
                key={item.key}
                className="product-card reveal"
                data-product={item.key}
              >
                <div className="product-card-img">
                  <SafeImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.cardAlt}
                  />
                  <div className="product-card-overlay" />
                  <button
                    type="button"
                    className="quick-view-btn"
                    onClick={() => setSelectedProduct(item)}
                  >
                    Quick View
                  </button>
                </div>
                <div className="product-card-info">
                  <h3>{item.cardTitle}</h3>
                  <p className="product-desc">{item.cardDesc}</p>
                  <p className="product-price">{item.price}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CRAFTSMANSHIP ===== */}
      <section
        className="craftsmanship section-pad"
        id="craftsmanship"
        style={{ position: 'relative' }}
      >
        <div className="container">
          <div className="craft-grid">
            <div className="craft-image reveal-left">
              <img
                src="/images/craftsmanship-bag.png"
                alt="Artisan hand-stitching luxury leather bag"
              />
            </div>
            <div className="craft-text reveal-right">
              <p className="section-label">The Art of</p>
              <h3>Exceptional Craftsmanship</h3>
              <div className="gold-divider" style={{ marginLeft: 0 }} />
              <p>
                Each piece is meticulously handcrafted to reflect elegance and
                durability. Our master artisans dedicate decades to perfecting
                their craft, selecting only the finest Italian leather to create
                bags that embody sophistication.
              </p>
              <div className="craft-features">
                {CRAFT_FEATURES.map((feature) => (
                  <div key={feature} className="craft-feature">
                    <div className="icon">✦</div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section
        className="testimonials section-pad"
        id="testimonials"
        style={{ position: 'relative' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label reveal">Voices of Elegance</p>
          <h2 className="section-title reveal">What Our Clients Say</h2>
          <div className="gold-divider reveal" />

          <div className="testimonial-slider reveal">
            <div
              className="testimonial-track"
              id="testimonialTrack"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.author} className="testimonial-slide">
                  <div className="testimonial-stars">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>
                  <p className="testimonial-quote">{testimonial.quote}</p>
                  <p className="testimonial-author">{testimonial.author}</p>
                  <p className="testimonial-title">{testimonial.title}</p>
                </div>
              ))}
            </div>
            <div className="testimonial-dots" id="testimonialDots">
              {testimonials.map((testimonial, index) => (
                <span
                  key={testimonial.author}
                  className={`dot${currentSlide === index ? ' active' : ''}`}
                  data-slide={index}
                  onClick={() => setCurrentSlide(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Show testimonial ${index + 1}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setCurrentSlide(index);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== LIMITED EDITION ===== */}
      <section
        className="limited-edition section-pad"
        id="limited-section"
        style={{ position: 'relative' }}
      >
        <div className="container">
          <div className="limited-grid">
            <div className="limited-image reveal-left">
              <SafeImage
                src="/images/limited-edition-bag.png"
                fallbackSrc="/images/hero-bag.png"
                alt="Limited Edition Royal Bag"
              />
              <div className="limited-badge">Limited Edition</div>
            </div>
            <div className="limited-text reveal-right">
              <p className="section-label">Exclusive Release</p>
              <h3 className="shimmer">The Royal Collection</h3>
              <p>
                Exclusive Royal Collection — Limited Production. Only 100 pieces
                will ever exist. Hand-numbered with gold accents, rose gold
                hardware, and premium calfskin leather. A collector&apos;s
                masterpiece crafted for those who demand the extraordinary.
              </p>
              <div className="countdown" id="countdown">
                <div className="countdown-block">
                  <span className="number" id="cdDays">
                    {countdown.days}
                  </span>
                  <span className="label">Days</span>
                </div>
                <div className="countdown-block">
                  <span className="number" id="cdHours">
                    {countdown.hours}
                  </span>
                  <span className="label">Hours</span>
                </div>
                <div className="countdown-block">
                  <span className="number" id="cdMins">
                    {countdown.mins}
                  </span>
                  <span className="label">Minutes</span>
                </div>
                <div className="countdown-block">
                  <span className="number" id="cdSecs">
                    {countdown.secs}
                  </span>
                  <span className="label">Seconds</span>
                </div>
              </div>
              <MagneticButton to="/product?item=limited">
                Reserve Yours
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PACKAGING ===== */}
      <section
        className="packaging section-pad"
        id="packaging"
        style={{ position: 'relative' }}
      >
        <div className="container">
          <div className="packaging-grid">
            <div className="packaging-text reveal-left">
              <p className="section-label">The Experience</p>
              <h3>Unboxing Perfection</h3>
              <div className="gold-divider" style={{ marginLeft: 0 }} />
              <p>
                Delivered in our signature luxury packaging for an unforgettable
                unboxing experience. From the moment you touch the box, you know
                you&apos;re holding something extraordinary.
              </p>
              <div className="packaging-features">
                {PACKAGING_FEATURES.map((feature) => (
                  <div key={feature} className="packaging-feature">
                    <span className="pf-icon">◆</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="packaging-image reveal-right">
              <img
                src="/images/craftsmanship-bag.png"
                alt="Luxury bag packaging experience"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIP CLUB ===== */}
      <section
        className="vip-club section-pad"
        id="vip-club"
        style={{ position: 'relative' }}
      >
        <div className="container">
          <div className="vip-content reveal">
            <p className="section-label">Exclusive Access</p>
            <h2 className="shimmer">Join the Inner Circle</h2>
            <div className="gold-divider" />
            <p>
              Be the first to access limited drops, exclusive collections, and
              VIP-only events. Early access to limited collections, festive
              special edition launches, and member-only pricing.
            </p>
            <form className="vip-form" onSubmit={handleVipSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={vipSubmitting}>
                {vipSubmitting ? 'Joining...' : 'Join Now'}
              </button>
            </form>
            {vipMessage && (
              <p
                className={`inline-feedback${vipError ? ' warning' : ''}`}
                role="status"
              >
                {vipMessage}
              </p>
            )}
            <div className="vip-perks">
              {VIP_PERKS.map((perk) => (
                <div key={perk} className="vip-perk">
                  <span>✦</span> {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
