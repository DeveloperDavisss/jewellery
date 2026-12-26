"use client";

import { useCart } from "@/components/cart/cart-context";

export function CartDrawer() {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    removeItem,
    setQuantity,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" role="presentation" onMouseDown={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="cart-header">
          <p>Shopping bag</p>
          <button type="button" onClick={closeCart} aria-label="Close bag">
            Close
          </button>
        </header>

        <div className="cart-content">
          {items.length === 0 ? (
            <p className="cart-empty">Your bag is empty.</p>
          ) : (
            items.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-copy">
                  <h2>{item.name}</h2>
                  <p>
                    R$ {item.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="cart-controls">
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                  <button
                    className="cart-remove"
                    type="button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart-footer">
            <div>
              <span>Subtotal</span>
              <strong>
                R$ {subtotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </strong>
            </div>
            <button type="button" className="cart-checkout">
              Continue to checkout
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
