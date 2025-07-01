import React, { useState } from 'react';
import axios from 'axios';
import './AddIpoForm.css';

function AddIpoForm() {
  const [companyName, setCompanyName] = useState('');
  const [issuePrice, setIssuePrice] = useState('');
  const [status, setStatus] = useState('');
  const [openDate, setOpenDate] = useState('');
  const [closeDate, setCloseDate] = useState('');
  const [listingDate, setListingDate] = useState('');
  const [sector, setSector] = useState('');

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    axios.post('http://127.0.0.1:8000/api/ipos/', {
      company_name: companyName,
      issue_price: issuePrice,
      status,
      open_date: openDate,
      close_date: closeDate,
      listing_date: listingDate,
      sector,
    })
    .then(response => {
      setMessage('IPO added successfully!');
      setCompanyName('');
      setIssuePrice('');
      setStatus('');
      setOpenDate('');
      setCloseDate('');
      setListingDate('');
      setSector('');
    })
    .catch(error => {
      console.error('Error:', error);
      setError('Failed to add IPO. Please try again.');
    });
  };

  return (
    <div className="add-ipo-form-container">
      <h2>Add New IPO</h2>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="add-ipo-form">
        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Issue Price"
          value={issuePrice}
          onChange={(e) => setIssuePrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="Open Date"
          value={openDate}
          onChange={(e) => setOpenDate(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="Close Date"
          value={closeDate}
          onChange={(e) => setCloseDate(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="Listing Date"
          value={listingDate}
          onChange={(e) => setListingDate(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          required
        />

        <button type="submit">Add IPO</button>
      </form>
    </div>
  );
}

export default AddIpoForm;
