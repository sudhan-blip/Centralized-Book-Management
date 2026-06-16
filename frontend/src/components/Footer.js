import React from 'react';
import { FiBook, FiMail, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="clms-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5><FiBook className="me-2" />CLMS</h5>
            <p className="mb-0" style={{ fontSize: '0.9rem' }}>
              Centralized Library Management System serving all colleges with 
              a unified book discovery and location tracking platform.
            </p>
          </div>
          <div className="col-lg-2 col-md-4">
            <h5>Quick Links</h5>
            <div className="d-flex flex-column gap-2">
              <a href="/">Home</a>
              <a href="/search">Search Books</a>
              <a href="/faq">FAQ</a>
              <a href="/admin/login">Admin Login</a>
            </div>
          </div>
          <div className="col-lg-3 col-md-4">
            <h5>Colleges</h5>
            <div className="d-flex flex-column gap-2">
              <a href="/search?college=1">Engineering College</a>
              <a href="/search?college=2">Arts & Science College</a>
              <a href="/search?college=3">Nursing / Medical College</a>
            </div>
          </div>
          <div className="col-lg-3 col-md-4">
            <h5>Contact</h5>
            <div className="d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <span><FiMapPin className="me-2" />Central Library, Campus</span>
              <span><FiMail className="me-2" />library@clms.edu</span>
            </div>
          </div>
        </div>
        <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} className="my-4" />
        <div className="text-center" style={{ fontSize: '0.85rem' }}>
          <p className="mb-0">© {new Date().getFullYear()} CLMS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;