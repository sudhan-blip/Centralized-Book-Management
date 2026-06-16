import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBook, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setLocalError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0F172A, #1E293B)',
      padding: '2rem'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: '3rem',
        width: '100%',
        maxWidth: 420,
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
      }}>
        <div className="text-center mb-4">
          <div style={{
            width: 56, height: 56,
            background: 'rgba(59,130,246,0.1)',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <FiBook size={24} color="#3B82F6" />
          </div>
          <h4 className="fw-bold" style={{ color: 'var(--primary)' }}>Admin Login</h4>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Sign in to manage the library system
          </p>
        </div>

        {(localError || error) && (
          <div className="alert alert-danger py-2" style={{ fontSize: '0.85rem', borderRadius: 8 }}>
            {localError || error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <FiMail size={16} color="#94A3B8" />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="admin@clms.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ borderLeft: 'none' }}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <FiLock size={16} color="#94A3B8" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ borderLeft: 'none', borderRight: 'none' }}
              />
              <button
                type="button"
                className="input-group-text bg-white"
                onClick={() => setShowPassword(!showPassword)}
                style={{ borderLeft: 'none', cursor: 'pointer' }}
              >
                {showPassword ? <FiEyeOff size={16} color="#94A3B8" /> : <FiEye size={16} color="#94A3B8" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn w-100"
            disabled={loading}
            style={{
              background: '#3B82F6',
              color: '#fff',
              padding: '0.75rem',
              borderRadius: 10,
              fontWeight: 600,
              border: 'none'
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="/" style={{ color: 'var(--text-light)', fontSize: '0.85rem', textDecoration: 'none' }}>
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;