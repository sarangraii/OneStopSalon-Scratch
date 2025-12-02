import React from 'react';

function Hero({ onBookNow }) {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 4rem', marginTop: '80px', background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)', position: 'relative', overflow: 'hidden', fontFamily: 'Georgia, serif' }}>
      <div style={{ flex: 1, zIndex: 2 }}>
        <h1 style={{ fontSize: '4.5rem', lineHeight: 1.2, marginBottom: '1.5rem', fontWeight: 300 }}>
          Manicure And<br />Pedicure<br />
          <span style={{ color: '#b8967d', fontStyle: 'italic' }}>Nail Salon</span>
        </h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', color: '#666', maxWidth: '500px' }}>
          Your journey to Elegance and Beauty starts with us
        </p>
        <button onClick={onBookNow} style={{ background: '#2d2424', color: 'white', padding: '0.8rem 2rem', borderRadius: '30px', border: 'none', fontSize: '0.9rem', letterSpacing: '1px', cursor: 'pointer', transition: 'all 0.3s' }}>
          BOOK NOW
        </button>
      </div>
      <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'absolute', width: '600px', height: '600px', border: '2px solid #b8967d', borderRadius: '50%', right: '-100px', opacity: 0.3}}></div>
        <img src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&h=800&fit=crop" alt="Elegant manicure" style={{ maxWidth: '100%', height: 'auto', borderRadius: '50% 50% 0 0', boxShadow: '0 20px 60px rgba(0,0,0,0.1)'}} />
      </div>
    </section>
  );
}

export default Hero;
