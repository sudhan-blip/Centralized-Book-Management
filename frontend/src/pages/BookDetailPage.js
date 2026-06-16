import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiBook, FiArrowLeft, FiMapPin, FiCheck, FiX } from 'react-icons/fi';
import { booksAPI } from '../services/api';

const BookDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [totalCopies, setTotalCopies] = useState(0);
  const [availableCopies, setAvailableCopies] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBook();
  }, [id]);

  const loadBook = async () => {
    try {
      const res = await booksAPI.getOne(id);
      setBook(res.data.book);
      setTotalCopies(res.data.totalCopies || 0);
      setAvailableCopies(res.data.availableCopies || 0);
    } catch (error) {
      console.error('Error loading book:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="book-detail-page">
        <div className="container">
          <div className="placeholder-glow">
            <div className="placeholder col-8 mb-3" style={{ height: 40 }}></div>
            <div className="placeholder col-4 mb-5" style={{ height: 20 }}></div>
            <div className="placeholder col-12" style={{ height: 300 }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="book-detail-page">
        <div className="container text-center py-5">
          <FiBook size={48} color="#94A3B8" />
          <h4 className="mt-3">Book not found</h4>
          <button className="btn btn-outline-clms mt-3" onClick={() => navigate('/search')}>
            <FiArrowLeft className="me-2" />Back to Search
          </button>
        </div>
      </div>
    );
  }

  const copies = book.copies || [];
  const locationMap = {};
  copies.forEach(copy => {
    if (copy.location) {
      const key = `${copy.location.rack_no}-${copy.location.column_no}-${copy.location.row_no}`;
      if (!locationMap[key]) {
        locationMap[key] = { ...copy.location, copies: [] };
      }
      locationMap[key].copies.push(copy);
    }
  });

  return (
    <div className="book-detail-page">
      <div className="container">
        <button className="btn btn-outline-clms mb-4" onClick={() => navigate(-1)}>
          <FiArrowLeft className="me-2" />Back
        </button>

        <div className="book-detail-card">
          <div className="book-detail-header">
            <div className="d-flex align-items-start gap-3">
              <div style={{
                width: 64, height: 64,
                background: 'rgba(255,255,255,0.15)',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <FiBook size={28} color="rgba(255,255,255,0.8)" />
              </div>
              <div>
                <h1>{book.title}</h1>
                <div className="author-name">by {book.author}</div>
                <div className="d-flex gap-3 mt-2">
                  <span style={{
                    background: availableCopies > 0 ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                    color: availableCopies > 0 ? '#22C55E' : '#EF4444',
                    padding: '0.25rem 1rem',
                    borderRadius: 20,
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}>
                    {availableCopies} Available
                  </span>
                  <span style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.7)',
                    padding: '0.25rem 1rem',
                    borderRadius: 20,
                    fontSize: '0.85rem',
                  }}>
                    {totalCopies} Total Copies
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="book-detail-body">
            <div className="row">
              <div className="col-lg-7">
                <h5 className="fw-bold mb-3" style={{ color: 'var(--primary)' }}>Book Information</h5>
                
                <div className="info-row">
                  <div className="info-label">Title</div>
                  <div className="info-value">{book.title}</div>
                </div>
                <div className="info-row">
                  <div className="info-label">Author</div>
                  <div className="info-value">{book.author}</div>
                </div>
                {book.publisher && (
                  <div className="info-row">
                    <div className="info-label">Publisher</div>
                    <div className="info-value">{book.publisher}</div>
                  </div>
                )}
                {book.edition && (
                  <div className="info-row">
                    <div className="info-label">Edition</div>
                    <div className="info-value">{book.edition}</div>
                  </div>
                )}
                {book.isbn && (
                  <div className="info-row">
                    <div className="info-label">ISBN</div>
                    <div className="info-value" style={{ fontFamily: 'monospace' }}>{book.isbn}</div>
                  </div>
                )}
                {book.cost && (
                  <div className="info-row">
                    <div className="info-label">Cost</div>
                    <div className="info-value">₹{parseFloat(book.cost).toLocaleString()}</div>
                  </div>
                )}
                {book.purchase_date && (
                  <div className="info-row">
                    <div className="info-label">Purchase Date</div>
                    <div className="info-value">{new Date(book.purchase_date).toLocaleDateString()}</div>
                  </div>
                )}
                {book.category && (
                  <div className="info-row">
                    <div className="info-label">Category</div>
                    <div className="info-value">{book.category.name}</div>
                  </div>
                )}
                {book.category?.department && (
                  <div className="info-row">
                    <div className="info-label">Department</div>
                    <div className="info-value">{book.category.department.name}</div>
                  </div>
                )}
                {book.category?.department?.college && (
                  <div className="info-row">
                    <div className="info-label">College</div>
                    <div className="info-value">{book.category.department.college.name}</div>
                  </div>
                )}
                {book.description && (
                  <div className="info-row">
                    <div className="info-label">Description</div>
                    <div className="info-value" style={{ lineHeight: 1.7 }}>{book.description}</div>
                  </div>
                )}
              </div>

              <div className="col-lg-5">
                <h5 className="fw-bold mb-3" style={{ color: 'var(--primary)' }}>
                  <FiMapPin className="me-2" />Copy Locations
                </h5>

                {copies.length === 0 ? (
                  <div className="text-center py-4" style={{ color: 'var(--text-muted)' }}>
                    <FiBook size={32} />
                    <p className="mt-2">No copies registered yet</p>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {copies.map((copy) => (
                      <div key={copy.id} className="copy-card">
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>
                              Acc. No: {copy.accession_number}
                            </div>
                            {copy.location ? (
                              <div className="location-badge mt-1">
                                <FiMapPin size={14} />
                                Rack {copy.location.rack_no} • Column {copy.location.column_no} • Row {copy.location.row_no}
                              </div>
                            ) : (
                              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                No location assigned
                              </div>
                            )}
                          </div>
                          <span className={`status-badge ${copy.status}`}>
                            {copy.status === 'available' ? <FiCheck size={12} /> : <FiX size={12} />}
                            {copy.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;