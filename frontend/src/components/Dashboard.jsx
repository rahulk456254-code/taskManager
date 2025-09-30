import React, { useEffect, useState } from 'react';
import apiRequest from '../api.js';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';

export default function Dashboard({ token, user, logout }){
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadTasks(){
    setLoading(true);
    try {
      const data = await apiRequest('/tasks', 'GET', null, token);
      setTasks(data);
    } catch (err) {
      console.error(err);
      alert(err?.error || 'Failed to load tasks');
    } finally { setLoading(false); }
  }

  useEffect(()=> { loadTasks(); }, []);

  async function addTask(task){
    const newTask = await apiRequest('/tasks', 'POST', task, token);
    setTasks(prev => [newTask, ...prev]);
  }
  async function updateTask(id, updates){
    const updated = await apiRequest(`/tasks/${id}`, 'PUT', updates, token);
    setTasks(prev => prev.map(t => t._id === id ? updated : t));
  }
  async function deleteTask(id){
    await apiRequest(`/tasks/${id}`, 'DELETE', null, token);
    setTasks(prev => prev.filter(t => t._id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white shadow-md rounded-lg p-4 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Welcome, <span className="text-indigo-600">{user.username}</span>
        </h2>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Task Form */}
      <div className="bg-white shadow-md rounded-lg p-4 mb-6">
        <TaskForm onAdd={addTask} />
      </div>

      {/* Task List */}
      <div className="bg-white shadow-md rounded-lg p-4">
        {loading ? (
          <div className="text-gray-500 text-center py-6">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        )}
      </div>
    </div>
  );
}
