import React, { useState } from 'react';
import IpoList from './IpoList';
import Login from './Login';
import AdminDashboard from './AdminDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? (
        <IpoList />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
      <AdminDashboard />
    </div>
  );
}

export default App;
