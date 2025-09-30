import React, { useState } from 'react';

 function TaskForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function submit(e){
    e.preventDefault();
    if (!title) return;
    await onAdd({ title, description });
    setTitle(''); setDescription('');
  }

  return (
    <form
  onSubmit={submit}
  className="bg-white shadow-md rounded-lg p-6 space-y-4 w-full max-w-md"
>
  <h3 className="text-lg font-semibold text-gray-800">Add New Task</h3>

  <input
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    required
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />

  <input
    placeholder="Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />

  <button
    type="submit"
    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
  >
    ➕ Add Task
  </button>
</form>

  );
}
export default TaskForm