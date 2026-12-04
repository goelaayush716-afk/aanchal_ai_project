import { useEffect } from 'react';
import MagneticButton from './MagneticButton';
import SafeImage from './SafeImage';

export default function QuickViewModal({ product, onClose }) {
  useEffect(() => {
    if (!product) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <div
      className={`modal-overlay${product ? ' show' : ''}`}
      id="quickViewModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-hidden={!product}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-image">
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          >
            &times;
          </button>
          {product && (
            <SafeImage
              src={product.image}
              fallbackSrc={product.fallbackImage}
              alt={product.title}
              id="modalImage"
            />
          )}
        </div>
        <div className="modal-details">
          <p className="modal-category" id="modalCategory">
            {product?.category}
          </p>
          <h2 id="modalTitle">{product?.title}</h2>
          <p className="modal-tagline" id="modalTagline">
            {product?.tagline}
          </p>
          <p className="modal-description" id="modalDesc">
            {product?.description}
          </p>
          <p className="modal-price" id="modalPrice">
            {product?.price}
          </p>
          <ul className="modal-features" id="modalFeatures">
            {product?.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <MagneticButton
            to={product ? `/product?item=${product.key}` : '/product'}
            magnetic={false}
            style={{ textAlign: 'center' }}
            onClick={onClose}
          >
            View Full Details
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
