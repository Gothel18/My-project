import React, { useState } from 'react';
import foodItems from '../data';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(foodItems.map(item => item.category))];

  const filtered = foodItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filter === 'All' || item.category === filter;
    return matchSearch && matchCategory;
  });

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff8f0' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem' }}>Explore Our Menu</h2>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #ccc', marginRight: '1rem' }}
        />
        <select onChange={e => setFilter(e.target.value)} value={filter} style={{ padding: '0.5rem', borderRadius: '8px' }}>
          {categories.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
        {filtered.map(item => (
          <div key={item.id} style={{
            width: '220px',
            background: '#fff',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            padding: '1rem',
            borderRadius: '12px',
            transition: 'transform 0.3s ease',
            textAlign: 'center'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img src={item.image} alt={item.name} style={{ width: '100%', borderRadius: '10px', marginBottom: '0.5rem' }} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)} disabled={!item.available} style={{
              backgroundColor: item.available ? '#ff7f50' : '#ccc',
              color: 'white',
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: '6px',
              cursor: item.available ? 'pointer' : 'not-allowed'
            }}>
              {item.available ? 'Add to Cart' : 'Sold Out'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;