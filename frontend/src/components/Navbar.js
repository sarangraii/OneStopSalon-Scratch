import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, Menu, X } from 'lucide-react';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 4rem', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{ fontSize: '2rem', color: '#b8967d', fontWeight: 300, letterSpacing: '2px', fontFamily: 'Georgia, serif' }}>OneStopSalon</div>
      </Link>

      <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif' }}>HOME</Link>
        <Link to="/services" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif' }}>SERVICES</Link>
        
        {user ? (
          <>
            <Link to="/my-bookings" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif' }}>MY BOOKINGS</Link>
            {user.role === 'admin' && (
              <Link to="/admin" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif' }}>ADMIN</Link>
            )}
            <span style={{ color: '#b8967d', fontSize: '0.9rem' }}><User size={16} style={{ display: 'inline', marginRight: '0.3rem' }} />{user.name}</span>
            <button onClick={handleLogout} style={{ background: '#2d2424', color: 'white', padding: '0.8rem 2rem', borderRadius: '30px', border: 'none', fontSize: '0.9rem', letterSpacing: '1px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogOut size={16} /> LOGOUT
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif' }}>LOGIN</Link>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button style={{ background: '#2d2424', color: 'white', padding: '0.8rem 2rem', borderRadius: '30px', border: 'none', fontSize: '0.9rem', letterSpacing: '1px', cursor: 'pointer' }}>REGISTER</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
// import React, { useContext, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';
// import { LogOut, User } from 'lucide-react';

// function Navbar() {
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   return (
//     <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 4rem', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
//       <Link to="/" style={{ textDecoration: 'none' }}>
//         <div style={{ fontSize: '2rem', color: '#b8967d', fontWeight: 300, letterSpacing: '2px', fontFamily: 'Georgia, serif' }}>OneStopSalon</div>
//       </Link>

//       <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
//         <Link to="/" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#b8967d'} onMouseLeave={(e) => e.target.style.color = '#2d2d2d'}>HOME</Link>
//         <Link to="/services" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#b8967d'} onMouseLeave={(e) => e.target.style.color = '#2d2d2d'}>SERVICES</Link>
        
//         {user && (
//           <>
//             <Link to="/my-bookings" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#b8967d'} onMouseLeave={(e) => e.target.style.color = '#2d2d2d'}>MY BOOKINGS</Link>
//             {user.role === 'admin' && (
//               <Link to="/admin" style={{ textDecoration: 'none', color: '#2d2d2d', fontSize: '0.95rem', letterSpacing: '1px', fontFamily: 'Georgia, serif', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#b8967d'} onMouseLeave={(e) => e.target.style.color = '#2d2d2d'}>ADMIN</Link>
//             )}
//             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1rem', borderLeft: '1px solid #e8e8e8' }}>
//               <span style={{ color: '#b8967d', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                 <User size={16} />
//                 {user.name}
//               </span>
//               <button onClick={handleLogout} style={{ background: '#2d2424', color: 'white', padding: '0.6rem 1.5rem', borderRadius: '30px', border: 'none', fontSize: '0.85rem', letterSpacing: '1px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s' }} onMouseEnter={(e) => e.target.style.background = '#b8967d'} onMouseLeave={(e) => e.target.style.background = '#2d2424'}>
//                 <LogOut size={14} />
//                 LOGOUT
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;