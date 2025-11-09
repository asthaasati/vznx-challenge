import React, { useState } from 'react';
import { useAppState } from '../../context/StateContext';
import { Plus } from 'lucide-react';

export function AddTaskForm({ projectId, users }) {
  const [name, setName] = useState('');
  const [assignedTo, setAssignedTo] = useState(users[0]?.id || '');
  const { dispatch } = useAppState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && assignedTo) {
      dispatch({
        type: 'ADD_TASK',
        payload: { name, projectId, assignedTo },
      });
      setName('');
      setAssignedTo(users[0]?.id || '');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New task name..."
        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="flex justify-center items-center gap-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <Plus size={16} />
        Add Task
      </button>
    </form>
  );
}