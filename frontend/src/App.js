import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import MyBookings from './pages/MyBookings';
// import AdminDashboard from './pages/AdminDashboard';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          {/* <Route path="/admin" element={<AdminDashboard />} /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
