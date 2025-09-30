import React, { useState } from 'react';
import apiRequest from '../api';

export default function Register({ onRegistered }){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg,setMsg] = useState(null);

  async function submit(e){
    e.preventDefault();
    try {
      await apiRequest('/auth/register', 'POST', { username, password });
      setMsg('Registered! You can now login.');
      onRegistered?.();
    } catch (err) {
      setMsg(err?.error || 'Register failed');
    }
  }

  return (
   <form
      onSubmit={submit}
      className="w-full max-w-sm bg-white shadow-lg rounded-2xl p-6 space-y-4"
    >
      <h3 className="text-xl font-semibold text-gray-800 text-center">Register</h3>

      {msg && (
        <div className="text-center text-sm font-medium text-indigo-600">
          {msg}
        </div>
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
        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
      >
        Register
      </button>
    </form>
  );
}
