import React from 'react';

const Confirmation = () => (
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
      boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>✅ Order Placed!</h2>
      <p style={{ fontSize: '1.2rem' }}>Thank you for ordering from <strong>Ifra's Cloud Kitchen</strong>. Your food is on the way! 🚚</p>
    </div>
  </div>
);

export default Confirmation;
