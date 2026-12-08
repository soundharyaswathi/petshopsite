import { useState } from 'react';

export function CartDrawer({ isOpen, items, onClose, onUpdateQty, onClearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="backdrop" onClick={handleClose} role="presentation">
      <aside
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping cart"
      >
        <div className="drawer-header">
          <h3 style={{ margin: 0 }}>Your Basket</h3>
          <button
            type="button"
            className="icon-close"
            onClick={handleClose}
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        <div className="drawer-body">
          {orderPlaced ? (
            <div className="notice">
              Order confirmed! This is a frontend demo, so no payment was charged — your
              pet goodies are ready for pretend pickup.
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <p style={{ margin: 0 }}>Your basket is empty.</p>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem' }}>
                Add treats, toys, or reserve a companion to get started.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <strong style={{ display: 'block' }}>{item.name}</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                    ${item.price} &middot; {item.subtitle}
                  </span>
                </div>
                <div className="qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>
                  <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 700 }}>
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="drawer-footer">
            <div className="total-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleCheckout}
            >
              Checkout Demo Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
