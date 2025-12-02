import React, { useState } from 'react';

function Testimonials({ testimonials }) {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section style={{ padding: '6rem 4rem', background: '#2d2424', color: 'white', fontFamily: 'Georgia, serif' }}>
      <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', fontWeight: 300 }}>What Our<br />Clients Say</h2>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', transform: `translateX(-${current * 100}%)`, transition: 'transform 0.5s ease' }}>
          {testimonials.map((test, idx) => (
            <div key={idx} style={{ flex: '0 0 100%', background: 'rgba(255, 255, 255, 0.05)', padding: '3rem', borderRadius: '10px', borderLeft: '3px solid #b8967d' }}>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2rem', color: 'rgba(255, 255, 255, 0.9)' }}>{test.comment}</p>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{test.customerName}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '3rem' }}>
        <button onClick={prev} style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'white', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>←</button>
        <button onClick={next} style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'white', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>→</button>
      </div>
    </section>
  );
}

export default Testimonials;
