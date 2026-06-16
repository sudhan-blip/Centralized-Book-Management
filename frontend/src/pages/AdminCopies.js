import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiMapPin } from 'react-icons/fi';
import { booksAPI, copiesAPI, locationsAPI } from '../services/api';

const AdminCopies = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [copies, setCopies] = useState([]);
  const [locations, setLocations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ accession_number: '', location_id: '', book_id: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadBooks();
    loadLocations();
  }, []);

  const loadBooks = async () => {
    try {
      const res = await booksAPI.getAll({ limit: 100 });
      setBooks(res.data.books || []);
    } catch (error) { console.error('Error:', error); }
  };

  const loadLocations = async () => {
    try {
      const res = await locationsAPI.getAll();
      setLocations(res.data.locations || []);
    } catch (error) { console.error('Error:', error); }
  };

  const loadCopies = async (bookId) => {
    try {
      const res = await copiesAPI.getByBook(bookId);
      setCopies(res.data.copies || []);
    } catch (error) { console.error('Error:', error); }
  };

  const handleBookSelect = (bookId) => {
    setSelectedBook(bookId);
    if (bookId) loadCopies(bookId);
    else setCopies([]);
  };

  const handleAddCopy = async (e) => {
    e.preventDefault();
    try {
      if (formData.accession_number.includes(',')) {
        const accNums = formData.accession_number.split(',').map(s => s.trim()).filter(Boolean);
        await copiesAPI.bulkCreate(selectedBook, { copies: accNums.map(acc => ({ accession_number: acc, location_id: formData.location_id || null })) });
      } else {
        await copiesAPI.create(selectedBook, formData);
      }
      setShowModal(false);
      setFormData({ accession_number: '', location_id: '', book_id: '' });
      loadCopies(selectedBook);
      setMessage('Copies added successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding copy:', error);
      setMessage('Error adding copies');
    }
  };

  const handleDeleteCopy = async (id) => {
    if (window.confirm('Delete this copy?')) {
      try {
        await copiesAPI.delete(id);
        loadCopies(selectedBook);
      } catch (error) { console.error('Error:', error); }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Copy Management</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage book copies and accession numbers</p>
        </div>
        {selectedBook && (
          <button className="btn btn-primary-clms" onClick={() => setShowModal(true)}>
            <FiPlus className="me-1" /> Add Copies
          </button>
        )}
      </div>

      {message && <div className="alert alert-success py-2">{message}</div>}

      <div className="admin-card">
        <div className="mb-3">
          <label className="form-label fw600">Select Book</label>
          <select className="form-select" value={selectedBook || ''} onChange={e => handleBookSelect(e.target.value)}>
            <option value="">Choose a book...</option>
            {books.map(b => <option key={b.id} value={b.id}>{b.title} - {b.author}</option>)}
          </select>
        </div>

        {selectedBook && (
          <div className="table-responsive">
            <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
              <thead>
                <tr>
                  <th>Accession No.</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {copies.map(copy => (
                  <tr key={copy.id}>
                    <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{copy.accession_number}</td>
                    <td>
                      {copy.location ? (
                        <span className="location-badge" style={{ fontSize: '0.8rem' }}>
                          <FiMapPin size={12} /> R{copy.location.rack_no}-C{copy.location.column_no}-R{copy.location.row_no}
                        </span>
                      ) : <span style={{ color: 'var(--text-muted)' }}>Not assigned</span>}
                    </td>
                    <td><span className={`status-badge ${copy.status}`}>{copy.status}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteCopy(copy.id)}>
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
                {copies.length === 0 && (
                  <tr><td colSpan={4} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No copies for this book</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Copy Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 500 }}>
            <h5 className="fw-bold mb-3">Add Copies</h5>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>For multiple copies, separate accession numbers with commas.</p>
            <form onSubmit={handleAddCopy}>
              <div className="mb-3">
                <label className="form-label">Accession Number(s)</label>
                <textarea className="form-control" rows="3" required value={formData.accession_number}
                  onChange={e => setFormData({...formData, accession_number: e.target.value})}
                  placeholder="ACC001 or ACC001, ACC002, ACC003" />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <select className="form-select" value={formData.location_id} onChange={e => setFormData({...formData, location_id: e.target.value})}>
                  <option value="">Select location</option>
                  {locations.map(l => <option key={l.id} value={l.id}>Rack {l.rack_no} - Column {l.column_no} - Row {l.row_no}</option>)}
                </select>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary-clms">Add Copies</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCopies;