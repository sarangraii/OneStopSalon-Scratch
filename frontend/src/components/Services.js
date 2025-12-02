import React from 'react';

function Services({ services, onBookService }) {
  return (
    <section style={{ padding: '6rem 4rem', background: 'white', fontFamily: 'Georgia, serif' }}>
      {services.map((service, index) => (
        <div key={service._id} style={{ display: 'flex', alignItems: 'center', gap: '4rem', marginBottom: '4rem', background: '#f9f9f9', borderRadius: '20px', padding: '3rem', flexDirection: index % 2 === 1 ? 'row-reverse' : 'row' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', top: '20px', left: '20px', background: 'rgba(255, 255, 255, 0.95)', padding: '1rem 1.5rem', borderRadius: '50px', backdropFilter: 'blur(10px)', textAlign: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, display: 'block' }}>{service.duration}</span>
              <span style={{ fontSize: '0.85rem', color: '#666' }}>Duration</span>
            </div>
            <img src={service.image} alt={service.name} style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#666', marginBottom: '1rem' }}>
              <div style={{ width: '30px', height: '2px', background: '#b8967d' }}></div>
              {service.tag}
            </div>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 300 }}>
              {service.name.split(' ').slice(0, -1).join(' ')} <span style={{ color: '#b8967d' }}>{service.name.split(' ').slice(-1)}</span>
            </h2>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#666', marginBottom: '2rem' }}>{service.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 600, color: '#b8967d' }}>${service.price}</span>
              <button onClick={() => onBookService(service)} style={{ background: '#2d2424', color: 'white', padding: '0.8rem 2rem', borderRadius: '30px', border: 'none', fontSize: '0.9rem', letterSpacing: '1px', cursor: 'pointer' }}>
                BOOK NOW
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Services;