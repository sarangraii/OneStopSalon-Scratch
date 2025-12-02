import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = {
  // Auth
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
  
  // Services
  getServices: () => axios.get(`${API_URL}/services`),
  getService: (id) => axios.get(`${API_URL}/services/${id}`),
  
  // Bookings
  createBooking: (data) => axios.post(`${API_URL}/bookings`, data),
  getMyBookings: () => axios.get(`${API_URL}/bookings/my-bookings`),
  getAllBookings: () => axios.get(`${API_URL}/bookings/all`),
  updateBookingStatus: (id, status) => axios.patch(`${API_URL}/bookings/${id}/status`, { status }),
  cancelBooking: (id) => axios.delete(`${API_URL}/bookings/${id}`),
  
  // Testimonials
  getTestimonials: () => axios.get(`${API_URL}/testimonials`),
  createTestimonial: (data) => axios.post(`${API_URL}/testimonials`, data),
  
  // Seed
  seedDatabase: () => axios.post(`${API_URL}/seed`)
};