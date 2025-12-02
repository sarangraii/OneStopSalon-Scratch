import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock, DollarSign, X } from 'lucide-react';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadBookings();
  }, [user, navigate]);

  const loadBookings = async () => {
    try {
      const { data } = await api.getMyBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await api.cancelBooking(id);
        loadBookings();
      } catch (error) {
        alert('Error cancelling booking');
      }
    }
  };

  return (
    <div style={{ fontFamily: 'Georgia, serif' }}>
      <Navbar />
      <div style={{ minHeight: '100vh', padding: '8rem 4rem 4rem', background: '#f5f5f5' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', fontWeight: 300 }}>My <span style={{ color: '#b8967d' }}>Bookings</span></h1>
        
        {bookings.length === 0 ? (
          <p style={{ fontSize: '1.2rem', color: '#666' }}>You don't have any bookings yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {bookings.map(booking => (
              <div key={booking._id} style={{ background: 'white', borderRadius: '15px', padding: '2rem', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: getStatusColor(booking.status), color: 'white', padding: '0.3rem 1rem', borderRadius: '20px', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                  {booking.status}
                </div>
                
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#b8967d' }}>{booking.serviceId?.name}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#666' }}>
                  <Calendar size={18} />
                  <span>{new Date(booking.appointmentDate).toLocaleDateString()}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#666' }}>
                  <Clock size={18} />
                  <span>{booking.appointmentTime}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#666' }}>
                  <DollarSign size={18} />
                  <span>${booking.totalPrice}</span>
                </div>
                
                {booking.status === 'pending' && (
                  <button onClick={() => handleCancel(booking._id)} style={{ width: '100%', background: '#dc3545', color: 'white', padding: '0.6rem', borderRadius: '10px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <X size={18} /> Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function getStatusColor(status) {
  switch(status) {
    case 'confirmed': return '#28a745';
    case 'pending': return '#ffc107';
    case 'completed': return '#17a2b8';
    case 'cancelled': return '#dc3545';
    default: return '#6c757d';
  }
}

export default MyBookings;