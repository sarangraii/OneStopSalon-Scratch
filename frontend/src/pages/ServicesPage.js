import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Services from '../components/Services';
import Footer from '../components/Footer';
import BookingModal from '../components/BookingModal';
import { api } from '../api/api';

function ServicesPage() {
  const [services, setServices] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const { data } = await api.getServices();
      setServices(data);
    } catch (error) {
      console.error('Error loading services:', error);
    }
  };

  const handleBookService = (service) => {
    setSelectedService(service);
    setShowBookingModal(true);
  };

  return (
    <div>
      <Navbar />
      <div style={{ marginTop: '100px' }}>
        <Services services={services} onBookService={handleBookService} />
      </div>
      <Footer />
      {showBookingModal && (
        <BookingModal
          service={selectedService}
          services={services}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
}

export default ServicesPage;