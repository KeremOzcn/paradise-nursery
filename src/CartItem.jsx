import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getSubtotal,
  removeItem,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from './CartSlice.jsx';
import { formatPrice } from './currency.js';

export default function CartItem() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  return (
    <main className="content-width shop-page">
      <div className="page-intro"><h1>Shopping Cart</h1></div>
      <div className="cart-layout">
        {items.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <ul className="cart-items" aria-label="Plants in your cart">
            {items.map((item) => (
              <li className="cart-item" key={item.id}>
                <img className="cart-item-image" src={item.image} alt={item.name} width="104" height="104" />
                <div className="cart-item-info">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-price">{formatPrice(item.priceCents)} each</p>
                  <button className="remove" type="button" aria-label={`Remove ${item.name}`} onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                </div>
                <div className="quantity" aria-label={`Quantity for ${item.name}`} role="group">
                  <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                </div>
                <p className="line-subtotal"><span>Subtotal</span> <strong>{formatPrice(getSubtotal(item))}</strong></p>
              </li>
            ))}
          </ul>
        )}
        <section className="order-summary" aria-labelledby="order-summary-title">
          <h2 id="order-summary-title">Order summary</h2>
          <p className="order-total" aria-live="polite"><span>Order total</span><strong>{formatPrice(total)}</strong></p>
          <button className="button" type="button" disabled={items.length === 0} onClick={() => setShowCheckoutMessage(true)}>Checkout</button>
          {showCheckoutMessage && items.length > 0 && <p role="status">Coming Soon</p>}
          <a className="continue-link" href="#plants">Continue Shopping</a>
        </section>
      </div>
    </main>
  );
}
