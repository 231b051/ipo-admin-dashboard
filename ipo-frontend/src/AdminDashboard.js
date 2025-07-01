import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddIpoForm from './AddIpoForm';
import './AdminDashboard.css';

function AdminDashboard() {
  const [ipos, setIpos] = useState([]);
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchIPOs();
  }, []);

  const fetchIPOs = () => {
    axios.get('http://127.0.0.1:8000/api/ipos/')
      .then(response => setIpos(response.data))
      .catch(() => setError('Failed to fetch IPOs.'));
  };

  const handleAddOrEdit = (ipo) => {
    if (ipo.id) {
      // Update existing IPO
      axios.put(`http://127.0.0.1:8000/api/ipos/${ipo.id}/`, ipo)
        .then(() => {
          setMessage('IPO updated successfully.');
          setError('');
          setSelectedIpo(null);
          fetchIPOs();
        })
        .catch(() => {
          setError('Failed to update IPO.');
          setMessage('');
        });
    } else {
      // Add new IPO
      axios.post('http://127.0.0.1:8000/api/ipos/', ipo)
        .then(() => {
          setMessage('IPO added successfully.');
          setError('');
          fetchIPOs();
        })
        .catch(() => {
          setError('Failed to add IPO.');
          setMessage('');
        });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this IPO?')) {
      axios.delete(`http://127.0.0.1:8000/api/ipos/${id}/`)
        .then(() => {
          setIpos(ipos.filter(ipo => ipo.id !== id));
          setMessage('IPO deleted successfully.');
          setError('');
        })
        .catch(() => {
          setError('Failed to delete IPO.');
          setMessage('');
        });
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <AddIpoForm onSubmit={handleAddOrEdit} selectedIpo={selectedIpo} />

      <h2>IPO List</h2>
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Price</th>
            <th>Status</th>
            <th>Open Date</th>
            <th>Close Date</th>
            <th>Listing Date</th>
            <th>Sector</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ipos.map((ipo) => (
            <tr key={ipo.id}>
              <td>{ipo.company_name}</td>
              <td>₹{ipo.issue_price}</td>
              <td>{ipo.status}</td>
              <td>{ipo.open_date}</td>
              <td>{ipo.close_date}</td>
              <td>{ipo.listing_date}</td>
              <td>{ipo.sector}</td>
              <td>
                <button onClick={() => setSelectedIpo(ipo)} className="edit-btn">Edit</button>
                <button onClick={() => handleDelete(ipo.id)} className="delete-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
