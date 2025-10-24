import React from 'react';
import { useCart } from '../context/CartContext';
import { tg } from '../services/telegram';

const Checkout = () => {
  const { cart, getTotalPrice } = useCart();

  const handleCheckout = () => {
    const orderData = JSON.stringify({ cart, total: getTotalPrice() });
    tg.sendData(orderData);
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>No items to checkout.</p>
      ) : (
        <>
          <div className="checkout-items">
            {cart.map(item => (
              <div key={item.id} className="checkout-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-total">
            <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
          </div>
          <button onClick={handleCheckout} className="checkout-btn">Complete Order</button>
        </>
      )}
    </div>
  );
};

export default Checkout;
