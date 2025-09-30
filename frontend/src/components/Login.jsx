import React, { useState } from 'react';
import  apiRequest from '../api';

export default function Login({ onLogin }){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err,setErr] = useState(null);

  async function submit(e){
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/login', 'POST', { username, password });
      onLogin(data.token, data.user);
    } catch (err) {
      setErr(err?.error || 'Login failed');
    }
  }

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-sm bg-white shadow-lg rounded-2xl p-6 space-y-4"
    >
      <h3 className="text-xl font-semibold text-gray-800 text-center">Login</h3>

      {err && (
        <div className="text-red-500 text-sm text-center">{err}</div>
      )}

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Login
      </button>
    </form>
  );
}
