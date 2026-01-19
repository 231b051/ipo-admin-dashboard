import React, { useState } from 'react';
import IpoList from './IpoList';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand">IPO App</span>
          <div>
            {isLoggedIn && (
              <button
                className="btn btn-outline-light me-2"
                onClick={() => setShowAdmin(!showAdmin)}
              >
                {showAdmin ? 'View IPO List' : 'Admin Dashboard'}
              </button>
            )}
            {isLoggedIn && (
              <button
                className="btn btn-outline-danger"
                onClick={() => {
                  setIsLoggedIn(false);
                  setShowAdmin(false);
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      {isLoggedIn ? (
        showAdmin ? <AdminDashboard /> : <IpoList />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
