import { Link } from 'react-router-dom';
const Home = () => (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fff6e5, #ffe5ec)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Georgia, serif',
    padding: '3rem',
    textAlign: 'center'
  }}>
    <h1 style={{
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#d94f30',
      marginBottom: '1rem',
      textShadow: '2px 2px #f5b9a5'
    }}>
      🍔 Welcome to Ifra's Cloud Kitchen
    </h1>
    <p style={{
      fontSize: '1.25rem',
      color: '#5c4b51',
      maxWidth: '600px',
      marginBottom: '2rem'
    }}>
      Discover flavorful moments, delicious meals, and mouth-watering dishes made fresh just for you.
    </p>
    <Link to="/menu">
    <button style={{
      padding: '0.75rem 2rem',
      fontSize: '1rem',
      backgroundColor: '#ff7f50',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    }}>
      Explore Menu
    </button>
    </Link>
  </div>
);

export default Home;
