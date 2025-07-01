import React, { useState } from 'react';
import './Modal.css';

export default function Modal({ ipo, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  if (!ipo) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>X</button>
        {!submitted ? (
          <>
            <h2>Apply for {ipo.company_name}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <button type="submit">Submit</button>
            </form>
          </>
        ) : (
          <p>Thank you for applying to {ipo.company_name}!</p>
        )}
      </div>
    </div>
  );
}
