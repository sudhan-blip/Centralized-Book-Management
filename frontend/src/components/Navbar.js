import React from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiSearch, FiHelpCircle, FiLogIn } from 'react-icons/fi';

const Navbar = () => {

  return (
    <nav className="navbar navbar-expand-lg clms-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <FiBook className="me-2" />
          CLMS<span>.</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/search">
                <FiSearch className="me-1" /> Search
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/faq">
                <FiHelpCircle className="me-1" /> FAQ
              </Link>
            </li>
          </ul>
          <div className="d-flex">
            <Link to="/admin/login" className="btn btn-outline-clms btn-sm">
              <FiLogIn className="me-1" /> Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;