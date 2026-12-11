import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Home, Compass } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '6rem 1.5rem', minHeight: '65vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: '84px',
        height: '84px',
        borderRadius: '50%',
        backgroundColor: '#FFF0EB',
        color: '#E85D04',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem',
      }}>
        <Utensils size={40} />
      </div>
      <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: '#1F2421', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.75rem 0', color: '#1F2421' }}>
        Recipe Not Found in Our Pantry!
      </h2>
      <p style={{ color: '#5C6765', maxWidth: '440px', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
        The recipe or page you're searching for seems to have been eaten or moved to a different shelf.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary btn-lg">
          <Home size={18} />
          <span>Return Home</span>
        </Link>
        <Link to="/explore" className="btn btn-outline btn-lg">
          <Compass size={18} />
          <span>Explore Recipes</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
