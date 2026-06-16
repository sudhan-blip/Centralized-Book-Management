import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FiBook, FiSearch } from 'react-icons/fi';
import { booksAPI, collegesAPI, departmentsAPI, categoriesAPI } from '../services/api';

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [colleges, setColleges] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    college_id: searchParams.get('college') || '',
    department_id: '',
    category_id: '',
  });

  useEffect(() => {
    loadFilters();
  }, []);

  useEffect(() => {
    if (filters.college_id) {
      loadDepartments(filters.college_id);
    }
    if (filters.department_id) {
      loadCategories(filters.department_id);
    }
  }, [filters.college_id, filters.department_id]);

  useEffect(() => {
    performSearch();
  }, [page]);

  const loadFilters = async () => {
    try {
      const [collegesRes] = await Promise.all([collegesAPI.getAll()]);
      setColleges(collegesRes.data.colleges || []);
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const loadDepartments = async (collegeId) => {
    try {
      const res = await departmentsAPI.getAll({ college_id: collegeId });
      setDepartments(res.data.departments || []);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const loadCategories = async (departmentId) => {
    try {
      const res = await categoriesAPI.getAll({ department_id: departmentId });
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const performSearch = async () => {
    setLoading(true);
    try {
      const params = { q: query || undefined, page, limit: 12 };
      if (filters.category_id) params.category_id = filters.category_id;
      else if (filters.department_id) params.department_id = filters.department_id;
      else if (filters.college_id) params.college_id = filters.college_id;

      const res = await booksAPI.search(params);
      setBooks(res.data.books || []);
      setTotal(res.data.total || 0);
    } catch (error) {
      console.error('Search error:', error);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    performSearch();
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    if (key === 'college_id') {
      setFilters(prev => ({ ...prev, department_id: '', category_id: '' }));
      setDepartments([]);
      setCategories([]);
    }
    if (key === 'department_id') {
      setFilters(prev => ({ ...prev, category_id: '' }));
      setCategories([]);
    }
    setPage(1);
    setTimeout(() => performSearch(), 100);
  };

  const totalPages = Math.ceil(total / 12);

  return (
    <div className="search-page">
      <div className="container">
        <div className="row">
          {/* Filters */}
          <div className="col-lg-3">
            <div className="search-filters">
              <h6 className="fw-bold mb-3" style={{ color: 'var(--primary)' }}>Filters</h6>
              
              <div className="mb-3">
                <label className="form-label fw500" style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  College
                </label>
                <select
                  className="form-select"
                  value={filters.college_id}
                  onChange={(e) => handleFilterChange('college_id', e.target.value)}
                >
                  <option value="">All Colleges</option>
                  {colleges.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw500" style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  Department
                </label>
                <select
                  className="form-select"
                  value={filters.department_id}
                  onChange={(e) => handleFilterChange('department_id', e.target.value)}
                >
                  <option value="">All Departments</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw500" style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  Category
                </label>
                <select
                  className="form-select"
                  value={filters.category_id}
                  onChange={(e) => handleFilterChange('category_id', e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <button className="btn btn-primary-clms w-100 mt-2" onClick={performSearch}>
                Apply Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="col-lg-9">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="input-group">
                <span className="input-group-text bg-white border-0 ps-3">
                  <FiSearch size={18} color="#94A3B8" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by title, author, ISBN, publisher, or accession number..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ border: '1.5px solid var(--border)', borderLeft: 'none' }}
                />
                <button className="btn btn-primary-clms" type="submit">
                  Search
                </button>
              </div>
            </form>

            {/* Results Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                {loading ? 'Searching...' : `Found ${total} book${total !== 1 ? 's' : ''}`}
              </p>
            </div>

            {/* Books Grid */}
            <div className="row g-3">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div className="col-md-4 col-6" key={i}>
                    <div className="book-card">
                      <div className="book-card-body">
                        <div className="placeholder-glow">
                          <div className="placeholder" style={{ width: 48, height: 48, borderRadius: 10, marginBottom: '1rem' }}></div>
                          <div className="placeholder col-12 mb-2"></div>
                          <div className="placeholder col-8"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : books.length === 0 ? (
                <div className="col-12 text-center py-5">
                  <FiBook size={48} color="#94A3B8" />
                  <h5 className="mt-3" style={{ color: 'var(--text-light)' }}>No books found</h5>
                  <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters</p>
                </div>
              ) : (
                books.map((book) => (
                  <div className="col-md-4 col-6" key={book.id}>
                    <div className="book-card" onClick={() => navigate(`/books/${book.id}`)}>
                      <div className="book-card-body">
                        <div className="book-icon">
                          <FiBook />
                        </div>
                        <h5>{book.title}</h5>
                        <div className="book-meta"><strong>By</strong> {book.author}</div>
                        {book.publisher && <div className="book-meta"><strong>Pub:</strong> {book.publisher}</div>}
                        {book.isbn && <div className="book-meta">ISBN: {book.isbn}</div>}
                        <div className="card-tags">
                          {book.category?.name && <span className="tag">{book.category.name}</span>}
                          {book.category?.department?.name && (
                            <span className="tag" style={{ background: 'rgba(34,197,94,0.1)', color: '#22C55E' }}>
                              {book.category.department.name}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <nav>
                  <ul className="pagination">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
                    </li>
                    {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => (
                      <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
                      </li>
                    ))}
                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;