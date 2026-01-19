import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Modal from './Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import './IpoList.css';

function IpoList() {
  const [ipos, setIpos] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [modalMode, setModalMode] = useState('view');

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/ipos/')
      .then((response) => setIpos(response.data))
      .catch((error) => console.error('Error fetching IPOs:', error));
  }, []);

  const filteredIpos = ipos.filter(
    (ipo) =>
      (statusFilter === 'All' || ipo.status === statusFilter) &&
      (sectorFilter === 'All' || ipo.sector === sectorFilter)
  );

  const uniqueSectors = Array.from(new Set(ipos.map((ipo) => ipo.sector))).filter(Boolean);

 return (
  <div className="ipo-list-container">
    <h1 className="ipo-title">IPO List</h1>

    <div className="controls">
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="All">All Statuses</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Open">Open</option>
        <option value="Closed">Closed</option>
        <option value="Listed">Listed</option>
      </select>
      <select value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)}>
        <option value="All">All Sectors</option>
        {uniqueSectors.map((sector) => (
          <option key={sector} value={sector}>{sector}</option>
        ))}
      </select>
    </div>

    {filteredIpos.length === 0 ? (
      <p className="no-ipo-message">No IPOs available.</p>
    ) : (
      <div className="ipo-grid">
        {filteredIpos.map((ipo) => (
          <div key={ipo.id} className="ipo-card">
            <h2 className="ipo-company">{ipo.company_name}</h2>
            <p><strong>Issue Price:</strong> ₹{ipo.issue_price}</p>
            <p><strong>Status:</strong> {ipo.status}</p>
            <p><strong>Sector:</strong> {ipo.sector}</p>
            <p><strong>Open:</strong> {ipo.open_date}</p>
            <p><strong>Close:</strong> {ipo.close_date}</p>
            <p><strong>Listing:</strong> {ipo.listing_date}</p>

            <div className="ipo-buttons">
              <button
                className="apply-button"
                onClick={() => {
                  setModalMode('apply');
                  setSelectedIpo(ipo);
                }}
              >
                Apply Now
              </button>
              <button
                className="details-button"
                onClick={() => {
                  setModalMode('view');
                  setSelectedIpo(ipo);
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    )}

    {selectedIpo && (
      <Modal
        ipo={selectedIpo}
        mode={modalMode}
        onClose={() => setSelectedIpo(null)}
      />
    )}
  </div>
);
}

export default IpoList;
