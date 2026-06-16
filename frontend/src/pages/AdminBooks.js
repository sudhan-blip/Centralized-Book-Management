import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { booksAPI, categoriesAPI } from '../services/api';

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editBook, setEditBook] = useState(null);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '', author: '', publisher: '', edition: '', isbn: '',
    cost: '', purchase_date: '', description: '', category_id: '',
    college_id: '', department_id: ''
  });

  useEffect(() => {
    loadBooks();
    loadFilters();
  }, []);

  const loadBooks = async () => {
    try {
      const res = await booksAPI.getAll({ limit: 50 });
      setBooks(res.data.books || []);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFilters = async () => {
    try {
      const catsRes = await categoriesAPI.getAll();
      setCategories(catsRes.data.categories || []);
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await booksAPI.search({ q: search, limit: 50 });
      setBooks(res.data.books || []);
    } catch (error) {
      console.error('Error searching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.delete(id);
        setBooks(books.filter(b => b.id !== id));
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editBook) {
        await booksAPI.update(editBook.id, formData);
      } else {
        await booksAPI.create(formData);
      }
      setShowModal(false);
      setEditBook(null);
      resetForm();
      loadBooks();
    } catch (error) {
      console.error('Error saving book:', error);
    }
  };

  const openEdit = (book) => {
    setEditBook(book);
    setFormData({
      title: book.title, author: book.author, publisher: book.publisher || '',
      edition: book.edition || '', isbn: book.isbn || '', cost: book.cost || '',
      purchase_date: book.purchase_date || '', description: book.description || '',
      category_id: book.category_id, college_id: '', department_id: ''
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({ title: '', author: '', publisher: '', edition: '', isbn: '', cost: '', purchase_date: '', description: '', category_id: '', college_id: '', department_id: '' });
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Book Management</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Manage all books in the library</p>
        </div>
        <button className="btn btn-primary-clms" onClick={() => { resetForm(); setEditBook(null); setShowModal(true); }}>
          <FiPlus className="me-1" /> Add Book
        </button>
      </div>

      {/* Search */}
      <div className="admin-card">
        <form onSubmit={handleSearch} className="d-flex gap-2">
          <div className="input-group flex-grow-1">
            <span className="input-group-text bg-white"><FiSearch size={16} /></span>
            <input type="text" className="form-control" placeholder="Search books..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary-clms">Search</button>
        </form>
      </div>

      {/* Books Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Copies</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-3">Loading...</td></tr>
              ) : books.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>No books found</td></tr>
              ) : (
                books.map(book => (
                  <tr key={book.id}>
                    <td style={{ fontWeight: 600 }}>{book.title}</td>
                    <td style={{ color: 'var(--text-light)' }}>{book.author}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{book.isbn || '-'}</td>
                    <td>{book.category?.name || '-'}</td>
                    <td>{(book.copies || []).length}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(book)}>
                        <FiEdit2 size={14} />
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(book.id)}>
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', width: '90%', maxWidth: 600, maxHeight: '90vh', overflow: 'auto' }}>
            <h5 className="fw-bold mb-3">{editBook ? 'Edit Book' : 'Add New Book'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label">Title</label>
                  <input type="text" className="form-control" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Author</label>
                  <input type="text" className="form-control" required value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Publisher</label>
                  <input type="text" className="form-control" value={formData.publisher} onChange={e => setFormData({...formData, publisher: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Edition</label>
                  <input type="text" className="form-control" value={formData.edition} onChange={e => setFormData({...formData, edition: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">ISBN</label>
                  <input type="text" className="form-control" value={formData.isbn} onChange={e => setFormData({...formData, isbn: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Cost</label>
                  <input type="number" className="form-control" value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Category</label>
                  <select className="form-select" required value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})}>
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Purchase Date</label>
                  <input type="date" className="form-control" value={formData.purchase_date} onChange={e => setFormData({...formData, purchase_date: e.target.value})} />
                </div>
                <div className="col-12">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
              </div>
              <div className="d-flex justify-content-end gap-2 mt-4">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary-clms">{editBook ? 'Update' : 'Create'} Book</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBooks;