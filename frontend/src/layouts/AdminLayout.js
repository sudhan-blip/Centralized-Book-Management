import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiBook, FiCopy, FiMapPin, FiLayers, FiGrid, FiHelpCircle, 
  FiBarChart2, FiLogOut, FiHome 
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const AdminLayout = ({ children }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin/dashboard', icon: FiBarChart2, label: 'Dashboard' },
    { to: '/admin/books', icon: FiBook, label: 'Books' },
    { to: '/admin/copies', icon: FiCopy, label: 'Copies' },
    { to: '/admin/locations', icon: FiMapPin, label: 'Locations' },
    { to: '/admin/departments', icon: FiLayers, label: 'Departments' },
    { to: '/admin/categories', icon: FiGrid, label: 'Categories' },
    { to: '/admin/faq', icon: FiHelpCircle, label: 'FAQ' },
  ];

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <div className="sidebar-brand">
          <FiBook className="me-2" />
          CLMS<span>Admin</span>
        </div>
        <nav>
          {navItems.map((item, i) => (
            <NavLink
              key={i}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
          <NavLink to="/" className="nav-item">
            <FiHome size={18} />
            Public Site
          </NavLink>
          <button className="nav-item" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)' }}>
            <FiLogOut size={18} />
            Logout
          </button>
        </nav>
        {admin && (
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
              {admin.name}
              <br />
              <span style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>{admin.role}</span>
            </div>
          </div>
        )}
      </div>
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;