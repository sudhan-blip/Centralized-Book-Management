import React, { useState, useEffect } from 'react';
import { FiBook, FiCopy, FiLayers, FiUsers, FiTrendingUp, FiClock } from 'react-icons/fi';
import { dashboardAPI } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentBooks, setRecentBooks] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await dashboardAPI.getStats();
      setStats(res.data.stats);
      setRecentBooks(res.data.recentBooks || []);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  const statCards = stats ? [
    { icon: FiBook, label: 'Total Books', value: stats.totalBooks, color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
    { icon: FiCopy, label: 'Total Copies', value: stats.totalCopies, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
    { icon: FiLayers, label: 'Departments', value: stats.totalDepartments, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
    { icon: FiUsers, label: 'Categories', value: stats.totalCategories, color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)' },
    { icon: FiTrendingUp, label: 'Available', value: stats.availableCopies, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
    { icon: FiClock, label: 'Colleges', value: stats.totalColleges, color: '#EC4899', bg: 'rgba(236,72,153,0.1)' },
  ] : [];

  return (
    <div>
      <div className="admin-header">
        <div>
          <h2>Dashboard</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Overview of the library system</p>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {statCards.map((stat, i) => (
          <div className="col-md-4 col-6" key={i}>
            <div className="admin-card text-center mb-0">
              <div className="stat-icon" style={{ background: stat.bg, color: stat.color, margin: '0 auto 0.75rem' }}>
                <stat.icon />
              </div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)', margin: 0 }}>
                {stat.value}
              </h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Books */}
      <div className="admin-card">
        <h5 className="card-title d-flex align-items-center gap-2">
          <FiClock /> Recently Added Books
        </h5>
        <div className="table-responsive">
          <table className="table table-hover mb-0" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Added</th>
              </tr>
            </thead>
            <tbody>
              {recentBooks.map((book) => (
                <tr key={book.id}>
                  <td style={{ fontWeight: 600 }}>{book.title}</td>
                  <td style={{ color: 'var(--text-light)' }}>{book.author}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{book.isbn || '-'}</td>
                  <td>{book.category?.name || '-'}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {new Date(book.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {recentBooks.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-3" style={{ color: 'var(--text-muted)' }}>
                    No books added yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;