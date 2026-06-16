import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { faqsAPI } from '../services/api';

const AdminFaq = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ question: '', answer: '', sort_order: 0 });

  useEffect(() => { loadItems(); }, []);

  const loadItems = async () => {
    try { const res = await faqsAPI.getAll({ search: search || undefined }); setItems(res.data.faqs || []); } catch (error) { console.error('Error:', error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await faqsAPI.update(editItem.id, formData);
      else await faqsAPI.create(formData);
      setShowModal(false); setEditItem(null); setFormData({ question: '', answer: '', sort_order: 0 }); loadItems();
    } catch (error) { console.error('Error:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this FAQ?')) {
      try { await faqsAPI.delete(id); loadItems(); } catch (error) { console.error('Error:', error); }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>FAQ Management</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage frequently asked questions</p>
        </div>
        <button className="btn btn-primary-clms" onClick={() => { setEditItem(null); setFormData({ question: '', answer: '', sort_order: 0 }); setShowModal(true); }}>
          <FiPlus className="me-1" /> Add FAQ
        </button>
      </div>

      <div className="admin-card">
        <div className="d-flex gap-2 mb-3">
          <div className="input-group flex-grow-1">
            <span className="input-group-text bg-white"><FiSearch size={16} /></span>
            <input type="text" className="form-control" placeholder="Search FAQs..." value={search} onChange={e => setSearch(e.target.value)} onKeyUp={() => loadItems()} />
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr><th>Question</th><th>Answer</th><th>Order</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.question}</td>
                  <td style={{ color: 'var(--text-light)', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.answer}</td>
                  <td>{item.sort_order}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setEditItem(item); setFormData({ question: item.question, answer: item.answer, sort_order: item.sort_order }); setShowModal(true); }}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}><FiTrash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={4} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No FAQs</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 600 }}>
            <h5 className="fw-bold mb-3">{editItem ? 'Edit FAQ' : 'Add FAQ'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Question</label>
                <input type="text" className="form-control" required value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} />
              </div>
              <div className="mb-3">
                <label className="form-label">Answer</label>
                <textarea className="form-control" rows="4" required value={formData.answer} onChange={e => setFormData({...formData, answer: e.target.value})} />
              </div>
              <div className="mb-3">
                <label className="form-label">Sort Order</label>
                <input type="number" className="form-control" value={formData.sort_order} onChange={e => setFormData({...formData, sort_order: parseInt(e.target.value) || 0})} />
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

export default AdminFaq;