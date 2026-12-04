import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import SafeImage from './SafeImage';

const COLOR_LABELS = {
  burgundy: 'Deep Burgundy',
  black: 'Matte Black',
  emerald: 'Dark Emerald',
  rose: 'Rose Gold',
};

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    isBusy,
    lastOrder,
    closeCart,
    clearLastOrder,
    updateItem,
    removeItem,
    submitOrder,
  } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    city: '',
    postalCode: '',
  });

  useEffect(() => {
    if (!isCartOpen) return undefined;

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await submitOrder(form);
      setShowCheckout(false);
      setForm({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        shippingAddress: '',
        city: '',
        postalCode: '',
      });
    } catch (err) {
      setFormError(err.message || 'Unable to place order.');
    }
  };

  return (
    <div
      className={`cart-drawer-overlay${isCartOpen ? ' show' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
      aria-hidden={!isCartOpen}
    >
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Bag">
        <div className="cart-drawer-header">
          <div>
            <p className="section-label" style={{ marginBottom: '4px' }}>
              Your Selection
            </p>
            <h3>Shopping Bag ({cart.totalCount})</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            style={{ position: 'static' }}
            onClick={closeCart}
            aria-label="Close shopping bag"
          >
            &times;
          </button>
        </div>

        <div className="cart-drawer-body">
          {lastOrder ? (
            <div className="order-confirmation">
              <p className="section-label">Order Confirmed</p>
              <h4>Thank you, {lastOrder.customerName}</h4>
              <p className="order-number">Order #{lastOrder.orderNumber}</p>
              <p className="order-note">
                A confirmation has been recorded for {lastOrder.customerEmail}.
                Total charged: <strong>{lastOrder.total}</strong>.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%', marginTop: '16px' }}
                onClick={() => {
                  clearLastOrder();
                  closeCart();
                }}
              >
                Continue Exploring
              </button>
            </div>
          ) : cart.items.length === 0 ? (
            <div className="cart-empty">
              <p>Your shopping bag is currently empty.</p>
              <span>Discover our handcrafted Italian leather pieces.</span>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cart.items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-img">
                      <SafeImage
                        src={item.image}
                        fallbackSrc={item.fallbackImage}
                        alt={item.title}
                      />
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <h4>{item.title}</h4>
                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => removeItem(item.id)}
                          disabled={isBusy}
                          aria-label={`Remove ${item.title}`}
                        >
                          Remove
                        </button>
                      </div>
                      {item.color && (
                        <p className="cart-item-meta">
                          Shade: {COLOR_LABELS[item.color] || item.color}
                        </p>
                      )}
                      <p className="cart-item-price">{item.lineTotal}</p>
                      <div className="cart-item-controls">
                        <div className="qty-control">
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(item.id, { quantity: item.quantity - 1 })
                            }
                            disabled={isBusy}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(item.id, { quantity: item.quantity + 1 })
                            }
                            disabled={isBusy || item.quantity >= item.stock}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <label className="care-kit-inline">
                          <input
                            type="checkbox"
                            checked={item.includeCareKit}
                            disabled={isBusy}
                            onChange={(e) =>
                              updateItem(item.id, {
                                includeCareKit: e.target.checked,
                              })
                            }
                          />
                          <span>Care Kit (+₹999)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {showCheckout && (
                <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                  <h4>Delivery Details</h4>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.customerName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customerName: e.target.value }))
                    }
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.customerEmail}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customerEmail: e.target.value }))
                    }
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={form.customerPhone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customerPhone: e.target.value }))
                    }
                  />
                  <input
                    type="text"
                    placeholder="Shipping Address"
                    value={form.shippingAddress}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        shippingAddress: e.target.value,
                      }))
                    }
                    required
                  />
                  <div className="checkout-row">
                    <input
                      type="text"
                      placeholder="City"
                      value={form.city}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, city: e.target.value }))
                      }
                    />
                    <input
                      type="text"
                      placeholder="Postal Code"
                      value={form.postalCode}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, postalCode: e.target.value }))
                      }
                    />
                  </div>
                  {formError && (
                    <p className="inline-feedback warning">{formError}</p>
                  )}
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '12px' }}
                    disabled={isBusy}
                  >
                    {isBusy ? 'Confirming...' : `Confirm Order (${cart.total})`}
                  </button>
                </form>
              )}
            </>
          )}
        </div>

        {!lastOrder && cart.items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{cart.subtotal}</span>
            </div>
            {cart.careKitInr > 0 && (
              <div className="cart-summary-row">
                <span>Luxury Care Kit</span>
                <span>{cart.careKitTotal}</span>
              </div>
            )}
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>{cart.total}</span>
            </div>
            {!showCheckout && (
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '14px' }}
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
