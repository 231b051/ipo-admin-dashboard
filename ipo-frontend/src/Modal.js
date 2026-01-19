import React, { useState } from 'react';
import './Modal.css';

export default function Modal({ ipo, mode, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!ipo) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>×</button>
        
        {mode === 'view' && (
          <div className="modal-section">
            <h2 className="modal-title">{ipo.company_name}</h2>
            <div className="modal-details">
              <p><strong>Issue Price:</strong> ₹{ipo.issue_price}</p>
              <p><strong>Status:</strong> {ipo.status}</p>
              <p><strong>Sector:</strong> {ipo.sector}</p>
              <p><strong>Open Date:</strong> {ipo.open_date}</p>
              <p><strong>Close Date:</strong> {ipo.close_date}</p>
              <p><strong>Listing Date:</strong> {ipo.listing_date}</p>
            </div>
          </div>
        )}

        {mode === 'apply' && (
          <div className="modal-section">
            <h2 className="modal-title">Apply for {ipo.company_name}</h2>
            {!submitted ? (
              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="modal-field">
                  <label>Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="modal-submit">Submit</button>
              </form>
            ) : (
              <p className="thank-you">Thank you for applying to {ipo.company_name}!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
