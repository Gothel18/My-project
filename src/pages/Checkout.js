
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/confirmation');
  };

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
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1.5rem' }}>🧾 Checkout</h2>
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.1rem' }}>No items to checkout.</p>
        ) : (
          <>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {cart.map((item, index) => (
                <li key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '1rem 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <div>
                    <strong>{item.name}</strong><br />
                    <span>₹{item.price} × {item.quantity}</span>
                  </div>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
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
              <button style={orderBtn} onClick={handlePlaceOrder}>
                ✅ Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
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

export default Checkout;
