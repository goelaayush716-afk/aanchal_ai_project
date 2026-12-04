import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchPricingTiers, fetchProductByKey } from '../api/client';
import MagneticButton from '../components/MagneticButton';
import SafeImage from '../components/SafeImage';
import TiltCard from '../components/TiltCard';
import { useCart } from '../context/CartContext';
import {
  COLLECTION_PRODUCTS,
  FEATURED_PRODUCT,
  PRICING_TIERS,
} from '../data/products';

function buildLocalFallback(itemKey) {
  if (!itemKey) {
    return { key: 'featured-tote', ...FEATURED_PRODUCT };
  }
  const matched = COLLECTION_PRODUCTS.find((p) => p.key === itemKey);
  if (!matched) {
    return { key: 'featured-tote', ...FEATURED_PRODUCT };
  }

  return {
    ...FEATURED_PRODUCT,
    key: matched.key,
    category: matched.category,
    title: matched.title,
    tagline: matched.tagline,
    price: matched.price,
    originalPrice: matched.originalPrice,
    description: matched.description,
    features: matched.features,
    gallery: [
      {
        src: matched.image,
        fallback: matched.fallbackImage,
        alt: `${matched.title} - Primary view`,
        mainAlt: `${matched.title} - Front View`,
      },
      ...FEATURED_PRODUCT.gallery
        .filter((g) => g.src !== matched.image)
        .slice(0, 3),
    ],
  };
}

export default function ProductPage() {
  const [searchParams] = useSearchParams();
  const itemKey = searchParams.get('item');
  const resolvedKey = itemKey || 'featured-tote';

  const fallbackProduct = useMemo(
    () => buildLocalFallback(itemKey),
    [itemKey]
  );

  const [product, setProduct] = useState(fallbackProduct);
  const [pricingTiers, setPricingTiers] = useState(PRICING_TIERS);
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [displayedImage, setDisplayedImage] = useState(
    fallbackProduct.gallery[0]
  );
  const [selectedColor, setSelectedColor] = useState('');
  const [includeCareKit, setIncludeCareKit] = useState(false);
  const [cartFeedback, setCartFeedback] = useState('');
  const [cartError, setCartError] = useState(false);
  const mainImgRef = useRef(null);
  const { addItem, openCart, isBusy } = useCart();

  useEffect(() => {
    setProduct(fallbackProduct);
    setActiveThumbIndex(0);
    setDisplayedImage(fallbackProduct.gallery[0]);
    setCartFeedback('');
    setCartError(false);
    setSelectedColor('');
    setIncludeCareKit(false);
  }, [fallbackProduct]);

  useEffect(() => {
    let active = true;
    fetchProductByKey(resolvedKey)
      .then((data) => {
        if (active && data?.product) {
          setProduct(data.product);
          setDisplayedImage(data.product.gallery[0]);
          setActiveThumbIndex(0);
        }
      })
      .catch(() => {});

    fetchPricingTiers()
      .then((data) => {
        if (
          active &&
          Array.isArray(data?.pricingTiers) &&
          data.pricingTiers.length > 0
        ) {
          setPricingTiers(data.pricingTiers);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [resolvedKey]);

  useEffect(() => {
    document.title = `${product.title} — Luvia`;
  }, [product.title]);

  const handleThumbClick = (index) => {
    if (index === activeThumbIndex) return;
    setActiveThumbIndex(index);
    setIsFading(true);
    setTimeout(() => {
      setDisplayedImage(product.gallery[index]);
      setIsFading(false);
    }, 200);
  };

  const handleGalleryMouseMove = (e) => {
    if (!mainImgRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mainImgRef.current.style.transformOrigin = `${x}% ${y}%`;
  };

  const handleGalleryMouseLeave = () => {
    if (!mainImgRef.current) return;
    mainImgRef.current.style.transformOrigin = 'center center';
  };

  const handleAddToCart = async () => {
    setCartFeedback('');
    setCartError(false);
    const colorOption = product.colors.find((c) => c.value === selectedColor);
    const detail = colorOption ? ` (${colorOption.label})` : '';

    try {
      await addItem({
        productKey: product.key || resolvedKey,
        color: selectedColor,
        quantity: 1,
        includeCareKit,
      });
      setCartFeedback(
        `Added ${product.title}${detail} to your bag. Carry Confidence.`
      );
      openCart();
    } catch (err) {
      setCartError(true);
      setCartFeedback(
        err.message || 'Unable to add to bag right now. Please try again.'
      );
    }
  };

  return (
    <>
      {/* ===== PRODUCT PAGE ===== */}
      <main className="product-page section-pad">
        <div className="container">
          <div className="product-detail-grid">
            {/* Gallery */}
            <div className="product-gallery reveal-left">
              <div
                className="gallery-main"
                onMouseMove={handleGalleryMouseMove}
                onMouseLeave={handleGalleryMouseLeave}
              >
                <SafeImage
                  ref={mainImgRef}
                  src={displayedImage.src}
                  fallbackSrc={displayedImage.fallback}
                  alt={displayedImage.mainAlt}
                  id="galleryMainImg"
                  style={{
                    opacity: isFading ? 0 : 1,
                    transition: 'opacity 0.3s ease, transform 0.4s ease',
                  }}
                />
              </div>
              <div className="gallery-thumbnails">
                {product.gallery.map((thumb, index) => (
                  <div
                    key={thumb.src + index}
                    className={`gallery-thumb${
                      activeThumbIndex === index ? ' active' : ''
                    }`}
                    onClick={() => handleThumbClick(index)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${thumb.alt}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleThumbClick(index);
                      }
                    }}
                  >
                    <SafeImage
                      src={thumb.src}
                      fallbackSrc={thumb.fallback}
                      alt={thumb.alt}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info reveal-right">
              <p className="product-category">{product.category}</p>
              <h1>{product.title}</h1>
              <p className="product-tagline">{product.tagline}</p>

              <div className="product-price-display">
                <span className="current-price">{product.price}</span>
                <span className="original-price">{product.originalPrice}</span>
              </div>

              <div className="product-availability">
                <span className="dot-indicator" />
                {product.availability}
              </div>

              <p className="product-description">{product.description}</p>

              <div className="product-key-features">
                <h3>Key Features</h3>
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="product-key-features" style={{ marginBottom: '28px' }}>
                <h3>Dimensions</h3>
                <ul>
                  {product.dimensions.map((dimension) => (
                    <li key={dimension}>{dimension}</li>
                  ))}
                </ul>
              </div>

              <div className="add-to-cart-section">
                <div className="size-selector">
                  <select
                    id="sizeSelect"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    aria-label="Select Color"
                  >
                    <option value="">Select Color</option>
                    {product.colors.map((color) => (
                      <option key={color.value} value={color.value}>
                        {color.label}
                      </option>
                    ))}
                  </select>
                </div>
                <MagneticButton onClick={handleAddToCart}>
                  {isBusy ? 'Adding...' : 'Add to Cart'}
                </MagneticButton>
              </div>

              {cartFeedback && (
                <p
                  className={`inline-feedback${cartError ? ' warning' : ''}`}
                  style={{ marginBottom: '20px', marginTop: '-12px' }}
                  role="status"
                >
                  {cartFeedback}
                </p>
              )}

              <div className="bundle-offer">
                <div className="bundle-offer-header">
                  <h4>◆ Luxury Care Kit</h4>
                  <label className="care-kit-toggle">
                    <input
                      type="checkbox"
                      checked={includeCareKit}
                      onChange={(e) => setIncludeCareKit(e.target.checked)}
                    />
                    <span>Include (+₹999)</span>
                  </label>
                </div>
                <p>
                  Add a Premium Leather Care Kit for ₹999 (save 40%) — Includes
                  leather conditioner, microfiber cloth, and care booklet to
                  keep your bag pristine for years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ===== PRICING SECTION ===== */}
      <section
        className="packaging section-pad"
        style={{ background: 'var(--black)', position: 'relative' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label reveal">Pricing</p>
          <h2 className="section-title reveal">Premium Editions</h2>
          <div className="gold-divider reveal" />

          <div className="collection-grid" style={{ marginTop: '40px' }}>
            {pricingTiers.map((tier) => (
              <TiltCard
                key={tier.label}
                className="product-card reveal"
                style={
                  tier.highlighted ? { borderColor: 'var(--gold)' } : undefined
                }
              >
                <div className="product-card-info" style={{ padding: '32px' }}>
                  <p className="section-label" style={{ marginBottom: '14px' }}>
                    {tier.label}
                  </p>
                  <h3
                    style={{
                      fontSize: '2rem',
                      marginBottom: '4px',
                      color: 'var(--gold)',
                    }}
                  >
                    {tier.priceRange}
                  </h3>
                  <p className="product-desc">{tier.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
