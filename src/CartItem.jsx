import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPlants = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      window.alert("Your cart is empty. Please add a plant first.");
      return;
    }
    window.alert("Thank you for shopping at Paradise Nursery! Your demo order is ready.");
  };

  return (
    <main className="page-container cart-page">
      <div className="page-heading cart-heading">
        <p className="eyebrow">Your selection</p>
        <h1>Shopping Cart</h1>
        <p>{totalPlants} {totalPlants === 1 ? "plant" : "plants"} in your cart</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🪴</div>
          <h2>Your cart is looking a little empty.</h2>
          <p>Explore our collection and find a plant you love.</p>
          <Link to="/plants" className="primary-button">Continue Shopping <span>→</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-list">
            {items.map((item) => (
              <article className="cart-item-card" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="cart-item-top">
                    <div>
                      <h3>{item.name}</h3>
                      <p className="unit-price">${item.price.toFixed(2)} each</p>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label={`Delete ${item.name}`}
                    >
                      Delete
                    </button>
                  </div>
                  <div className="cart-item-bottom">
                    <div className="quantity-control">
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                        aria-label={`Decrease ${item.name} quantity`}
                      >−</button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                        aria-label={`Increase ${item.name} quantity`}
                      >+</button>
                    </div>
                    <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row"><span>Items ({totalPlants})</span><span>${total.toFixed(2)}</span></div>
            <div className="summary-row"><span>Delivery</span><span className="free-label">Free</span></div>
            <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
            <button className="checkout-button" onClick={handleCheckout}>Checkout <span>→</span></button>
            <Link to="/plants" className="continue-link">← Continue Shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
