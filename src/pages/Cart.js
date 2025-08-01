

import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, addToCart, decreaseQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      decreaseQty(item);
    } else {
      removeFromCart(item);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#fff8f2',
      minHeight: '100vh',
      fontFamily: 'Segoe UI, sans-serif',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '700px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 6px 15px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1.5rem' }}>🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.1rem' }}>Your cart is empty.</p>
        ) : (
          <>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {cart.map((item, index) => (
                <li key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <div>
                    <strong>{item.name}</strong><br />
                    <span>₹{item.price} x {item.quantity}</span>
                  </div>
                  <div>
                    <button onClick={() => handleDecrease(item)} style={qtyBtn}>-</button>
                    <button onClick={() => addToCart(item)} style={qtyBtn}>+</button>
                    <button onClick={() => removeFromCart(item)} style={removeBtn}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>

            <div style={{
              marginTop: '2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <h3 style={{ fontSize: '1.5rem' }}>Total: ₹{total.toFixed(2)}</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={checkoutBtn} onClick={() => navigate('/checkout')}>
                  🛒 Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const qtyBtn = {
  padding: '0.4rem 0.8rem',
  fontSize: '1rem',
  margin: '0 0.25rem',
  border: '1px solid #ccc',
  borderRadius: '6px',
  backgroundColor: '#f9f9f9',
  cursor: 'pointer'
};

const removeBtn = {
  padding: '0.3rem 0.6rem',
  backgroundColor: '#ffcccc',
  color: '#900',
  border: 'none',
  borderRadius: '6px',
  marginLeft: '0.5rem',
  cursor: 'pointer'
};

const checkoutBtn = {
  backgroundColor: '#4caf50',
  color: 'white',
  padding: '0.8rem 1.5rem',
  fontSize: '1rem',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer'
};

const orderBtn = {
  backgroundColor: '#ff7f50',
  color: 'white',
  padding: '0.8rem 1.5rem',
  fontSize: '1rem',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer'
};

export default Cart;
