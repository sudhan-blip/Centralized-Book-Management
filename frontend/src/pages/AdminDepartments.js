import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { departmentsAPI, collegesAPI } from '../services/api';

const AdminDepartments = () => {
  const [items, setItems] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', college_id: '' });

  useEffect(() => { loadItems(); }, []);

  const loadItems = async () => {
    try {
      const [deptRes, colRes] = await Promise.all([departmentsAPI.getAll(), collegesAPI.getAll()]);
      setItems(deptRes.data.departments || []);
      setColleges(colRes.data.colleges || []);
    } catch (error) { console.error('Error:', error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await departmentsAPI.update(editItem.id, formData);
      else await departmentsAPI.create(formData);
      setShowModal(false); setEditItem(null); setFormData({ name: '', college_id: '' }); loadItems();
    } catch (error) { console.error('Error:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this department?')) {
      try { await departmentsAPI.delete(id); loadItems(); } catch (error) { console.error('Error:', error); }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Departments</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage departments across colleges</p>
        </div>
        <button className="btn btn-primary-clms" onClick={() => { setEditItem(null); setFormData({ name: '', college_id: '' }); setShowModal(true); }}>
          <FiPlus className="me-1" /> Add Department
        </button>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr><th>Name</th><th>College</th><th>Categories</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.college?.name || '-'}</td>
                  <td>{(item.categories || []).length} categories</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setEditItem(item); setFormData({ name: item.name, college_id: item.college_id }); setShowModal(true); }}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}><FiTrash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={4} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No departments</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 500 }}>
            <h5 className="fw-bold mb-3">{editItem ? 'Edit Department' : 'Add Department'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">College</label>
                <select className="form-select" required value={formData.college_id} onChange={e => setFormData({...formData, college_id: e.target.value})}>
                  <option value="">Select College</option>
                  {colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Department Name</label>
                <input type="text" className="form-control" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="d-flex justify-content-end gap-2">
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

export default AdminDepartments;