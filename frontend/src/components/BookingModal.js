import React, { useState } from 'react';
import { X, CheckCircle, Calendar, Clock, User, Mail, Phone } from 'lucide-react';
import { api } from '../api/api';

function BookingModal({ service, services, onClose }) {
  const [formData, setFormData] = useState({ serviceId: service?._id || '', customerName: '', customerEmail: '', customerPhone: '', appointmentDate: '', appointmentTime: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      await api.createBooking(formData);
      setShowSuccess(true);
      setTimeout(() => { onClose(); setShowSuccess(false); }, 2000);
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating booking');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '2rem', fontFamily: 'Georgia, serif' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '3rem', maxWidth: '600px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#666' }}>
          <X size={24} />
        </button>

        {showSuccess ? (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <CheckCircle size={64} color="#4CAF50" style={{ margin: '0 auto 1.5rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#4CAF50' }}>Booking Confirmed!</h2>
            <p style={{ color: '#666' }}>We'll send you a confirmation email shortly.</p>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 300 }}>Book Your <span style={{ color: '#b8967d' }}>Appointment</span></h2>
            <p style={{ color: '#666', marginBottom: '2rem' }}>Fill in your details and we'll get back to you soon</p>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Select Service *</label>
              <select value={formData.serviceId} onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })} required style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }}>
                <option value="">Choose a service...</option>
                {services.map(s => (
                  <option key={s._id} value={s._id}>{s.name} - ${s.price} ({s.duration})</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}><User size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />Full Name *</label>
              <input type="text" value={formData.customerName} onChange={(e) => setFormData({ ...formData, customerName: e.target.value })} required placeholder="Enter your name" style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }} />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}><Mail size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />Email *</label>
              <input type="email" value={formData.customerEmail} onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })} required placeholder="your@email.com" style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }} />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}><Phone size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />Phone *</label>
              <input type="tel" value={formData.customerPhone} onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })} required placeholder="(123) 456-7890" style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}><Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />Date *</label>
                <input type="date" value={formData.appointmentDate} onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })} required min={new Date().toISOString().split('T')[0]} style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}><Clock size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />Time *</label>
                <input type="time" value={formData.appointmentTime} onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })} required style={{ width: '100%', padding: '0.8rem', border: '2px solid #e8e8e8', borderRadius: '10px', fontSize: '1rem', fontFamily: 'Georgia, serif' }} />
              </div>
            </div>

            <button onClick={handleSubmit} disabled={isSubmitting} style={{ width: '100%', background: isSubmitting ? '#ccc' : '#2d2424', color: 'white', padding: '1rem 2rem', borderRadius: '30px', border: 'none', fontSize: '1rem', letterSpacing: '1px', cursor: isSubmitting ? 'not-allowed' : 'pointer', transition: 'all 0.3s' }}>
              {isSubmitting ? 'BOOKING...' : 'CONFIRM BOOKING'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default BookingModal;