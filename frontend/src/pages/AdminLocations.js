import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiMapPin } from 'react-icons/fi';
import { locationsAPI } from '../services/api';

const AdminLocations = () => {
  const [locations, setLocations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ rack_no: '', column_no: '', row_no: '', description: '' });

  useEffect(() => { loadLocations(); }, []);

  const loadLocations = async () => {
    try { const res = await locationsAPI.getAll(); setLocations(res.data.locations || []); } catch (error) { console.error('Error:', error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await locationsAPI.update(editItem.id, formData);
      else await locationsAPI.create(formData);
      setShowModal(false); setEditItem(null); resetForm(); loadLocations();
    } catch (error) { console.error('Error:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this location?')) {
      try { await locationsAPI.delete(id); loadLocations(); } catch (error) { console.error('Error:', error); }
    }
  };

  const openEdit = (loc) => { setEditItem(loc); setFormData({ rack_no: loc.rack_no, column_no: loc.column_no, row_no: loc.row_no, description: loc.description || '' }); setShowModal(true); };
  const resetForm = () => { setFormData({ rack_no: '', column_no: '', row_no: '', description: '' }); };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Location Management</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage rack, column, and row locations</p>
        </div>
        <button className="btn btn-primary-clms" onClick={() => { resetForm(); setEditItem(null); setShowModal(true); }}>
          <FiPlus className="me-1" /> Add Location
        </button>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr><th>Rack</th><th>Column</th><th>Row</th><th>Code</th><th>Description</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {locations.map(loc => (
                <tr key={loc.id}>
                  <td style={{ fontWeight: 600 }}>{loc.rack_no}</td>
                  <td>{loc.column_no}</td>
                  <td>{loc.row_no}</td>
                  <td><span className="location-badge" style={{ fontSize: '0.8rem' }}><FiMapPin size={12} /> R{loc.rack_no}-C{loc.column_no}-R{loc.row_no}</span></td>
                  <td style={{ color: 'var(--text-light)' }}>{loc.description || '-'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(loc)}><FiEdit2 size={14} /></button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(loc.id)}><FiTrash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {locations.length === 0 && <tr><td colSpan={6} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No locations added</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 500 }}>
            <h5 className="fw-bold mb-3">{editItem ? 'Edit Location' : 'Add Location'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Rack No</label>
                  <input type="text" className="form-control" required value={formData.rack_no} onChange={e => setFormData({...formData, rack_no: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Column</label>
                  <input type="text" className="form-control" required value={formData.column_no} onChange={e => setFormData({...formData, column_no: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Row</label>
                  <input type="text" className="form-control" required value={formData.row_no} onChange={e => setFormData({...formData, row_no: e.target.value})} />
                </div>
                <div className="col-12">
                  <label className="form-label">Description</label>
                  <input type="text" className="form-control" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="e.g., Engineering - CSE Section" />
                </div>
              </div>
              <div className="d-flex justify-content-end gap-2 mt-4">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary-clms">{editItem ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLocations;