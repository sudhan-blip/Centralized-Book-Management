import React, { useState, useEffect } from 'react';
import { FiSearch, FiChevronDown, FiChevronUp, FiHelpCircle } from 'react-icons/fi';
import { faqsAPI } from '../services/api';

const FaqPage = () => {
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFaqs();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadFaqs(), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const loadFaqs = async () => {
    try {
      const res = await faqsAPI.getAll({ search: search || undefined });
      setFaqs(res.data.faqs || []);
    } catch (error) {
      console.error('Error loading FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="faq-section">
      <div className="container">
        <div className="text-center mb-5">
          <div style={{
            width: 64, height: 64,
            background: 'rgba(59,130,246,0.1)',
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <FiHelpCircle size={28} color="#3B82F6" />
          </div>
          <h2 className="fw-bold" style={{ color: 'var(--primary)' }}>Frequently Asked Questions</h2>
          <p style={{ color: 'var(--text-light)', maxWidth: 500, margin: '0.5rem auto 0' }}>
            Find answers to common questions about the Centralized Library Management System
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Search */}
            <div className="input-group mb-4">
              <span className="input-group-text bg-white border-0 ps-3">
                <FiSearch size={18} color="#94A3B8" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search FAQs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: '1.5px solid var(--border)', borderLeft: 'none' }}
              />
            </div>

            {loading ? (
              <div className="placeholder-glow">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="placeholder col-12 mb-3" style={{ height: 60, borderRadius: 12 }}></div>
                ))}
              </div>
            ) : faqs.length === 0 ? (
              <div className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
                <FiHelpCircle size={40} />
                <h5 className="mt-3" style={{ color: 'var(--text-light)' }}>No FAQs found</h5>
              </div>
            ) : (
              faqs.map((faq) => (
                <div key={faq.id} className="faq-item">
                  <button
                    className="faq-question"
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span>{faq.question}</span>
                    {openId === faq.id ? (
                      <FiChevronUp size={18} color="#3B82F6" />
                    ) : (
                      <FiChevronDown size={18} color="#94A3B8" />
                    )}
                  </button>
                  {openId === faq.id && (
                    <div className="faq-answer">
                      <p className="mb-0">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;