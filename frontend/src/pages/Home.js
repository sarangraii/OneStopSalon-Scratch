import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import BookingModal from '../components/BookingModal';
import { api } from '../api/api';

function Home() {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [servicesRes, testimonialsRes] = await Promise.all([
        api.getServices(),
        api.getTestimonials()
      ]);
      setServices(servicesRes.data);
      setTestimonials(testimonialsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleBookNow = (service = null) => {
    setSelectedService(service);
    setShowBookingModal(true);
  };

  return (
    <div>
      <Navbar />
      <Hero onBookNow={handleBookNow} />
      <Services services={services} onBookService={handleBookNow} />
      <Testimonials testimonials={testimonials} />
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

export default Home;
