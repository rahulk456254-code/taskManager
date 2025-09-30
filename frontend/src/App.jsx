import React, { useState, useEffect } from 'react';
// import { apiRequest } from './api';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import Dashboard from './components/Dashboard.jsx';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  useEffect(()=> {
    if (token) localStorage.setItem('token', token); else localStorage.removeItem('token');
    if (user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user');
  }, [token, user]);

  const logout = () => { setToken(null); setUser(null); };

  if (!token) {
    return (
      <div style={{padding:20}}>
        <h2>Task Manager</h2>
        <div style={{display:'flex', gap:20}}>
          <Login onLogin={(t,u)=>{setToken(t); setUser(u);}} />
          <Register onRegistered={() => alert('Registered. Please log in.')} />
        </div>
      </div>
    );
  }

  return <Dashboard token={token} user={user} logout={logout} />;
}

export default App;
