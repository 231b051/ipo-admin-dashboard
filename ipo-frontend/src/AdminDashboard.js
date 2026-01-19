// AdminDashboard.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [ipos, setIpos] = useState([]);
  const [form, setForm] = useState(initialForm());
  const [isEditing, setIsEditing] = useState(false);
  const [alert, setAlert] = useState(null);

  function initialForm() {
    return {
      company_name: '',
      issue_price: '',
      open_date: '',
      close_date: '',
      listing_date: '',
      sector: '',
      status: ''
    };
  }

  useEffect(() => {
    fetchIPOs();
  }, []);

  const fetchIPOs = () => {
    axios.get('http://127.0.0.1:8000/api/ipos/')
      .then(res => setIpos(res.data))
      .catch(() => setAlert({ type: 'error', message: 'Failed to load IPOs' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      axios.put(`http://127.0.0.1:8000/api/ipos/${form.id}/`, form)
        .then(() => {
          setAlert({ type: 'success', message: 'IPO updated successfully!' });
          fetchIPOs();
          setIsEditing(false);
          setForm(initialForm());
        })
        .catch(() => setAlert({ type: 'error', message: 'Failed to update IPO.' }));
    } else {
      axios.post('http://127.0.0.1:8000/api/ipos/', form)
        .then(() => {
          setAlert({ type: 'success', message: 'IPO added successfully!' });
          fetchIPOs();
          setForm(initialForm());
        })
        .catch(() => setAlert({ type: 'error', message: 'Failed to add IPO.' }));
    }
  };

  const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/ipos/${id}/`)
      .then(() => {
        setAlert({ type: 'success', message: 'IPO deleted successfully!' });
        fetchIPOs();
      })
      .catch(() => setAlert({ type: 'error', message: 'Failed to delete IPO.' }));
  };

  const handleEdit = (ipo) => {
    setIsEditing(true);
    setForm(ipo);
  };

  return (
    <div className="admin-dashboard">
      <h1 className="admin-title">Admin Dashboard</h1>

      {alert && (
        <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {alert.message}
        </div>
      )}

      <form className="ipo-form" onSubmit={handleSubmit}>
        <h2>{isEditing ? 'Edit IPO' : 'Add IPO'}</h2>
        <input
          type="text"
          placeholder="Company Name"
          value={form.company_name}
          onChange={(e) => setForm({ ...form, company_name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Issue Price"
          value={form.issue_price}
          onChange={(e) => setForm({ ...form, issue_price: e.target.value })}
          required
        />
        <input
          type="date"
          placeholder="Open Date"
          value={form.open_date}
          onChange={(e) => setForm({ ...form, open_date: e.target.value })}
          required
        />
        <input
          type="date"
          placeholder="Close Date"
          value={form.close_date}
          onChange={(e) => setForm({ ...form, close_date: e.target.value })}
          required
        />
        <input
          type="date"
          placeholder="Listing Date"
          value={form.listing_date}
          onChange={(e) => setForm({ ...form, listing_date: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Sector"
          value={form.sector}
          onChange={(e) => setForm({ ...form, sector: e.target.value })}
          required
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          required
        >
          <option value="">Select Status</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
          <option value="Listed">Listed</option>
        </select>
        <button type="submit">{isEditing ? 'Update IPO' : 'Add IPO'}</button>
      </form>

      <table className="ipo-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Price</th>
            <th>Sector</th>
            <th>Status</th>
            <th>Open</th>
            <th>Close</th>
            <th>Listing</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ipos.map((ipo) => (
            <tr key={ipo.id}>
              <td>{ipo.company_name}</td>
              <td>₹{ipo.issue_price}</td>
              <td>{ipo.sector}</td>
              <td>{ipo.status}</td>
              <td>{ipo.open_date}</td>
              <td>{ipo.close_date}</td>
              <td>{ipo.listing_date}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(ipo)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(ipo.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
