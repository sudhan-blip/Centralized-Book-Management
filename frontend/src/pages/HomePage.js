import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBook, FiSearch, FiUsers, FiLayers, FiArrowRight } from 'react-icons/fi';
import { booksAPI, collegesAPI } from '../services/api';

const HomePage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [stats, setStats] = useState({ totalBooks: 0, totalCopies: 0, totalDepartments: 0, totalColleges: 0 });
  const [colleges, setColleges] = useState([]);
  const [recentBooks, setRecentBooks] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [booksRes, collegesRes] = await Promise.all([
        booksAPI.recent(),
        collegesAPI.getAll(),
      ]);
      setRecentBooks(booksRes.data.books || []);
      setColleges(collegesRes.data.colleges || []);
      
      let totalDepartments = 0;
      (collegesRes.data.colleges || []).forEach(c => {
        totalDepartments += (c.departments || []).length;
      });
      setStats({ totalBooks: booksRes.data.books?.length || 0, totalCopies: 0, totalDepartments, totalColleges: collegesRes.data.colleges?.length || 0 });
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const collegeColors = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="fade-in-up">
                Discover Every Book<br />
                Across All Colleges
              </h1>
              <p className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                Centralized Library Management System — Find any book, from any department, 
                across all colleges. Know exactly where it is, instantly.
              </p>
              <form onSubmit={handleSearch} className="hero-search fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="input-group">
                  <span className="input-group-text bg-white border-0 ps-4">
                    <FiSearch size={20} color="#94A3B8" />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by title, author, ISBN, publisher..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button className="btn btn-search" type="submit">
                    Search
                  </button>
                </div>
              </form>
            </div>
            <div className="col-lg-5 d-none d-lg-block">
              <div className="text-center p-4">
                <div style={{ 
                  width: 120, height: 120, 
                  background: 'rgba(59,130,246,0.15)', 
                  borderRadius: 30,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <FiBook size={56} color="#60A5FA" />
                </div>
                <div className="d-flex justify-content-center gap-3">
                  {['Engineering', 'Arts', 'Medical'].map((text, i) => (
                    <span key={i} style={{
                      background: 'rgba(255,255,255,0.1)',
                      padding: '0.4rem 1rem',
                      borderRadius: 20,
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.85rem',
                      fontWeight: 500
                    }}>
                      {text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5" style={{ marginTop: '-2rem' }}>
        <div className="container">
          <div className="row g-3">
            {[
              { icon: FiBook, label: 'Colleges', value: colleges.length || 3, color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
              { icon: FiLayers, label: 'Departments', value: stats.totalDepartments || 19, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
              { icon: FiUsers, label: 'Total Books', value: stats.totalBooks || 0, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
              { icon: FiSearch, label: 'Active Users', value: '∞', color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)' },
            ].map((stat, i) => (
              <div className="col-6 col-lg-3" key={i}>
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                    <stat.icon />
                  </div>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colleges Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1" style={{ color: 'var(--primary)' }}>Our Colleges</h2>
              <p style={{ color: 'var(--text-light)' }}>Select a college to explore its departments and books</p>
            </div>
          </div>
          <div className="row g-4">
            {(colleges.length > 0 ? colleges : [
              { id: 1, name: 'Engineering College', departments: [] },
              { id: 2, name: 'Arts & Science College', departments: [] },
              { id: 3, name: 'Nursing / Medical College', departments: [] }
            ]).map((college, i) => (
              <div className="col-md-4" key={college.id}>
                <div 
                  className="dept-card"
                  onClick={() => navigate(`/search?college=${college.id}`)}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="dept-icon" style={{ 
                    background: `${collegeColors[i % collegeColors.length]}15`,
                    color: collegeColors[i % collegeColors.length]
                  }}>
                    <FiBook />
                  </div>
                  <h5>{college.name}</h5>
                  <p>{(college.departments || []).length} Departments</p>
                  <div style={{ marginTop: '1rem' }}>
                    <span className="btn btn-sm btn-outline-clms">
                      Browse Books <FiArrowRight className="ms-1" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Books */}
      {recentBooks.length > 0 && (
        <section className="py-5" style={{ background: 'var(--bg-card)' }}>
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold mb-1" style={{ color: 'var(--primary)' }}>Recently Added Books</h2>
                <p style={{ color: 'var(--text-light)' }}>Latest additions to our library</p>
              </div>
              <button className="btn btn-outline-clms" onClick={() => navigate('/search')}>
                View All <FiArrowRight className="ms-1" />
              </button>
            </div>
            <div className="row g-3">
              {recentBooks.slice(0, 4).map((book) => (
                <div className="col-md-3 col-6" key={book.id}>
                  <div className="book-card" onClick={() => navigate(`/books/${book.id}`)}>
                    <div className="book-card-body">
                      <div className="book-icon">
                        <FiBook />
                      </div>
                      <h5>{book.title}</h5>
                      <div className="book-meta"><strong>By</strong> {book.author}</div>
                      {book.isbn && <div className="book-meta">ISBN: {book.isbn}</div>}
                      {book.category && (
                        <div className="card-tags">
                          <span className="tag">{book.category.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default HomePage;