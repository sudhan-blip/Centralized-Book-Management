import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { categoriesAPI, departmentsAPI } from '../services/api';

const AdminCategories = () => {
  const [items, setItems] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', department_id: '' });

  useEffect(() => { loadItems(); }, []);

  const loadItems = async () => {
    try {
      const [catRes, deptRes] = await Promise.all([categoriesAPI.getAll(), departmentsAPI.getAll()]);
      setItems(catRes.data.categories || []);
      setDepartments(deptRes.data.departments || []);
    } catch (error) { console.error('Error:', error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await categoriesAPI.update(editItem.id, formData);
      else await categoriesAPI.create(formData);
      setShowModal(false); setEditItem(null); setFormData({ name: '', department_id: '' }); loadItems();
    } catch (error) { console.error('Error:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this category?')) {
      try { await categoriesAPI.delete(id); loadItems(); } catch (error) { console.error('Error:', error); }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Categories</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage book categories</p>
        </div>
        <button className="btn btn-primary-clms" onClick={() => { setEditItem(null); setFormData({ name: '', department_id: '' }); setShowModal(true); }}>
          <FiPlus className="me-1" /> Add Category
        </button>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr><th>Name</th><th>Department</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.department?.name || '-'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setEditItem(item); setFormData({ name: item.name, department_id: item.department_id }); setShowModal(true); }}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}><FiTrash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={3} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No categories</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 500 }}>
            <h5 className="fw-bold mb-3">{editItem ? 'Edit Category' : 'Add Category'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <select className="form-select" required value={formData.department_id} onChange={e => setFormData({...formData, department_id: e.target.value})}>
                  <option value="">Select Department</option>
                  {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Category Name</label>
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

export default AdminCategories;