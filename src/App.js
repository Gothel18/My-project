
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import NotFound from './pages/NotFound';
import { useCart } from './context/CartContext';

const App = () => {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>

      <nav style={{
        padding: '1rem 2rem',
        background: '#ff5a5f',
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        fontFamily: 'Verdana, sans-serif',
        fontSize: '1.1rem',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        borderBottomLeftRadius: '12px',
        borderBottomRightRadius: '12px'
      }}>
    
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <Link to="/menu" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Menu</Link>
        <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Cart ({totalItems})</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
