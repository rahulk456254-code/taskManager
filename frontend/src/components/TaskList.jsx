import React from 'react';

function TaskList({ tasks, onUpdate, onDelete }){
  if (!tasks.length) return <div>No tasks yet.</div>;
  return (
   <ul className="space-y-4">
  {tasks.map((t) => (
    <li
      key={t._id}
      className="p-4 border rounded-lg shadow-sm bg-white flex justify-between items-start"
    >
      {/* Task details */}
      <div>
        <strong className="text-lg text-gray-800">{t.title}</strong>{" "}
        <span
          className={`text-sm px-2 py-0.5 rounded-full ${
            t.status === "completed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {t.status}
        </span>
        <div className="text-gray-600 mt-1">{t.description}</div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() =>
            onUpdate(t._id, {
              status: t.status === "pending" ? "completed" : "pending",
            })
          }
          className={`px-3 py-1 rounded-md text-sm font-medium transition ${
            t.status === "pending"
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-yellow-600 text-white hover:bg-yellow-700"
          }`}
        >
          {t.status === "pending" ? "Mark Done" : "Mark Pending"}
        </button>

        <button
          onClick={() => {
            const newTitle = prompt("Edit title", t.title);
            if (newTitle !== null) onUpdate(t._id, { title: newTitle });
          }}
          className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
        >
          Edit
        </button>

        <button
          onClick={() => {
            if (window.confirm("Delete?")) onDelete(t._id);
          }}
          className="px-3 py-1 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>

  );
}
export default TaskList